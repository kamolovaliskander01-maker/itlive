import { Link, useParams } from 'react-router-dom';
import { getLesson } from '../data/courses';
import { isTestPassed } from '../utils/progress';
import LessonSidebar from '../components/LessonSidebar';

export default function LessonPage() {
  const { courseId, lessonId } = useParams();
  const data = getLesson(courseId, lessonId);

  if (!data) {
    return (
      <div className="container not-found">
        <h2>Dars topilmadi</h2>
        <Link to="/home">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const { course, lesson } = data;
  const prevLesson = course.lessons.find((l) => l.id === lesson.id - 1);
  const nextLesson = course.lessons.find((l) => l.id === lesson.id + 1);
  const testPassed = isTestPassed(course.id, lesson.id);

  return (
    <div className="lesson-page">
      <LessonSidebar course={course} currentLessonId={lesson.id} />

      <main className="lesson-content">
        <div className="lesson-content__header">
          <div className="lesson-content__course-row">
            <img src={course.image} alt={course.title} className="lesson-content__course-img" />
            <span className="lesson-content__course" style={{ color: course.color }}>
              {course.title}
            </span>
          </div>
          <h1 className="lesson-content__title">
            {lesson.id}. {lesson.title}
          </h1>
          <p className="lesson-content__desc">{lesson.description}</p>
        </div>

        <div className="video-player">
          <iframe
            src={`https://www.youtube.com/embed/${lesson.videoId}`}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="lesson-finish">
          {testPassed ? (
            <div className="lesson-finish__done">
              <span>✓ Test muvaffaqiyatli topshirildi</span>
              <Link to={`/kurs/${course.id}/dars/${lesson.id}/test`} className="lesson-finish__link">
                Testni qayta ko&apos;rish
              </Link>
            </div>
          ) : (
            <>
              <p className="lesson-finish__text">Videoni ko&apos;rdingizmi? Bilimingizni tekshiring!</p>
              <Link to={`/kurs/${course.id}/dars/${lesson.id}/test`} className="lesson-finish__btn">
                Darsni tugatish va testga o&apos;tish →
              </Link>
            </>
          )}
        </div>

        <div className="lesson-nav">
          {prevLesson ? (
            <Link
              to={`/kurs/${course.id}/dars/${prevLesson.id}`}
              className="lesson-nav__btn lesson-nav__btn--prev"
            >
              <img src={prevLesson.thumbnail} alt="" className="lesson-nav__thumb" />
              <span>← {prevLesson.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextLesson ? (
            <Link
              to={`/kurs/${course.id}/dars/${nextLesson.id}`}
              className="lesson-nav__btn lesson-nav__btn--next"
            >
              <img src={nextLesson.thumbnail} alt="" className="lesson-nav__thumb" />
              <span>{nextLesson.title} →</span>
            </Link>
          ) : (
            <Link to={`/kurs/${course.id}`} className="lesson-nav__btn lesson-nav__btn--next">
              Kursni tugatish ✓
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
