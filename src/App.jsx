import React from "react";
import Header from "./components/Header";
import About from "./components/About";
import Destinations from "./components/Destinations";
import Goals from "./components/Goals";
import "./styles/app.css";

export default function App() {
  return (
    <div>
      <Header />
      <About />
      <Destinations />
      <Goals />
    </div>
  );
}
