import { FormEvent, useMemo, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CreditCard, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { supabase } from '../utils/supabase';
import { FulfillmentMethod, PlacedOrder } from '../types';

const DELIVERY_FEE = 8;

function minFulfillmentDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split('T')[0];
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillmentMethod, setFulfillmentMethod] = useState<FulfillmentMethod>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [fulfillmentDate, setFulfillmentDate] = useState(minFulfillmentDate());
  const [notes, setNotes] = useState('');

  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = useMemo(
    () => subtotal + (fulfillmentMethod === 'delivery' ? DELIVERY_FEE : 0),
    [subtotal, fulfillmentMethod]
  );

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const validate = (): string | null => {
    if (!customerName.trim()) return 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Please enter a valid email address.';
    if (!/^[0-9\-+()\s]{7,20}$/.test(phone)) return 'Please enter a valid phone number.';
    if (fulfillmentMethod === 'delivery' && !deliveryAddress.trim()) return 'Please enter a delivery address.';
    if (!fulfillmentDate) return 'Please choose a pickup or delivery date.';
    if (!cardName.trim()) return 'Please enter the name on your card.';
    if (!/^\d{13,19}$/.test(cardNumber.replace(/\s/g, ''))) return 'Please enter a valid card number.';
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return 'Please enter expiry as MM/YY.';
    if (!/^\d{3,4}$/.test(cvv)) return 'Please enter a valid CVV.';
    return null;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    setIsSubmitting(true);
    const orderId = crypto.randomUUID();
    const order: PlacedOrder = {
      id: orderId,
      customerName,
      email,
      phone,
      fulfillmentMethod,
      deliveryAddress: fulfillmentMethod === 'delivery' ? deliveryAddress : undefined,
      fulfillmentDate,
      notes,
      items,
      subtotal,
      total,
      createdAt: new Date().toISOString(),
    };

    if (supabase) {
      const { error: orderError } = await supabase.from('orders').insert({
        id: orderId,
        customer_name: customerName,
        email,
        phone,
        fulfillment_method: fulfillmentMethod,
        delivery_address: order.deliveryAddress ?? null,
        fulfillment_date: fulfillmentDate,
        notes: notes || null,
        subtotal,
        total,
      });

      if (!orderError) {
        await supabase.from('order_items').insert(
          items.map((item) => ({
            order_id: orderId,
            product_id: item.productId,
            product_name: item.productName,
            size_label: item.size.label,
            flavor: item.flavor,
            quantity: item.quantity,
            unit_price: item.unitPrice,
            line_total: item.unitPrice * item.quantity,
          }))
        );
      } else {
        console.warn('Could not save order to Supabase, continuing locally:', orderError.message);
      }
    }

    localStorage.setItem(`order-${orderId}`, JSON.stringify(order));
    clearCart();
    setIsSubmitting(false);
    navigate(`/order-confirmation/${orderId}`, { state: { order } });
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-semibold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl border border-primary-50 p-6">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full Name">
                <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="input" />
              </Field>
              <Field label="Phone">
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
              </Field>
              <Field label="Email" full>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
              </Field>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-primary-50 p-6">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-4">Pickup or Delivery</h2>
            <div className="flex gap-3 mb-4">
              {(['pickup', 'delivery'] as FulfillmentMethod[]).map((method) => (
                <button
                  type="button"
                  key={method}
                  onClick={() => setFulfillmentMethod(method)}
                  className={`flex-1 px-4 py-3 rounded-xl border capitalize font-medium transition-colors ${
                    fulfillmentMethod === method
                      ? 'border-primary-600 bg-primary-50 text-primary-700'
                      : 'border-gray-200 text-gray-600'
                  }`}
                >
                  {method}
                  {method === 'delivery' && <span className="block text-xs font-normal text-gray-400">+${DELIVERY_FEE.toFixed(2)} fee</span>}
                </button>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {fulfillmentMethod === 'delivery' && (
                <Field label="Delivery Address" full>
                  <input value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} className="input" />
                </Field>
              )}
              <Field label={fulfillmentMethod === 'pickup' ? 'Pickup Date' : 'Delivery Date'}>
                <input
                  type="date"
                  min={minFulfillmentDate()}
                  value={fulfillmentDate}
                  onChange={(e) => setFulfillmentDate(e.target.value)}
                  className="input"
                />
              </Field>
            </div>
            <Field label="Order Notes (optional)" full>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Allergies, message on cake, design details..."
                className="input resize-none"
              />
            </Field>
          </section>

          <section className="bg-white rounded-2xl border border-primary-50 p-6">
            <h2 className="font-display text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary-500" /> Payment
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Name on Card" full>
                <input value={cardName} onChange={(e) => setCardName(e.target.value)} className="input" />
              </Field>
              <Field label="Card Number" full>
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  className="input"
                />
              </Field>
              <Field label="Expiry (MM/YY)">
                <input value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" className="input" />
              </Field>
              <Field label="CVV">
                <input value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" className="input" />
              </Field>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-gray-400 mt-3">
              <Lock className="w-3.5 h-3.5" /> Payments are processed securely at checkout.
            </p>
          </section>
        </div>

        <div className="bg-white rounded-2xl border border-primary-50 p-6 h-fit">
          <h2 className="font-display text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.cartItemId} className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {item.productName} <span className="text-gray-400">×{item.quantity}</span>
                </span>
                <span className="font-medium text-gray-800">${(item.unitPrice * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {fulfillmentMethod === 'delivery' && (
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>${DELIVERY_FEE.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between font-semibold text-gray-900 text-lg pt-2">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white font-medium px-6 py-3.5 rounded-full transition-colors"
          >
            {isSubmitting ? 'Placing Order...' : `Pay $${total.toFixed(2)}`}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      {children}
    </label>
  );
}
