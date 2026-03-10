import React, { useState } from "react";

function App() {
  const [view, setView] = useState("grid");

  return (
    <div>

      <button onClick={() => setView(view === "grid" ? "list" : "grid")}>
        Toggle View
      </button>

      <p>Current View: {view}</p>

    </div>
  );
}

export default App;