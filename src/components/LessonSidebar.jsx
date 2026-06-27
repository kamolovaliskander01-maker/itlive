import { Link } from 'react-router-dom';
import { isTestPassed } from '../utils/progress';

export default function LessonSidebar({ course, currentLessonId }) {
  return (
    <aside className="lesson-sidebar">
      <div className="lesson-sidebar__header">
        <img src={course.image} alt={course.title} className="lesson-sidebar__cover" />
        <Link to="/home" className="lesson-sidebar__back">
          ← Bosh sahifa
        </Link>
        <Link to={`/kurs/${course.id}`} className="lesson-sidebar__back" style={{ marginLeft: 'auto' }}>
          {course.title} →
        </Link>
        <h3 className="lesson-sidebar__title">Darslar ro&apos;yxati</h3>
        <p className="lesson-sidebar__count">{course.lessons.length} ta dars</p>
      </div>
      <ul className="lesson-sidebar__list">
        {course.lessons.map((lesson) => {
          const isActive = lesson.id === currentLessonId;
          const passed = isTestPassed(course.id, lesson.id);
          return (
            <li key={lesson.id} className="lesson-sidebar__row">
              <Link
                to={`/kurs/${course.id}/dars/${lesson.id}`}
                className={`lesson-sidebar__item ${isActive ? 'lesson-sidebar__item--active' : ''} ${passed ? 'lesson-sidebar__item--done' : ''}`}
              >
                <img
                  src={lesson.thumbnail}
                  alt=""
                  className="lesson-sidebar__thumb"
                  loading="lazy"
                />
                <div className="lesson-sidebar__info">
                  <span className="lesson-sidebar__name">
                    <span className="lesson-sidebar__num">{lesson.id}.</span> {lesson.title}
                    {passed && <span className="lesson-sidebar__check"> ✓</span>}
                  </span>
                  <span className="lesson-sidebar__duration">{lesson.duration}</span>
                </div>
              </Link>
              <Link
                to={`/kurs/${course.id}/dars/${lesson.id}/test`}
                className="lesson-sidebar__test-btn"
                title="Test"
              >
                📝
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
