'use client';

import styles from './OrderSuccess.module.css';

interface OrderSuccessProps {
  orderNumber: string;
  message?: string;
  prescriptionMessage?: string;
}

export default function OrderSuccess({ 
  orderNumber, 
  message = "We will notify you once this order gets confirmed and send your updates thereafter",
  prescriptionMessage = "We're reviewing your prescription now to confirm your order"
}: OrderSuccessProps) {
  return (
    <div className={styles.container}>
      {/* Confetti decoration */}
      <div className={styles.confetti}>
        <span className={styles.confettiPiece} style={{ '--delay': '0s', '--color': '#FF6B9D', '--x': '-60px', '--y': '-40px', '--rotate': '45deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.05s', '--color': '#FFA07A', '--x': '-40px', '--y': '-60px', '--rotate': '-30deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.1s', '--color': '#FFD700', '--x': '0px', '--y': '-70px', '--rotate': '60deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.15s', '--color': '#87CEEB', '--x': '40px', '--y': '-60px', '--rotate': '-45deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.2s', '--color': '#98FB98', '--x': '60px', '--y': '-40px', '--rotate': '30deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.25s', '--color': '#DDA0DD', '--x': '-70px', '--y': '20px', '--rotate': '-60deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.3s', '--color': '#F0E68C', '--x': '70px', '--y': '20px', '--rotate': '45deg' } as React.CSSProperties}></span>
        <span className={styles.confettiPiece} style={{ '--delay': '0.35s', '--color': '#FFB6C1', '--x': '0px', '--y': '80px', '--rotate': '-30deg' } as React.CSSProperties}></span>
      </div>

      {/* Success checkmark */}
      <div className={styles.checkmarkContainer}>
        <div className={styles.checkmark}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M10 20L17 27L30 13" stroke="#037253" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Great Job text */}
      <p className={styles.greatJob}>Great Job</p>

      {/* Order number */}
      <h1 className={styles.orderTitle}>Your Order No. {orderNumber} is Placed</h1>

      {/* Notification message */}
      <p className={styles.notification}>{message}</p>

      {/* Prescription card */}
      <div className={styles.prescriptionCard}>
        <div className={styles.prescriptionImage}>
          <div className={styles.rxBadge}>Rx</div>
          <div className={styles.docLines}>
            <div className={styles.line}></div>
            <div className={styles.line}></div>
            <div className={styles.line}></div>
            <div className={styles.line}></div>
          </div>
          <div className={styles.signature}>
            <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
              <path d="M2 15C5 10 10 5 15 10C20 15 25 5 30 10C35 15 38 12 38 12" stroke="#333" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>
          <div className={styles.stampArea}>
            <div className={styles.stamp}></div>
          </div>
        </div>
        <p className={styles.prescriptionText}>{prescriptionMessage}</p>
      </div>
    </div>
  );
}
