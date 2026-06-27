const KEY = 'itlive-progress';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function markTestPassed(courseId, lessonId) {
  const data = load();
  if (!data[courseId]) data[courseId] = {};
  data[courseId][lessonId] = { passed: true, date: Date.now() };
  save(data);
}

export function isTestPassed(courseId, lessonId) {
  const data = load();
  return Boolean(data[courseId]?.[lessonId]?.passed);
}

export function getPassedCount(courseId, totalLessons) {
  const data = load();
  const course = data[courseId] || {};
  return Object.keys(course).filter((id) => Number(id) <= totalLessons && course[id]?.passed).length;
}

export function getOverallProgress(courseList) {
  let totalPassed = 0;
  let totalLessons = 0;
  const byCourse = courseList.map((course) => {
    const passed = getPassedCount(course.id, course.lessons.length);
    totalPassed += passed;
    totalLessons += course.lessons.length;
    return {
      course,
      passed,
      total: course.lessons.length,
      percent: course.lessons.length ? Math.round((passed / course.lessons.length) * 100) : 0,
    };
  });
  return {
    totalPassed,
    totalLessons,
    percent: totalLessons ? Math.round((totalPassed / totalLessons) * 100) : 0,
    byCourse,
  };
}
