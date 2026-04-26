import react from "react";

import "./App.css";

export default function App() {
  return (
    <div className="App">
      <div className="container">
        <h1> Weather App </h1>
        <footer>
          This project was coded by{" "}
          <a href="https://lillmoen.netlify.app/" target="_blank">
            Lill Moen
          </a>{" "}
          and is open-sourced on{" "}
          <a
            href="https://github.com/lilumoen/react-weather-app"
            target="_blank"
          >
            Github
          </a>
        </footer>
      </div>
    </div>
  );
}
