import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/auth.store';
import { useAuth } from '../../../hooks/useAuth';
import { useCartStore } from '../../../store/cart.store';

function EshopperHeader() {
  const { user, isAuthenticated } = useAuthStore();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const cartItemsCount = useCartStore((state) => state.items.length);

  const handleLogout = async (e) => {
    e.preventDefault();
// ... rest of the component ...
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header id="header">
      <div className="header_top">
        <div className="container">
          <div className="row">
            <div className="col-sm-6">
              <div className="contactinfo">
                <ul className="nav nav-pills">
                  <li><a href="#"><i className="fa fa-phone" /> +2 95 01 88 821</a></li>
                  <li><a href="#"><i className="fa fa-envelope" /> info@domain.com</a></li>
                </ul>
              </div>
            </div>
            <div className="col-sm-6">
              <div className="social-icons pull-right">
                <ul className="nav navbar-nav">
                  <li><a href="#"><i className="fa fa-facebook" /></a></li>
                  <li><a href="#"><i className="fa fa-twitter" /></a></li>
                  <li><a href="#"><i className="fa fa-linkedin" /></a></li>
                  <li><a href="#"><i className="fa fa-google-plus" /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header-middle">
        <div className="container">
          <div className="row">
            <div className="col-sm-4">
              <div className="logo pull-left">
                <Link to="/">
                  <img src="/eshopper/images/home/logo.png" alt="logo" />
                </Link>
              </div>
            </div>
            <div className="col-sm-8">
              <div className="shop-menu pull-right">
                <ul className="nav navbar-nav">
                  <li><Link to="/checkout"><i className="fa fa-crosshairs" /> Checkout</Link></li>
                  <li><Link to="/cart"><i className="fa fa-shopping-cart" /> Cart ({cartItemsCount})</Link></li>
                  {isAuthenticated ? (
                    <>
                      <li><a href="#"><i className="fa fa-user" /> {user?.name}</a></li>
                      <li><a href="#" onClick={handleLogout}><i className="fa fa-unlock" /> Logout</a></li>
                    </>
                  ) : (
                    <li><Link to="/login"><i className="fa fa-lock" /> Login</Link></li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header-bottom">
        <div className="container">
          <div className="row">
            <div className="col-sm-9">
              <div className="navbar-header">
                <button type="button" className="navbar-toggle" data-toggle="collapse" data-target=".navbar-collapse">
                  <span className="sr-only">Toggle navigation</span>
                  <span className="icon-bar" />
                  <span className="icon-bar" />
                  <span className="icon-bar" />
                </button>
              </div>
              <div className="mainmenu pull-left">
                <ul className="nav navbar-nav collapse navbar-collapse">
                  <li><Link to="/" className="active">Home</Link></li>
                  <li className="dropdown">
                    <Link to="/shop">Shop<i className="fa fa-angle-down" /></Link>
                    <ul role="menu" className="sub-menu">
                      <li><Link to="/shop">Products</Link></li>
                      <li><Link to="/checkout">Checkout</Link></li>
                      <li><Link to="/cart">Cart</Link></li>
                      {!isAuthenticated && <li><Link to="/login">Login</Link></li>}
                    </ul>
                  </li>
                  <li className="dropdown">
                    <Link to="/blog">Blog<i className="fa fa-angle-down" /></Link>
                    <ul role="menu" className="sub-menu">
                      <li><Link to="/blog">Blog List</Link></li>
                      <li><Link to="/blog-single">Blog Single</Link></li>
                    </ul>
                  </li>
                  <li><Link to="/404">404</Link></li>
                  <li><Link to="/contact-us">Contact</Link></li>
                </ul>
              </div>
            </div>
            <div className="col-sm-3">
              <div className="search_box pull-right">
                <input type="text" placeholder="Search" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default EshopperHeader;
