import './AppHeader.scss';

export function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div>
          <a className="app-header__brand" href="/" aria-label="Itera, pagina inicial">ITERA</a>
          <p className="app-header__subtitle">Your path through adventure</p>
        </div>
        <span className="app-header__module">PATH</span>
      </div>
    </header>
  );
}

