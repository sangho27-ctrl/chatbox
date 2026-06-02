import { useCartStore } from '../../../store/cart.store';
import { useCreateOrder } from '../../../hooks/useOrders';
import { useNavigate } from 'react-router-dom';

function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const createOrderMutation = useCreateOrder();
  const navigate = useNavigate();

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    try {
      const orderData = {
        items: items.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        total_price: getTotalPrice(),
        status: 'pending'
      };

      const response = await createOrderMutation.mutateAsync(orderData);
      if (response.success) {
        alert('Order placed successfully!');
        clearCart();
        navigate('/');
      }
    } catch (error) {
      console.error('Failed to place order:', error);
      alert('Failed to place order. Please try again.');
    }
  };

  const subTotal = getTotalPrice();
  const tax = 2; // Flat tax for demo
  const total = subTotal + tax;

  return (
    <section id="do_action">
      <div className="container">
        <div className="heading">
          <h3>Checkout</h3>
          <p>Review your order and continue.</p>
        </div>
        <div className="row">
          <div className="col-sm-6">
            <div className="total_area">
              <ul>
                <li>Cart Sub Total <span>${subTotal.toFixed(2)}</span></li>
                <li>Eco Tax <span>${tax.toFixed(2)}</span></li>
                <li>Shipping Cost <span>Free</span></li>
                <li>Total <span>${total.toFixed(2)}</span></li>
              </ul>
            </div>
          </div>
          <div className="col-sm-6">
            <a 
              className="btn btn-default check_out" 
              href="#" 
              onClick={handleConfirmOrder}
              disabled={createOrderMutation.isPending}
            >
              {createOrderMutation.isPending ? 'Processing...' : 'Confirm Order'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;
