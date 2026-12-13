import { useCallback, useRef, useState } from 'react';

import { useScrollLockModal } from '../../hooks/useScrollLockModal';
import { useFocusTrapModal } from '../../hooks/useFocusTrapModal';
import styles from './ErrorModal.module.css';

export function ErrorModal({ onClose, errorPanel }) {
  const modalRef = useRef(null);
  const [modalActive, setModalActive] = useState(true);

  const handleClose = useCallback(() => {
    setModalActive(false);
    onClose();
  }, [onClose]);

  useScrollLockModal(modalActive);
  useFocusTrapModal(modalRef, handleClose);

  return (
    <div
      className={styles.modalBackground}
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="error"
        tabIndex={-1}
        className={styles.modalContent}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.errorModal}>
          <div className={styles.errorBody}>
            {errorPanel}
            <button onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
