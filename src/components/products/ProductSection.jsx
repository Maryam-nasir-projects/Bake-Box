
import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";

function ProductSection({ cartIds, toggleCart }) {
  return (
    <section className="products-section">
      <h2>Fresh from the oven</h2>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
            description={product.description}
            cartIds={cartIds}
            toggleCart={toggleCart}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;