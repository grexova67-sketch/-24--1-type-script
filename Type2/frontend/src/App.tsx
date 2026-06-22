import React from "react";
import SignCard from "./components/SignCard";
import CheckCard from "./components/CheckCard";
import CreateCard from "./components/CreateCard";
import PetCard from "./components/PetCard";
import ColorsCard from "./components/ColorsCard";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">PersonHub</span>
        </div>
        <nav className="nav">
          <a className="nav-item" href="#sign">01 — sign</a>
          <a className="nav-item" href="#check">02 — check</a>
          <a className="nav-item" href="#create">03 — create</a>
          <a className="nav-item" href="#pet">04 — pet</a>
          <a className="nav-item" href="#colors">05 — colors</a>
        </nav>
        <div className="sidebar-footer">
          <span>OOP TypeScript</span>
          <span>Node.js + React</span>
        </div>
      </aside>

      <main className="main">
        <div className="page-header">
          <h1 className="page-title">Person API</h1>
          <p className="page-sub">5 эндпоинтов · строгая типизация · routes-controllers</p>
        </div>

        <div className="cards" id="sign"><SignCard /></div>
        <div className="cards" id="check"><CheckCard /></div>
        <div className="cards" id="create"><CreateCard /></div>
        <div className="cards" id="pet"><PetCard /></div>
        <div className="cards" id="colors"><ColorsCard /></div>
      </main>
    </div>
  );
};

export default App;
