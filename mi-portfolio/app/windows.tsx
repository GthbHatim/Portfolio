import { Rnd } from "react-rnd";

export default function Window({ onClose, title, children }: { onClose: () => void; title: string; children: React.ReactNode }) {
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
        <span className="title">{title}</span>
        <button onClick={onClose} className="close-button">X</button>
        </div>
        <div className="content">
        {children}
        </div>
    </div>
</Rnd>)}