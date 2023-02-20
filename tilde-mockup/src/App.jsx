import './App.css';
import Nav from './Components/Nav_Bar';
import { Atom } from "phosphor-react";

function App() {
  return (
    <div className="App">
      <Nav></Nav>
      <header className="App-header">
        <Atom size={32}/>
        <h1>Tilde</h1>
      </header>
    </div>
  );
}

export default App;
