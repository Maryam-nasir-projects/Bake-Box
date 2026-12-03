
import { useState } from "react";

function WaterTracker() {
  const goal = 8;

  const [glasses, setGlasses] = useState(0);

  const percent = Math.min(100, (glasses / goal) * 100);

  return (
    <div>
      <h1>Water Tracker</h1>

      <h2>
        Glasses today: {glasses} of {goal}
      </h2>

      <p>Total: {glasses * 250} ml</p>

      <button onClick={() => setGlasses(glasses + 1)}>
        Add a glass
      </button>

      <button onClick={() => setGlasses(Math.max(0, glasses - 1))}>
        Remove
      </button>

      <button onClick={() => setGlasses(0)}>
        Reset
      </button>

      <p>
        {glasses < goal
          ? `${goal - glasses} more to go`
          : "Goal reached! Well done."}
      </p>

      <div className="bar">
        <div
          className="fill"
          style={{ width: percent + "%" }}
        ></div>
      </div>
    </div>
  );
}

export default WaterTracker;
