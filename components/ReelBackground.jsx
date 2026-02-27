export default function ReelBackground({ className = "", sources = [], poster, overlayClass = "" }) {
  return (
    <div className={`reel-bg ${className}`}>
      <video className="reel-bg-video" autoPlay muted loop playsInline poster={poster}>
        {sources.map((item) => (
          <source key={item.src} src={item.src} type={item.type} />
        ))}
      </video>
      <div className={`reel-bg-overlay ${overlayClass}`} />
    </div>
  );
}
