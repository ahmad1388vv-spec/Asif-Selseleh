import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import Orders from './pages/Orders'
import OrderTracking from './pages/OrderTracking'
import Profile from './pages/Profile'
import Auth from './pages/Auth'
import Premium from './pages/Premium'
import Deals from './pages/Deals'
import Careers from './pages/Careers'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import About from './pages/About'
import BecomeSeller from './pages/BecomeSeller'
import RequestProduct from './pages/RequestProduct'
import SellerStore from './pages/SellerStore'
import SellerDashboard from './pages/SellerDashboard'
import Admin from './pages/Admin'
import Affiliate from './pages/Affiliate'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="orders" element={<Orders />} />
        <Route path="order-tracking" element={<OrderTracking />} />
        <Route path="profile" element={<Profile />} />
        <Route path="login" element={<Auth mode="login" />} />
        <Route path="register" element={<Auth mode="register" />} />
        <Route path="premium" element={<Premium />} />
        <Route path="deals" element={<Deals />} />
        <Route path="careers" element={<Careers />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="about" element={<About />} />
        <Route path="become-a-seller" element={<BecomeSeller />} />
        <Route path="request-product" element={<RequestProduct />} />
        <Route path="sellers/:slug" element={<SellerStore />} />
        <Route path="seller" element={<SellerDashboard />} />
        <Route path="admin" element={<Admin />} />
        <Route path="affiliate" element={<Affiliate />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
