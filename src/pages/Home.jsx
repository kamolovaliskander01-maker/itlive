import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { courses, getTotalLessons } from '../data/courses';
import { categories } from '../data/categories';
import { heroImage } from '../data/images';
import { getOverallProgress } from '../utils/progress';
import CourseCard from '../components/CourseCard';

export default function Home() {
  const [tab, setTab] = useState('kurslar');
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const totalLessons = getTotalLessons();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const matchCat = activeCategory === 'all' || c.category === activeCategory;
      const matchSearch = !q || [c.title, c.subtitle, c.description, c.level]
        .some((s) => s.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const featured = courses.slice(0, 6);

  const { totalPassed, totalLessons: totalL, percent, byCourse } = getOverallProgress(courses);
  const completedCourses = byCourse.filter((c) => c.percent === 100).length;

  return (
    <main>
      <section className="hero">
        <div className="hero__bg">
          <img src={heroImage} alt="" className="hero__bg-img" />
          <div className="hero__bg-overlay" />
        </div>
        <div className="container hero__grid">
          <div className="hero__text">
            <div className="hero__badge">🎓 Professional o'qish platformasi</div>
            <h1 className="hero__title">
              <span className="hero__accent">17 ta til</span> — noldan professionalgacha
            </h1>
            <p className="hero__desc">
              Frontend, Backend, Mobil, Ma'lumotlar bazasi va Tizim dasturlash.
              Har bir kursda 12+ video dars va testlar.
            </p>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-num">{courses.length}</span>
                <span className="hero__stat-label">Kurs</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-num">{totalLessons}+</span>
                <span className="hero__stat-label">Video dars</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-num">5</span>
                <span className="hero__stat-label">Yo'nalish</span>
              </div>
              <div className="hero__stat">
                <span className="hero__stat-num">Bepul</span>
                <span className="hero__stat-label">Narxi</span>
              </div>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__main-img-wrap">
              <img src={heroImage} alt="Dasturlash kurslari" className="hero__image" />
              <div className="hero__image-badge">📹 {totalLessons}+ video dars</div>
            </div>
            <div className="hero__floating hero__floating--scroll">
              {featured.map((c) => (
                <div key={c.id} className="hero__mini-wrap">
                  <img src={c.image} alt={c.title} className="hero__mini-card" />
                  <span className="hero__mini-label">{c.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="tab-bar">
          <button
            className={`tab-bar__btn ${tab === 'natijalar' ? 'tab-bar__btn--active' : ''}`}
            onClick={() => setTab('natijalar')}
          >
            📊 Natijalarim
          </button>
          <button
            className={`tab-bar__btn ${tab === 'kurslar' ? 'tab-bar__btn--active' : ''}`}
            onClick={() => setTab('kurslar')}
          >
            📚 Kurslar
          </button>
        </div>
      </div>

      {tab === 'natijalar' && (
        <section className="progress-section" id="progress">
          <div className="container">
            <div className="progress-overview">
              <div className="progress-card progress-card--main">
                <div className="progress-card__ring" style={{ '--p': percent }}>
                  <span className="progress-card__percent">{percent}%</span>
                </div>
                <div>
                  <h3>Umumiy progress</h3>
                  <p>{totalPassed} / {totalL} dars testdan o'tildi</p>
                </div>
              </div>
              <div className="progress-stats-row">
                <div className="progress-mini-stat">
                  <span className="progress-mini-stat__num">{courses.length}</span>
                  <span>Jami kurs</span>
                </div>
                <div className="progress-mini-stat">
                  <span className="progress-mini-stat__num">{completedCourses}</span>
                  <span>Tugallangan</span>
                </div>
                <div className="progress-mini-stat">
                  <span className="progress-mini-stat__num">{totalPassed}</span>
                  <span>Test o'tildi</span>
                </div>
              </div>
            </div>

            {categories.filter((c) => c.id !== 'all').map((cat) => {
              const catCourses = byCourse.filter((c) => c.course.category === cat.id);
              if (!catCourses.length) return null;
              return (
                <div key={cat.id} className="progress-category">
                  <h3 className="progress-category__title">{cat.icon} {cat.name}</h3>
                  <div className="progress-course-list">
                    {catCourses.map(({ course, passed, total, percent: p }) => (
                      <Link key={course.id} to={`/kurs/${course.id}`} className="progress-course-item">
                        <img src={course.image} alt={course.title} className="progress-course-item__img" />
                        <div className="progress-course-item__info">
                          <h4>{course.icon} {course.title}</h4>
                          <div className="progress-bar">
                            <div className="progress-bar__fill" style={{ width: `${p}%`, background: course.color }} />
                          </div>
                          <span className="progress-course-item__meta">{passed}/{total} dars · {p}%</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {tab === 'kurslar' && (
        <section className="courses-section">
          <div className="container">
            <div className="courses-toolbar">
              <div>
                <h2 className="section-title">Barcha kurslar</h2>
                <p className="section-desc">{filtered.length} ta kurs topildi</p>
              </div>
              <div className="search-box">
                <span className="search-box__icon">🔍</span>
                <input
                  type="search"
                  placeholder="Kurs qidirish... (masalan: Python, React)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-box__input"
                />
              </div>
            </div>

            <div className="category-tabs">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-tab ${activeCategory === cat.id ? 'category-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            {filtered.length > 0 ? (
              <div className="courses-grid">
                {filtered.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="courses-empty">
                <p>Hech qanday kurs topilmadi</p>
                <button type="button" className="courses-empty__btn" onClick={() => { setSearch(''); setActiveCategory('all'); }}>
                  Filtrlarni tozalash
                </button>
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
