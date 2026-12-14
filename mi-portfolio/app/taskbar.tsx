export default function Taskbar({ onClick, img, children }: { onClick: () => void; img: string; children: React.ReactNode }) {
return (   
      <div className="taskbar">
        <div className="taskbar-start">
            <button onClick={onClick}>
                <img
                src={img}
                alt=""
                />
            </button>
            </div>
            {children}
        </div>
)}