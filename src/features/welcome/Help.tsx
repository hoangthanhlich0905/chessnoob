import { useState } from 'react'
import { CircleHelp, X } from 'lucide-react'
import { help, type Topic } from '@content/guides/help'
import { Modal } from './StoryPlayer'
export function Help({ topic }: { topic: Topic }) {
  const [open, toggle] = useState(false),
    close = () => toggle(false)
  const { title, meaning, action } = help[topic]
  return (
    <>
      <button
        className="helpBtn"
        type="button"
        title="Đây là gì?"
        aria-label={'Đây là gì? ' + title}
        aria-haspopup="dialog"
        onClick={() => toggle(true)}
      >
        <CircleHelp size={18} />
      </button>
      {open && (
        <Modal label={title} close={close}>
          <div className="tipSheet">
            <div className="row">
              <span className="overline">Đây là gì?</span>
              <button className="bare" aria-label="Đóng" onClick={close}>
                <X size={19} />
              </button>
            </div>
            <h2>{title}</h2>
            <p>{meaning}</p>
            <p className="tryIt">{action}</p>
            <button className="primary" onClick={close}>
              Đã hiểu
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}
