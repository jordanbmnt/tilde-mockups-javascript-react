import { Atom, List } from "phosphor-react";
export default function TildeHeader() {
  return (
    <header className='App-header'>
      <List className="Burger-Menu" size={32}></List>
      <Atom size={32} />
      <h1>Tilde</h1>
    </header>
  );
}
