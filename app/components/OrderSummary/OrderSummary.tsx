'use client';

import styles from './OrderSummary.module.css';

interface OrderItem {
  id: string;
  name: string;
  description: string;
  image?: string;
}

interface PriceLine {
  label: string;
  value: string;
  isDiscount?: boolean;
  isGreen?: boolean;
}

interface OrderSummaryProps {
  items: OrderItem[];
  moreItemsCount?: number;
  priceBreakdown: PriceLine[];
  totalAmount: string;
  savedAmount: string;
}

export default function OrderSummary({ 
  items, 
  moreItemsCount = 0,
  priceBreakdown,
  totalAmount,
  savedAmount
}: OrderSummaryProps) {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Order Summary</h3>
      
      {/* Items Section */}
      <div className={styles.itemsSection}>
        <p className={styles.itemsLabel}>Items</p>
        
        {items.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.itemImage}>
              <div className={styles.pillPlaceholder}>
                <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                  <rect x="0" y="5" width="40" height="10" rx="5" fill="#E3F2FD"/>
                  <rect x="0" y="5" width="20" height="10" rx="5" fill="#2196F3"/>
                </svg>
              </div>
            </div>
            <div className={styles.itemDetails}>
              <p className={styles.itemName}>{item.name}</p>
              <p className={styles.itemDescription}>{item.description}</p>
            </div>
          </div>
        ))}
        
        {moreItemsCount > 0 && (
          <p className={styles.moreItems}>+{moreItemsCount} More items</p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className={styles.priceBreakdown}>
        {priceBreakdown.map((line, index) => (
          <div key={index} className={styles.priceLine}>
            <span className={`${styles.priceLabel} ${line.isGreen ? styles.greenText : ''}`}>
              {line.label}
            </span>
            <span className={`${styles.priceValue} ${line.isDiscount || line.isGreen ? styles.greenText : ''}`}>
              {line.value}
            </span>
          </div>
        ))}
      </div>

      {/* Total Amount */}
      <div className={styles.totalSection}>
        <span className={styles.totalLabel}>Amount paid</span>
        <span className={styles.totalValue}>{totalAmount}*</span>
      </div>

      {/* Savings Banner */}
      <div className={styles.savingsBanner}>
        <span className={styles.partyIcon}>🎉</span>
        <span>You saved {savedAmount} on this order!</span>
      </div>

      {/* Disclaimer */}
      <p className={styles.disclaimer}>
        *Prices shown on the page are indicative, inclusive of all taxes and may slightly vary once the final bill.... 
        <span className={styles.seeMore}>See more</span>
      </p>
    </div>
  );
}
