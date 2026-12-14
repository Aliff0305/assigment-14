import { useEffect, useState } from 'react';

/**
 * Menampilkan jam digital real-time yang diperbarui setiap 1 detik
 * menggunakan useState, useEffect, setInterval, dan cleanup clearInterval.
 */
function LiveClock() {
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const formattedTime = currentTime.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).replaceAll('.', ':');

  const formattedDate = currentTime.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="info-card clock-card" aria-label="Jam digital saat ini">
      <div className="info-card-header">
        <span className="info-label">Waktu Saat Ini</span>
        <span className="live-badge">
          <span className="live-dot" aria-hidden="true" />
          Live
        </span>
      </div>
      <div className="clock-time">{formattedTime} WIB</div>
      <div className="clock-date">{formattedDate}</div>
    </div>
  );
}

export default LiveClock;
