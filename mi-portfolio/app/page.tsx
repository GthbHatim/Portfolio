'use client';
import react, { useState } from "react";
export default function Home() {
  const [windowOpen, setWindowOpen] = useState(true);

  return (
    <div>
      <div className="desktop">
        <div className="icon">
          <button onClick={() => setWindowOpen(true)}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/9711/9711115.png"
              alt=""
            />
          </button>
          <p className="text-sm font-bold">Example.exe</p>
        </div>
        {windowOpen && (<div className="window">
          <div className="title-bar">
            <span className="title">Example.exe</span>
            <button onClick={() => setWindowOpen(false)} className="close-button">X</button>
          </div>
          <div className="content">
            <p>This is a sample window content.</p>
          </div>
        </div>)}
      </div>

      <div className="taskbar">
        <img
          className="max-w-full max-h-8 flex"
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Windows_Logo_%281992-2001%29.svg/1920px-Windows_Logo_%281992-2001%29.svg.png"
          alt=""
        />
      </div>
    </div>
  );
}