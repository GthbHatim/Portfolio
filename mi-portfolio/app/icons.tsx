export default function Icon({ setWindowOpen, img, name }: { setWindowOpen: (open: boolean) => void; img: string; name: string }) {
return (     
        <div className="icon">
          <button onClick={() => setWindowOpen(true)}>
            <img
              src={img}
              alt=""
            />
          </button>
          <p className="text-sm font-bold">{name}</p>
        </div>
)}