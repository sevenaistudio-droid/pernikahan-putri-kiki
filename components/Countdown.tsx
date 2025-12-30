
import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<{days:number, hours:number, minutes:number, seconds:number}>({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4 max-w-lg mx-auto">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="bg-betawi-dark border-2 border-betawi-gold p-2 md:p-4 rounded-lg text-center shadow-lg">
          <div className="text-2xl md:text-4xl font-title text-betawi-gold font-bold">{value}</div>
          <div className="text-xs md:text-sm text-betawi-cream uppercase tracking-widest">{label === 'seconds' ? 'Detik' : label === 'minutes' ? 'Menit' : label === 'hours' ? 'Jam' : 'Hari'}</div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
