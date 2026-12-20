import { createPortal } from 'react-dom';

// Rendered with a portal into #modal-root (in index.html).
export default function Modal({ open, title, onClose, children }) {
  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose}>
            ×
          </button>
        </header>
        {children}
      </div>
    </div>,
    document.getElementById('modal-root'),
  );
}
