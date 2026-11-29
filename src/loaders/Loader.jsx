import "./Loader.css";

function Loader({ text = "Loading...", duration = 8 }) {
  const speed = Number.isFinite(duration) && duration > 0 ? duration : 8;
  return (
    <div className="deadline-loader" role="status">
      <div className="deadline-track">
        {/* Программист */}
        <svg className="programmer" viewBox="0 0 75 65" aria-hidden="true">
          <path d="M39 35H74V40H39Z M61 40H70V65H61Z" fill="#c9cbd0" />
          <path d="M53 31L62 12L66 14L58 34H48V31Z" fill="#c9cbd0" />
          <path
            d="M11 30L19 49H35M22 49V64"
            stroke="#c9cbd0"
            strokeWidth="4"
            fill="none"
          />
          <circle cx="34" cy="18" r="6" fill="#17202e" />
          <path
            d="M29 25Q18 30 22 42L36 45L39 62
               M27 30L37 36L47 32"
            fill="none"
            stroke="#17202e"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Полоса загрузки */}
        <div
          className="deadline-progress"
          style={{ animationDuration: `${speed}s` }}
        >
          {/* Смерть с косой */}
          <svg className="reaper" viewBox="0 0 80 70" aria-hidden="true">
            <path
              d="M4 70Q20 61 22 43Q22 31 34 24
                 L22 13L40 9Q54 12 47 26L43 33
                 L52 39L61 28L65 32L53 47
                 L43 43L46 70Z"
              fill="#e51d46"
            />
            <path d="M41 53L70 8" stroke="#b51838" strokeWidth="3" />
            <path d="M69 7Q84 17 77 35Q77 20 65 14Z" fill="#e51d46" />
          </svg>
        </div>
      </div>

      <p className="deadline-text">{text}</p>
    </div>
  );
}

export default Loader;
