import React from 'react';

function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal">
      <div className="modal-box">
        <p>Are you sure you want to clear all feedback?</p>
        <button onClick={onConfirm}>Yes, Clear</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

export default ConfirmModal;
