'use client';
import { useState } from "react";
import Window from "./windows";

export default function Home() {
  const [windowOpen, setWindowOpen] = useState(false);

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

        {windowOpen && (
          <Window title="Example Window" onClose={() => setWindowOpen(false)}>
            <div className="p-4">
              <h1 className="text-lg font-bold">Hello, World!</h1>
              <p>This is an example window.</p>
            </div>
          </Window>
        )}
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