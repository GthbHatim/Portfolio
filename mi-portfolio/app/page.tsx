'use client';
import { useState } from "react";
import Window from "./windows";
import Icon from "./icons";
import Taskbar from "./taskbar";

export default function Home() {
  const [windowOpen, setWindowOpen] = useState(false);
  const [startOpen, setStartOpen] = useState(false);

  return (
    <div>
      <div className="desktop">
        <div className="wallpaper">
          <img src="/assets/wallpaper.png" alt="Wallpaper" />
        </div>
        <Icon setWindowOpen={setWindowOpen} img="/assets/icon-computer.png" name="About_this_page.exe" />
        {windowOpen && (
          <Window title="Example Window" onClose={() => setWindowOpen(false)} img="/assets/icon-computer.png">
            <div className="p-4">
              <h1 className="text-lg font-bold">Hello, World!</h1>
              <p>This is an example window.</p>
            </div>
          </Window>
        )}
        <Taskbar onClick={() => setStartOpen(prev => !prev)} img="/assets/logo-sandia.png">
          <p>Placeholder text</p>
        </Taskbar>
      </div>
    </div>
  );
}