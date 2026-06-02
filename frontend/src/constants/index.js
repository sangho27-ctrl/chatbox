export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const APP_ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_DETAILS: '/product-details/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  LOGIN: '/login',
  BLOG: '/blog',
  BLOG_SINGLE: '/blog-single',
  CONTACT: '/contact-us',
  NOT_FOUND: '/404',
};

export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
};
