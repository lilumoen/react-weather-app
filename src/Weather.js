import React from "react";
import "./Weather.css";

export default function Weather() {
  return (
    <div className="Weather">
      <form>
        <div className="row">
          {" "}
          <div className="col-9">
            <input
              type="Search"
              placeholder="Search for a city"
              className="form-control"
            />
          </div>
          <div className="col-3">
            <input type="submit" value="Search" className="btn btn-primary" />
          </div>
        </div>
      </form>
      <h1>New York</h1>
      <ul>
        <li>Wednesday 07:00</li>
        <li>Mostly cloudy</li>
      </ul>
      <div className="row">
        <div className="col-6"></div>
        <img
          className="weather-icon"
          src="https://www.gstatic.com/weather/conditions/v1/svg/wintry_mix_light.svg"
          alt="Rainy clouds"
        ></img>
        <div className="celsius-degrees"> 6°C</div>
      </div>
      <div className="col-6">
        <ul>
          <li>Precipitation: 15%</li>
          <li>Humidity 72%</li>
          <li>Wind: 13 km/h</li>
        </ul>
      </div>
    </div>
  );
}
