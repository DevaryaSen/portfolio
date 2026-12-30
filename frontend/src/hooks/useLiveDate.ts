import { useEffect, useState } from 'react';

export interface LiveDateInfo {
  monthShort: string;
  monthLong: string;
  dayNumber: string;
  weekdayLong: string;
  weekdayShort: string;
  year: string;
}

function readDate(now: Date): LiveDateInfo {
  return {
    monthShort: now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    monthLong: now.toLocaleDateString('en-US', { month: 'long' }),
    dayNumber: String(now.getDate()),
    weekdayLong: now.toLocaleDateString('en-US', { weekday: 'long' }),
    weekdayShort: now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
    year: String(now.getFullYear()),
  };
}

export function useLiveDate(): LiveDateInfo {
  const [info, setInfo] = useState<LiveDateInfo>(() => readDate(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = readDate(new Date());
      setInfo((prev) =>
        prev.dayNumber === next.dayNumber && prev.monthShort === next.monthShort ? prev : next
      );
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return info;
}
