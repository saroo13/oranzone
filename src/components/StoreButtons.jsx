export default function StoreButtons() {
  return (
    <>
      <a href="#" className="store-btn" aria-label="Download on the App Store">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <div><small>Download on the</small><strong>App Store</strong></div>
      </a>
      <a href="#" className="store-btn" aria-label="Get it on Google Play">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M3.18 23.76c.33.18.7.24 1.08.17l12.79-7.38-2.79-2.79-11.08 9.99v.01zM.5 1.88C.19 2.28 0 2.82 0 3.5v17.01c0 .68.19 1.22.51 1.61l.08.08 9.53-9.53v-.22L.58 1.8.5 1.88zM20.49 10.31l-2.72-1.57L14.68 12l3.09 3.09 2.73-1.57c.78-.45.78-1.76-.01-2.21zM4.26.24L17.05 7.62l-2.79 2.79L4.18.41A1.49 1.49 0 014.26.24z" />
        </svg>
        <div><small>Get it on</small><strong>Google Play</strong></div>
      </a>
    </>
  );
}
