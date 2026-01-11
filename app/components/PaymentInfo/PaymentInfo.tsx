'use client';

import styles from './PaymentInfo.module.css';

interface PaymentInfoProps {
  paymentMethod: string;
  paymentSource: string;
  transactionId: string;
  date: string;
}

export default function PaymentInfo({ 
  paymentMethod, 
  paymentSource, 
  transactionId, 
  date 
}: PaymentInfoProps) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Paid via {paymentMethod}</h3>
      
      <p className={styles.source}>From : {paymentSource}</p>
      <p className={styles.detail}>Txn ID : {transactionId}</p>
      <p className={styles.detail}>Date : {date}</p>
    </div>
  );
}
