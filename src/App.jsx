
import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import CartSummary from './components/order/CartSummary'
import OrderInfo from './components/order/OrderInfo'
import PetAdoptionPage from './components/pets/PetAdoptionPage'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div>
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <CartSummary />
      <OrderInfo />
      <PetAdoptionPage />
      <Footer />
    </div>
  )
}

export default App
