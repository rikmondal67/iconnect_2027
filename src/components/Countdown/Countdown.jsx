import { useEffect, useState } from "react";
import "./Countdown.css";

const parts = (target) => {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    done: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

export default function Countdown({ target }) {
  const [time, setTime] = useState(() => parts(target));

  useEffect(() => {
    const id = setInterval(() => setTime(parts(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (time.done) return null;
  const items = [["Days", time.days], ["Hours", time.hours], ["Minutes", time.minutes], ["Seconds", time.seconds]];

  return (
    <div className="countdown" role="timer" aria-label="Time remaining until the conference">
      <span className="countdown__label">Conference begins in</span>
      <ul className="countdown__list">
        {items.map(([label, value]) => (
          <li key={label}>
            <span className="countdown__value">{String(value).padStart(2, "0")}</span>
            <span className="countdown__unit">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
