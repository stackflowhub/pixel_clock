import { useEffect, useState } from "react";
import styles from "./PixelClock.module.css";

export default function PixelClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const format = (num) => String(num).padStart(2, "0");

  return (
    <div className={styles.container}>
      <div className={styles.clock}>
        {format(time.getHours())} : {format(time.getMinutes())} : {format(time.getSeconds())}
      </div>
    </div>
  );
}
