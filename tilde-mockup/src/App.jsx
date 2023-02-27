import "./App.css";
import NavBar from "./Components/Nav_Bar";
import Board from "./Components/Board";
import TildeHeader from "./Components/Tilde_Header";
import { useState } from "react";
import { List } from "phosphor-react";

function App() {
  const [menuDisplay, setMenuDisplay ] = useState('flex');

  const handleOnClick = () => {
    setMenuDisplay('none');
  }

  return (
    <div className='App'>
      <List onClick={handleOnClick} className="Burger-Menu" size={32}></List>
      <NavBar sx={{
        display: {menuDisplay}
      }}></NavBar>
      <TildeHeader></TildeHeader>
      <Board></Board>
    </div>
  );
}

export default App;
