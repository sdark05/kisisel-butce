import { TriangleAlert } from 'lucide-react'
import Modal from './Modal'

interface Props {
  open: boolean
  title?: string
  message: string
  confirmText?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ open, title = 'Emin misiniz?', message, confirmText = 'Sil', onConfirm, onCancel }: Props) {
  return (
    <Modal open={open} title={title} onClose={onCancel} width="max-w-sm">
      <div className="flex gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
          <TriangleAlert size={20} />
        </span>
        <p className="text-sm text-slate-600">{message}</p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button onClick={onCancel} className="btn-ghost">Vazgeç</button>
        <button onClick={onConfirm} className="btn bg-rose-600 text-white hover:bg-rose-700">{confirmText}</button>
      </div>
    </Modal>
  )
}
