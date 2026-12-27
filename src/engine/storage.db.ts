import Dexie from 'dexie'
import { fresh, migrate } from './storage.migrations'
import type { Progress } from '@models/progress.types'
import { streak } from './fsrs.engine'
const db = new Dexie('chessnoob')
db.version(1).stores({ profiles: '', snapshots: '' })
db.version(2)
  .stores({ profiles: '', snapshots: '' })
  .upgrade(async (tx) => {
    const old = await tx.table('profiles').get('active')
    if (old) {
      await tx.table('snapshots').put(old, 'preMigrationBackup')
      await tx.table('profiles').put(migrate(old), 'active')
    }
  })
db.version(3)
  .stores({ profiles: '', snapshots: '' })
  .upgrade(async (tx) => {
    const profiles = tx.table('profiles')
    const old = await profiles.get('active')
    if (old) {
      await tx.table('snapshots').put(old, 'preMigrationBackupV3')
      await profiles.put(migrate(old), 'active')
    }
  })
db.version(4)
  .stores({ profiles: '', snapshots: '' })
  .upgrade(async (tx) => {
    const profiles = tx.table('profiles')
    const old = await profiles.get('active')
    if (old) {
      await tx.table('snapshots').put(old, 'preMigrationBackupV4')
      await profiles.put(migrate(old), 'active')
    }
  })
const profiles = db.table<Progress, string>('profiles'),
  snaps = db.table<Progress, string>('snapshots')
let current = fresh()
const handlers = new Set<() => void>()
export const read = () => current
export function subscribe(fn: () => void) {
  handlers.add(fn)
  return () => {
    handlers.delete(fn)
  }
}
function publish(p: Progress) {
  current = p
  handlers.forEach((f) => f())
  try {
    localStorage.setItem(
      'chessnoob-mirror',
      JSON.stringify({ settings: p.settings, streak: streak(p) }),
    )
  } catch {}
}
export async function init() {
  await db.open()
  const p = await profiles.get('active')
  publish(p ? migrate(p) : fresh())
  navigator.storage?.persist?.().catch(() => false)
}
export function edit(fn: (draft: Progress) => void) {
  const next = structuredClone(current)
  fn(next)
  publish(next)
  return profiles.put(next, 'active').catch(() => {
    alert('Không ghi được tiến độ. Hãy xuất bản sao ngay.')
    return ''
  })
}
export async function restore(p?: Progress) {
  await db.transaction('rw', profiles, snaps, async () => {
    if (p) await snaps.put(current, 'undo')
    else {
      p = await snaps.get('undo')
      if (!p) throw Error('Chưa có bản hoàn tác.')
      p = migrate(p)
      p.settings.introduced = true
      p.settings.tour = -1
      await snaps.delete('undo')
    }
    await profiles.put(p, 'active')
  })
  publish(p!)
}
export const hasUndo = () => snaps.get('undo').then(Boolean)
