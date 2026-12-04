import type { TestQuestion } from "./html-test";
import { cssCodingQuestions } from "./css-coding-questions";

export const cssTestQuestions: TestQuestion[] = [
  // ─── NAZARIY — Kirish (1-8) ─────────────────────────────────────────────
  {
    id: 1,
    type: "nazariy",
    category: "Kirish",
    question: "CSS qisqartmasi nimani anglatadi?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets",
      "Computer Style Syntax",
    ],
    correct: 0,
    explanation: "CSS — Cascading Style Sheets. HTML elementlarini vizual jihatdan bezash uchun ishlatiladi.",
  },
  {
    id: 2,
    type: "nazariy",
    category: "Kirish",
    question: "CSS ni HTML ga ulashning qaysi usuli eng yaxshi amaliyot hisoblanadi?",
    options: [
      "Inline style atributi orqali",
      "&lt;style&gt; tegi ichida",
      "Tashqi .css fayl &lt;link&gt; tegi bilan",
      "JavaScript orqali",
    ],
    correct: 2,
    explanation: "Tashqi CSS fayli — kod ajratish, keshlanish va qayta foydalanish imkonini beradi. Eng yaxshi amaliyot hisoblanadi.",
  },
  {
    id: 3,
    type: "nazariy",
    category: "Kirish",
    question: "CSS qoidasining to'g'ri tuzilishi qaysi?",
    options: [
      "selector { property: value; }",
      "selector [ property = value ]",
      "selector ( property: value )",
      "selector | property: value |",
    ],
    correct: 0,
    explanation: "CSS qoidasi: selektor, so'ng jingalak qavslar ichida xususiyat va qiymat. Masalan: p { color: red; }",
  },
  {
    id: 6,
    type: "nazariy",
    category: "Kirish",
    question: "CSS komentariyasi qanday yoziladi?",
    options: [
      "// bu komment",
      "# bu komment",
      "/* bu komment */",
      "&lt;!-- bu komment --&gt;",
    ],
    correct: 2,
    explanation: "CSS kommentariyasi /* va */ orasiga yoziladi. HTML kommentariyasidan (&lt;!-- --&gt;) farqli.",
  },
  {
    id: 7,
    type: "nazariy",
    category: "Kirish",
    question: "!important deklaratsiyasi nima qiladi?",
    options: [
      "Stilni o'chiradi",
      "Xatolikni ko'rsatadi",
      "O'sha qoidani barcha boshqa qoidalardan ustun qo'yadi",
      "Fayl yuklashni tezlashtiradi",
    ],
    correct: 2,
    explanation: "!important — spetsifikligi qanday bo'lishidan qat'i nazar, o'sha deklaratsiyani ustunlik qildiradi. Faqat zarur hollarda ishlatish tavsiya etiladi.",
  },

  // ─── AMALIY — Selektorlar (9-18) ────────────────────────────────────────
  {
    id: 9,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu selektor qaysi elementlarni tanlaydi?",
    code: `p.warning { color: red; }`,
    options: [
      "Barcha &lt;p&gt; va barcha .warning elementlar",
      "Faqat warning klassiga ega &lt;p&gt; elementlar",
      ".warning ichidagi &lt;p&gt; elementlar",
      "&lt;p&gt; ichidagi .warning elementlar",
    ],
    correct: 1,
    explanation: "p.warning — bo'sh joyisiz yozilgan selektor: 'warning' klassiga ega bo'lgan &lt;p&gt; elementlarni tanlaydi.",
  },
  {
    id: 10,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu selektor qaysi elementlarni tanlaydi?",
    code: `div > p { margin: 0; }`,
    options: [
      "div ichidagi barcha &lt;p&gt; (istalgan chuqurlikda)",
      "Faqat div ning to'g'ridan-to'g'ri farzand &lt;p&gt; lari",
      "&lt;p&gt; dan keyin kelgan div lar",
      "div va &lt;p&gt; ni bir vaqtda tanlaydi",
    ],
    correct: 1,
    explanation: "> — to'g'ridan-to'g'ri farzand (direct child) selektor. Faqat bir daraja pastdagi &lt;p&gt; larni tanlaydi, chuqurroqdagilarni emas.",
  },
  {
    id: 11,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu CSS qaysi elementga ta'sir qiladi?",
    code: `input[type="email"] { border: 2px solid blue; }`,
    options: [
      "Barcha input lar",
      "Faqat type='email' atributiga ega input lar",
      "Barcha &lt;email&gt; teglari",
      "Faqat .email klassi bor elementlar",
    ],
    correct: 1,
    explanation: "Atribut selektor [type='email'] — aniq atribut qiymatiga ega elementlarni tanlaydi.",
  },
  {
    id: 12,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu selektor nimani tanlaydi?",
    code: `h2 + p { font-size: 18px; }`,
    options: [
      "&lt;h2&gt; ichidagi &lt;p&gt;",
      "&lt;h2&gt; dan oldin kelgan &lt;p&gt;",
      "&lt;h2&gt; dan keyingi barcha &lt;p&gt;",
      "&lt;h2&gt; dan to'g'ridan-to'g'ri keyin kelgan birinchi &lt;p&gt;",
    ],
    correct: 3,
    explanation: "+ — adjacent sibling (qo'shni aka-uka) selektor. Faqat darhol keyingi bitta aka-ukani tanlaydi.",
  },



  {
    id: 16,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu selektor qanday ishlaydi?",
    code: `div ~ p { color: gray; }`,
    options: [
      "div ichidagi &lt;p&gt; lar",
      "div dan oldingi &lt;p&gt; lar",
      "div bilan bir darajada, undan keyingi barcha &lt;p&gt; lar",
      "Faqat div dan keyin darhol kelgan &lt;p&gt;",
    ],
    correct: 2,
    explanation: "~ — general sibling selektor. div bilan bir ota elementi ostida, div dan keyingi barcha &lt;p&gt; aka-ukalarni tanlaydi.",
  },
  {
    id: 17,
    type: "nazariy",
    category: "Selektorlar",
    question: "Spetsifikligi eng yuqori selektor qaysi?",
    options: [
      "p.class",
      "#id",
      "div p span",
      "*",
    ],
    correct: 1,
    explanation: "#id — spetsifikligi 0,1,0,0. Bu p.class (0,0,1,1) va div p span (0,0,0,3) dan yuqori. * — eng past (0,0,0,0).",
  },
  {
    id: 18,
    type: "amaliy",
    category: "Selektorlar",
    question: "Bu kod natijasi qanday bo'ladi?",
    code: `p { color: blue; }
p { color: red; }`,
    options: [
      "Matn ko'k bo'ladi",
      "Matn qizil bo'ladi",
      "Ikki rang aralashadi",
      "Xato chiqadi",
    ],
    correct: 1,
    explanation: "Kaskad qoidasiga ko'ra, teng spetsifiklikda keyingi qoida ustunlik qiladi. Qizil rang o'chiradi.",
  },

  // ─── AMALIY — Box Model (19-26) ──────────────────────────────────────────
  {
    id: 19,
    type: "nazariy",
    category: "Box Model",
    question: "CSS Box Model to'rtta qatlami qaysilar?",
    options: [
      "content, padding, border, margin",
      "width, height, border, shadow",
      "inner, outer, frame, space",
      "core, layer, outline, gap",
    ],
    correct: 0,
    explanation: "Box Model: content (kontent), padding (ichki bo'shliq), border (chegara), margin (tashqi bo'shliq). Shu tartibda ichkaridan tashqariga.",
  },
  {
    id: 20,
    type: "amaliy",
    category: "Box Model",
    question: "Bu elementning umumiy kengligi qancha px?",
    code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
    options: [
      "200px",
      "250px",
      "270px",
      "230px",
    ],
    correct: 1,
    explanation: "Default box-sizing: content-box. Umumiy kenglik = width + padding×2 + border×2 = 200 + 40 + 10 = 250px. Margin hisob-kitobga kirmaydi.",
  },
  {
    id: 21,
    type: "amaliy",
    category: "Box Model",
    question: "box-sizing: border-box ishlatilsa, bu elementning umumiy kengligi qancha?",
    code: `.box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}`,
    options: [
      "250px",
      "200px",
      "230px",
      "150px",
    ],
    correct: 1,
    explanation: "border-box: padding va border width ichiga kiritiladi. Umumiy kenglik aynan width ga teng = 200px.",
  },
  {
    id: 22,
    type: "amaliy",
    category: "Box Model",
    question: "Bu kod natijasi qanday?",
    code: `.a { margin: 20px; }
.b { margin: 30px; }
/* .a va .b — vertikal jihatdan ketma-ket */`,
    options: [
      "Oraliq 50px bo'ladi",
      "Oraliq 30px bo'ladi",
      "Oraliq 20px bo'ladi",
      "Oraliq 10px bo'ladi",
    ],
    correct: 1,
    explanation: "Margin collapse: vertikal jihatdan ketma-ket elementlar margini qo'shilmaydi, kattasi olinadi (30px).",
  },
  {
    id: 23,
    type: "amaliy",
    category: "Box Model",
    question: "padding: 10px 20px 30px 40px — qiymatlari tartibini aniqlang:",
    options: [
      "yuqori, pastki, o'ng, chap",
      "yuqori, o'ng, pastki, chap",
      "chap, o'ng, yuqori, pastki",
      "o'ng, chap, yuqori, pastki",
    ],
    correct: 1,
    explanation: "CSS shorthand tartib: yuqori (top), o'ng (right), pastki (bottom), chap (left) — soat yo'nalishida. 10px top, 20px right, 30px bottom, 40px left.",
  },
  {
    id: 24,
    type: "amaliy",
    category: "Box Model",
    question: "Bu element necha px joy egallaydi (yuqori-pastki)?",
    code: `.el {
  height: 100px;
  padding-top: 15px;
  padding-bottom: 15px;
  border-top: 2px solid;
  border-bottom: 2px solid;
  /* box-sizing: content-box — default */
}`,
    options: [
      "100px",
      "132px",
      "134px",
      "130px",
    ],
    correct: 2,
    explanation: "content-box: balandlik = height + padding×2 + border×2 = 100 + 30 + 4 = 134px.",
  },
  {
    id: 25,
    type: "nazariy",
    category: "Box Model",
    question: "outline va border farqi nima?",
    options: [
      "Hech qanday farqi yo'q",
      "outline — box model hajmiga ta'sir qilmaydi, border ta'sir qiladi",
      "border — box model hajmiga ta'sir qilmaydi",
      "outline faqat text elementlar uchun",
    ],
    correct: 1,
    explanation: "outline — elementning atrofida chiziladi, lekin joy egollamaydi (layout ga ta'sir qilmaydi). border hajmni oshiradi.",
  },
  {
    id: 26,
    type: "amaliy",
    category: "Box Model",
    question: "Bu CSS nima qiladi?",
    code: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}`,
    options: [
      "Barcha elementlarni ko'rinmas qiladi",
      "Global reset — border-box va sifr margins/paddings",
      "Faqat &lt;body&gt; ga ta'sir qiladi",
      "CSS ni o'chiradi",
    ],
    correct: 1,
    explanation: "Bu keng tarqalgan CSS reset pattern. * — universal selektor, border-box hisoblash va default margin/padding larni tozalaydi.",
  },

  // ─── AMALIY — Ranglar va Typography (27-35) ──────────────────────────────
  {
    id: 27,
    type: "nazariy",
    category: "Ranglar va Typography",
    question: "CSS da rang berish usullari qaysilar?",
    options: [
      "Faqat nom bilan (red, blue)",
      "Nom, hex, rgb, rgba, hsl, hsla",
      "Faqat hex (#fff) bilan",
      "Faqat rgb() bilan",
    ],
    correct: 1,
    explanation: "CSS rang formatlari: named (red), hex (#ff0000), rgb(255,0,0), rgba(255,0,0,0.5), hsl(0,100%,50%), hsla(0,100%,50%,0.5).",
  },
  {
    id: 28,
    type: "amaliy",
    category: "Ranglar va Typography",
    question: "Bu rangning shaffofligi qanday?",
    code: `color: rgba(255, 0, 0, 0.3);`,
    options: [
      "30% shaffof (70% ko'rinadi)",
      "70% shaffof (30% ko'rinadi)",
      "To'liq shaffof",
      "To'liq opak",
    ],
    correct: 0,
    explanation: "rgba() ning oxirgi parametri alpha (shaffoflik): 0 = to'liq shaffof, 1 = to'liq opak. 0.3 = 30% opaklik (70% shaffof).",
  },
  {
    id: 29,
    type: "amaliy",
    category: "Ranglar va Typography",
    question: "Bu font shorthand nima anglatadi?",
    code: `font: italic bold 16px/1.5 'Arial', sans-serif;`,
    options: [
      "style, weight, size, family",
      "style, weight, size/line-height, family",
      "weight, style, size, family",
      "family, style, weight, size",
    ],
    correct: 1,
    explanation: "font shorthand: font-style, font-weight, font-size/line-height, font-family. Tartib muhim — size va family majburiy.",
  },





  {
    id: 35,
    type: "amaliy",
    category: "Ranglar va Typography",
    question: "Bu CSS qanday natija beradi?",
    code: `p {
  text-transform: capitalize;
}`,
    options: [
      "Barcha harflar katta bo'ladi",
      "Barcha harflar kichik bo'ladi",
      "Har bir so'zning birinchi harfi katta bo'ladi",
      "Hech narsa o'zgarmaydi",
    ],
    correct: 2,
    explanation: "capitalize — har bir so'zning birinchi harfini katta qiladi. uppercase — barchani katta, lowercase — barchani kichik qiladi.",
  },

  // ─── AMALIY — Display va Positioning (36-45) ─────────────────────────────
  {
    id: 36,
    type: "nazariy",
    category: "Display va Positioning",
    question: "display: none va visibility: hidden farqi nima?",
    options: [
      "Hech qanday farqi yo'q",
      "display: none — element joy egallaydi, visibility: hidden — yo'q",
      "display: none — elementni to'liq olib tashlaydi (joy olmaydi), visibility: hidden — ko'rinmas lekin joy egallaydi",
      "visibility: hidden faqat opacity ni 0 qiladi",
    ],
    correct: 2,
    explanation: "display: none — element layout dan to'liq chiqariladi. visibility: hidden — ko'rinmaydi lekin o'rni saqlanadi.",
  },

  {
    id: 38,
    type: "amaliy",
    category: "Display va Positioning",
    question: "position: absolute element qaerga nisbatan joylashadi?",
    code: `.parent { position: relative; }
.child  { position: absolute; top: 0; right: 0; }`,
    options: [
      "Viewport ga nisbatan",
      "Body ga nisbatan",
      "Eng yaqin positioned (relative/absolute/fixed) ota elementga nisbatan",
      "Hujjat boshiga nisbatan",
    ],
    correct: 2,
    explanation: "absolute element — eng yaqin 'positioned' (position: relative/absolute/fixed/sticky) ota elementga nisbatan joylashadi. Bu holda .parent ga nisbatan.",
  },
  {
    id: 39,
    type: "nazariy",
    category: "Display va Positioning",
    question: "position: fixed va position: sticky farqi nima?",
    options: [
      "Hech qanday farqi yo'q",
      "fixed — doim viewport ga mahkam, sticky — scroll qilinganda mahkamlanadi",
      "sticky — doim viewport ga mahkam, fixed — scroll bilan harakatlanadi",
      "fixed faqat mobil qurilmalarda ishlaydi",
    ],
    correct: 1,
    explanation: "fixed — viewport ga nisbatan mahkam, scroll ga qaramay o'z joyida turadi. sticky — belgilangan scroll nuqtaga yetganda mahkamlanadi.",
  },

  {
    id: 41,
    type: "amaliy",
    category: "Display va Positioning",
    question: "z-index qanday ishlaydi?",
    code: `.a { position: relative; z-index: 1; }
.b { position: relative; z-index: 10; }`,
    options: [
      ".a elementi .b ning ustida ko'rinadi",
      ".b elementi .a ning ustida ko'rinadi",
      "Ikkalasi ham bir xil darajada",
      "z-index faqat absolute elementlarda ishlaydi",
    ],
    correct: 1,
    explanation: "z-index — kattaligi ko'proq bo'lgan element ustida ko'rinadi. Faqat 'positioned' (non-static) elementlarda ishlaydi.",
  },

  {
    id: 43,
    type: "nazariy",
    category: "Display va Positioning",
    question: "inline, block va inline-block elementlar farqi nima?",
    options: [
      "Hech qanday farqi yo'q",
      "inline — satrdagi, block — yangi satrda, inline-block — satrdagi lekin width/height bor",
      "block — satrdagi, inline — yangi satrda",
      "inline-block — faqat form elementlar uchun",
    ],
    correct: 1,
    explanation: "inline: satrda, width/height olmaydi. block: yangi satrda, to'liq kenglik. inline-block: satrda lekin width/height va margin/padding ishlaydi.",
  },
  {
    id: 44,
    type: "amaliy",
    category: "Display va Positioning",
    question: "Bu kod natijasi nima?",
    code: `.container {
  position: relative;
  overflow: hidden;
}
.child {
  position: absolute;
  top: -10px;
}`,
    options: [
      ".child container dan tashqarida ko'rinadi",
      ".child container ichida bo'ladi, tashqarisi kesiladi",
      ".child ko'rinmaydi",
      "Xato chiqadi",
    ],
    correct: 1,
    explanation: "overflow: hidden — absolute positioned child ham bo'lsa, container chegarasidan tashqariga chiqgan qism kesiladi.",
  },


  // ─── AMALIY — Flexbox (46-56) ─────────────────────────────────────────────
  {
    id: 46,
    type: "nazariy",
    category: "Flexbox",
    question: "Flexbox ni yoqish uchun qaysi xususiyat ishlatiladi?",
    options: [
      "flex: true",
      "display: flex",
      "flexbox: on",
      "layout: flex",
    ],
    correct: 1,
    explanation: "display: flex — konteynerga flexbox yoqadi. Farzand elementlar avtomatik flex item ga aylanadi.",
  },
  {
    id: 47,
    type: "amaliy",
    category: "Flexbox",
    question: "Bu flex container elementlarni qanday joylashtiradi?",
    code: `.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
    options: [
      "Elementlar chapga yig'iladi, vertikal markazda",
      "Elementlar o'rtaga yig'iladi",
      "Elementlar teng oraliqda (chetlarda ham), vertikal markazda",
      "Elementlar pastga tushadi",
    ],
    correct: 2,
    explanation: "justify-content: space-between — birinchi va oxirgi elementlar chekkada, qolganlari teng oraliqda. align-items: center — vertikal markazda.",
  },

  {
    id: 49,
    type: "amaliy",
    category: "Flexbox",
    question: "Elementni Flexbox da markazlashtirish uchun eng qisqa usul:",
    code: `.container {
  display: flex;
  /* ??? */
}`,
    options: [
      "justify-content: center va margin: auto",
      "justify-content: center va align-items: center",
      "align-items: center faqat",
      "text-align: center",
    ],
    correct: 1,
    explanation: "justify-content: center (asosiy o'q bo'ylab) + align-items: center (ko'ndalang o'q bo'ylab) — ikki o'q bo'ylab markazlash.",
  },

  {
    id: 51,
    type: "amaliy",
    category: "Flexbox",
    question: "flex-direction: column qilinsa, align-items va justify-content qanday o'zgaradi?",
    options: [
      "Hech nima o'zgarmaydi",
      "justify-content vertikal, align-items gorizontal bo'ladi",
      "justify-content gorizontal, align-items vertikal bo'ladi",
      "Ikkalasi ham vertikal bo'ladi",
    ],
    correct: 1,
    explanation: "flex-direction: column — asosiy o'q vertikal bo'ladi. Shuning uchun justify-content vertikal (yuqori-pastki), align-items gorizontal (chap-o'ng) bo'ladi.",
  },
  {
    id: 52,
    type: "amaliy",
    category: "Flexbox",
    question: "flex-wrap: wrap nima qiladi?",
    options: [
      "Elementlarni kichraytiradi",
      "Elementlar sig'masa keyingi qatorga o'tadi",
      "Flexbox ni o'chiradi",
      "Elementlarni yashiradi",
    ],
    correct: 1,
    explanation: "flex-wrap: wrap — flex item lar bir qatorga sig'masa, keyingi qatorga o'tadi. Default nowrap — hammasi bir qatorda qisqaradi.",
  },



  {
    id: 56,
    type: "amaliy",
    category: "Flexbox",
    question: "Bu Flexbox kodi nimani yaratadi?",
    code: `.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 24px;
  height: 60px;
}`,
    options: [
      "Vertikal navigatsiya",
      "To'liq kenglikdagi gorizontal navbar",
      "Grid layout",
      "Sticky footer",
    ],
    correct: 1,
    explanation: "space-between: elementlarni ikki chekkaga suradi (logo chap, linklar o'ng). align-items: center: vertikal markazlash. Klassik navbar pattern.",
  },

  // ─── AMALIY — CSS Grid (57-65) ───────────────────────────────────────────
  {
    id: 57,
    type: "amaliy",
    category: "CSS Grid",
    question: "Bu grid container nechta ustun yaratadi?",
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}`,
    options: [
      "1 ta ustun",
      "2 ta ustun",
      "3 ta teng kenglikdagi ustun",
      "auto ustunlar",
    ],
    correct: 2,
    explanation: "repeat(3, 1fr) — 3 ta teng kenglikdagi ustun. 1fr — mavjud joyning 1 ulushi (fraction). gap: 20px — ustun va qatorlar orasidagi oraliq.",
  },
  {
    id: 58,
    type: "amaliy",
    category: "CSS Grid",
    question: "Bu grid item qancha joy egallaydi?",
    code: `.item {
  grid-column: 1 / 3;
  grid-row: 1 / 2;
}`,
    options: [
      "1 ta ustun va 1 ta qator",
      "2 ta ustun (1 dan 3 gacha) va 1 ta qator",
      "3 ta ustun va 2 ta qator",
      "To'liq grid",
    ],
    correct: 1,
    explanation: "grid-column: 1 / 3 — grid line 1 dan 3 gacha, ya'ni 2 ta ustun. grid-row: 1 / 2 — 1 ta qator.",
  },
  {
    id: 59,
    type: "amaliy",
    category: "CSS Grid",
    question: "minmax() funksiyasi nima uchun ishlatiladi?",
    code: `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));`,
    options: [
      "Faqat 200px kenglikdagi ustunlar yaratadi",
      "Minimum 200px, maksimum mavjud joy bo'yicha uzaydigan responsive ustunlar",
      "Ustunlar soni 200 ta bo'ladi",
      "Grid ni o'chiradi",
    ],
    correct: 1,
    explanation: "auto-fill + minmax(200px, 1fr) — viewport kengligiga qarab avtomatik ustun soni. Har bir ustun min 200px, max mavjud joy. Responsive grid uchun ideal.",
  },




  {
    id: 64,
    type: "amaliy",
    category: "CSS Grid",
    question: "place-items: center nima qiladi?",
    code: `.grid {
  display: grid;
  place-items: center;
}`,
    options: [
      "Faqat gorizontal markazlashtiradi",
      "align-items: center va justify-items: center — ikki o'q bo'ylab markazlashtiradi",
      "Elementlarni pastga suradi",
      "Grid ni o'chiradi",
    ],
    correct: 1,
    explanation: "place-items — align-items va justify-items ning qisqartmasi. place-items: center — barcha grid item larni ikki o'q bo'ylab markazlashtiradi.",
  },
  {
    id: 65,
    type: "nazariy",
    category: "CSS Grid",
    question: "Flexbox va Grid qachon ishlatiladi?",
    options: [
      "Ikkalasi ham bir xil vazifa uchun",
      "Flexbox — bir o'qli layout (qator yoki ustun), Grid — ikki o'qli (qator VA ustun)",
      "Grid — bir o'qli, Flexbox — ikki o'qli",
      "Flexbox yangi, Grid eski",
    ],
    correct: 1,
    explanation: "Flexbox — bir o'q bo'ylab (navigatsiya, kartalar qatori). Grid — ikki o'q bo'ylab (sahifa layouti, murakkab setka). Ko'pincha birgalikda ishlatiladi.",
  },

  // ─── AMALIY — Animatsiya va Transformlar (66-74) ─────────────────────────
  {
    id: 66,
    type: "amaliy",
    category: "Animatsiya",
    question: "Bu CSS transition nima qiladi?",
    code: `.btn {
  transition: background 0.3s ease, transform 0.2s ease;
}
.btn:hover {
  background: blue;
  transform: scale(1.05);
}`,
    options: [
      "Hover da bir zumda o'zgaradi",
      "Hover da 0.3s da fon o'zgaradi, 0.2s da kattaroq bo'ladi",
      "Faqat background o'zgaradi",
      "Animatsiya chiqmaydi",
    ],
    correct: 1,
    explanation: "transition — xususiyatlar o'zgarishini silliqlaydi. background 0.3s, transform 0.2s — har biri o'z vaqtida animatsiya bo'ladi.",
  },
  {
    id: 67,
    type: "amaliy",
    category: "Animatsiya",
    question: "Bu @keyframes animatsiyasi nima qiladi?",
    code: `@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
}
.dot {
  animation: pulse 1s ease-in-out infinite;
}`,
    options: [
      "Element bir marta kattaroq bo'ladi",
      "Element cheksiz ravishda kengayib-torayib turadi",
      "Element aylanadi",
      "Element yo'qoladi",
    ],
    correct: 1,
    explanation: "keyframes 0%-100%: kengayib-torayib. infinite — cheksiz takrorlanadi. 1s — bir sikl vaqti. Yurak urishi effekti uchun klassik pattern.",
  },

  {
    id: 69,
    type: "amaliy",
    category: "Animatsiya",
    question: "animation-fill-mode: forwards nima qiladi?",
    options: [
      "Animatsiyani oldinga o'ynaydi",
      "Animatsiya tugagach oxirgi kadrda qoladi",
      "Animatsiyani qayta boshlaydi",
      "Animatsiya teskari o'ynaydi",
    ],
    correct: 1,
    explanation: "fill-mode: forwards — animatsiya tugagach element oxirgi keyframe holatida qoladi (qaytib ketmaydi). none — default, boshlang'ich holatga qaytadi.",
  },


  {
    id: 72,
    type: "amaliy",
    category: "Animatsiya",
    question: "Bu transform qanday natija beradi?",
    code: `transform: rotate(45deg) scale(1.5) translateX(20px);`,
    options: [
      "Faqat 45 daraja buriladi",
      "Tartibda: 45deg buriladi, 1.5x kattalashadi, so'ng 20px o'ngga siljiydi",
      "Tartibi ahamiyatsiz, natija bir xil",
      "Xato chiqadi — bir nechta transform bo'lmaydi",
    ],
    correct: 1,
    explanation: "Bir nechta transform — chap-o'ngga tartibda qo'llanadi. Tartib muhim: rotate qilingach koordinat tizimi o'zgaradi, translateX shu yangi o'q bo'ylab ishlaydi.",
  },



  // ─── AMALIY — Responsive dizayn (75-83) ──────────────────────────────────
  {
    id: 75,
    type: "nazariy",
    category: "Responsive",
    question: "Mobile-first yondashuvi nima?",
    options: [
      "Faqat mobillar uchun dizayn qilish",
      "Avval kichik ekran uchun yozib, media query bilan kattalashtirish",
      "Avval katta ekran uchun yozib, media query bilan kichraytirish",
      "Responsive dizayn bilan bog'liq emas",
    ],
    correct: 1,
    explanation: "Mobile-first: min-width media query ishlatiladi. Kichik ekranlar uchun default stil yoziladi, kattaroq ekranlarda qo'shimcha stillar qo'shiladi.",
  },
  {
    id: 76,
    type: "amaliy",
    category: "Responsive",
    question: "Bu media query qachon ishlaydi?",
    code: `@media (min-width: 768px) {
  .container { max-width: 1200px; }
}`,
    options: [
      "Ekran kengligi 768px dan kichik bo'lganda",
      "Ekran kengligi 768px va undan katta bo'lganda",
      "Faqat 768px da",
      "Har doim",
    ],
    correct: 1,
    explanation: "min-width: 768px — viewport kengligi 768px yoki kattaroq bo'lganda ishlaydi. Mobile-first da tablet/desktop uchun ishlatiladi.",
  },

  {
    id: 78,
    type: "amaliy",
    category: "Responsive",
    question: "vw va vh birliklarning farqi?",
    options: [
      "Hech qanday farqi yo'q",
      "vw — viewport kengligi, vh — viewport balandligi foizi",
      "vw — piksel, vh — foiz",
      "vw — vertikal, vh — gorizontal",
    ],
    correct: 1,
    explanation: "vw (viewport width) — viewport kengligining 1%. vh (viewport height) — viewport balandligining 1%. 100vw = to'liq kenglik, 100vh = to'liq balandlik.",
  },
  {
    id: 79,
    type: "amaliy",
    category: "Responsive",
    question: "Bu CSS nima qiladi?",
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}`,
    options: [
      "Doim 3 ta ustun bo'ladi",
      "Ekran kengligiga qarab avtomatik ustun soni, har biri min 280px",
      "Faqat mobil uchun",
      "Faqat 280px kenglikdagi ustunlar",
    ],
    correct: 1,
    explanation: "auto-fill + minmax: katta ekranda ko'p ustun, kichikda kam. Media query siz responsive grid. Keng ishlatiladi.",
  },

  {
    id: 81,
    type: "amaliy",
    category: "Responsive",
    question: "Bu CSS o'zgaruvchisi nima qiladi?",
    code: `:root { --sidebar-width: 280px; }

@media (max-width: 768px) {
  :root { --sidebar-width: 0px; }
}

.sidebar { width: var(--sidebar-width); }`,
    options: [
      "Sidebar ni o'chiradi",
      "Mobil ekranda sidebar kengligini 0 qiladi — responsive o'zgaruvchi",
      "Sidebar ni 280px qiladi",
      "Media query dan oldin ishlaydi",
    ],
    correct: 1,
    explanation: "CSS o'zgaruvchilarini media query ichida o'zgartirish mumkin. Barcha --sidebar-width ishlatgan joylar avtomatik yangilanadi.",
  },

  {
    id: 83,
    type: "amaliy",
    category: "Responsive",
    question: "Bu CSS nimani amalga oshiradi?",
    code: `@media print {
  .nav, .sidebar, .ads { display: none; }
  body { font-size: 12pt; }
}`,
    options: [
      "Sahifani mobil uchun moslashtiradi",
      "Bosib chiqarish uchun navigatsiya va reklamalarni yashiradi",
      "Qorong'i rejim yoqadi",
      "Sahifani fayl sifatida saqlaydi",
    ],
    correct: 1,
    explanation: "@media print — bosmaga chiqarilganda ishlaydi. Navigatsiya, reklama kabi elementlarni yashirish va shrift o'lchamini moslashtirish uchun.",
  },

  // ─── AMALIY — CSS O'zgaruvchilar (84-90) ─────────────────────────────────
  {
    id: 84,
    type: "nazariy",
    category: "CSS O'zgaruvchilar",
    question: "CSS custom property (o'zgaruvchi) qanday e'lon qilinadi?",
    options: [
      "$primary: blue;",
      "@primary: blue;",
      "--primary: blue;",
      "var primary = blue;",
    ],
    correct: 2,
    explanation: "CSS o'zgaruvchilari -- bilan boshlanadi. :root da e'lon qilinsa global. Ishlatish: var(--primary).",
  },
  {
    id: 85,
    type: "amaliy",
    category: "CSS O'zgaruvchilar",
    question: "var() funksiyasida fallback qiymat qanday yoziladi?",
    code: `color: var(--text-color, black);`,
    options: [
      "--text-color mavjud bo'lmasa xato chiqadi",
      "--text-color mavjud bo'lmasa black ishlatiladi",
      "Doim black bo'ladi",
      "Doim --text-color bo'ladi",
    ],
    correct: 1,
    explanation: "var(--o'zgaruvchi, fallback) — o'zgaruvchi mavjud bo'lmasa yoki invalid bo'lsa, fallback qiymat ishlatiladi.",
  },






  // ─── AMALIY — Ilg'or mavzular (91-100) ──────────────────────────────────
  {
    id: 91,
    type: "amaliy",
    category: "Ilg'or mavzular",
    question: "Bu CSS filter nima qiladi?",
    code: `.card:hover img {
  filter: blur(4px) brightness(0.7);
}`,
    options: [
      "Rasmni o'chiradi",
      "Hover da rasm xiralashadi va qorong'ilashadi",
      "Rasm kattalashadi",
      "Rasm buriladi",
    ],
    correct: 1,
    explanation: "filter: blur() — xiralashtirib, brightness() — yorqinlikni kamaytiradi. Hover effektlar, glassmorphism, overlay uchun ishlatiladi.",
  },
  ...cssCodingQuestions,
];
