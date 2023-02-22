import "./App.css";
import NavBar from "./Components/Nav_Bar";
import Board from "./Components/Board";
import TildeHeader from "./Components/Tilde_Header";

function App() {
  return (
    <div className='App'>
      <NavBar></NavBar>
      <TildeHeader></TildeHeader>
      <Board></Board>
    </div>
  );
}

export default App;
