import React from 'react';

export default function Spinner() {
  return (
    <div className="svg-frame">
      {[...Array(5)].map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 344 344"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            '--i': index,
            '--j': index,
          } as React.CSSProperties}
        >
          <circle id={`out${index + 1}`} cx="172" cy="172" r="160" stroke={index % 2 === 0 ? '#00f0ff' : '#ba42ff'} strokeWidth="3" />
          <circle id={`inner${index + 1}`} cx="172" cy="172" r="120" stroke={index % 2 === 0 ? '#ba42ff' : '#00f0ff'} strokeWidth="2" />
          <circle id={`center${index + 1}`} cx="172" cy="172" r="80" stroke="#ff0" strokeWidth="2" />
        </svg>
      ))}
      
      <style jsx>{`
        .svg-frame {
          position: relative;
          width: 400px;
          height: 400px;
          transform-style: preserve-3d;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-left: 370px;
        }

        .svg-frame svg {
          position: absolute;
          transition: 0.5s;
          z-index: calc(1 - (0.2 * var(--j)));
          transform-origin: center;
          width: 400px;
          height: 400px;
          fill: none;
        }

        .svg-frame:hover svg {
          transform: rotate(-80deg) skew(30deg) translateX(calc(45px * var(--i))) translateY(calc(-35px * var(--i)));
        }

        .svg-frame svg circle {
          transition: 0.5s;
          transform-origin: center;
        }

        .svg-frame:hover svg circle {
          transform: rotate(-30deg) translateX(45px) translateY(-3px);
        }

        #out2 {
          animation: rotate16 7s ease-in-out infinite alternate;
          transform-origin: center;
        }

        #out3 {
          animation: rotate16 3s ease-in-out infinite alternate;
          transform-origin: center;
          stroke: #ff0;
        }

        #inner3,
        #inner1 {
          animation: rotate16 4s ease-in-out infinite alternate;
          transform-origin: center;
        }

        #center1 {
          fill: #ff0;
          animation: rotate16 2s ease-in-out infinite alternate;
          transform-origin: center;
        }

        @keyframes rotate16 {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
