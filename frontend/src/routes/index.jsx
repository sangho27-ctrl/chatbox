import { APP_ROUTES } from '../constants';
import HomePage from '../components/project/pages/HomePage';
import ShopPage from '../components/project/pages/ShopPage';
import CartPage from '../components/project/pages/CartPage';
import CheckoutPage from '../components/project/pages/CheckoutPage';
import ProductDetailsPage from '../components/project/pages/ProductDetailsPage';
import BlogPage from '../components/project/pages/BlogPage';
import BlogSinglePage from '../components/project/pages/BlogSinglePage';
import ContactPage from '../components/project/pages/ContactPage';
import LoginPage from '../components/project/pages/LoginPage';
import NotFoundPage from '../components/project/pages/NotFoundPage';

export const publicRoutes = [
  { path: APP_ROUTES.HOME, element: <HomePage /> },
  { path: APP_ROUTES.SHOP, element: <ShopPage /> },
  { path: APP_ROUTES.PRODUCT_DETAILS, element: <ProductDetailsPage /> },
  { path: APP_ROUTES.BLOG, element: <BlogPage /> },
  { path: APP_ROUTES.BLOG_SINGLE, element: <BlogSinglePage /> },
  { path: APP_ROUTES.CONTACT, element: <ContactPage /> },
  { path: APP_ROUTES.NOT_FOUND, element: <NotFoundPage /> },
  { path: '*', element: <NotFoundPage /> },
];

export const authRoutes = [
  { path: APP_ROUTES.LOGIN, element: <LoginPage /> },
];

export const privateRoutes = [
  { path: APP_ROUTES.CHECKOUT, element: <CheckoutPage /> },
  { path: APP_ROUTES.CART, element: <CartPage /> },
];
