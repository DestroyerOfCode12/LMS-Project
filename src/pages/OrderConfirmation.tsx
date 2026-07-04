import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { PlacedOrder } from '../types';

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const location = useLocation();
  const stateOrder = (location.state as { order?: PlacedOrder } | null)?.order;

  const order: PlacedOrder | undefined =
    stateOrder ??
    (() => {
      if (!orderId) return undefined;
      const saved = localStorage.getItem(`order-${orderId}`);
      return saved ? (JSON.parse(saved) as PlacedOrder) : undefined;
    })();

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <p className="text-gray-600 mb-4">We couldn't find that order.</p>
        <Link to="/shop" className="text-primary-600 font-medium">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="text-center mb-10">
        <CheckCircle2 className="w-16 h-16 text-primary-500 mx-auto mb-4" />
        <h1 className="font-display text-3xl font-semibold text-gray-900 mb-2">Thank you, {order.customerName}!</h1>
        <p className="text-gray-500">
          Your order has been received. A confirmation has been sent to <strong>{order.email}</strong>.
        </p>
        <p className="text-sm text-gray-400 mt-2">Order #{order.id.slice(0, 8).toUpperCase()}</p>
      </div>

      <div className="bg-white rounded-2xl border border-primary-50 p-6 mb-6">
        <h2 className="font-display text-xl font-semibold text-gray-900 mb-4">Order Details</h2>
        <div className="space-y-3 mb-4">
          {order.items.map((item) => (
            <div key={item.cartItemId} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.productName} · {item.size.label} · {item.flavor}{' '}
                <span className="text-gray-400">×{item.quantity}</span>
              </span>
              <span className="font-medium text-gray-800">${(item.unitPrice * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 pt-4 flex justify-between font-semibold text-gray-900 text-lg">
          <span>Total Paid</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-primary-50 p-6 mb-8">
        <h2 className="font-display text-xl font-semibold text-gray-900 mb-4 capitalize">
          {order.fulfillmentMethod} Details
        </h2>
        <p className="text-gray-600 text-sm">
          {order.fulfillmentMethod === 'delivery' ? `Delivering to ${order.deliveryAddress}` : 'Ready for pickup at our boutique'}{' '}
          on <strong>{new Date(order.fulfillmentDate).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</strong>.
        </p>
        {order.notes && <p className="text-gray-500 text-sm mt-2">Notes: {order.notes}</p>}
      </div>

      <div className="text-center">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-full transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
