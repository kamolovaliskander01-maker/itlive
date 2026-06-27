const q = (question, options, correct) => ({ question, options, correct });

export function generateCourseTests(courseTitle, lessons) {
  return lessons.map((lesson, index) => [
    q(`"${lesson.title}" darsining asosiy mavzusi nima?`, [lesson.title, 'CSS stillari', 'Ma\'lumotlar bazasi', 'Operatsion tizim'], 0),
    q(`${courseTitle} kursida "${lesson.title}" nechanchi dars?`, lessons.map((l, i) => `${i + 1}-dars`), index),
    q(`"${lesson.title}" darsida nima o'rganiladi?`, [lesson.description, 'Faqat dizayn', 'Faqat server', 'Faqat mobil'], 0),
    q(`Darsning davomiyligi qancha?`, [lesson.duration, '10:00', '5:00', '30:00'], 0),
    q(`${courseTitle} kursi qaysi yo'nalishga tegishli?`, ['Frontend/Backend/Mobil', 'Faqat dizayn', 'Faqat o\'yinlar', 'Faqat ma\'lumotlar bazasi'], 0),
    q(`Videoni ko'rgandan keyin nima qilish kerak?`, ['Test topshirish', 'Kursni tark etish', 'Hisobni o\'chirish', 'Hech narsa'], 0),
    q(`"${lesson.title}" darsining tavsifi qanday?`, [lesson.description, 'Faqat HTML', 'Faqat CSS', 'Faqat JS'], 0),
    q(`${courseTitle} kursini o'rganish uchun nima kerak?`, ['Kompyuter va internet', 'Faqat telefon', 'Faqat kitob', 'Maxsus dastur'], 0),
    q(`Darsdagi video qayerda joylashgan?`, ['YouTube', 'Vimeo', 'Local server', 'Google Drive'], 0),
    q(`Testda necha foiz to'plash kerak?`, ['70%', '50%', '90%', '100%'], 0),
    q(`Darsni tugatgandan keyin qayerga o'tish mumkin?`, ['Keyingi darsga', 'Bosh sahifaga', 'Hisobga', 'Sozlamalarga'], 0),
    q(`${courseTitle} kursining maqsadi nima?`, ['Dasturlashni o\'rgatish', 'Faqat o\'yin o\'ynash', 'Faqat rasm chizish', 'Faqat video ko\'rish'], 0),
  ]);
}
