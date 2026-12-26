// A drawn street map for the picture on the home page. Client websites show
// the real Google Map.
function MapDrawing() {
  return (
    <svg
      className="map-drawing"
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="600" height="420" fill="#e9eef0" />
      <path d="M0 300C90 270 150 330 240 322S420 260 600 300V420H0Z" fill="#a9d5e6" />
      <path d="M398 30h132v92H410Z" fill="#c5e3c4" />
      <path d="M60 176h96v70H70Z" fill="#c5e3c4" />
      <g stroke="#ffffff" fill="none" strokeLinecap="round">
        <path strokeWidth="18" d="M-10 140 610 158M206-10 232 330M372-10 392 300" />
        <path strokeWidth="9" d="M-10 60 380 72M40-10 58 300M118 146l12 170M300 0l12 330M476 154l8 130M-10 250 610 234M540-10l14 300" />
      </g>
      <path
        d="M-10 206C120 190 260 214 330 196S520 178 610 196"
        fill="none" stroke="#f6d48a" strokeWidth="13"
      />
      <g fill="#d6dde2">
        <path d="M74 88h30v36H76ZM140 90h44v38h-42ZM246 88h38v44h-36ZM328 90h32v46h-30ZM246 176h42v12h-42ZM412 172h46v10h-46ZM500 174h34v8h-34ZM250 246h44v44h-42ZM326 244h48v40h-46Z" />
      </g>
      <g fill="#7b8a94" fontFamily="Inter, sans-serif" fontSize="12">
        <text x="430" y="82" fill="#4c7a4d">Parade Ground</text>
        <text x="430" y="262">River Road</text>
        <text x="430" y="207" fill="#8b6a1c">Princess Street</text>
      </g>
      <g transform="translate(312 196)">
        <ellipse cy="3" rx="15" ry="5" fill="#0f1a2e" opacity="0.25" />
        <path d="M0 0C-7-17-22-25-22-43a22 22 0 1 1 44 0C22-25 7-17 0 0Z" fill="#d93025" />
        <circle cy="-43" r="8" fill="#ffffff" />
      </g>
    </svg>
  );
}

export default MapDrawing;
