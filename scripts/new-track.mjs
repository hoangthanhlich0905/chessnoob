#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, v] = arg.replace(/^--/, '').split('=');
    return [k, v];
  }),
);

const id = args.id;
if (!id || !/^[a-z0-9-]+$/.test(id)) {
  console.error('Cách dùng: npm run new:track -- --id=ten-hoc-phan');
  process.exit(1);
}

const dir = path.resolve(process.cwd(), 'src/content/tracks', id);
if (fs.existsSync(dir)) {
  console.error(`Thư mục đã tồn tại: ${dir}`);
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });

fs.writeFileSync(
  path.join(dir, 'unit-01.ts'),
  `import type { UnitDefinition } from '@models/track.types';

export const unit01: UnitDefinition = {
  id: '${id}-u1',
  title: 'Chương 1: Khởi đầu',
  subtitle: 'Nền tảng của học phần mới',
  lessons: [],
};
`,
);

fs.writeFileSync(
  path.join(dir, 'index.ts'),
  `import type { TrackDefinition } from '@models/track.types';
import { unit01 } from './unit-01';

export const trackData: TrackDefinition = {
  id: '${id}',
  title: '${id}',
  subtitle: 'Mô tả ngắn học phần',
  units: [unit01],
};

export default trackData;
`,
);

console.log(`Đã tạo khung học phần tại: ${dir}`);
console.log(`Bước tiếp theo: đăng ký trong src/content/tracks/registry.ts và src/content/unlock-rules.ts rồi chạy npm run verify.`);
