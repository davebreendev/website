import styles from './Maintenance.module.css';

export default function Maintenance() {
  return (
    <div className={styles.Maintenance}>
      <div className={styles.contrastPanel}>
        <h1><span aria-hidden='true'>⚠️</span> Site Maintenance <span aria-hidden='true'>⚠️</span></h1>
        <p>Please try again later.</p>
      </div>
    </div>
  );
};
