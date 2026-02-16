import React, { useEffect, useState } from 'react';

interface CountdownProps {
  expiresAt: string;
}

const Countdown: React.FC<CountdownProps> = ({ expiresAt }) => {
  const [timeLeft, setTimeLeft] = useState('Loading...');
  const [isUrgent, setIsUrgent] = useState(false);

  useEffect(() => {
    const tick = () => {
      if (!expiresAt) {
        setTimeLeft('--:--:--');
        return;
      }

      let dateStr = expiresAt;
      const hasTimezone = /Z$|[+-]\d{2}:?\d{2}$/.test(dateStr);
      if (!hasTimezone) {
        dateStr = dateStr.replace(' ', 'T') + 'Z';
      }

      const targetDate = new Date(dateStr);
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (isNaN(diff) || diff <= 0) {
        setTimeLeft('00h 00m 00s');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(
        `${hours.toString().padStart(2, '0')}h ` +
        `${minutes.toString().padStart(2, '0')}m ` +
        `${seconds.toString().padStart(2, '0')}s`
      );

      setIsUrgent(diff < 10 * 60 * 1000);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  return (
    <div
      className={`font-mono font-bold text-lg flex items-center gap-2 ${
        isUrgent ? 'text-red-500 animate-pulse' : 'text-cyber-primary'
      }`}
    >
      <i className="fa-regular fa-clock"></i>
      {timeLeft}
    </div>
  );
};

export default Countdown;
