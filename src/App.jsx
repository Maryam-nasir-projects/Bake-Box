
import ShopHeader from './components/layout/ShopHeader'
import ProductSection from './components/products/ProductSection'
import ReviewSection from './components/reviews/ReviewSection'
import CartSummary from './components/order/CartSummary'
import OrderInfo from './components/order/OrderInfo'
import PetAdoptionPage from './components/pets/PetAdoptionPage'
import Footer from './components/layout/Footer'
import { useState } from "react";
import StarRating from './practice/StarRating'

function App() {
  const [cartIds, setCartIds] = useState([]);
  const [search, setSearch] = useState("");

  function toggleCart(productId) {
    setCartIds((prevCart) =>
      prevCart.includes(productId)
        ? prevCart.filter((id) => id !== productId)
        : [...prevCart, productId]
    );
  }

  return (
    <div className="app">
      <ShopHeader />

      <main>
        <ProductSection
          cartIds={cartIds}
          toggleCart={toggleCart}
          search={search}
          setSearch={setSearch}
        />

        <ReviewSection />
        <StarRating />
        <CartSummary
  cartIds={cartIds}
  toggleCart={toggleCart}
  clearCart={() => setCartIds([])}
/>
        <OrderInfo />
        <PetAdoptionPage />
      </main>

      <Footer />
    </div>
  )
}

export default App
