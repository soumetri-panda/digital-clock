import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString()
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="clock-card">
        <h1>🕒 Digital Clock</h1>

        <div className="time">
          {time}
        </div>

        <p>Current Time</p>
      </div>
    </div>
  );
}

export default App;