import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { getLesson } from '../data/courses';
import { getLessonTest } from '../data/tests';
import { markTestPassed, isTestPassed } from '../utils/progress';
import LessonSidebar from '../components/LessonSidebar';

export default function TestPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const data = getLesson(courseId, lessonId);
  const test = getLessonTest(courseId, Number(lessonId));

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!data || !test) {
    return (
      <div className="container not-found">
        <h2>Test topilmadi</h2>
        <Link to="/home">Bosh sahifaga qaytish</Link>
      </div>
    );
  }

  const { course, lesson } = data;
  const nextLesson = course.lessons.find((l) => l.id === lesson.id + 1);
  const alreadyPassed = isTestPassed(course.id, lesson.id);

  const handleSelect = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const handleSubmit = () => {
    const total = test.questions.length;
    const correct = test.questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / total) * 100);
    setScore(percent);
    setSubmitted(true);
    if (percent >= test.passScore) {
      markTestPassed(course.id, lesson.id);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const allAnswered = test.questions.every((_, i) => answers[i] !== undefined);
  const passed = submitted && score >= test.passScore;

  return (
    <div className="lesson-page">
      <LessonSidebar course={course} currentLessonId={lesson.id} />

      <main className="lesson-content test-page">
        <div className="test-page__header">
          <span className="test-page__badge">📝 Test</span>
          <h1 className="lesson-content__title">
            {lesson.id}. {lesson.title}
          </h1>
          <p className="lesson-content__desc">
            Darsni tugatdingiz! Bilimingizni tekshiring — o&apos;tish uchun kamida {test.passScore}% kerak.
          </p>
          {alreadyPassed && !submitted && (
            <p className="test-page__passed-note">✓ Siz bu testni oldin muvaffaqiyatli topshirgansiz</p>
          )}
        </div>

        <div className="test-questions">
          {test.questions.map((item, qIndex) => (
            <div key={qIndex} className="test-question">
              <h3 className="test-question__title">
                {qIndex + 1}. {item.question}
              </h3>
              <div className="test-question__options">
                {item.options.map((option, oIndex) => {
                  const selected = answers[qIndex] === oIndex;
                  const isCorrect = item.correct === oIndex;
                  let className = 'test-option';
                  if (submitted) {
                    if (isCorrect) className += ' test-option--correct';
                    else if (selected) className += ' test-option--wrong';
                  } else if (selected) {
                    className += ' test-option--selected';
                  }
                  return (
                    <button
                      key={oIndex}
                      type="button"
                      className={className}
                      onClick={() => handleSelect(qIndex, oIndex)}
                      disabled={submitted}
                    >
                      <span className="test-option__letter">{String.fromCharCode(65 + oIndex)}</span>
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!submitted ? (
          <button
            type="button"
            className="test-submit"
            onClick={handleSubmit}
            disabled={!allAnswered}
          >
            Testni topshirish
          </button>
        ) : (
          <div className={`test-result ${passed ? 'test-result--pass' : 'test-result--fail'}`}>
            <div className="test-result__score">{score}%</div>
            <h3>{passed ? 'Tabriklaymiz! Testdan o\'tdingiz 🎉' : 'Yana bir bor urinib ko\'ring'}</h3>
            <p>
              {test.questions.filter((q, i) => answers[i] === q.correct).length} / {test.questions.length} ta to&apos;g&apos;ri javob
            </p>
            <div className="test-result__actions">
              {!passed && (
                <button type="button" className="test-result__btn" onClick={handleRetry}>
                  Qayta topshirish
                </button>
              )}
              <Link to={`/kurs/${course.id}/dars/${lesson.id}`} className="test-result__btn test-result__btn--secondary">
                Darsga qaytish
              </Link>
              {passed && nextLesson ? (
                <Link
                  to={`/kurs/${course.id}/dars/${nextLesson.id}`}
                  className="test-result__btn test-result__btn--primary"
                >
                  Keyingi dars →
                </Link>
              ) : passed ? (
                <Link to={`/kurs/${course.id}`} className="test-result__btn test-result__btn--primary">
                  Kursga qaytish ✓
                </Link>
              ) : null}
            </div>
          </div>
        )}

        <div className="test-page__back">
          <button type="button" className="test-back-link" onClick={() => navigate(-1)}>
            ← Videoga qaytish
          </button>
        </div>
      </main>
    </div>
  );
}
