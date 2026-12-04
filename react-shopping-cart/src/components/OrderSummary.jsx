import { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { formatINR } from '../utils/formatCurrency';

const TAX_RATE = 0.18;

export default function OrderSummary() {
  const { items, subtotal, clearCart } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const taxAmount = subtotal * TAX_RATE;
  const grandTotal = subtotal + taxAmount;
  const isCartEmpty = items.length === 0;

  const handleOpenCheckout = () => {
    setOrderPlaced(false);
    setIsCheckoutOpen(true);
  };

  const handleConfirmDemoOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  const handleCloseModal = () => {
    setIsCheckoutOpen(false);
    setOrderPlaced(false);
  };

  return (
    <>
      <section className="summary-panel" aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="section-heading">
          Order Summary
        </h2>

        <dl className="summary-rows">
          <div className="summary-row">
            <dt>Subtotal</dt>
            <dd>{formatINR(subtotal)}</dd>
          </div>
          <div className="summary-row">
            <dt>Sample Tax (18% GST)</dt>
            <dd>{formatINR(taxAmount)}</dd>
          </div>
          <div className="summary-row summary-total">
            <dt>Grand Total</dt>
            <dd>{formatINR(grandTotal)}</dd>
          </div>
        </dl>

        <button
          type="button"
          className="btn-checkout"
          disabled={isCartEmpty}
          onClick={handleOpenCheckout}
        >
          Proceed to Checkout
        </button>
      </section>

      {isCheckoutOpen && (
        <div
          className="checkout-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div
            className="checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-modal-title"
          >
            {orderPlaced ? (
              <div className="checkout-success">
                <span className="demo-badge">Demo Order Confirmed</span>
                <h3 id="checkout-modal-title">Thank you for your order!</h3>
                <p>
                  This is a frontend-only checkout simulation. No real payment was processed,
                  and your cart has been cleared.
                </p>
                <button type="button" className="btn-checkout" onClick={handleCloseModal}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div>
                <div className="checkout-modal-header">
                  <div>
                    <span className="demo-badge">Demo Checkout · No Real Payment</span>
                    <h3 id="checkout-modal-title">Checkout Summary</h3>
                  </div>
                  <button
                    type="button"
                    className="modal-close-btn"
                    onClick={handleCloseModal}
                    aria-label="Close checkout summary"
                  >
                    ×
                  </button>
                </div>

                <ul className="checkout-items">
                  {items.map((item) => (
                    <li key={item.id} className="checkout-item-row">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <strong>{formatINR(item.price * item.quantity)}</strong>
                    </li>
                  ))}
                </ul>

                <dl className="summary-rows checkout-totals">
                  <div className="summary-row">
                    <dt>Subtotal</dt>
                    <dd>{formatINR(subtotal)}</dd>
                  </div>
                  <div className="summary-row">
                    <dt>Sample Tax (18%)</dt>
                    <dd>{formatINR(taxAmount)}</dd>
                  </div>
                  <div className="summary-row summary-total">
                    <dt>Grand Total</dt>
                    <dd>{formatINR(grandTotal)}</dd>
                  </div>
                </dl>

                <div className="checkout-actions">
                  <button type="button" className="btn-secondary" onClick={handleCloseModal}>
                    Back to Cart
                  </button>
                  <button
                    type="button"
                    className="btn-checkout"
                    onClick={handleConfirmDemoOrder}
                  >
                    Confirm Demo Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
