import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  // grocery items (for reset later)
  const originalItems = ["Milk", "Bread", "Eggs"];

  // state to store the current list
  const [items, setItems] = useState(originalItems);

  // mark an item as bought by adding a ✓ in front
  function markBought(index) {
    const updatedItems = [...items]; // make a copy

    // only add ✓ if not yet marked
    if (!updatedItems[index].startsWith("✓ ")) {
      updatedItems[index] = "✓ " + updatedItems[index];
    }

    setItems(updatedItems); // update UI
  }

  // reset list back to original names
  function resetList() {
    setItems(originalItems);
  }

  return (
    <div className="container mt-4">

      <h2 className="mb-3">Shopping List</h2>

      {/* display items inside a bootstrap list-group */}
      <ul className="list-group">
        {items.map((item, index) => (
          <li 
            key={index} 
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {item}

            {/* bootstrap button */}
            <button 
              className="btn btn-success btn-sm"
              onClick={() => markBought(index)}
            >
              Bought
            </button>
          </li>
        ))}
      </ul>

      {/* reset button */}
      <button 
        className="btn btn-danger mt-3"
        onClick={resetList}
      >
        Reset
      </button>

    </div>
  );
}

export default App;
