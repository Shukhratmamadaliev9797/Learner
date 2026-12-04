import type { TestQuestion } from "./html-test";

interface Exercise {
  id: number;
  category: string;
  question: string;
  html: string;
  solution: string;
  expected: Record<string, Record<string, string>>;
}

function codingQuestion({ id, category, question, html, solution, expected }: Exercise): TestQuestion {
  return {
    id,
    type: "kodlash",
    category,
    question,
    options: [],
    correct: 0,
    explanation: "",
    previewHtml: html,
    starterCode: "/* CSS kodingizni shu yerga yozing. */\n",
    solution,
    checkCode: `
      for (const [selector, properties] of Object.entries(${JSON.stringify(expected)})) {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          return { pass: false, message: selector + " elementi topilmadi." };
        }
        for (const element of elements) {
          const style = document.defaultView.getComputedStyle(element);
          for (const [property, value] of Object.entries(properties)) {
            if (style.getPropertyValue(property).trim() !== value) {
              return { pass: false, message: selector + " uchun " + property + " qiymatini tekshiring." };
            }
          }
        }
      }
      return { pass: true, message: "Topshiriq bajarildi." };
    `,
  };
}

const threeItems = `<div class="items">
  <div>Birinchi</div>
  <div>Ikkinchi</div>
  <div>Uchinchi</div>
</div>`;

const exercises: Exercise[] = [
  {
    id: 101,
    category: "Selektorlar",
    question: "«Yangiliklar» sarlavhasini tanlang (<code>.title</code>). Matn rangini <code>#2563eb</code> (ko‘k) qiling.",
    html: `<h2 class="title">Yangiliklar</h2>
<p>Bugungi xabarlar</p>`,
    solution: ".title { color: #2563eb; }",
    expected: { ".title": { color: "rgb(37, 99, 235)" } },
  },
  {
    id: 102,
    category: "Selektorlar",
    question: "«Kirish matni» paragrafini tanlang (<code>#intro</code>). Uning shrift hajmini <code>20px</code> qiling. «Qo‘shimcha ma’lumot» paragrafi <code>16px</code> bo‘lib qolsin.",
    html: `<p id="intro">Kirish matni</p>
<p class="details">Qo‘shimcha ma’lumot</p>`,
    solution: "#intro { font-size: 20px; }",
    expected: { "#intro": { "font-size": "20px" }, ".details": { "font-size": "16px" } },
  },
  {
    id: 103,
    category: "Selektorlar",
    question: "«Bosh sahifa» va «Kurslar» havolalari <code>.menu</code> ichida. Shu ikkita havolaning tagidagi chiziqni olib tashlang. «Yordam» havolasining tagidagi chiziq qolsin.",
    html: `<nav class="menu">
  <a href="#">Bosh sahifa</a>
  <a href="#">Kurslar</a>
</nav>
<p><a class="help" href="#">Yordam</a></p>`,
    solution: ".menu a { text-decoration: none; }",
    expected: { ".menu a": { "text-decoration-line": "none" }, ".help": { "text-decoration-line": "underline" } },
  },
  {
    id: 104,
    category: "Matn",
    question: "«Dars soat 10:00 da boshlanadi» yozuvini tanlang (<code>.notice</code>). Matnni qator o‘rtasiga tekislang va shrift qalinligini <code>700</code> qiling.",
    html: '<p class="notice">Dars soat 10:00 da boshlanadi.</p>',
    solution: ".notice {\n  text-align: center;\n  font-weight: 700;\n}",
    expected: { ".notice": { "text-align": "center", "font-weight": "700" } },
  },
  {
    id: 105,
    category: "Matn",
    question: "Uch qatorli matnni tanlang (<code>.article</code>). Shrift hajmini <code>16px</code>, har bir qatorning balandligini <code>24px</code> qiling.",
    html: '<p class="article">Birinchi qator.<br>Ikkinchi qator.<br>Uchinchi qator.</p>',
    solution: ".article {\n  font-size: 16px;\n  line-height: 24px;\n}",
    expected: { ".article": { "font-size": "16px", "line-height": "24px" } },
  },
  {
    id: 106,
    category: "Rang va fon",
    question: "«Yangi kurs ochildi!» yozuvini tanlang (<code>.banner</code>). Fon rangini <code>#dbeafe</code>, matn rangini <code>#1e3a8a</code> qiling.",
    html: '<p class="banner">Yangi kurs ochildi!</p>',
    solution: ".banner {\n  background-color: #dbeafe;\n  color: #1e3a8a;\n}",
    expected: { ".banner": { "background-color": "rgb(219, 234, 254)", color: "rgb(30, 58, 138)" } },
  },
  {
    id: 107,
    category: "Box Model",
    question: "«Kurs kartasi»ni tanlang (<code>.card</code>). Matn bilan karta chetlari orasida har tomondan <code>16px</code> joy qoldiring. Kartadan tashqarida, yuqori tomondan <code>24px</code> joy qoldiring.",
    html: '<div class="card" style="background: #dbeafe">Kurs kartasi</div>',
    solution: ".card {\n  padding: 16px;\n  margin-top: 24px;\n}",
    expected: { ".card": { "padding-top": "16px", "padding-right": "16px", "padding-bottom": "16px", "padding-left": "16px", "margin-top": "24px" } },
  },
  {
    id: 108,
    category: "Box Model",
    question: "«Kurs kartasi»ni tanlang (<code>.card</code>). Atrofiga <code>2px</code> qalinlikda uzluksiz (<code>solid</code>) ko‘k chegara qo‘ying. Rang uchun <code>#2563eb</code> ishlating. To‘rtta burchakni <code>12px</code> ga yumaloqlang.",
    html: '<div class="card">Kurs kartasi</div>',
    solution: ".card {\n  border: 2px solid #2563eb;\n  border-radius: 12px;\n}",
    expected: { ".card": { "border-width": "2px", "border-style": "solid", "border-color": "rgb(37, 99, 235)", "border-radius": "12px" } },
  },
  {
    id: 109,
    category: "Box Model",
    question: "Qutini tanlang (<code>.box</code>). Har tomonda <code>20px</code> ichki bo‘sh joy qoldiring. Qutining umumiy kengligi ichki bo‘sh joy va chegara bilan birga <code>240px</code> bo‘lsin.",
    html: '<div class="box" style="border: 2px solid #2563eb">240px kenglikdagi quti</div>',
    solution: ".box {\n  width: 240px;\n  padding: 20px;\n  box-sizing: border-box;\n}",
    expected: { ".box": { width: "240px", padding: "20px", "box-sizing": "border-box" } },
  },
  {
    id: 110,
    category: "Display",
    question: "«Holat» yozuvini tanlang (<code>.label</code>). «Holat» va «Tayyor» bir qatorda tursin. «Holat» joylashgan katak kengligini <code>120px</code> qiling. <code>inline-block</code> ishlating.",
    html: '<p><span class="label" style="background: #dbeafe">Holat</span> Tayyor</p>',
    solution: ".label {\n  display: inline-block;\n  width: 120px;\n}",
    expected: { ".label": { display: "inline-block", width: "120px" } },
  },
  {
    id: 111,
    category: "Position",
    question: "«Yangi» belgisini (<code>.badge</code>) kurs kartasining (<code>.card</code>) o‘ng yuqori burchagiga qo‘ying. Belgidan kartaning yuqori va o‘ng chetigacha <code>8px</code> joy qolsin. <code>relative</code> va <code>absolute</code> qiymatlaridan foydalaning.",
    html: `<div class="card" style="width: 240px; height: 90px; background: #dbeafe">
  HTML kursi <span class="badge">Yangi</span>
</div>`,
    solution: ".card { position: relative; }\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}",
    expected: { ".card": { position: "relative" }, ".badge": { position: "absolute", top: "8px", right: "8px" } },
  },
  {
    id: 112,
    category: "Overflow",
    question: "Hafta kunlari ro‘yxati turgan qutini tanlang (<code>.log</code>). Balandligini <code>60px</code> qiling. Qutiga sig‘magan kunlarni vertikal surib ko‘rish uchun <code>overflow-y</code> qiymatini <code>auto</code> qiling.",
    html: '<div class="log" style="border: 1px solid #2563eb">Dushanba<br>Seshanba<br>Chorshanba<br>Payshanba<br>Juma</div>',
    solution: ".log {\n  height: 60px;\n  overflow-y: auto;\n}",
    expected: { ".log": { height: "60px", "overflow-y": "auto" } },
  },
  {
    id: 113,
    category: "Flexbox",
    question: "«Birinchi», «Ikkinchi» va «Uchinchi» yozuvlari <code>.items</code> ichida. Ularni Flexbox yordamida bir qatorda yonma-yon joylashtiring. Yozuvlar orasida <code>16px</code> joy qoldiring.",
    html: threeItems,
    solution: ".items {\n  display: flex;\n  gap: 16px;\n}",
    expected: { ".items": { display: "flex", "flex-direction": "row", "column-gap": "16px" } },
  },
  {
    id: 114,
    category: "Flexbox",
    question: "«Boshlash» tugmasini <code>.panel</code> ning qoq o‘rtasiga qo‘ying. Chap va o‘ng tomonda teng, yuqori va past tomonda ham teng joy qolsin. Flexbox ishlating.",
    html: `<div class="panel" style="height: 120px; background: #dbeafe">
  <button type="button">Boshlash</button>
</div>`,
    solution: ".panel {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
    expected: { ".panel": { display: "flex", "justify-content": "center", "align-items": "center" } },
  },
  {
    id: 115,
    category: "Flexbox",
    question: "«Birinchi», «Ikkinchi» va «Uchinchi» yozuvlarini bitta ustunda, birining ostiga boshqasini joylashtiring. Oralarida <code>10px</code> joy qoldiring. Flexbox’ni <code>.items</code> ga qo‘llang.",
    html: threeItems,
    solution: ".items {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}",
    expected: { ".items": { display: "flex", "flex-direction": "column", "row-gap": "10px" } },
  },
  {
    id: 116,
    category: "CSS Grid",
    question: "<code>.items</code> ichida Grid yordamida ikkita ustun yarating. Birinchi ustun <code>100px</code>, ikkinchisi <code>120px</code> kenglikda bo‘lsin. Ustunlar va qatorlar orasida <code>12px</code> joy qoldiring.",
    html: threeItems,
    solution: ".items {\n  display: grid;\n  grid-template-columns: 100px 120px;\n  gap: 12px;\n}",
    expected: { ".items": { display: "grid", "grid-template-columns": "100px 120px", "column-gap": "12px", "row-gap": "12px" } },
  },
  {
    id: 117,
    category: "CSS Grid",
    question: "<code>.items</code> ichidagi uchta yozuv Grid yordamida bitta qatorda yonma-yon tursin. <code>grid-auto-flow</code> dan foydalaning. Har bir yozuv uchun ustun avtomatik hosil bo‘lsin.",
    html: threeItems,
    solution: ".items {\n  display: grid;\n  grid-auto-flow: column;\n}",
    expected: { ".items": { display: "grid", "grid-auto-flow": "column" } },
  },
  {
    id: 119,
    category: "CSS o‘zgaruvchilari",
    question: "<code>:root</code> ichida <code>--accent</code> nomli CSS o‘zgaruvchisini yarating va unga <code>#2563eb</code> rangini bering. «Bugungi mavzu» yozuvining (<code>.label</code>) matn rangini shu o‘zgaruvchidan oling.",
    html: '<p class="label">Bugungi mavzu: CSS</p>',
    solution: ":root { --accent: #2563eb; }\n.label { color: var(--accent); }",
    expected: { ":root": { "--accent": "#2563eb" }, ".label": { color: "rgb(37, 99, 235)" } },
  },
  {
    id: 120,
    category: "Transition",
    question: "«Kursni ochish» tugmasi (<code>.button</code>) ustiga sichqonchani olib borganda fon rangi asta o‘zgarsin. Fon rangining o‘tish vaqtini <code>200ms</code> qiling.",
    html: `<style>
  .button { background-color: #dbeafe; }
  .button:hover { background-color: #93c5fd; }
</style>
<button class="button" type="button">Kursni ochish</button>`,
    solution: ".button { transition: background-color 200ms; }",
    expected: { ".button": { "transition-property": "background-color", "transition-duration": "0.2s" } },
  },
];

export const cssCodingQuestions = exercises.map(codingQuestion);
