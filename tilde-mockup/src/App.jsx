import "./App.css";
import NavBar from "./Components/Nav_Bar";
import TildeHeader from "./Components/Tilde_Header";
import { List, X } from "phosphor-react";
import Board from "./Pages/Board_Page";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Actions from "./Pages/Actions_Page";
import Review from "./Pages/Review_Performance";
import Profile from "./Pages/Profile_Page";

function App() {
  const [show, toggleMenu] = useState(false);

  return (
    <div className='App'>
      {show ? (
        <div>
          <NavBar className='Nav-Bar'></NavBar>
          <X
            className='Close-Button'
            color='white'
            size={18}
            onClick={() => {
              toggleMenu(!show);
            }}
          ></X>
        </div>
      ) : (
        <List
          className='Burger-Menu'
          onClick={() => {
            toggleMenu(!show);
          }}
          size={32}
        ></List>
      )}
      <Router>
        <TildeHeader></TildeHeader>
        <Routes>
          <Route path='/' element={<Board />} />
          <Route path='/actions' element={<Actions />} />
          <Route path='/review-performance' element={<Review />} />
          <Route path='/profile' element={<Profile />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
