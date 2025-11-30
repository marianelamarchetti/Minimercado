import React from "react";
import '../styles/component/ConfirmationModal.scss';


const ConfirmationModal = ({ show, onClose, onConfirm, message }) => {
  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content confirmation-modal" onClick={e => e.stopPropagation()}>
        <h3>Confirmación</h3>
        <p>{message}</p>
        <div className="buttons">
          <button className="cancel-btn" onClick={onClose}>Cancelar</button>
          <button className="accept-btn" onClick={onConfirm}>Aceptar</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
