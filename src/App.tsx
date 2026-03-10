import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import SecondaryNav from './components/Navbar/SecondaryNav'
import Footer from './components/Footer/Footer'
import HomePage from './pages/HomePage/HomePage'
import CartPage from './pages/CartPage/CartPage'
import ProductDetailsPage from './pages/ProductDetailsPage/ProductDetailsPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import ScrollToTop from './components/ScrollToTop/ScrollToTop'

export default function App() {
  return (
    <div className="app">
      <ScrollToTop />
      <header className="appHeader">
        <Navbar />
        <SecondaryNav />
      </header>

      <main className="appMain">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}


