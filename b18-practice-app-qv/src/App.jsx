/*
  INSTRUCTION (step 4 — do this after the PlantList works):
  - Import the PlantList component from "./components/PlantList"
*/

import PlantList from "./components/PlantList";

function App() {
  /*
    INSTRUCTION (step 4):
    - Add a header with the shop's name (Laman Hijau) and a one-line
      description, e.g. inside a <header className="border-bottom pb-3 mb-4">
    - Render <PlantList /> below the header
    - Compare with Figure 1 in the practice sheet
  */

  return (
    <div className="container py-4" style={{ maxWidth: 720 }}>
      {/* Your header and the PlantList component go here */}
      <PlantList/>
    </div>
  );
}

export default App;
