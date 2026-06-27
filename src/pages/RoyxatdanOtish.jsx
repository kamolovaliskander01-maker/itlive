import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function RoyxatdanOtish() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Iltimos, ism va emailni kiriting');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Email manzili noto\'g\'ri');
      return;
    }
    localStorage.setItem('itlive_user', JSON.stringify(form));
    navigate('/home');
  };

  return (
    <div className="welcome">
      <div className="welcome__bg">
        <div className="welcome__bg-gradient" />
      </div>

      <div className="welcome__content">
        <div className="welcome__logo-wrap">
          <img src="/images/logo.png" alt="iT Live" className="welcome__logo" />
        </div>

        <h1 className="welcome__title">
          <span className="welcome__greeting">Ro'yxatdan o'tish</span>
          <span className="welcome__subtitle">O'qishni boshlash uchun</span>
        </h1>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="register-form__field">
            <label className="register-form__label">Ismingiz</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="register-form__input"
              placeholder="Ali"
            />
          </div>

          <div className="register-form__field">
            <label className="register-form__label">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="register-form__input"
              placeholder="ali@example.com"
            />
          </div>

          {error && <p className="register-form__error">{error}</p>}

          <button type="submit" className="welcome__btn">
            ✅ Boshlash
          </button>
        </form>

        <Link to="/" className="register-form__back">← Orqaga</Link>
      </div>
    </div>
  );
}