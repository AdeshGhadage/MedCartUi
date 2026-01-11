'use client';

import styles from './DeliveryInfo.module.css';

interface DeliveryInfoProps {
  label: string;
  address: string;
  fullAddress: string;
  expectedDelivery: string;
}

export default function DeliveryInfo({ 
  label, 
  address, 
  fullAddress, 
  expectedDelivery 
}: DeliveryInfoProps) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Delivering to</h3>
      
      <p className={styles.label}>{label}</p>
      <p className={styles.address}>{fullAddress}</p>
      
      <p className={styles.expectedDelivery}>
        Expected delivery date : {expectedDelivery}
      </p>
    </div>
  );
}
