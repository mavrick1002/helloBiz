"use client";

import React from 'react';

interface ThemeSwitchProps {
  checked: boolean;
  onChange: () => void;
}

export default function ThemeSwitch({ checked, onChange }: ThemeSwitchProps) {
  return (
    <label className="switch">
      <input 
        type="checkbox" 
        checked={checked}
        onChange={onChange}
        aria-label="Toggle theme"
      />
      <span className="slider">
        <div className="star star_1"></div>
        <div className="star star_2"></div>
        <div className="star star_3"></div>
        <svg
          className="cloud"
          viewBox="0 0 60 60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#fff"
            d="M42.5,31.58c-0.46-1.12-1.47-1.93-2.67-2.13c-0.41-3.3-3.22-5.87-6.61-5.87c-1.05,0-2.04,0.25-2.92,0.68 c-1.53-2.64-4.41-4.42-7.73-4.42c-4.92,0-8.92,3.99-8.92,8.92c0,0.28,0.03,0.55,0.06,0.82c-2.27,0.78-3.9,2.93-3.9,5.47 c0,3.19,2.59,5.78,5.78,5.78h25.83c2.55,0,4.61-2.07,4.61-4.61C45.03,33.87,43.92,32.24,42.5,31.58z"
          />
        </svg>
      </span>
      
      <style jsx>{`
        .switch {
          font-size: 13px;
          position: relative;
          display: inline-block;
          width: 4em;
          height: 2.2em;
          border-radius: 30px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        .switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #2a2a2a;
          transition: 0.25s;
          border-radius: 30px;
          overflow: hidden;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 1.2em;
          width: 1.2em;
          border-radius: 20px;
          left: 0.5em;
          bottom: 0.5em;
          transition: 0.25s;
          transition-timing-function: cubic-bezier(0.81, -0.04, 0.38, 1.5);
          box-shadow: inset 8px -4px 0px 0px #fff;
        }

        .switch input:checked + .slider {
          background-color: #00a6ff;
        }

        .switch input:checked + .slider:before {
          transform: translateX(1.8em);
          box-shadow: inset 15px -4px 0px 15px #ffcf48;
        }

        .star {
          background-color: #fff;
          border-radius: 50%;
          position: absolute;
          width: 5px;
          transition: all 0.25s;
          height: 5px;
        }

        .star_1 {
          left: 2.5em;
          top: 0.5em;
        }

        .star_2 {
          left: 2.2em;
          top: 1.2em;
        }

        .star_3 {
          left: 3em;
          top: 0.9em;
        }

        .switch input:checked ~ .slider .star {
          opacity: 0;
        }

        .cloud {
          width: 3.5em;
          position: absolute;
          bottom: -1.4em;
          left: -1.1em;
          opacity: 0;
          transition: all 0.25s;
        }

        .switch input:checked ~ .slider .cloud {
          opacity: 1;
        }
      `}</style>
    </label>
  );
}
