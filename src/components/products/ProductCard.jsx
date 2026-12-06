
import { useState } from "react";
import Badge from "./Badge";

function ProductCard({ name, price, inStock, left, description }) {

  // 1. Quantity state
  const [qty, setQty] = useState(1);

  // 2. Sold out state
  const [soldOut, setSoldOut] = useState(!inStock);

  // 3. Details state
  const [showDetails, setShowDetails] = useState(false);

  // 4. Like state
  const [liked, setLiked] = useState(false);

  return (
    <div className="card">

      {soldOut && <Badge text="Sold out" />}

      <h3>
        {name}{" "}
        <button onClick={() => setLiked(!liked)}>
          {liked ? "♥" : "♡"}
        </button>
      </h3>

      <p className="price">Rs {price}</p>

      {!soldOut && left < 5 && (
        <p className="low-stock">Only {left} left!</p>
      )}

      {!soldOut && (
        <>
          <div>
            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              -
            </button>

            <span> {qty} </span>

            <button onClick={() => setQty(qty + 1)}>
              +
            </button>
          </div>

          <p>Line total: Rs {price * qty}</p>

          <button className="add-btn">Add to box</button>
        </>
      )}

      {soldOut && (
        <button className="unavailable-btn" disabled>
          Unavailable
        </button>
      )}

      <div>
        <button onClick={() => setSoldOut(!soldOut)}>
          {soldOut ? "Back in stock" : "Mark as sold out"}
        </button>
      </div>

      <div>
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Hide details" : "Show details"}
        </button>

        {showDetails && <p>{description}</p>}
      </div>

    </div>
  );
}

export default ProductCard;