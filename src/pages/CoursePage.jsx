import { Link, useParams } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { getPassedCount, isTestPassed } from '../utils/progress';

export default function CoursePage() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);

  if (!course) {
    return (
      <div className="container not-found">
        <h2>Kurs topilmadi</h2>
        <Link to="/home">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const totalDuration = course.lessons.reduce((sum, l) => {
    const [min, sec] = l.duration.split(':').map(Number);
    return sum + min * 60 + sec;
  }, 0);
  const hours = Math.floor(totalDuration / 3600);
  const minutes = Math.floor((totalDuration % 3600) / 60);
  const passedCount = getPassedCount(course.id, course.lessons.length);

  return (
    <main className="course-page">
      <div className="course-hero">
        <img src={course.image} alt={course.title} className="course-hero__bg" />
        <div className="course-hero__overlay" style={{ background: course.gradient }} />
        <div className="container course-hero__inner">
          <Link to="/home" className="course-hero__back">← Barcha kurslar</Link>
          <div className="course-hero__content">
            <img src={course.image} alt={course.title} className="course-hero__thumb" />
            <div>
              <span className="course-hero__level">{course.level}</span>
              <h1 className="course-hero__title">{course.title}</h1>
              <p className="course-hero__subtitle">{course.subtitle}</p>
              <p className="course-hero__desc">{course.description}</p>
              <div className="course-hero__meta">
                <span>{course.lessons.length} dars</span>
                <span>•</span>
                <span>{hours > 0 ? `${hours} soat ` : ''}{minutes} daqiqa</span>
                <span>•</span>
                <span>{passedCount}/{course.lessons.length} test o&apos;tildi</span>
              </div>
              <Link to={`/kurs/${course.id}/dars/1`} className="course-hero__btn">
                Birinchi darsni boshlash
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <h2 className="section-title">Darslar ({course.lessons.length})</h2>
        <div className="lesson-list">
          {course.lessons.map((lesson) => (
            <div key={lesson.id} className="lesson-list__item">
              <Link to={`/kurs/${course.id}/dars/${lesson.id}`} className="lesson-list__main">
                <img
                  src={lesson.thumbnail}
                  alt={lesson.title}
                  className="lesson-list__thumb"
                  loading="lazy"
                />
                <span className="lesson-list__num">{lesson.id}</span>
                <div className="lesson-list__content">
                  <h3 className="lesson-list__title">{lesson.title}</h3>
                  <p className="lesson-list__desc">{lesson.description}</p>
                </div>
                <span className="lesson-list__duration">{lesson.duration}</span>
              </Link>
              {isTestPassed(course.id, lesson.id) ? (
                <span className="lesson-list__test-done">✓</span>
              ) : (
                <Link to={`/kurs/${course.id}/dars/${lesson.id}/test`} className="lesson-list__test">
                  Test
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
