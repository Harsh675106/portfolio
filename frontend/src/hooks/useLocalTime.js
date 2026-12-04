import { useEffect, useState } from "react";

const format = (timeZone) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }).format(new Date());

/** Wall-clock time in a given IANA timezone, refreshed every 20 seconds. */
export default function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = window.setInterval(() => setTime(format(timeZone)), 20000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}
