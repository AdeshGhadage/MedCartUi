'use client';

import styles from './ActionButtons.module.css';

interface ActionButtonsProps {
  onExploreMore?: () => void;
  onTrackOrder?: () => void;
}

export default function ActionButtons({ 
  onExploreMore, 
  onTrackOrder 
}: ActionButtonsProps) {
  return (
    <div className={styles.container}>
      <button 
        className={styles.exploreBtn}
        onClick={onExploreMore}
      >
        Explore more
      </button>
      <button 
        className={styles.trackBtn}
        onClick={onTrackOrder}
      >
        Track Order
      </button>
    </div>
  );
}
