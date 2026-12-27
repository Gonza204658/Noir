
export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-inner">

        <span className="announcement-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M1 3h15v13H1zM16 8h4l3 4v4h-7z" />
            <circle cx="5.5" cy="18" r="2.5" />
            <circle cx="18.5" cy="18" r="2.5" />
          </svg>
          Envíos a Barranquilla y Soledad
        </span>

        <span className="announcement-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="8" y="2" width="8" height="4" rx="1" />
            <rect x="5" y="6" width="14" height="16" rx="3" />
          </svg>
          Perfumes de 30 ml
        </span>

        <span className="announcement-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 3h8l10 10-8 8L3 11V3z" />
            <circle cx="7.5" cy="7.5" r="1" />
          </svg>
          Desde $15.000 COP
        </span>

        <span className="announcement-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6z" />
            <path d="m8 12 3 3 5-6" />
          </svg>
          Pago contra entrega y transferencia
        </span>

      </div>
    </div>
  );
}
