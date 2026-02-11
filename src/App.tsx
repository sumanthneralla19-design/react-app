import { useEffect, useState } from "react";

const TARGET = 50;

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function App() {
  const [applied, setApplied] = useState<number>(0);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("jobTracker") || "{}");
    

    if (stored.date !== getToday()) {
      localStorage.setItem(
        "jobTracker",
        JSON.stringify({ date: getToday(), applied: 0 })
      );
      setApplied(0);
    } else {
      setApplied(stored.applied || 0);
    }
  }, []);

  const manualAdd = () => {
    const data = JSON.parse(localStorage.getItem("jobTracker") || "{}");
    data.applied = (data.applied || 0) + 1;

    localStorage.setItem("jobTracker", JSON.stringify(data));
    setApplied(data.applied);
  };

  const removeAdd = () => {
    const data = JSON.parse(localStorage.getItem("jobTracker") || "{}");
    data.applied = Math.max((data.applied || 0) - 1, 0);

    localStorage.setItem("jobTracker", JSON.stringify(data));
    setApplied(data.applied);
  };  

  const remaining = Math.max(TARGET - applied, 0);
  const percent = Math.min((applied / TARGET) * 100, 100);

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>
      <p>Date: {getToday()}</p>

      <div className="stats">
        <div>Applied: <strong>{applied}</strong></div>
        <div>Remaining: <strong>{remaining}</strong></div>
        <div>Target: <strong>{TARGET}</strong></div>
      </div>

      <div className="progress">
        <div className="bar" style={{ width: `${percent}%` }} />
      </div>
      <div className="buttons">
        <button onClick={manualAdd}>+1 Applied (Manual)</button>
        <div style={{ width: "10px", margin: "15px" }} />
        <button onClick={removeAdd}>-1 Applied (Manual)</button>
      </div>
    </div>

  );
}
