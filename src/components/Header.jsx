import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/home" className="header__logo">
          <img src="/images/logo.png" alt="iT Live" className="header__logo-img" />
        </Link>
        <Link to="/home" className="header__nav-link">🏠 Bosh sahifa</Link>
      </div>
    </header>
  );
}