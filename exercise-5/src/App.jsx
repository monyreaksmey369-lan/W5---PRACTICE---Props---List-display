import Person from "./components/Person";
import { DATA_IMFORMATION_PERSON } from "./data";

function App() {
  return (
  <>
    <header>
      <h1>My Items</h1>
    </header>
    <div>
      {DATA_IMFORMATION_PERSON.map((person) => (
        <Person key={person.id} person={person} /> ))}
    </div>
    </>
  
      );
}

export default App;
