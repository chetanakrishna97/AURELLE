import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import GlobalNavbar from './components/layout/GlobalNavbar';
import Footer from './components/layout/Footer';
import PageWrapper from './components/layout/PageWrapper';
import { ErrorBoundary } from './components/ErrorBoundary';

// Contexts
import { CartProvider } from './context/CartContext';
import { AddressProvider } from './context/AddressContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Pages
import Home from './pages/Home';
import NewIn from './pages/NewIn';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import ChangePassword from './pages/ChangePassword';
import Collections from './pages/Collections';
import CollectionPage from './pages/CollectionPage';
import Wishlist from './pages/Wishlist';
import Sale from './pages/Sale';
import NotFound from './pages/NotFound';
import ProfileLayout from './pages/ProfileLayout';
import ProfileOverview from './pages/ProfileOverview';
import ProfileOrders from './pages/ProfileOrders';
import ProfileAddresses from './pages/ProfileAddresses';
import ProfileSettings from './pages/ProfileSettings';
import ProfileFeedback from './pages/ProfileFeedback';
import OrderConfirmation from './pages/OrderConfirmation';

// Admin Pages
import AdminRoute from './components/admin/AdminRoute';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminProductForm from './pages/admin/AdminProductForm';
import AdminCollections from './pages/admin/AdminCollections';
import AdminCollectionForm from './pages/admin/AdminCollectionForm';
import AdminOrders from './pages/admin/AdminOrders';

function StoreLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <GlobalNavbar />
      <main className="flex-grow">
        <ErrorBoundary>
          <AnimatedRoutes />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/new-in" element={<PageWrapper><NewIn /></PageWrapper>} />
        <Route path="/shop" element={<PageWrapper><Shop /></PageWrapper>} />
        <Route path="/collections" element={<PageWrapper><Collections /></PageWrapper>} />
        <Route path="/collections/:slug" element={<PageWrapper><CollectionPage /></PageWrapper>} />
        <Route path="/product/:id" element={<PageWrapper><ProductDetails /></PageWrapper>} />
        <Route path="/cart" element={<PageWrapper><Cart /></PageWrapper>} />
        <Route path="/wishlist" element={<PageWrapper><Wishlist /></PageWrapper>} />
        <Route path="/sale" element={<PageWrapper><Sale /></PageWrapper>} />
        <Route path="/checkout" element={<PageWrapper><Checkout /></PageWrapper>} />
        <Route path="/order-confirmation/:id" element={<PageWrapper><OrderConfirmation /></PageWrapper>} />
        <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
        <Route path="/register" element={<PageWrapper><Register /></PageWrapper>} />
        <Route path="/change-password" element={<PageWrapper><ChangePassword /></PageWrapper>} />
        <Route path="/profile" element={<PageWrapper><ProfileLayout /></PageWrapper>}>
          <Route index element={<ProfileOverview />} />
          <Route path="orders" element={<ProfileOrders />} />
          <Route path="addresses" element={<ProfileAddresses />} />
          <Route path="settings" element={<ProfileSettings />} />
          <Route path="feedback" element={<ProfileFeedback />} />
        </Route>
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AddressProvider>
          <CartProvider>
            <WishlistProvider>
              <Router>
                <Routes>
                  <Route path="/admin" element={<AdminRoute />}>
                    <Route element={<AdminLayout />}>
                      <Route index element={<AdminDashboard />} />
                      <Route path="products" element={<AdminProducts />} />
                      <Route path="products/new" element={<AdminProductForm />} />
                      <Route path="products/edit/:id" element={<AdminProductForm />} />
                      <Route path="collections" element={<AdminCollections />} />
                      <Route path="collections/new" element={<AdminCollectionForm />} />
                      <Route path="collections/edit/:id" element={<AdminCollectionForm />} />
                      <Route path="orders" element={<AdminOrders />} />
                    </Route>
                  </Route>
                  <Route path="/*" element={<StoreLayout />} />
                </Routes>
              </Router>
            </WishlistProvider>
          </CartProvider>
        </AddressProvider>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
