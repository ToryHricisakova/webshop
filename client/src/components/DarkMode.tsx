import React from 'react';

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
        <input type="checkbox" onChange={switchTheme} />
        <span className="slider round"></span>
      </label>
    </div>
  );
}

