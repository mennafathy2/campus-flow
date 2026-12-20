import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Reusable confirmation dialog for delete actions (bonus: createPortal + useRef).
export default function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (open) cancelRef.current.focus();
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal modal-sm confirm" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">!</div>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="form-actions">
          <button ref={cancelRef} type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>,
    document.getElementById('modal-root'),
  );
}
