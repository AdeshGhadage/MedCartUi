import styles from './page.module.css';
import Header from './components/Header/Header';
import OrderSuccess from './components/OrderSuccess/OrderSuccess';
import DeliveryInfo from './components/DeliveryInfo/DeliveryInfo';
import OrderSummary from './components/OrderSummary/OrderSummary';
import PaymentInfo from './components/PaymentInfo/PaymentInfo';
import ActionButtons from './components/ActionButtons/ActionButtons';

// Sample order data
const orderData = {
  orderNumber: '122334455',
  delivery: {
    label: 'Home',
    address: 'Singhal General store',
    fullAddress: 'Singhal General store, Varun Path, Varun Nagar, JAIPUR, RAJASTHAN, 302020, India',
    expectedDelivery: '25 Dec \'25 - 27 Dec \'25'
  },
  items: [
    {
      id: '1',
      name: 'Dolo 500 Tablet',
      description: 'Pain killer'
    }
  ],
  moreItemsCount: 4,
  priceBreakdown: [
    { label: 'Item total (MRP)', value: '₹4274.43' },
    { label: 'Handling charges', value: '₹45' },
    { label: 'Total Discount:', value: '-₹50', isDiscount: true, isGreen: true },
    { label: 'Coupon Code', value: '-₹70', isGreen: true },
    { label: 'Medcart Credits', value: '-₹70', isGreen: true },
    { label: 'Shipping fee', value: '₹12' }
  ],
  totalAmount: '₹1,999.00',
  savedAmount: '₹577.00',
  payment: {
    method: 'UPI',
    source: 'Slice cc (XX9395)',
    transactionId: '123456789012345',
    date: '29 Dec \'25 8:10 PM'
  }
};

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      
      <main className={styles.mainContent}>
        {/* Left Panel - Success Message */}
        <div className={styles.leftPanel}>
          <OrderSuccess 
            orderNumber={orderData.orderNumber}
          />
        </div>

        {/* Right Panel - Order Details */}
        <div className={styles.rightPanel}>
          <DeliveryInfo 
            label={orderData.delivery.label}
            address={orderData.delivery.address}
            fullAddress={orderData.delivery.fullAddress}
            expectedDelivery={orderData.delivery.expectedDelivery}
          />

          <OrderSummary 
            items={orderData.items}
            moreItemsCount={orderData.moreItemsCount}
            priceBreakdown={orderData.priceBreakdown}
            totalAmount={orderData.totalAmount}
            savedAmount={orderData.savedAmount}
          />

          <PaymentInfo 
            paymentMethod={orderData.payment.method}
            paymentSource={orderData.payment.source}
            transactionId={orderData.payment.transactionId}
            date={orderData.payment.date}
          />

          <ActionButtons />
        </div>
      </main>
    </div>
  );
}
