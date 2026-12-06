
import { useState } from "react";

// Size data
const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 }
];

// Flavour data
const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {

  // Four states
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  // Find selected size price
  let sizePrice = 0;

  for (const size of sizes) {
    if (size.id === sizeId) {
      sizePrice = size.price;
    }
  }

  // Calculate total
  let total = sizePrice;

  if (withMessage) {
    total = total + 150;
  }

  if (withCandles) {
    total = total + 100;
  }

  return (
    <div>
      <h1>Cake Builder</h1>

      <h3>Choose Size</h3>

      {sizes.map((size) => (
        <button
          key={size.id}
          className={sizeId === size.id ? "chip on" : "chip"}
          onClick={() => setSizeId(size.id)}
        >
          {size.label}
        </button>
      ))}

      <h3>Choose Flavour</h3>

      {flavours.map((f) => (
        <button
          key={f}
          className={flavour === f ? "chip on" : "chip"}
          onClick={() => setFlavour(f)}
        >
          {f}
        </button>
      ))}

      <h3>Extras</h3>

      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage ? "✓ " : ""}
        Message on cake (+ Rs 150)
      </button>

      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles ? "✓ " : ""}
        Candles (+ Rs 100)
      </button>

      <h2>Total: Rs {total}</h2>

      <p>
        {flavour} cake, {sizes.find((size) => size.id === sizeId).label}.
      </p>

    </div>
  );
}

export default CakeBuilder;