import { getVideoThumbnail } from '../utils/images';
import { courseImages } from './images';
import {
  javascriptTopics, typescriptTopics, nodejsTopics, javaTopics,
  cppTopics, csharpTopics, sqlTopics, goTopics,
  kotlinTopics, swiftTopics, rubyTopics, rustTopics,
} from './extraTopics';

const createLessons = (topics) =>
  topics.map((topic, index) => ({
    id: index + 1,
    title: topic.title,
    description: topic.description,
    duration: topic.duration,
    videoId: topic.videoId,
    thumbnail: getVideoThumbnail(topic.videoId),
  }));

const htmlTopics = [
  { title: 'HTML ga kirish', description: 'HTML nima va veb-sahifalar qanday ishlaydi', duration: '14:25', videoId: 'pQN-pnXPaVg' },
  { title: 'Hujjat tuzilmasi', description: 'DOCTYPE, html, head va body teglari', duration: '11:40', videoId: 'UB1O30fR-EE' },
  { title: 'Matn teglari', description: 'h1-h6, p, span, strong, em teglari', duration: '13:15', videoId: 'PlxWf493en4' },
  { title: 'Havolalar va rasmlar', description: 'a va img teglari bilan ishlash', duration: '12:50', videoId: 'G3e-cpL7ofc' },
  { title: 'Ro\'yxatlar', description: 'ul, ol, li va dl teglari', duration: '10:30', videoId: 'y1US0eOjBcA' },
  { title: 'Jadvallar', description: 'table, tr, td, th elementlari', duration: '15:20', videoId: 'wXUhTZpF_HQ' },
  { title: 'Formalar — 1-qism', description: 'form, input, label elementlari', duration: '16:45', videoId: 'fNcJuPIZrWE' },
  { title: 'Formalar — 2-qism', description: 'select, textarea, button turlari', duration: '14:10', videoId: '4q0gYjAVkXU' },
  { title: 'Semantik HTML', description: 'header, nav, main, section, article, footer', duration: '13:55', videoId: 'kGW8Al_cga4' },
  { title: 'Multimedia', description: 'video, audio va iframe elementlari', duration: '12:05', videoId: 'j7hLHvdn0Fs' },
  { title: 'HTML5 yangi elementlar', description: 'figure, details, progress va boshqalar', duration: '11:30', videoId: 'Q13Zg7PjlM4' },
  { title: 'Meta teglar va SEO', description: 'meta, title, Open Graph asoslari', duration: '10:15', videoId: 'xsVTqzratPs' },
];

const cssTopics = [
  { title: 'CSS ga kirish', description: 'Uslublar qanday qo\'llanadi: inline, internal, external', duration: '15:10', videoId: '1Rs2ND1ryYc' },
  { title: 'Selektorlar', description: 'Element, class, id va kombinatsiya selektorlari', duration: '13:40', videoId: 'l1mERNc5N4Q' },
  { title: 'Ranglar va fonlar', description: 'color, background-color, gradient', duration: '12:25', videoId: 'nZOjIqaPNS0' },
  { title: 'Box model', description: 'margin, padding, border va box-sizing', duration: '14:50', videoId: 'rIOx6FU6Vsc' },
  { title: 'Shriftlar va matn', description: 'font-family, font-size, text-align', duration: '11:35', videoId: '1PnVq36NJOo' },
  { title: 'Flexbox asoslari', description: 'display flex, justify-content, align-items', duration: '16:20', videoId: 'JJSoEo8JSnc' },
  { title: 'Flexbox amaliyoti', description: 'Navbar va kartochkalar yaratish', duration: '18:05', videoId: '3YW65K6LcIA' },
  { title: 'CSS Grid', description: 'grid-template-columns va grid-gap', duration: '15:45', videoId: '9zBsdzdE4sQ' },
  { title: 'Pozitsiyalash', description: 'position: relative, absolute, fixed, sticky', duration: '13:10', videoId: 'jx5jmI0UlXU' },
  { title: 'Animatsiyalar', description: 'transition va transform xususiyatlari', duration: '14:30', videoId: 'YszONjKp55g' },
  { title: 'Media so\'rovlar', description: 'Responsive dizayn va breakpointlar', duration: '12:55', videoId: '2aLzDZtnq5E' },
  { title: 'CSS o\'zgaruvchilari', description: 'Custom properties va theming', duration: '10:40', videoId: 'PHy8nz_ka4g' },
];

const reactTopics = [
  { title: 'React ga kirish', description: 'React nima va nima uchun kerak', duration: '17:30', videoId: 'w7ejDZ8SWv8' },
  { title: 'JSX sintaksisi', description: 'JavaScript ichida HTML yozish', duration: '14:15', videoId: '7fPXI_MnBOY' },
  { title: 'Komponentlar', description: 'Funksional komponentlar yaratish', duration: '13:50', videoId: 'Rh3tobg7hEo' },
  { title: 'Props', description: 'Komponentlarga ma\'lumot uzatish', duration: '12:40', videoId: 'IYvDjr1sPCs' },
  { title: 'useState hook', description: 'Komponent holatini boshqarish', duration: '15:25', videoId: 'O6P86uwfdR0' },
  { title: 'useEffect hook', description: 'Yon ta\'sirlar va hayot sikli', duration: '16:10', videoId: '0ZJgIjIuY7U' },
  { title: 'Ro\'yxatlar va kalitlar', description: 'map() bilan ro\'yxat render qilish', duration: '11:55', videoId: 'o2CEU4p0H-4' },
  { title: 'Formalar bilan ishlash', description: 'Controlled komponentlar', duration: '14:35', videoId: '6s0OVHZs40E' },
  { title: 'React Router', description: 'Sahifalar orasida navigatsiya', duration: '18:20', videoId: 'Law7wfdg_ls' },
  { title: 'Context API', description: 'Global holatni boshqarish', duration: '15:50', videoId: '5LrDIWkK_Bc' },
  { title: 'Custom hooklar', description: 'O\'z hooklaringizni yozish', duration: '13:25', videoId: '6ThXsUwLWvc' },
  { title: 'Loyiha: Todo ilova', description: 'React bilan to\'liq ilova yaratish', duration: '22:10', videoId: 'DLX62G4lc44' },
];

const pythonTopics = [
  { title: 'Python ga kirish', description: 'Python o\'rnatish va birinchi dastur', duration: '16:45', videoId: '_uQrJ0TkZlc' },
  { title: 'O\'zgaruvchilar va turlar', description: 'int, float, str, bool turlari', duration: '13:30', videoId: 'khKv-8q7YmY' },
  { title: 'Operatorlar', description: 'Arifmetik, taqqoslash va mantiqiy operatorlar', duration: '11:20', videoId: 'cQT33yu9pY8' },
  { title: 'Shartli operatorlar', description: 'if, elif, else konstruktsiyalari', duration: '12:15', videoId: 'AWek49fK7Zg' },
  { title: 'Tsikllar', description: 'for va while tsikllari', duration: '14:40', videoId: '94BHcbz4sus' },
  { title: 'Funksiyalar', description: 'def, return va parametrlar', duration: '15:55', videoId: '9Os0o3wz2ic' },
  { title: 'Ro\'yxatlar', description: 'list metodlari va list comprehension', duration: '13:10', videoId: 'ohCDWZ4iBHs' },
  { title: 'Lug\'atlar va to\'plamlar', description: 'dict va set ma\'lumot tuzilmalari', duration: '12:50', videoId: 'daefaLgNkw0' },
  { title: 'Fayllar bilan ishlash', description: 'open(), read(), write() funksiyalari', duration: '14:25', videoId: 'Uh2ebFW8OYM' },
  { title: 'Xatoliklarni boshqarish', description: 'try, except, finally bloklari', duration: '11:45', videoId: 'NIWwJbo-9K8' },
  { title: 'Modullar va kutubxonalar', description: 'import, pip va virtual muhit', duration: '13:35', videoId: 'Z1Yd7upQsPQ' },
  { title: 'OOP asoslari', description: 'Klasslar, obyektlar va meros', duration: '17:20', videoId: 'Ej_02ICOIgs' },
];

const phpTopics = [
  { title: 'PHP ga kirish', description: 'PHP server muhiti va birinchi skript', duration: '15:30', videoId: 'OK_JCtrrv-c' },
  { title: 'O\'zgaruvchilar va turlar', description: 'PHP o\'zgaruvchilari va type juggling', duration: '12:45', videoId: 'BUCiSSyIGGU' },
  { title: 'Operatorlar va shartlar', description: 'if/else va switch konstruktsiyalari', duration: '11:50', videoId: 'zZ6vybKjeu4' },
  { title: 'Tsikllar', description: 'for, while, foreach tsikllari', duration: '13:20', videoId: '5QI9SCrsNjg' },
  { title: 'Massivlar', description: 'Indeksli va assotsiativ massivlar', duration: '14:10', videoId: 'KKTXr2Y0dRc' },
  { title: 'Funksiyalar', description: 'O\'z funksiyalaringizni yaratish', duration: '12:35', videoId: '0nrwZpXnTU0' },
  { title: 'Formalar bilan ishlash', description: '$_GET va $_POST olish', duration: '15:40', videoId: 'wUkKCMEYj9M' },
  { title: 'Sessiyalar va cookie', description: 'Foydalanuvchi ma\'lumotlarini saqlash', duration: '13:55', videoId: 'heQbVH7vUo4' },
  { title: 'MySQL bilan ishlash', description: 'PDO orqali ma\'lumotlar bazasi', duration: '18:15', videoId: '5eDH5k5rs-E' },
  { title: 'CRUD operatsiyalari', description: 'Create, Read, Update, Delete', duration: '20:30', videoId: 'rHux0gR3MSA' },
  { title: 'Xavfsizlik asoslari', description: 'SQL injection va XSS himoyasi', duration: '14:50', videoId: '2eebptXfEvw' },
  { title: 'Loyiha: Blog tizimi', description: 'PHP bilan to\'liq loyiha yaratish', duration: '25:10', videoId: 'nZ1DMMsyVyI' },
];

export const courses = [
  {
    id: 'html', category: 'frontend', title: 'HTML', subtitle: 'Veb-sahifalar poydevori',
    description: 'HTML — veb-dasturlashning asosi. Teglar, struktura va semantik elementlarni o\'rganing.',
    icon: '🌐', color: '#e44d26', gradient: 'linear-gradient(135deg, #e44d26 0%, #f16529 100%)',
    level: 'Boshlang\'ich', image: courseImages.html, lessons: createLessons(htmlTopics),
  },
  {
    id: 'css', category: 'frontend', title: 'CSS', subtitle: 'Zamonaviy dizayn',
    description: 'CSS bilan chiroyli va responsive veb-saytlar yarating. Flexbox, Grid va animatsiyalar.',
    icon: '🎨', color: '#264de4', gradient: 'linear-gradient(135deg, #264de4 0%, #2965f1 100%)',
    level: 'Boshlang\'ich', image: courseImages.css, lessons: createLessons(cssTopics),
  },
  {
    id: 'javascript', category: 'frontend', title: 'JavaScript', subtitle: 'Veb dasturlash tili',
    description: 'JavaScript — brauzer va serverda ishlaydigan dinamik til. DOM, eventlar va async.',
    icon: '⚡', color: '#f7df1e', gradient: 'linear-gradient(135deg, #f7df1e 0%, #c9a800 100%)',
    level: 'Boshlang\'ich', image: courseImages.javascript, lessons: createLessons(javascriptTopics),
  },
  {
    id: 'react', category: 'frontend', title: 'React JS', subtitle: 'Zamonaviy frontend',
    description: 'React — eng mashhur JavaScript kutubxonasi. Komponentlar, hooklar va real loyihalar.',
    icon: '⚛️', color: '#61dafb', gradient: 'linear-gradient(135deg, #087ea4 0%, #61dafb 100%)',
    level: 'O\'rta', image: courseImages.react, lessons: createLessons(reactTopics),
  },
  {
    id: 'typescript', category: 'frontend', title: 'TypeScript', subtitle: 'Tipizatsiyalangan JS',
    description: 'TypeScript — JavaScript ning kuchliroq versiyasi. Interfeyslar, generics va xavfsiz kod.',
    icon: '🔷', color: '#3178c6', gradient: 'linear-gradient(135deg, #235a97 0%, #3178c6 100%)',
    level: 'O\'rta', image: courseImages.typescript, lessons: createLessons(typescriptTopics),
  },
  {
    id: 'nodejs', category: 'backend', title: 'Node.js', subtitle: 'Server-side JavaScript',
    description: 'Node.js bilan REST API, Express, MongoDB va real-time ilovalar yarating.',
    icon: '🟢', color: '#68a063', gradient: 'linear-gradient(135deg, #3c873a 0%, #68a063 100%)',
    level: 'O\'rta', image: courseImages.nodejs, lessons: createLessons(nodejsTopics),
  },
  {
    id: 'python', category: 'backend', title: 'Python', subtitle: 'Universal dasturlash tili',
    description: 'Python — AI, veb va avtomatlashtirish uchun eng qulay til. Noldan professionalgacha.',
    icon: '🐍', color: '#3776ab', gradient: 'linear-gradient(135deg, #3776ab 0%, #ffd43b 100%)',
    level: 'Boshlang\'ich', image: courseImages.python, lessons: createLessons(pythonTopics),
  },
  {
    id: 'php', category: 'backend', title: 'PHP', subtitle: 'Server tomoni dasturlash',
    description: 'PHP bilan dinamik veb-saytlar va ma\'lumotlar bazasi bilan ishlashni o\'rganing.',
    icon: '🐘', color: '#777bb4', gradient: 'linear-gradient(135deg, #777bb4 0%, #8892bf 100%)',
    level: 'O\'rta', image: courseImages.php, lessons: createLessons(phpTopics),
  },
  {
    id: 'java', category: 'backend', title: 'Java', subtitle: 'Korporativ dasturlash',
    description: 'Java — Android, korporativ tizimlar va katta loyihalar uchun ishonchli til.',
    icon: '☕', color: '#f89820', gradient: 'linear-gradient(135deg, #f89820 0%, #5382a1 100%)',
    level: 'O\'rta', image: courseImages.java, lessons: createLessons(javaTopics),
  },
  {
    id: 'go', category: 'backend', title: 'Go', subtitle: 'Tez va samarali',
    description: 'Go (Golang) — Google tomonidan yaratilgan. Yuqori samaradorlik va concurrency.',
    icon: '🔵', color: '#00add8', gradient: 'linear-gradient(135deg, #007d9c 0%, #00add8 100%)',
    level: 'O\'rta', image: courseImages.go, lessons: createLessons(goTopics),
  },
  {
    id: 'ruby', category: 'backend', title: 'Ruby', subtitle: 'Elegant veb dasturlash',
    description: 'Ruby va Ruby on Rails — tez va chiroyli veb-ilovalar yaratish uchun.',
    icon: '💎', color: '#cc342d', gradient: 'linear-gradient(135deg, #cc342d 0%, #e9573f 100%)',
    level: 'O\'rta', image: courseImages.ruby, lessons: createLessons(rubyTopics),
  },
  {
    id: 'kotlin', category: 'mobile', title: 'Kotlin', subtitle: 'Android dasturlash',
    description: 'Kotlin — Android rasmiy tili. Zamonaviy, xavfsiz va qisqa sintaksis.',
    icon: '🤖', color: '#7f52ff', gradient: 'linear-gradient(135deg, #7f52ff 0%, #c711e1 100%)',
    level: 'O\'rta', image: courseImages.kotlin, lessons: createLessons(kotlinTopics),
  },
  {
    id: 'swift', category: 'mobile', title: 'Swift', subtitle: 'iOS dasturlash',
    description: 'Swift — Apple ekotizimi uchun. iOS, macOS va SwiftUI bilan ilovalar.',
    icon: '🍎', color: '#fa7343', gradient: 'linear-gradient(135deg, #fa7343 0%, #f05138 100%)',
    level: 'O\'rta', image: courseImages.swift, lessons: createLessons(swiftTopics),
  },
  {
    id: 'sql', category: 'database', title: 'SQL', subtitle: 'Ma\'lumotlar bazasi',
    description: 'SQL — ma\'lumotlarni saqlash va so\'rov qilish. SELECT, JOIN, INDEX va dizayn.',
    icon: '🗄️', color: '#336791', gradient: 'linear-gradient(135deg, #336791 0%, #4a9fd4 100%)',
    level: 'Boshlang\'ich', image: courseImages.sql, lessons: createLessons(sqlTopics),
  },
  {
    id: 'cpp', category: 'systems', title: 'C++', subtitle: 'Tizim dasturlash',
    description: 'C++ — o\'yinlar, operatsion tizimlar va yuqori samaradorlik talab qilinadigan joylar.',
    icon: '⚙️', color: '#00599c', gradient: 'linear-gradient(135deg, #00599c 0%, #004482 100%)',
    level: 'Murakkab', image: courseImages.cpp, lessons: createLessons(cppTopics),
  },
  {
    id: 'csharp', category: 'systems', title: 'C#', subtitle: '.NET ekotizimi',
    description: 'C# — Microsoft ekotizimi. Desktop, o\'yin (Unity) va korporativ ilovalar.',
    icon: '🟣', color: '#68217a', gradient: 'linear-gradient(135deg, #68217a 0%, #9b4f96 100%)',
    level: 'O\'rta', image: courseImages.csharp, lessons: createLessons(csharpTopics),
  },
  {
    id: 'rust', category: 'systems', title: 'Rust', subtitle: 'Xavfsiz tizim dasturlash',
    description: 'Rust — xotira xavfsizligi va tezlik. Ownership, concurrency va zamonaviy tizimlar.',
    icon: '🦀', color: '#dea584', gradient: 'linear-gradient(135deg, #000 0%, #dea584 100%)',
    level: 'Murakkab', image: courseImages.rust, lessons: createLessons(rustTopics),
  },
];

export function getCourseById(id) {
  return courses.find((c) => c.id === id);
}

export function getCoursesByCategory(categoryId) {
  if (categoryId === 'all') return courses;
  return courses.filter((c) => c.category === categoryId);
}

export function getLesson(courseId, lessonId) {
  const course = getCourseById(courseId);
  if (!course) return null;
  const lesson = course.lessons.find((l) => l.id === Number(lessonId));
  if (!lesson) return null;
  return { course, lesson };
}

export function getTotalLessons() {
  return courses.reduce((sum, c) => sum + c.lessons.length, 0);
}
