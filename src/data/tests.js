import { getCourseById } from './courses';
import { generateCourseTests } from './testGenerator';

const q = (question, options, correct) => ({ question, options, correct });

const banks = {
  html: [
    [
      q('HTML ning to\'liq nomi nima?', ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'], 0),
      q('HTML qaysi turdagi til?', ['Belgilash (markup) tili', 'Dasturlash tili', 'Ma\'lumotlar bazasi tili', 'Stil tili'], 0),
      q('Veb-sahifa qaysi teg ichida yoziladi?', ['<html>', '<body>', '<head>', '<div>'], 0),
      q('Brauzer HTML faylni nima qiladi?', ['Sahifaga aylantiradi', 'Kompilyatsiya qiladi', 'Shifrlaydi', 'O\'chiradi'], 0),
    ],
    [
      q('DOCTYPE deklaratsiyasi nima uchun kerak?', ['HTML versiyasini ko\'rsatish', 'CSS ulash', 'JavaScript yozish', 'Rasm qo\'yish'], 0),
      q('Meta ma\'lumotlar qayerda bo\'ladi?', ['<head>', '<body>', '<footer>', '<main>'], 0),
      q('Sahifa sarlavhasi qaysi tegda?', ['<title>', '<h1>', '<header>', '<meta>'], 0),
      q('<body> tegi nima uchun ishlatiladi?', ['Ko\'rinadigan kontent', 'Faqat stillar', 'Faqat skriptlar', 'Faqat meta'], 0),
    ],
    [
      q('Eng katta sarlavha tegi qaysi?', ['<h1>', '<h6>', '<head>', '<title>'], 0),
      q('Paragraf uchun qaysi teg?', ['<p>', '<span>', '<div>', '<br>'], 0),
      q('Qalin matn uchun teg?', ['<strong>', '<em>', '<i>', '<u>'], 0),
      q('<br> tegi nima qiladi?', ['Yangi qator', 'Paragraf yaratadi', 'Rasm qo\'yadi', 'Havola yaratadi'], 0),
    ],
    [
      q('Havola yaratish tegi?', ['<a>', '<link>', '<href>', '<url>'], 0),
      q('Rasm qo\'yish tegi?', ['<img>', '<image>', '<pic>', '<src>'], 0),
      q('Havola manzili qaysi atributda?', ['href', 'src', 'alt', 'link'], 0),
      q('Rasm tavsifi uchun atribut?', ['alt', 'title', 'href', 'name'], 0),
    ],
    [
      q('Tartibsiz ro\'yxat tegi?', ['<ul>', '<ol>', '<li>', '<dl>'], 0),
      q('Tartibli ro\'yxat tegi?', ['<ol>', '<ul>', '<list>', '<order>'], 0),
      q('Ro\'yxat elementi tegi?', ['<li>', '<ul>', '<item>', '<list>'], 0),
      q('<dl> nima uchun?', ['Ta\'rif ro\'yxati', 'Jadval', 'Forma', 'Video'], 0),
    ],
    [
      q('Jadval tegi?', ['<table>', '<tab>', '<grid>', '<tr>'], 0),
      q('Jadval qatori tegi?', ['<tr>', '<td>', '<th>', '<row>'], 0),
      q('Jadval katak tegi?', ['<td>', '<tr>', '<th>', '<cell>'], 0),
      q('Sarlavha katak tegi?', ['<th>', '<td>', '<thead>', '<header>'], 0),
    ],
    [
      q('Forma tegi?', ['<form>', '<input>', '<fieldset>', '<submit>'], 0),
      q('Matn kiritish tegi?', ['<input>', '<text>', '<textarea>', '<form>'], 0),
      q('Label nima uchun?', ['Maydon nomi bilan bog\'lash', 'Rasm qo\'yish', 'Video qo\'yish', 'CSS yozish'], 0),
      q('input type="text" nima qiladi?', ['Matn kiritish', 'Faqat raqam', 'Faqat rasm', 'Faqat tugma'], 0),
    ],
    [
      q('Tanlash ro\'yxati tegi?', ['<select>', '<option>', '<list>', '<dropdown>'], 0),
      q('Ko\'p qatorli matn tegi?', ['<textarea>', '<input>', '<text>', '<p>'], 0),
      q('Tugma tegi?', ['<button>', '<submit>', '<click>', '<a>'], 0),
      q('<option> qayerda ishlatiladi?', ['<select> ichida', '<form> ichida', '<div> ichida', '<table> ichida'], 0),
    ],
    [
      q('Semantik navigatsiya tegi?', ['<nav>', '<menu>', '<ul>', '<link>'], 0),
      q('Asosiy kontent tegi?', ['<main>', '<body>', '<div>', '<section>'], 0),
      q('Maqola tegi?', ['<article>', '<section>', '<p>', '<post>'], 0),
      q('Pastki qism tegi?', ['<footer>', '<bottom>', '<end>', '<aside>'], 0),
    ],
    [
      q('Video qo\'yish tegi?', ['<video>', '<movie>', '<media>', '<film>'], 0),
      q('Audio tegi?', ['<audio>', '<sound>', '<music>', '<mp3>'], 0),
      q('Boshqa sahifani joylash tegi?', ['<iframe>', '<frame>', '<embed>', '<page>'], 0),
      q('video tegida ijro boshqaruvi?', ['controls atributi', 'play atributi', 'run atributi', 'show atributi'], 0),
    ],
    [
      q('Rasm va izoh uchun teg?', ['<figure>', '<img>', '<picture>', '<caption>'], 0),
      q('Yig\'iladigan blok tegi?', ['<details>', '<summary>', '<collapse>', '<hidden>'], 0),
      q('Progress ko\'rsatish tegi?', ['<progress>', '<bar>', '<meter>', '<load>'], 0),
      q('<figcaption> nima uchun?', ['Rasm izohi', 'Video izohi', 'Sarlavha', 'Havola'], 0),
    ],
    [
      q('Charset meta tegi nima uchun?', ['Kodlashni belgilash', 'Rang belgilash', 'Video qo\'yish', 'CSS ulash'], 0),
      q('SEO uchun muhim teg?', ['<title> va <meta description>', '<div>', '<span>', '<br>'], 0),
      q('viewport meta nima uchun?', ['Mobil moslash', 'Rang', 'Shrift', 'Video'], 0),
      q('Open Graph qayerda ishlatiladi?', ['Ijtimoiy tarmoqlarda ko\'rinish', 'Jadvalda', 'Formada', 'Ro\'yxatda'], 0),
    ],
  ],
  css: [
    [
      q('CSS ning to\'liq nomi?', ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Syntax', 'Color Style Sheets'], 0),
      q('Tashqi CSS qanday ulashiladi?', ['<link rel="stylesheet">', '<style src="">', '<css>', '<import>'], 0),
      q('Ichki CSS qayerda yoziladi?', ['<style> tegida', '<body> da', '<html> da', '<css> da'], 0),
      q('Inline CSS qayerda?', ['style atributida', 'class da', 'id da', 'link da'], 0),
    ],
    [
      q('Class selektori belgisi?', ['.', '#', '*', '@'], 0),
      q('ID selektori belgisi?', ['#', '.', '*', '>'], 0),
      q('Barcha elementlar selektori?', ['*', '.', '#', 'all'], 0),
      q('div p selektori nima tanlaydi?', ['div ichidagi p', 'Faqat div', 'Faqat p', 'Hech narsa'], 0),
    ],
    [
      q('Matn rangi xususiyati?', ['color', 'background', 'font', 'text'], 0),
      q('Fon rangi?', ['background-color', 'color', 'border-color', 'fill'], 0),
      q('Gradient yaratish?', ['background: linear-gradient()', 'color: gradient()', 'fill: gradient()', 'border: gradient()'], 0),
      q('Rang hex formati?', ['#ffffff', 'rgb white', 'color white', 'white#'], 0),
    ],
    [
      q('Box model qismlari?', ['margin, border, padding, content', 'width, height', 'top, left', 'color, font'], 0),
      q('box-sizing: border-box nima qiladi?', ['Padding va border width ga qo\'shiladi', 'Faqat margin', 'Faqat color', 'Hech narsa'], 0),
      q('Tashqi bo\'shliq?', ['margin', 'padding', 'border', 'gap'], 0),
      q('Ichki bo\'shliq?', ['padding', 'margin', 'border', 'space'], 0),
    ],
    [
      q('Shrift oilasi xususiyati?', ['font-family', 'font-style', 'font-weight', 'text-family'], 0),
      q('Matn hizalash?', ['text-align', 'align-text', 'font-align', 'position'], 0),
      q('Shrift qalinligi?', ['font-weight', 'font-bold', 'text-weight', 'bold'], 0),
      q('Qator balandligi?', ['line-height', 'text-height', 'font-height', 'spacing'], 0),
    ],
    [
      q('Flexbox yoqish?', ['display: flex', 'flex: display', 'position: flex', 'layout: flex'], 0),
      q('Gorizontal markazlash?', ['justify-content: center', 'align-items: center', 'text-align: center', 'margin: center'], 0),
      q('Vertikal markazlash (flex)?', ['align-items: center', 'justify-content: center', 'vertical-align: center', 'top: center'], 0),
      q('flex-direction: column nima qiladi?', ['Vertikal joylash', 'Gorizontal', 'Yashirish', 'Aylanish'], 0),
    ],
    [
      q('Navbar yaratishda eng ko\'p ishlatiladigan?', ['display: flex', 'display: table', 'float: left', 'position: static'], 0),
      q('Kartochkalar orasidagi masofa?', ['gap', 'space', 'margin-only', 'padding-only'], 0),
      q('flex-wrap nima qiladi?', ['Qatorga sig\'masa o\'rash', 'Yashirish', 'Aylanish', 'Rang berish'], 0),
      q('flex: 1 nima degani?', ['Bo\'sh joyni to\'ldirish', 'Yashirish', '1px qilish', 'Rang'], 0),
    ],
    [
      q('Grid yoqish?', ['display: grid', 'display: flex', 'layout: grid', 'grid: true'], 0),
      q('Ustunlar sonini belgilash?', ['grid-template-columns', 'grid-columns', 'columns', 'flex-columns'], 0),
      q('Kataklar orasi masofa?', ['gap / grid-gap', 'margin', 'padding', 'space'], 0),
      q('2 ustunli grid?', ['grid-template-columns: 1fr 1fr', 'columns: 2', 'grid: 2', 'flex: 2'], 0),
    ],
    [
      q('position: relative nima?', ['O\'z joyiga nisbatan', 'Ekranga nisbatan', 'Doim yuqorida', 'Yashirin'], 0),
      q('position: fixed nima?', ['Ekranga bog\'langan', 'Ota elementga', 'Faqat scroll', 'Static'], 0),
      q('position: absolute nima?', ['Eng yaqin positioned ota ga nisbatan', 'Har doim body ga', 'Static', 'Fixed'], 0),
      q('sticky qachon ishlaydi?', ['Scroll qilganda yopishadi', 'Hech qachon', 'Faqat hover', 'Faqat click'], 0),
    ],
    [
      q('Animatsiya uchun birinchi qadam?', ['transition yoki @keyframes', 'animation: none', 'transform: none', 'color: red'], 0),
      q('transform: scale(1.1) nima qiladi?', ['Kattalashtiradi', 'Aylantiradi', 'Silkitadi', 'Yashiradi'], 0),
      q('transition duration?', ['O\'tish vaqti', 'Rang', 'O\'lcham', 'Pozitsiya'], 0),
      q('hover effekti qachon?', ['Sichqoncha ustida', 'Click da', 'Scroll da', 'Load da'], 0),
    ],
    [
      q('Media query nima uchun?', ['Responsive dizayn', 'Rang', 'Video', 'Audio'], 0),
      q('Mobil breakpoint misoli?', ['max-width: 768px', 'min-color: red', 'max-height: color', 'mobile: true'], 0),
      q('@media qayerda yoziladi?', ['CSS faylida', 'HTML da', 'JS da', 'PHP da'], 0),
      q('Mobile-first yondashuv?', ['Kichik ekrandan boshlash', 'Katta ekrandan', 'Faqat desktop', 'Faqat print'], 0),
    ],
    [
      q('CSS o\'zgaruvchisi e\'lon qilish?', ['--nom: qiymat', '$nom: qiymat', '@nom: qiymat', 'var-nom'], 0),
      q('O\'zgaruvchini ishlatish?', ['var(--nom)', 'use(--nom)', 'get(--nom)', '--nom()'], 0),
      q(':root nima?', ['Global o\'zgaruvchilar uchun', 'Faqat body', 'Faqat div', 'Faqat p'], 0),
      q('Theming uchun afzallik?', ['Oson rang almashtirish', 'Tezroq HTML', 'Kamroq teg', 'Video qo\'shish'], 0),
    ],
  ],
  react: [
    [
      q('React nima?', ['JavaScript kutubxonasi', 'Ma\'lumotlar bazasi', 'Operatsion tizim', 'CSS freymvork'], 0),
      q('React kim tomonidan yaratilgan?', ['Facebook (Meta)', 'Google', 'Microsoft', 'Apple'], 0),
      q('React asosan nima uchun?', ['UI yaratish', 'Server boshqarish', 'Ma\'lumotlar bazasi', 'Email yuborish'], 0),
      q('React komponenti nima?', ['Qayta ishlatiladigan UI bloki', 'Faqat CSS fayl', 'Faqat HTML fayl', 'Ma\'lumotlar bazasi'], 0),
    ],
    [
      q('JSX nima?', ['JavaScript + HTML sintaksisi', 'Yangi dasturlash tili', 'CSS kengaytmasi', 'PHP moduli'], 0),
      q('JSX ichida ifoda yozish?', ['{ } qavslar ichida', '( ) ichida', '< > ichida', '[ ] ichida'], 0),
      q('JSX qaysi faylda bo\'ladi?', ['.jsx yoki .tsx', '.html', '.css', '.php'], 0),
      q('JSX class o\'rniga nima ishlatadi?', ['className', 'class', 'css', 'style-class'], 0),
    ],
    [
      q('Funksional komponent qaytaradi?', ['JSX', 'CSS', 'SQL', 'JSON'], 0),
      q('Komponent nomi qanday bo\'lishi kerak?', ['Bosh harf bilan (PascalCase)', 'Kichik harf', 'Raqam bilan', 'Bo\'shliq bilan'], 0),
      q('Komponentni eksport qilish?', ['export default', 'export only', 'module.exports css', 'import default'], 0),
      q('Komponentni ishlatish?', ['<KomponentNom />', 'komponent()', '{Komponent}', 'call Komponent'], 0),
    ],
    [
      q('Props nima?', ['Ota komponentdan ma\'lumot', 'Global state', 'CSS fayl', 'Database'], 0),
      q('Props qanday uzatiladi?', ['<Child name="Ali" />', 'props = Ali', 'give props', 'send props'], 0),
      q('Props komponentda qabul qilish?', ['function Child({ name })', 'get props()', 'this.name', 'read props'], 0),
      q('Props o\'zgartiriladimi?', ['Yo\'q, readonly', 'Ha, har doim', 'Faqat serverda', 'Faqat CSS da'], 0),
    ],
    [
      q('useState nima qaytaradi?', ['[qiymat, o\'zgartiruvchi]', 'faqat qiymat', 'faqat funksiya', 'hech narsa'], 0),
      q('useState import qayerdan?', ['react', 'react-dom', 'react-router', 'vite'], 0),
      q('State o\'zgartirish to\'g\'ri usuli?', ['setCount(5)', 'count = 5', 'state.count = 5', 'change count'], 0),
      q('State o\'zgarganda nima bo\'ladi?', ['Komponent qayta render', 'Sahifa yangilanadi', 'Server o\'chadi', 'CSS o\'chadi'], 0),
    ],
    [
      q('useEffect nima uchun?', ['Yon ta\'sirlar (API, timer)', 'Faqat CSS', 'Faqat HTML', 'Faqat routing'], 0),
      q('useEffect qachon ishlaydi?', ['Render dan keyin', 'Render dan oldin', 'Hech qachon', 'Faqat build da'], 0),
      q('Bo\'sh dependency [] nima degani?', ['Faqat bir marta mount da', 'Har render da', 'Hech qachon', 'Faqat unmount da'], 0),
      q('Cleanup funksiyasi nima uchun?', ['Tozalash (timer, subscription)', 'Rang berish', 'HTML yozish', 'CSS o\'chirish'], 0),
    ],
    [
      q('Ro\'yxat render qilish?', ['map() metodi', 'for loop HTML da', 'while teg', 'list teg'], 0),
      q('key prop nima uchun?', ['React elementni aniqlash', 'Rang berish', 'CSS yozish', 'Video qo\'yish'], 0),
      q('key sifatida nima ishlatilmasligi kerak?', ['index (imkon qadar)', 'unique id', 'stable id', 'item.id'], 0),
      q('map ichida return?', ['JSX element', 'string faqat', 'number faqat', 'null faqat'], 0),
    ],
    [
      q('Controlled input nima?', ['value state bilan bog\'langan', 'value bo\'sh', 'faqat readonly', 'faqat disabled'], 0),
      q('Input o\'zgarishini ushlash?', ['onChange handler', 'onClick faqat', 'onLoad', 'onSubmit faqat'], 0),
      q('Form submit qilish?', ['onSubmit + preventDefault', 'onClick body', 'auto submit', 'refresh page'], 0),
      q('Bir nechta input state?', ['object yoki alohida state', 'faqat bitta', 'faqat CSS', 'faqat props'], 0),
    ],
    [
      q('React Router nima uchun?', ['Sahifalar orasida navigatsiya', 'CSS', 'Database', 'Email'], 0),
      q('Link komponenti?', ['<Link to="/">', '<a href react>', '<route>', '<nav only>'], 0),
      q('Route belgilash?', ['<Route path element>', '<Page>', '<Link>', '<Nav>'], 0),
      q('useParams nima qiladi?', ['URL parametrlarini oladi', 'CSS yuklaydi', 'State yaratadi', 'API chaqiradi'], 0),
    ],
    [
      q('Context API nima uchun?', ['Global state uzatish', 'Faqat CSS', 'Faqat routing', 'Faqat form'], 0),
      q('Context yaratish?', ['createContext()', 'makeContext()', 'new Context()', 'useContext only'], 0),
      q('Context ishlatish hook?', ['useContext()', 'useState()', 'useEffect()', 'useRoute()'], 0),
      q('Provider nima qiladi?', ['Qiymatni bolalarga uzatadi', 'CSS beradi', 'Route yaratadi', 'API chaqiradi'], 0),
    ],
    [
      q('Custom hook nomi?', ['use bilan boshlanadi', 'get bilan', 'make bilan', 'hook bilan tugaydi'], 0),
      q('Custom hook ichida nima bo\'ladi?', ['Boshqa hooklar', 'Faqat HTML', 'Faqat CSS', 'SQL'], 0),
      q('Custom hook afzalligi?', ['Mantiqni qayta ishlatish', 'Tezroq internet', 'Kamroq RAM', 'Avtomatik deploy'], 0),
      q('useFetch misoli nima qiladi?', ['Ma\'lumot olish mantiqini ajratadi', 'CSS yozadi', 'HTML generatsiya', 'PHP chaqiradi'], 0),
    ],
    [
      q('Todo ilovada state?', ['ro\'yxat va input', 'faqat CSS', 'faqat URL', 'faqat cookie'], 0),
      q('Yangi vazifa qo\'shish?', ['setState bilan ro\'yxatga qo\'shish', 'DOM ga yozish', 'alert()', 'reload'], 0),
      q('Vazifani o\'chirish?', ['filter() metodi', 'delete DOM', 'window.close', 'location.href'], 0),
      q('React loyiha build buyrug\'i?', ['npm run build', 'npm start only', 'php build', 'html build'], 0),
    ],
  ],
  python: [
    [
      q('Python qaysi turdagi til?', ['Yuqori darajali til', 'Mashina tili', 'Faqat markup', 'Faqat CSS'], 0),
      q('Python fayl kengaytmasi?', ['.py', '.pt', '.python', '.code'], 0),
      q('print() nima qiladi?', ['Ekranga chiqaradi', 'Fayl o\'chiradi', 'Internet ochadi', 'Rasm chizadi'], 0),
      q('Python interpreter nima?', ['Kodni bajaradigan dastur', 'Brauzer', 'Ma\'lumotlar bazasi', 'Operatsion tizim'], 0),
    ],
    [
      q('Butun son turi?', ['int', 'str', 'float', 'bool'], 0),
      q('Matn turi?', ['str', 'int', 'list', 'dict'], 0),
      q('O\'nlik son turi?', ['float', 'int', 'str', 'bool'], 0),
      q('Mantiqiy turi?', ['bool', 'int', 'str', 'float'], 0),
    ],
    [
      q('Qoldiq operatori?', ['%', '/', '*', '+'], 0),
      q('Taqqoslash: tengmi?', ['==', '=', '===', 'eq'], 0),
      q('Mantiqiy VA?', ['and', '&&', '&', 'plus'], 0),
      q('Mantiqiy YOKI?', ['or', '||', '|', 'xor only'], 0),
    ],
    [
      q('if sharti noto\'g\'ri bo\'lsa?', ['elif/else ishlaydi', 'Dastur o\'chadi', 'Internet uziladi', 'Fayl o\'chadi'], 0),
      q('elif nima?', ['Qo\'shimcha shart', 'Tsikl', 'Funksiya', 'Klass'], 0),
      q('Shart bloki ajratish?', ['Indentatsiya (tab/space)', 'Nuqta-vergul', 'Qavslar {}', 'Hech narsa'], 0),
      q('else qachon ishlaydi?', ['Boshqa shartlar bajarilmasa', 'Har doim', 'Hech qachon', 'Faqat import da'], 0),
    ],
    [
      q('for tsikli nima uchun?', ['Takrorlash', 'Faqat print', 'Faqat import', 'Faqat class'], 0),
      q('while tsikli?', ['Shart to\'g\'ri bo\'lguncha', 'Faqat 1 marta', 'Faqat fayl', 'Faqat list'], 0),
      q('range(5) nima beradi?', ['0 dan 4 gacha', '1 dan 5 gacha', '5 dan 10 gacha', 'Hech narsa'], 0),
      q('break nima qiladi?', ['Tsikldan chiqadi', 'Davom etadi', 'Funksiya yaratadi', 'Import qiladi'], 0),
    ],
    [
      q('Funksiya yaratish?', ['def nom():', 'function nom()', 'fun nom()', 'fn nom()'], 0),
      q('return nima?', ['Qiymat qaytarish', 'Tsikl', 'Import', 'Print'], 0),
      q('Parametr nima?', ['Funksiyaga kiruvchi ma\'lumot', 'Faqat global', 'Faqat class', 'Faqat file'], 0),
      q('Funksiyani chaqirish?', ['nom()', 'call nom', 'run nom', 'exec nom only'], 0),
    ],
    [
      q('Ro\'yxat yaratish?', ['[1, 2, 3]', '{1, 2}', '(1, 2)', '<1, 2>'], 0),
      q('append() nima qiladi?', ['Oxiriga qo\'shadi', 'Boshiga qo\'shadi', 'O\'chiradi', 'Saralaydi'], 0),
      q('len() nima?', ['Uzunlik', 'Summa', 'O\'rtacha', 'Rang'], 0),
      q('List comprehension?', ['Qisqa ro\'yxat yaratish', 'Faqat print', 'Faqat import', 'Faqat class'], 0),
    ],
    [
      q('Lug\'at (dict) yaratish?', ['{"kalit": "qiymat"}', '[kalit: qiymat]', '(kalit, qiymat)', '<dict>'], 0),
      q('Set nima?', ['Takrorlanmas to\'plam', 'Ro\'yxat', 'Matn', 'Fayl'], 0),
      q('dict dan qiymat olish?', ['d["kalit"]', 'd.kalit only always', 'get dict', 'read dict'], 0),
      q('keys() nima qaytaradi?', ['Kalitlar', 'Qiymatlar', 'Indekslar', 'Ranglar'], 0),
    ],
    [
      q('Fayl ochish funksiyasi?', ['open()', 'file()', 'read()', 'load()'], 0),
      q('O\'qish rejimi?', ['"r"', '"w" only', '"x" only', '"z"'], 0),
      q('with open() afzalligi?', ['Avtomatik yopiladi', 'Tezroq internet', 'Rang beradi', 'CSS yozadi'], 0),
      q('write() nima qiladi?', ['Faylga yozadi', 'Fayl o\'qiydi', 'Fayl o\'chiradi', 'Print qiladi'], 0),
    ],
    [
      q('try blok nima uchun?', ['Xatolikni ushlash', 'Tsikl', 'Import', 'Class'], 0),
      q('except nima qiladi?', ['Xatolikni qayta ishlaydi', 'Kodni tezlashtiradi', 'Rang beradi', 'Fayl yaratadi'], 0),
      q('finally qachon ishlaydi?', ['Har doim oxirida', 'Hech qachon', 'Faqat xato bo\'lsa', 'Faqat import'], 0),
      q('ValueError turi?', ['Qiymat xatosi', 'Sintaksis', 'Import', 'Indent'], 0),
    ],
    [
      q('Modul import qilish?', ['import nom', 'include nom', 'require nom', 'using nom'], 0),
      q('pip nima?', ['Paket menejeri', 'Brauzer', 'OS', 'Database'], 0),
      q('virtual muhit nima uchun?', ['Loyiha izolyatsiyasi', 'Tezroq internet', 'Rang', 'Video'], 0),
      q('from math import sqrt?', ['Faqat sqrt import', 'Butun math o\'chadi', 'Hech narsa', 'Faqat print'], 0),
    ],
    [
      q('Klass yaratish?', ['class Nom:', 'def Nom:', 'new Nom()', 'struct Nom'], 0),
      q('self nima?', ['Obyekt o\'zi', 'Global', 'Static', 'Import'], 0),
      q('__init__ nima?', ['Konstruktor', 'Destruktor', 'Import', 'Print'], 0),
      q('Meros (inheritance)?', ['class Child(Parent)', 'class Child: Parent', 'extends Parent', 'copy Parent'], 0),
    ],
  ],
  php: [
    [
      q('PHP qayerda ishlaydi?', ['Serverda', 'Faqat brauzerda', 'Faqat telefonda', 'Faqat printerda'], 0),
      q('PHP fayl kengaytmasi?', ['.php', '.html', '.js', '.py'], 0),
      q('PHP tegi boshlanishi?', ['<?php', '<php>', '<?', '<script php>'], 0),
      q('echo nima qiladi?', ['Chiqaradi', 'O\'qiydi', 'O\'chiradi', 'Import'], 0),
    ],
    [
      q('PHP o\'zgaruvchi belgisi?', ['$', '#', '@', '%'], 0),
      q('Matn birlashtirish?', ['.', '+', '&', '|'], 0),
      q('$_GET nima?', ['URL parametrlari', 'POST ma\'lumot', 'Cookie', 'Session'], 0),
      q('Type juggling nima?', ['Avtomatik tur o\'zgarishi', 'CSS', 'HTML', 'Video'], 0),
    ],
    [
      q('if sintaksisi PHP da?', ['if () {}', 'if []', 'if <>', 'if ;;'], 0),
      q('switch nima uchun?', ['Ko\'p holat tanlash', 'Tsikl', 'Funksiya', 'Klass'], 0),
      q('=== operatori?', ['Qiymat va tur tekshiradi', 'Faqat qiymat', 'Faqat matn', 'Faqat son'], 0),
      q('else if PHP da?', ['elseif yoki else if', 'elif faqat', 'elsif faqat', 'elsewhen'], 0),
    ],
    [
      q('foreach nima uchun?', ['Massiv aylanish', 'Faqat son', 'Faqat matn', 'Faqat fayl'], 0),
      q('while tsikli?', ['Shart to\'g\'ri bo\'lguncha', '1 marta', 'Hech qachon', 'Faqat import'], 0),
      q('for tsikli 3 qismi?', ['init; shart; o\'zgarish', 'faqat shart', 'faqat print', 'faqat echo'], 0),
      q('continue nima?', ['Keyingi iteratsiya', 'Tsikldan chiqish', 'Funksiya', 'Return'], 0),
    ],
    [
      q('Indeksli massiv?', ['$arr = [1, 2]', '$arr = {1,2}', '$arr = (1,2)', '$arr = <1,2>'], 0),
      q('Assotsiativ massiv?', ['kalit => qiymat', 'faqat raqam', 'faqat string index', 'faqat object'], 0),
      q('count() nima?', ['Elementlar soni', 'Summa', 'O\'rtacha', 'Rang'], 0),
      q('array_push()?', ['Oxiriga qo\'shish', 'Boshiga', 'O\'chirish', 'Saralash'], 0),
    ],
    [
      q('Funksiya yaratish PHP da?', ['function nom() {}', 'def nom()', 'fun nom()', 'fn nom()'], 0),
      q('return nima?', ['Qiymat qaytarish', 'Echo', 'Print', 'Include'], 0),
      q('Global o\'zgaruvchi funksiyada?', ['global $x', '$global x', 'use x', 'extern x'], 0),
      q('Default parametr?', ['function f($a = 5)', 'function f(a:5)', 'function f[a=5]', 'function f{a=5}'], 0),
    ],
    [
      q('Form method POST?', ['$_POST', '$_GET', '$_REQUEST only', '$_FORM'], 0),
      q('Forma action nima?', ['Ma\'lumot yuboriladigan URL', 'CSS fayl', 'Rasm', 'Video'], 0),
      q('input name atributi?', ['Serverda kalit nomi', 'Faqat CSS', 'Faqat rang', 'Faqat id'], 0),
      q('isset() nima tekshiradi?', ['O\'zgaruvchi mavjudligi', 'Faqat tur', 'Faqat uzunlik', 'Faqat rang'], 0),
    ],
    [
      q('session_start() nima uchun?', ['Sessiyani boshlash', 'Cookie o\'chirish', 'Fayl yozish', 'Email'], 0),
      q('$_SESSION nima?', ['Sessiya ma\'lumotlari', 'GET', 'POST', 'FILES'], 0),
      q('setcookie() nima?', ['Cookie o\'rnatish', 'Session boshlash', 'DB ulanish', 'Include'], 0),
      q('Sessiya qayerda saqlanadi?', ['Serverda', 'Faqat brauzer CSS da', 'Faqat email', 'Faqat printer'], 0),
    ],
    [
      q('PDO nima?', ['Ma\'lumotlar bazasi interfeysi', 'CSS freymvork', 'JS kutubxona', 'HTML teg'], 0),
      q('SQL injection himoyasi?', ['Prepared statements', 'echo $_GET', 'eval()', 'include $_POST'], 0),
      q('MySQL ulanish PHP da odatda?', ['PDO yoki mysqli', 'Faqat file', 'Faqat cookie', 'Faqat session'], 0),
      q('fetch() nima qiladi?', ['Qatorni oladi', 'Jadval o\'chiradi', 'Server o\'chadi', 'CSS yuklaydi'], 0),
    ],
    [
      q('CRUD dagi C nima?', ['Create (yaratish)', 'Copy', 'Close', 'Color'], 0),
      q('UPDATE nima qiladi?', ['Ma\'lumotni yangilaydi', 'O\'chiradi', 'Faqat o\'qiydi', 'Faqat print'], 0),
      q('DELETE nima?', ['O\'chirish', 'Yaratish', 'O\'qish', 'Import'], 0),
      q('SELECT nima?', ['O\'qish/tanlash', 'Yozish', 'O\'chirish', 'Rename'], 0),
    ],
    [
      q('XSS himoyasi?', ['htmlspecialchars()', 'echo hamma narsa', 'eval()', 'include user file'], 0),
      q('CSRF token nima uchun?', ['Soxta so\'rovlardan himoya', 'Rang', 'Video', 'CSS'], 0),
      q('Parol saqlash?', ['password_hash()', 'plain text', 'md5 only always', 'echo password'], 0),
      q('Fayl yuklash tekshiruvi?', ['MIME va kengaytma', 'Hech narsa', 'Faqat nom', 'Faqat hajm 0'], 0),
    ],
    [
      q('Blog tizimida nima kerak?', ['CRUD + DB + auth', 'Faqat HTML', 'Faqat CSS', 'Faqat emoji'], 0),
      q('Maqola yaratish?', ['INSERT INTO', 'DELETE ALL', 'DROP TABLE', 'ECHO ONLY'], 0),
      q('Foydalanuvchi login?', ['Session yoki JWT', 'Faqat cookie nom', 'Faqat GET', 'Faqat alert'], 0),
      q('PHP loyiha serveri?', ['Apache/Nginx + PHP', 'Faqat Notepad', 'Faqat brauzer', 'Faqat Word'], 0),
    ],
  ],
};

const generatedCache = {};

function getGeneratedBank(courseId) {
  if (!generatedCache[courseId]) {
    const course = getCourseById(courseId);
    if (!course) return null;
    generatedCache[courseId] = generateCourseTests(course.title, course.lessons);
  }
  return generatedCache[courseId];
}

export function getLessonTest(courseId, lessonId) {
  const manual = banks[courseId]?.[lessonId - 1] || [];
  const generated = getGeneratedBank(courseId)?.[lessonId - 1] || [];
  const questions = [...manual, ...generated];
  if (questions.length === 0) return null;
  return { passScore: 70, questions };
}
