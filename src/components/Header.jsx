import React, { useState, useEffect } from 'react';
import { FiClock, FiFileText, FiDownload } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio';

export default function Header() {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format: Sep 24, 2026 · 09:32 PM
      const datePart = now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      const timePart = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setTimeString(`${datePart} · ${timePart}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToHome = (e) => {
    e.preventDefault();
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full max-w-3xl mx-auto pt-6 pb-2 px-4 flex items-center justify-between gap-4">
      {/* Left side: Brand Logo + Current Date & Time */}
      <div className="flex items-center gap-3 sm:gap-4">
        <a
          href="#home"
          onClick={scrollToHome}
          className="text-xs sm:text-sm font-bold tracking-wider text-neutral-900 hover:text-emerald-600 uppercase transition-colors shrink-0"
        >
          VR<span className="text-emerald-600">.</span>
        </a>

        {/* Live Date & Time Display */}
        {timeString && (
          <div className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-neutral-600 bg-neutral-100 border border-neutral-200 px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>{timeString}</span>
          </div>
        )}
      </div>

      {/* Right side: Resume View & Download Pill */}
      <div className="flex items-center rounded-full border border-neutral-200 bg-neutral-100 hover:border-neutral-300 transition-all p-0.5">
        <a
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="View Resume in new tab"
          className="text-xs sm:text-sm font-medium text-neutral-700 hover:text-neutral-950 px-3 py-1 sm:px-3.5 sm:py-1 rounded-full hover:bg-neutral-200/70 transition-all flex items-center gap-1.5"
        >
          <FiFileText size={13} className="text-emerald-600" />
          <span>Resume</span>
        </a>
        <div className="w-[1px] h-3.5 bg-neutral-300" />
        <a
          href={personalInfo.resumeUrl}
          download="veekshan-rai.pdf"
          title="Download Resume PDF"
          className="text-neutral-600 hover:text-neutral-950 px-2.5 py-1 sm:py-1 rounded-full hover:bg-neutral-200/70 transition-all flex items-center justify-center"
        >
          <FiDownload size={12} className="hover:text-emerald-600 transition-colors" />
        </a>
      </div>
    </header>
  );
}
