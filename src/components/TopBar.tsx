const NOTION_URL = process.env.NEXT_PUBLIC_NOTION_URL ?? 'https://www.notion.so/Parrilla-Marketing-Jelou';

export default function TopBar() {
  return (
    <header className="topbar">
      <a href="/" className="topbar-brand">
        <span className="brand-name">Jelou Marketing</span>
        <span className="brand-sep">·</span>
        <span className="brand-sub">Solicitudes de contenido</span>
      </a>
      <nav className="topbar-nav">
        <a className="nav-btn active" href="/">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          Nueva solicitud
        </a>
        <a className="nav-btn" href={NOTION_URL} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
          Ver parrilla en Notion
        </a>
      </nav>
    </header>
  );
}
