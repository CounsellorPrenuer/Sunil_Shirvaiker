import React, { useState } from 'react';
import styled from 'styled-components';
import { BACKEND_URL, RAZORPAY_KEY_ID, loadRazorpayScript } from '../utils/payment';

interface CheckoutModalProps {
  plan: {
    title: string;
    price: string | number;
    targetAudience?: string;
  };
  onClose: () => void;
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(4px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

const ModalContent = styled.div`
  background: #ffffff;
  border-radius: 20px;
  max-width: 500px;
  width: 100%;
  padding: 2.25rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: relative;
  border: 1px solid #e2edf0;
  max-height: 90vh;
  overflow-y: auto;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  background: transparent;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  color: #94a3b8;
  cursor: pointer;
  padding: 0.25rem;
  transition: color 0.15s;

  &:hover {
    color: #334155;
  }
`;

const ModalHeader = styled.div`
  margin-bottom: 1.5rem;
`;

const PlanBadge = styled.span`
  display: inline-block;
  background: #f0fdf4;
  color: #166534;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  margin-bottom: 0.5rem;
  border: 1px solid #bbf7d0;
`;

const FormGroup = styled.div`
  margin-bottom: 1.1rem;

  label {
    display: block;
    font-size: 0.85rem;
    font-weight: 600;
    color: #334155;
    margin-bottom: 0.4rem;
  }

  input {
    width: 100%;
    padding: 0.75rem 1rem;
    border-radius: 10px;
    border: 1.5px solid #cbd5e1;
    font-size: 0.95rem;
    color: #1e293b;
    outline: none;
    transition: all 0.2s;
    background: #f8fafc;

    &:focus {
      border-color: var(--color-primary, #1a525f);
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(26, 82, 95, 0.1);
    }
  }
`;

const CouponWrapper = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ApplyButton = styled.button`
  padding: 0.75rem 1.25rem;
  background: #1a525f;
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.2s;

  &:hover:not(:disabled) {
    background: #143e48;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const PriceSummary = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  margin: 1.25rem 0;
`;

const PriceRow = styled.div<{ $isTotal?: boolean; $isDiscount?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${(props) => (props.$isTotal ? '1.1rem' : '0.9rem')};
  font-weight: ${(props) => (props.$isTotal ? 700 : 500)};
  color: ${(props) =>
    props.$isDiscount ? '#16a34a' : props.$isTotal ? 'var(--color-primary, #1a525f)' : '#64748b'};
  margin-top: ${(props) => (props.$isTotal ? '0.75rem' : '0.25rem')};
  padding-top: ${(props) => (props.$isTotal ? '0.75rem' : '0')};
  border-top: ${(props) => (props.$isTotal ? '1px dashed #cbd5e1' : 'none')};
`;

const PayButton = styled.button`
  width: 100%;
  padding: 0.95rem 1.5rem;
  background: #1a525f;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 1.05rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(26, 82, 95, 0.25);
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: #143e48;
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(26, 82, 95, 0.35);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ plan, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponMsg, setCouponMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [loading, setLoading] = useState(false);

  // Helper to get raw price number
  const getRawPrice = () => {
    if (typeof plan.price === 'number') return plan.price;
    const clean = String(plan.price).replace(/[^0-9]/g, '');
    return parseInt(clean, 10) || 0;
  };

  const basePrice = getRawPrice();
  const discountAmount = appliedCoupon
    ? Math.round((basePrice * appliedCoupon.discountPercent) / 100)
    : 0;
  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setValidatingCoupon(true);
    setCouponMsg(null);
    try {
      const res = await fetch(`${BACKEND_URL}/api/validate-coupon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coupon: couponCode.trim(),
          amount: basePrice,
        }),
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        setAppliedCoupon(data);
        setCouponMsg({ text: `✓ ${data.code} applied! ${data.discountPercent}% off saved.`, isError: false });
      } else {
        setAppliedCoupon(null);
        setCouponMsg({ text: data.message || 'Invalid coupon code', isError: true });
      }
    } catch {
      setAppliedCoupon(null);
      setCouponMsg({ text: 'Could not validate coupon. Please check connection.', isError: true });
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill in your name, email and phone number.');
      return;
    }

    setLoading(true);

    try {
      // 1. Ensure Razorpay script loaded
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        alert('Could not load Razorpay payment gateway. Please check your internet connection.');
        setLoading(false);
        return;
      }

      // 2. Create order on Cloudflare Worker
      const orderRes = await fetch(`${BACKEND_URL}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: basePrice,
          coupon: appliedCoupon ? appliedCoupon.code : couponCode.trim(),
          planTitle: plan.title,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.id) {
        alert('Unable to initiate checkout: ' + (orderData.details || orderData.error || 'Server error'));
        setLoading(false);
        return;
      }

      // 3. Open Razorpay direct modal window
      const options = {
        key: orderData.keyId || RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'Shirvaiker Consulting & Services',
        description: plan.title,
        order_id: orderData.id,
        prefill: {
          name: name.trim(),
          email: email.trim(),
          contact: phone.trim(),
        },
        theme: {
          color: '#1a525f',
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
        handler: async (response: any) => {
          try {
            const verifyRes = await fetch(`${BACKEND_URL}/api/verify-payment`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planTitle: plan.title,
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                amount: orderData.amount,
              }),
            });
            const verifyData = await verifyRes.json();
            if (verifyRes.ok && verifyData.success) {
              alert(`Payment Successful!\nPayment ID: ${response.razorpay_payment_id}\nThank you! Our advisory team will contact you shortly.`);
              onClose();
            } else {
              alert('Payment completed, but verification had an issue. Please save your Payment ID: ' + response.razorpay_payment_id);
              onClose();
            }
          } catch {
            alert(`Payment completed! Payment ID: ${response.razorpay_payment_id}`);
            onClose();
          } finally {
            setLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp: any) => {
        alert('Payment Failed: ' + (resp.error?.description || 'Payment was not completed'));
        setLoading(false);
      });
      rzp.open();
    } catch (err: any) {
      alert('Error initiating payment: ' + (err.message || 'Please try again.'));
      setLoading(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose} aria-label="Close modal">
          &times;
        </CloseButton>

        <ModalHeader>
          <PlanBadge>Selected Plan</PlanBadge>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary, #1a525f)', margin: '0.25rem 0' }}>
            {plan.title}
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
            Fill in your details below to proceed to direct secure Razorpay checkout.
          </p>
        </ModalHeader>

        <form onSubmit={handlePayment}>
          <FormGroup>
            <label>Full Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <label>Email Address *</label>
            <input
              type="email"
              required
              placeholder="ramesh@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <label>Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="+91 98200 00000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </FormGroup>

          <FormGroup>
            <label>Coupon Code (Optional)</label>
            <CouponWrapper>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(e.target.value);
                  if (couponMsg) setCouponMsg(null);
                }}
                style={{ textTransform: 'uppercase' }}
              />
              <ApplyButton
                type="button"
                onClick={handleApplyCoupon}
                disabled={validatingCoupon || !couponCode.trim()}
              >
                {validatingCoupon ? 'Checking...' : 'Apply'}
              </ApplyButton>
            </CouponWrapper>
            {couponMsg && (
              <div
                style={{
                  fontSize: '0.8rem',
                  marginTop: '0.35rem',
                  fontWeight: 600,
                  color: couponMsg.isError ? '#ef4444' : '#16a34a',
                }}
              >
                {couponMsg.text}
              </div>
            )}
          </FormGroup>

          <PriceSummary>
            <PriceRow>
              <span>Program Fee</span>
              <span>₹{basePrice.toLocaleString('en-IN')}</span>
            </PriceRow>
            {appliedCoupon && (
              <PriceRow $isDiscount>
                <span>Coupon ({appliedCoupon.code} - {appliedCoupon.discountPercent}%)</span>
                <span>- ₹{discountAmount.toLocaleString('en-IN')}</span>
              </PriceRow>
            )}
            <PriceRow $isTotal>
              <span>Total Payable</span>
              <span>₹{finalPrice.toLocaleString('en-IN')}</span>
            </PriceRow>
          </PriceSummary>

          <PayButton type="submit" disabled={loading}>
            {loading ? 'Opening Razorpay Gateway...' : `Proceed to Pay ₹${finalPrice.toLocaleString('en-IN')} →`}
          </PayButton>
        </form>
      </ModalContent>
    </Overlay>
  );
};
