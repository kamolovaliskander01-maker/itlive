import { Link } from 'react-router-dom';
import { getCategoryById } from '../data/categories';
import { getPassedCount } from '../utils/progress';

export default function CourseCard({ course }) {
  const category = getCategoryById(course.category);
  const passed = getPassedCount(course.id, course.lessons.length);
  const progress = Math.round((passed / course.lessons.length) * 100);

  return (
    <Link to={`/kurs/${course.id}`} className="course-card" style={{ '--course-color': course.color }}>
      <div className="course-card__image-wrap">
        <img src={course.image} alt={course.title} className="course-card__image" loading="lazy" />
        <div className="course-card__overlay" style={{ background: course.gradient }} />
        <span className="course-card__category">{category?.icon} {category?.name}</span>
        <span className="course-card__icon-badge">{course.icon}</span>
      </div>
      <div className="course-card__body">
        <div className="course-card__meta">
          <span className="course-card__level">{course.level}</span>
          <span className="course-card__lessons">{course.lessons.length} dars</span>
        </div>
        <h3 className="course-card__title">{course.title}</h3>
        <p className="course-card__subtitle">{course.subtitle}</p>
        <p className="course-card__desc">{course.description}</p>
        {passed > 0 && (
          <div className="course-card__progress">
            <div className="course-card__progress-bar">
              <div className="course-card__progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <span className="course-card__progress-text">{progress}%</span>
          </div>
        )}
        <span className="course-card__cta">Kursni boshlash →</span>
      </div>
    </Link>
  );
}
