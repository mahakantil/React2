import React from "react";
import { BrowserRouter as Router, Route, Switch, Link } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Header from "./Components/Header";


function App() {
  return (
    <Router>
      <div>
        <h1 style={{ textAlign: "center", backgroundColor: "#f56a33ff", color: "Black", padding: "15px" }}>
          🍴Burrito
        </h1>

        <nav style={{ textAlign: "center", margin: "20px" }}>
          <Link to="/" style={{ margin: "10px" }}>Home</Link>
          <Link to="/about" style={{ margin: "10px" }}>About</Link>
          <Link to="/contact" style={{ margin: "10px" }}>Contact</Link>
        </nav>

        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
        </Switch>
        <Header/>
      </div>
    </Router>
  );
}

export default App;

