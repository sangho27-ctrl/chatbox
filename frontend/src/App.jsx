import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { publicRoutes, authRoutes, privateRoutes } from './routes';
import { PrivateRoute, PublicRoute } from './routes/RouteGuard';
import { useAuth } from './hooks/useAuth';
import { useAuthStore } from './store/auth.store';
import ChatWidget from './components/chat/ChatWidget';

function App() {
  const { useMe } = useAuth();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  useMe(); // Fetch user data if token exists

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Public Routes */}
          {publicRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}

          {/* Auth Routes (Guest only) */}
          {authRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<PublicRoute>{route.element}</PublicRoute>}
            />
          ))}

          {/* Private Routes (Logged in only) */}
          {privateRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<PrivateRoute>{route.element}</PrivateRoute>}
            />
          ))}
        </Route>
      </Routes>
      {isAuthenticated && <ChatWidget />}
    </>
  );
}

export default App;
