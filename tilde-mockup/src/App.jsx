import "./App.css";
import NavBar from "./Components/Nav_Bar";
import Board from "./Components/Board";
import TildeHeader from "./Components/Tilde_Header";
import { List } from "phosphor-react";

function App() {

  return (
    <div className='App'>
      <List className="Burger-Menu" size={32}></List>
      <NavBar className='Nav-Bar'>
      </NavBar>
      <TildeHeader></TildeHeader>
      <Board></Board>
    </div>
  );
}

export default App;