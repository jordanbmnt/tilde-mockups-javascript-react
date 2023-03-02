import "./App.css";
import NavBar from "./Components/Nav_Bar";
import TildeHeader from "./Components/Tilde_Header";
import { List } from "phosphor-react";
import Board from "./Pages/Board_Page";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className='App'>
      <List className='Burger-Menu' size={32}></List>
      <NavBar className='Nav-Bar'></NavBar>
      <Router>
        <TildeHeader></TildeHeader>
        <Routes>
          <Route path='/' element={<Board />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
