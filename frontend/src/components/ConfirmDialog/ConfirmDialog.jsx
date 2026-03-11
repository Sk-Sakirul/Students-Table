import React from 'react';
import './ConfirmDialog.css';

const ConfirmDialog = ({ confirmDelete, cancelDelete }) => {
  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <p>Are you sure you want to delete this student?</p>
        <div className="dialog-actions">
          <button className="cancel-btn" onClick={cancelDelete}>
            Cancel
          </button>

          <button className="delete-btn" onClick={confirmDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog