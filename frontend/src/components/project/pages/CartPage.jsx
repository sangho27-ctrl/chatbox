import { useCartStore } from '../../../store/cart.store';
import { Link } from 'react-router-dom';

function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCartStore();

  return (
    <section id="cart_items">
      <div className="container">
        <div className="breadcrumbs">
          <ol className="breadcrumb">
            <li><Link to="/">Home</Link></li>
            <li className="active">Shopping Cart</li>
          </ol>
        </div>
        <div className="table-responsive cart_info">
          <table className="table table-condensed">
            <thead>
              <tr className="cart_menu">
                <td className="image">Item</td>
                <td className="description">Description</td>
                <td className="price">Price</td>
                <td className="quantity">Quantity</td>
                <td className="total">Total</td>
                <td />
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    <p>Your cart is empty. <Link to="/shop">Go shopping!</Link></p>
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id}>
                    <td className="cart_product">
                      <Link to={`/product-details/${item.id}`}>
                        <img 
                          src={item.thumbnail || `/eshopper/images/home/product${(item.id % 6) + 1}.jpg`} 
                          alt={item.name} 
                          style={{ width: '110px' }}
                        />
                      </Link>
                    </td>
                    <td className="cart_description">
                      <h4><Link to={`/product-details/${item.id}`}>{item.name}</Link></h4>
                      <p>Web ID: {item.id}</p>
                    </td>
                    <td className="cart_price">
                      <p>${item.price}</p>
                    </td>
                    <td className="cart_quantity">
                      <div className="cart_quantity_button">
                        <a className="cart_quantity_up" href="#" onClick={(e) => { e.preventDefault(); updateQuantity(item.id, item.quantity + 1); }}> + </a>
                        <input 
                          className="cart_quantity_input" 
                          type="text" 
                          name="quantity" 
                          value={item.quantity} 
                          autoComplete="off" 
                          size="2" 
                          readOnly 
                        />
                        <a className="cart_quantity_down" href="#" onClick={(e) => { e.preventDefault(); updateQuantity(item.id, item.quantity - 1); }}> - </a>
                      </div>
                    </td>
                    <td className="cart_total">
                      <p className="cart_total_price">${(item.price * item.quantity).toFixed(2)}</p>
                    </td>
                    <td className="cart_delete">
                      <a className="cart_quantity_delete" href="#" onClick={(e) => { e.preventDefault(); removeFromCart(item.id); }}>
                        <i className="fa fa-times" />
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
