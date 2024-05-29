import React from "react";
import sun from "../assets/Sun.svg";
import moon from "../assets/Moon.svg";

export default function DarkMode() {
  function switchTheme(event: React.ChangeEvent<HTMLInputElement>) {
    if (event.target.checked) {
      document.querySelector("body")?.setAttribute("data-theme", "dark");
    } else {
      document.querySelector("body")?.setAttribute("data-theme", "light");
    }
  }

  return (
    <div className="wrapper">
      <label className="switch">
        <input type="checkbox" onChange={switchTheme} id="darkmode-toggle" />
        <span className="slider round">
          <img src={sun} alt="sun" className="sun" />
          <img src={moon} alt="moon" className="moon" />
        </span>
      </label>
    </div>
  );
}
