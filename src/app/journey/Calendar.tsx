import { useSyncExternalStore } from "react";
import styles from "./Calendar.module.css";
const subscribe = () => () => {};
export function Calendar() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const now = mounted ? new Date() : null;
  const first = now
    ? new Date(now.getFullYear(), now.getMonth(), 1).getDay()
    : 0;
  const days = now
    ? new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
    : 0;
  return (
    <>
      <div className="hero-right-header">
        {" "}
        <span>Monthly view</span>{" "}
        <span id="miniMonthLabel" style={{ fontWeight: "600" }}>
          {now?.toLocaleString("en-US", { month: "long" })}
        </span>{" "}
      </div>{" "}
      <div
        className={`${styles.grid} mh:grid mh:text-center`}
        id="miniCalendar"
      >
        {now &&
          Array.from("SMTWTFS", (day, i) => (
            <div key={i} className={`${styles.cell} ${styles.day}`}>
              {day}
            </div>
          ))}
        {Array.from({ length: first }, (_, i) => (
          <div key={i} className={styles.cell} />
        ))}
        {Array.from({ length: days }, (_, i) => (
          <div
            key={i}
            className={`${styles.cell} ${styles.date} ${now?.getDate() === i + 1 ? styles.today : ""}`}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </>
  );
}
