
import { useState } from "react";

function PetFeedingBoard() {
  // State 1: Feeding status of pets
  const [fedPets, setFedPets] = useState({
    Coco: true,
    Lisho: true,
    Max: false
  });

  // State 2: Selected pet
  const [selectedPet, setSelectedPet] = useState("");

  // Computed values
  const fedCount = Object.values(fedPets).filter(status => status).length;
  const hungryCount = Object.values(fedPets).filter(status => !status).length;

  // Condition
  const allFed = hungryCount === 0;

  // Event handler 1: Mark pet as fed
  const handleFeed = (petName) => {
    setFedPets({
      ...fedPets,
      [petName]: true
    });
  };

  // Event handler 2: Reset all pets
  const handleReset = () => {
    setFedPets({
      Coco: true,
      Lisho: true,
      Max: false
    });
    setSelectedPet("");
  };

  return (
    <div>
      <h1>Pet Feeding Board 🐾</h1>

      <h2>Feeding Status</h2>

      {Object.entries(fedPets).map(([pet, fed]) => (
        <div key={pet}>
          <h3>
            {pet} — {fed ? "Fed ✓" : "Hungry"}
          </h3>

          <button onClick={() => setSelectedPet(pet)}>
            Select {pet}
          </button>

          <button onClick={() => handleFeed(pet)}>
            Mark as Fed
          </button>
        </div>
      ))}

      <h2>Feed Selected Pet</h2>

      {selectedPet ? (
        <p>Selected Pet: {selectedPet}</p>
      ) : (
        <p>No pet selected yet.</p>
      )}

      <button
        onClick={() => handleFeed(selectedPet)}
        disabled={!selectedPet || fedPets[selectedPet]}
      >
        Feed Selected Pet
      </button>

      <h2>Summary</h2>

      <p>Pets Fed: {fedCount}</p>
      <p>Pets Still Hungry: {hungryCount}</p>

      {allFed ? (
        <h3>All pets have been fed! 🐾</h3>
      ) : (
        <h3>{hungryCount} pet(s) still need feeding.</h3>
      )}

      <button onClick={handleReset}>
        Reset All
      </button>
    </div>
  );
}

export default PetFeedingBoard;