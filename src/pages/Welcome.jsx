import { Link } from 'react-router-dom';

export default function Welcome() {
  return (
    <div className="welcome">
      <div className="welcome__bg">
        <div className="welcome__bg-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <span
              key={i}
              className="welcome__particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                width: `${4 + Math.random() * 8}px`,
                height: `${4 + Math.random() * 8}px`,
              }}
            />
          ))}
        </div>
        <div className="welcome__bg-gradient" />
      </div>

      <div className="welcome__content">
        <div className="welcome__logo-wrap">
          <img src="/images/logo.png" alt="iT Live" className="welcome__logo" />
        </div>

        <h1 className="welcome__title">
          <span className="welcome__greeting">Xush kelibsiz!</span>
          <span className="welcome__subtitle">iT Live platformasiga</span>
        </h1>

        <p className="welcome__desc">
          17 ta til bo'yicha professional dasturlash kurslari.
          Noldan professionalgacha — bepul video darslar va testlar.
        </p>

        <div className="welcome__stats">
          <div className="welcome__stat">
            <span className="welcome__stat-num">17</span>
            <span className="welcome__stat-label">Dasturlash tili</span>
          </div>
          <div className="welcome__stat">
            <span className="welcome__stat-num">200+</span>
            <span className="welcome__stat-label">Video dars</span>
          </div>
          <div className="welcome__stat">
            <span className="welcome__stat-num">5</span>
            <span className="welcome__stat-label">Yo'nalish</span>
          </div>
        </div>

        <Link to="/royxatdan-otish" className="welcome__btn">
          🚀 Kirish
        </Link>

        <p className="welcome__hint">Bepul o'qishni boshlang!</p>
      </div>
    </div>
  );
}