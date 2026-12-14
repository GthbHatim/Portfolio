import { Rnd } from "react-rnd";

export default function Window({
  onClose,
  title,
  icon = "/assets/icon-computer.png",
  children,
}: {
  onClose: () => void;
  title: string;
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <Rnd
      dragHandleClassName="title-bar"
      default={{
        x: 100,
        y: 100,
        width: 400,
        height: 300,
      }}
      bounds="parent"
      minWidth={200}
      minHeight={150}
    >
      <div className="window">
        <div className="title-bar">
          {icon && <img src={icon} alt="" className="title-bar-icon" />}
          <span className="title">{title}</span>
          <div className="stripes" aria-hidden="true" />
          <div className="controls">
            <div className="min-max">
              <button type="button" className="win-btn min" aria-label="Minimize">
                <span className="glyph-min" />
              </button>
              <button type="button" className="win-btn max" aria-label="Maximize">
                <span className="glyph-max" />
              </button>
            </div>

            <button type="button" className="win-btn close" onClick={onClose} aria-label="Close">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
              </svg>
            </button>
          </div>
        </div>
        <div className="content">{children}</div>
      </div>
    </Rnd>
  );
}
