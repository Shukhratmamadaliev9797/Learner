import type { Course } from "@/lib/types";

// Each topic has one canonical lesson; legacy URLs are listed in html-lesson-redirects.ts.
export const htmlCourse: Course = {
  id: "html",
  slug: "html",
  title: "HTML",
  description:
    "HTML ni hujjat tuzilishidan to'liq portfolio sahifasigacha izchil o'rganing",
  color: "#e34c26",
  icon: "🌐",
  available: true,
  groups: [
    {
      title: "HTML asoslari",
      lessons: [
        {
          id: "html-intro",
          slug: "kirish",
          title: "HTML nima va u qanday ishlaydi?",
          description: "HTML vazifasi, brauzer va veb texnologiyalari",
          sections: [
            {
              id: "html",
              title: "HTML vazifasi",
            },
            {
              id: "brauzer",
              title: "Brauzer sahifani qanday ko‘rsatadi?",
            },
            {
              id: "tarix",
              title: "Qisqacha tarix va birinchi fayl",
            },
          ],
          content: `<h2 id="html">HTML vazifasi</h2>
<p>HTML — <strong>HyperText Markup Language</strong>, veb-sahifa mazmuni va tuzilishini ifodalovchi belgilash tili. Teglar matn, rasm, havola va boshqa elementlarning vazifasini bildiradi.</p>

<p>HTML tuzilishni, CSS ko'rinishni, JavaScript esa interaktiv xatti-harakatni boshqaradi.</p>

<h2 id="brauzer">Brauzer sahifani qanday ko‘rsatadi?</h2>
<p>Brauzer HTML matnini o'qib, elementlardan DOM daraxtini tuzadi va sahifani chizadi. Masalan, <code>&lt;h1&gt;</code> sarlavha, <code>&lt;p&gt;</code> paragrafni bildiradi. Element odatda ochuvchi teg, kontent va yopuvchi tegdan iborat; <code>img</code> kabi bo'sh elementlarda yopuvchi teg yo'q.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;h1&gt;Sarlavha&lt;/h1&gt;
&lt;p&gt;Paragraf matni.&lt;/p&gt;</code></pre>

<h2 id="tarix">Qisqacha tarix va birinchi fayl</h2>
<p>HTML Tim Berners-Lee tomonidan yaratilgan. Bugungi HTML doimiy yangilanadigan Living Standard sifatida rivojlanadi; HTML5 nomi ko'plab zamonaviy imkoniyatlar uchun ishlatiladi.</p>

<p>Matn muharririda <code>index.html</code> fayl yarating va uni brauzerda oching. Kodni saqlab, sahifani yangilash orqali natijani ko'rish mumkin.</p>

`,
          codeExample: {
            title: "Birinchi HTML sahifa",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <title>Mening birinchi sahifam</title>
  </head>
  <body>
    <h1>Salom, Dunyo!</h1>
    <p>Bu mening birinchi HTML sahifam.</p>
  </body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <title>Salom!</title>
</head>
<body>
  <h1>Salom, Dunyo!</h1>
  <p>HTML o'rganish qiziqarli!</p>
</body>
</html>`,
          notes: [
            "HTML fayllari <code>.html</code> kengaytmasi bilan saqlanadi.",
            "Brauzer HTML kodini yuqoridan pastga o'qiydi.",
            "HTML teglar katta-kichik harflarga sezgir emas, lekin kichik harfda yozish tavsiya etiladi.",
          ],
          commonMistakes: [
            "Teglarni yopishni unutish (<code>&lt;p&gt;</code> ochib, <code>&lt;/p&gt;</code> yopmaslik)",
            "HTML ni dasturlash tili deb o'ylash — u belgilash tilidir",
          ],
          practiceTask:
            "Yuqoridagi kodga o'z ismingizni yozuvchi <code>&lt;h2&gt;</code> sarlavha va qisqacha o'zingiz haqida bir gap qo'shing.",
          quiz: [
            {
              question: "HTML ning asosiy vazifasi nima?",
              options: [
                "Sahifa mazmuni va tuzilishini belgilash",
                "Ma'lumotlar bazasini boshqarish",
                "Faqat rang berish",
                "Serverni ishga tushirish",
              ],
              correct: 0,
              explanation:
                "HTML elementlar orqali kontent mazmuni va tuzilishini belgilaydi.",
            },
            {
              question: "Brauzer HTML ni o'qiganda nima tuzadi?",
              options: [
                "SQL jadvali",
                "DOM daraxti",
                "Arxiv fayli",
                "Faqat rasm",
              ],
              correct: 1,
              explanation: "Brauzer HTML elementlaridan DOM daraxtini tuzadi.",
            },
          ],
        },
        {
          id: "html-structure",
          slug: "tuzilish",
          title: "HTML hujjatining to‘liq tuzilishi",
          description: "DOCTYPE, html, head, body va hujjat daraxti",
          sections: [
            {
              id: "doctype",
              title: "DOCTYPE va standart rejim",
            },
            {
              id: "html",
              title: "Ildiz element: html",
            },
            {
              id: "head",
              title: "Head: sahifa haqidagi ma’lumotlar",
            },
            {
              id: "body",
              title: "Body: ko‘rinadigan kontent",
            },
            {
              id: "ichma-ich",
              title: "Elementlarni ichma-ich yozish va izohlar",
            },
          ],
          content: `<h2 id="doctype">DOCTYPE va standart rejim</h2>
<p>Hujjat boshida <code>&lt;!DOCTYPE html&gt;</code> deklaratsiyasi yoziladi. Bu element emas: brauzerga standart rendering rejimidan foydalanishni bildiradi. U bo'lmasa, brauzer quirks mode rejimiga tushishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;!DOCTYPE html&gt;</code></pre>



<h2 id="html">Ildiz element: html</h2>
<p><code>&lt;html&gt;</code> hujjatning ildizi bo'lib, <code>head</code> va <code>body</code> ni o'z ichiga oladi. <code>lang="uz"</code> asosiy tilni, <code>dir="ltr"</code> yoki <code>dir="rtl"</code> matn yo'nalishini bildiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;html lang="uz" dir="ltr"&gt;
  &lt;head&gt;&lt;/head&gt;
  &lt;body&gt;&lt;/body&gt;
&lt;/html&gt;</code></pre>



<h2 id="head">Head: sahifa haqidagi ma’lumotlar</h2>
<p><code>&lt;head&gt;</code> sahifa sarlavhasi, kodlash, viewport, metama'lumotlar hamda tashqi resurslarga ulanishlarni saqlaydi. Sahifa nomi <code>&lt;title&gt;</code> ichida yoziladi. Metama'lumotlarni sozlash va resurslarni ulash keyingi tegishli darslarda to'liq ko'riladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;Mening sahifam&lt;/title&gt;
&lt;/head&gt;</code></pre>



<h2 id="body">Body: ko‘rinadigan kontent</h2>
<p><code>&lt;body&gt;</code> ichida foydalanuvchi ko'radigan sarlavha, paragraf, rasm, havola, forma va boshqa kontent joylashadi. Hujjatning asosiy tuzilishi: DOCTYPE → html → head va body.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;body&gt;
  &lt;h1&gt;Salom!&lt;/h1&gt;
  &lt;p&gt;Bu matn sahifada ko'rinadi.&lt;/p&gt;
&lt;/body&gt;</code></pre>



<h2 id="ichma-ich">Elementlarni ichma-ich yozish va izohlar</h2>
<p>Ichki element tashqi elementdan oldin yopiladi: <code>&lt;p&gt;Salom, &lt;strong&gt;do'stim&lt;/strong&gt;!&lt;/p&gt;</code>. Elementlar ichiga faqat ruxsat etilgan turdagi kontentni joylashtiring.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p&gt;Salom, &lt;strong&gt;do'stim&lt;/strong&gt;!&lt;/p&gt;</code></pre>

<p><code>&lt;!-- Izoh --&gt;</code> kodni tushuntiradi va sahifada matn sifatida ko'rinmaydi. Izoh ichiga maxfiy ma'lumot yozmang: u sahifa manbasida o'qiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;!-- Bu izoh sahifada ko'rinmaydi. --&gt;
&lt;p&gt;Bu matn esa ko'rinadi.&lt;/p&gt;</code></pre>

`,
          codeExample: {
            title: "To'liq HTML tuzilishi",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="HTML o'rganish kursi" />
    <title>HTML Kursi | Learner</title>
  </head>
  <body>
    <header>
      <h1>HTML Kursi</h1>
    </header>
    <main>
      <p>Bu yerda asosiy kontent joylashadi.</p>
    </main>
    <footer>
      <p>&copy; 2024 Learner</p>
    </footer>
  </body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HTML Tuzilishi</title>
</head>
<body>
  <h1>Salom!</h1>
  <p>Bu body bo'limi.</p>
</body>
</html>`,
          notes: [
            "DOCTYPE — deklaratsiya, HTML elementi emas.",
            "Hujjatni tartibli yozing: html ichida head va body bo'lsin.",
            "lang atributi yordamchi texnologiyalar uchun sahifa tilini bildiradi.",
          ],
          commonMistakes: [
            "DOCTYPE ni yozmaslik.",
            "Ko'rinadigan kontentni head ichiga joylashtirish.",
            "Ichma-ich elementlarni noto'g'ri tartibda yopish.",
          ],
          practiceTask:
            "DOCTYPE, lang, head, title va body dan iborat index.html yarating. Body ichiga sarlavha, paragraf va HTML izoh qo'shing.",
          quiz: [
            {
              question:
                "Standart rendering rejimi uchun hujjat boshida nima yoziladi?",
              options: [
                "&lt;!DOCTYPE html&gt;",
                "&lt;doctype HTML5&gt;",
                "&lt;head&gt;",
                "&lt;meta&gt;",
              ],
              correct: 0,
              explanation:
                "&lt;!DOCTYPE html&gt; standart rejimni tanlashga xizmat qiladigan deklaratsiya.",
            },
            {
              question: "Ko'rinadigan sahifa kontenti qayerda yoziladi?",
              options: ["head", "title", "body", "meta"],
              correct: 2,
              explanation:
                "Sahifaning asosiy ko'rinadigan kontenti body ichida yoziladi.",
            },
            {
              question: "html elementidagi lang atributi nimani bildiradi?",
              options: [
                "Sahifa rangini",
                "Asosiy tilni",
                "Fayl hajmini",
                "Shrift nomini",
              ],
              correct: 1,
              explanation:
                "lang yordamchi texnologiyalar va boshqa vositalarga asosiy tilni bildiradi.",
            },
          ],
        },
        {
          id: "tag-data-attributes",
          slug: "atributlar",
          title: "HTML atributlari: id, class va data-*",
          description:
            "Global atributlar, elementlarni aniqlash va maxsus ma'lumotlar",
          sections: [
            {
              id: "sintaksis",
              title: "Atribut yozish qoidalari",
            },
            {
              id: "global",
              title: "Global atributlar",
            },
            {
              id: "data",
              title: "data-* orqali maxsus ma’lumot",
            },
          ],
          content: `<h2 id="sintaksis">Atribut yozish qoidalari</h2>
<p>Atribut ochuvchi tegda yozilib, elementga qo'shimcha ma'lumot beradi: <code>&lt;p id="izoh" class="matn"&gt;</code>. Qiymatlarni qo'shtirnoqqa oling. <code>hidden</code>, <code>disabled</code> kabi boolean atributlarda mavjudlikning o'zi yoqilgan holatni bildiradi; <code>disabled="false"</code> ham elementni o'chiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p id="izoh" class="matn"&gt;Izoh matni&lt;/p&gt;
&lt;input type="text" disabled&gt;</code></pre>


<h2 id="global">Global atributlar</h2>
<ul><li><code>id</code> — hujjat ichidagi noyob identifikator; havola va label bilan bog'lashda ishlatiladi.</li><li><code>class</code> — bir yoki bir nechta guruh nomi; bir necha elementga berilishi mumkin.</li><li><code>title</code> — qo'shimcha maslahat; ko'rinadigan yorliq o'rnini bosmaydi.</li><li><code>lang</code>, <code>dir</code> — til va matn yo'nalishi.</li><li><code>hidden</code> — joriy holatda ko'rsatilmasligi kerak bo'lgan kontent.</li></ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;div id="profil" class="karta" lang="uz" dir="ltr"&gt;
  &lt;p title="Qo'shimcha ma'lumot"&gt;Ali Valiyev&lt;/p&gt;
  &lt;p hidden&gt;Hozircha yashirin matn&lt;/p&gt;
&lt;/div&gt;</code></pre>


<h2 id="data">data-* orqali maxsus ma’lumot</h2>
<p><code>data-id="42"</code>, <code>data-user-name="Ali"</code> kabi atributlar element bilan bog'liq ma'lumotni saqlaydi. Ular o'zidan-o'zi ko'rinishni o'zgartirmaydi. CSS atribut selektori va JavaScript orqali ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;article data-id="42" data-user-name="Ali"&gt;
  Foydalanuvchi kartasi
&lt;/article&gt;</code></pre>
<p><code>element.dataset.userName</code> — <code>data-user-name</code> qiymati. Qiymatlar string bo'ladi; hisoblash uchun kerak bo'lsa <code>Number()</code> orqali songa aylantiriladi. Maxfiy ma'lumotni HTML atributlarida saqlamang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>const karta = document.querySelector('[data-id="42"]');
const ism = karta.dataset.userName; // "Ali"
const id = Number(karta.dataset.id); // 42</code></pre>
`,
          codeExample: {
            title: "HTML atributlari: id, class va data-*",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><title>Atributlar</title></head>
<body>
<h1>HTML atributlari</h1>
<article id="kurs-html" class="kurs" data-id="1" data-name="HTML kursi" data-price="0">
  <h2>HTML kursi</h2>
  <p class="tavsif" title="Boshlang'ich kurs">HTML asoslarini o'rganing.</p>
  <button type="button" id="malumot">Kurs ma'lumotini ko'rsatish</button>
</article>
<p id="natija" aria-live="polite"></p>
<button type="button" disabled>Hozircha mavjud emas</button>
<p hidden>Bu matn hidden atributi olib tashlanganda ko'rinadi.</p>
<script>
  document.getElementById('malumot').addEventListener('click', function () {
    const kurs = document.getElementById('kurs-html');
    document.getElementById('natija').textContent =
      kurs.dataset.name + ' — ' + Number(kurs.dataset.price) + " so'm";
  });
</script>
</body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><title>Atributlar</title></head>
<body>
<h1>HTML atributlari</h1>
<article id="kurs-html" class="kurs" data-id="1" data-name="HTML kursi" data-price="0">
  <h2>HTML kursi</h2>
  <p class="tavsif" title="Boshlang'ich kurs">HTML asoslarini o'rganing.</p>
  <button type="button" id="malumot">Kurs ma'lumotini ko'rsatish</button>
</article>
<p id="natija" aria-live="polite"></p>
<button type="button" disabled>Hozircha mavjud emas</button>
<p hidden>Bu matn hidden atributi olib tashlanganda ko'rinadi.</p>
<script>
  document.getElementById('malumot').addEventListener('click', function () {
    const kurs = document.getElementById('kurs-html');
    document.getElementById('natija').textContent =
      kurs.dataset.name + ' — ' + Number(kurs.dataset.price) + " so'm";
  });
</script>
</body>
</html>`,
          notes: [
            "id hujjat bo'ylab noyob, class esa qayta ishlatiladigan bo'ladi.",
            "data-user-name JavaScript da dataset.userName orqali o'qiladi.",
            "data-* qiymatlari string bo'ladi va sahifa manbasida ko'rinadi.",
          ],
          commonMistakes: [
            "Bir nechta elementga bir xil id berish.",
            "Boolean atributga false yozib uni o'chirilgan deb hisoblash.",
            "Maxfiy ma'lumotni data-* ichiga yozish.",
          ],
          practiceTask:
            "Uchta mahsulot kartasi yarating. Har biriga noyob id, umumiy class va data-id, data-name, data-price atributlarini bering.",
          quiz: [
            {
              question:
                "Qaysi atribut qiymati hujjat ichida noyob bo'lishi kerak?",
              options: ["class", "title", "id", "lang"],
              correct: 2,
              explanation:
                "id elementni hujjat bo'ylab noyob aniqlaydi; class takrorlanishi mumkin.",
            },
            {
              question:
                "data-user-name qiymatini dataset orqali qanday o'qiladi?",
              options: [
                "element.dataset.userName",
                "element.dataset.dataUserName",
                "element.user-name",
                "element.data.userName",
              ],
              correct: 0,
              explanation:
                "dataset da data-user-name nomi userName ga aylanadi.",
            },
            {
              question: 'disabled="false" yozilgan input qanday bo\'ladi?',
              options: [
                "Faol",
                "O'chirilgan",
                "Faqat yashirin",
                "Faqat o'qiladigan",
              ],
              correct: 1,
              explanation:
                "Boolean disabled atributining mavjudligi uni yoqadi; o'chirish uchun atributni olib tashlash kerak.",
            },
          ],
        },
        {
          id: "html-entities",
          slug: "entitylar",
          title: "HTML entitylar va UTF-8",
          description: "Maxsus belgilarni yozish va matnni to‘g‘ri ko‘rsatish",
          sections: [
            {
              id: "utf8",
              title: "Unicode va UTF-8 nima?",
            },
            {
              id: "entity",
              title: "Entity nima uchun kerak?",
            },
            {
              id: "kerakli-belgilar",
              title: "Eng kerakli entitylar",
            },
            {
              id: "oddiy-matn",
              title: "Qachon entity kerak emas?",
            },
          ],
          content: `<h2 id="utf8">Unicode va UTF-8 nima?</h2>
<p>Kompyuter matnni saqlash uchun har bir belgini raqam bilan belgilaydi. <strong>Unicode</strong> — harflar, belgilar va emoji uchun shu raqamlarni belgilaydigan umumiy tizim.</p>
<p><strong>UTF-8</strong> esa shu belgilarni faylda saqlash usuli. Hozircha bitta amaliy qoidani bilish yetarli: HTML faylni UTF-8 formatida saqlang va <code>&lt;head&gt;</code> ichiga <code>&lt;meta charset="UTF-8"&gt;</code> yozing. Shunda o‘zbekcha matn va emoji to‘g‘ri ko‘rsatiladi.</p>

<h2 id="entity">Entity nima uchun kerak?</h2>
<p>Brauzer <code>&lt;div&gt;</code> yozuvini ko‘rsa, uni HTML tegi deb tushunadi. Lekin ba’zan biz shu yozuvning o‘zini sahifada matn qilib ko‘rsatmoqchi bo‘lamiz.</p>
<p>Buning uchun <code>&lt;</code> o‘rniga <code>&amp;lt;</code>, <code>&gt;</code> o‘rniga <code>&amp;gt;</code> yozamiz. Belgining bunday maxsus yozilishi <strong>entity</strong> deyiladi. U <code>&amp;</code> bilan boshlanadi va <code>;</code> bilan tugaydi.</p>

<h2 id="kerakli-belgilar">Eng kerakli entitylar</h2>
<ul>
  <li><code>&amp;lt;</code> → <strong>&lt;</strong> — kichik belgisi.</li>
  <li><code>&amp;gt;</code> → <strong>&gt;</strong> — katta belgisi.</li>
  <li><code>&amp;amp;</code> → <strong>&amp;</strong> — “va” belgisi.</li>
  <li><code>&amp;copy;</code> → <strong>©</strong> — mualliflik belgisi.</li>
  <li><code>&amp;nbsp;</code> → uzilmaydigan bo‘shliq. Masalan, <strong>50&nbsp;000</strong> sonining ikki qismi alohida qatorlarga bo‘linib ketmaydi.</li>
</ul>
<p>Quyidagi namunada koddagi maxsus yozuv bilan natijadagi belgini solishtiring:</p>
<pre><code>&lt;p&gt;&amp;lt;div&amp;gt; — HTML tegi.&lt;/p&gt;
&lt;p&gt;Ali &amp;amp; Vali&lt;/p&gt;
&lt;p&gt;&amp;copy; Kitob do‘koni — 50&amp;nbsp;000 so‘m&lt;/p&gt;</code></pre>

<h2 id="oddiy-matn">Qachon entity kerak emas?</h2>
<p>O‘zbekcha harflar, oddiy matn va emojini UTF-8 faylda bevosita yozishingiz mumkin: <strong>Salom, O‘zbekiston! 😀</strong> Har bir harfni maxsus yozuvga aylantirish kerak emas.</p>
<p><strong>Esda qolsin:</strong> UTF-8 matnning to‘g‘ri ko‘rsatilishiga xizmat qiladi. Entity esa kerakli belgini HTML ichida yozishning maxsus usulidir. Barcha entitylarni yodlash shart emas.</p>`,
          codeExample: {
            title: "Maxsus belgilar",
            language: "html",
            code: `<p>&lt;div&gt; — HTML tegi.</p>
<p>Ali &amp; Vali</p>
<p>&copy; Kitob do‘koni — 50&nbsp;000 so‘m</p>`,
          },
          liveEditorDefault: `<p>&lt;div&gt; — HTML tegi.</p>
<p>Ali &amp; Vali</p>
<p>&copy; Kitob do‘koni — 50&nbsp;000 so‘m</p>`,
          notes: [
            "Faylni UTF-8 formatida saqlang va head ichida meta charset ni yozing.",
            "Entity oxiridagi <code>;</code> belgisini unutmang.",
            "Barcha entitylarni yodlash shart emas; keraklisini topib ishlating.",
          ],
          commonMistakes: [
            "<code>&lt;div&gt;</code> yozuvini matn sifatida ko‘rsatish uchun <code>&amp;lt;div&amp;gt;</code> o‘rniga oddiy teg yozish.",
            "Oddiy matndagi har bir harf uchun entity yozishga urinish.",
          ],
          practiceTask:
            "Namunani o‘zgartiring: <code>&lt;p&gt;</code> yozuvini sahifada oddiy matn sifatida ko‘rsating va © belgisidan keyin o‘z ismingizni yozing.",
          quiz: [
            {
              question:
                "Sahifada &lt; belgisini matn sifatida ko‘rsatish uchun nima yoziladi?",
              options: ["&amp;lt;", "&amp;gt;", "&amp;copy;", "&amp;nbsp;"],
              correct: 0,
              explanation:
                "&amp;lt; yozuvi natijada &lt; belgisini ko‘rsatadi.",
            },
            {
              question: "&amp;nbsp; nima uchun ishlatiladi?",
              options: [
                "Yangi paragraf yaratish uchun",
                "So‘z yoki son qismlarini bir qatorda saqlaydigan bo‘shliq uchun",
                "Matnni qalin qilish uchun",
                "Rasm chiqarish uchun",
              ],
              correct: 1,
              explanation:
                "Masalan, 50&amp;nbsp;000 yozilsa, sonning ikki qismi alohida qatorlarga ajralmaydi.",
            },
            {
              question: "UTF-8 faylda o‘zbekcha matn va emoji qanday yoziladi?",
              options: [
                "Har bir harf uchun entity yozish shart",
                "Oddiy matn sifatida bevosita yozish mumkin",
                "Faqat rasm sifatida qo‘shiladi",
                "HTML da yozib bo‘lmaydi",
              ],
              correct: 1,
              explanation:
                "UTF-8 o‘zbekcha harflar va emojini qo‘llaydi. Ularni bevosita yozishingiz mumkin.",
            },
          ],
        },
      ],
    },
    {
      title: "Matn va ma’lumotlar",
      lessons: [
        {
          id: "html-headings",
          slug: "sarlavhalar",
          title: "HTML sarlavhalari: h1–h6",
          description: "Asosiy sarlavha va bo‘limlarni sodda tartibda yozish",
          sections: [
            {
              id: "darajalar",
              title: "Sarlavha darajalari nima?",
            },
            {
              id: "tartib",
              title: "Qaysi sarlavhani tanlash kerak?",
            },
          ],
          content: `<h2 id="darajalar">Sarlavha darajalari nima?</h2>
<p>Sarlavha sahifadagi matn nima haqida ekanini bildiradi. HTML da buning uchun <code>&lt;h1&gt;</code> dan <code>&lt;h6&gt;</code> gacha oltita teg bor.</p>
<p>Ularni kitobdagi nom, bob va kichik bo‘limlarga o‘xshatish mumkin:</p>
<ul>
  <li><code>h1</code> — sahifaning asosiy nomi.</li>
  <li><code>h2</code> — shu sahifadagi katta bo‘lim nomi.</li>
  <li><code>h3</code> — h2 bo‘limi ichidagi kichik bo‘lim nomi.</li>
  <li><code>h4</code>, <code>h5</code>, <code>h6</code> — yanada kichik bo‘limlar uchun. Oddiy sahifada ular har doim ham kerak bo‘lmaydi.</li>
</ul>
<p>Masalan, blog nomi — h1, “Sayohatlar” bo‘limi — h2, shu bo‘limdagi “Toshkentga sayohat” sarlavhasi — h3:</p>
<pre><code>&lt;h1&gt;Mening blogim&lt;/h1&gt;
&lt;h2&gt;Sayohatlar&lt;/h2&gt;
&lt;h3&gt;Toshkentga sayohat&lt;/h3&gt;</code></pre>

<h2 id="tartib">Qaysi sarlavhani tanlash kerak?</h2>
<p><strong>Matnning sahifadagi vazifasiga qarang.</strong> Asosiy nom uchun odatda bitta h1 yozing. Yangi katta bo‘lim ochilsa h2, uning ichida kichik bo‘lim ochilsa h3 ishlating. Bir darajadagi bo‘limlarga bir xil teg beriladi: masalan, “Sayohatlar” ham, “Taomlar” ham h2 bo‘lishi mumkin.</p>
<p>Sarlavhani faqat katta yoki kichik ko‘rinishi uchun tanlamang. Matn o‘lchami CSS bilan o‘zgartiriladi. Sarlavhalarning tartibli bo‘lishi esa o‘quvchiga va sahifani ovozli o‘qiydigan dasturlarga kerakli bo‘limni topishda yordam beradi.</p>`,
          codeExample: {
            title: "Sarlavhalar tartibi",
            language: "html",
            code: "<h1>Mening blogim</h1>\n<h2>Sayohatlar</h2>\n<h3>Toshkentga sayohat</h3>",
          },
          liveEditorDefault: `<h1>Mening blogim</h1>
<h2>Sayohatlar</h2>
<h3>Toshkentga sayohat</h3>`,
          notes: [
            "Har bir sahifada barcha oltita darajani ishlatish shart emas.",
            "Yangi katta bo‘lim boshlansa, yana h2 ishlatish mumkin.",
          ],
          commonMistakes: [
            "Faqat kichikroq ko‘rinsin deb h2 o‘rniga h5 tanlash.",
            "Oddiy paragrafni sarlavha tegi ichiga yozish.",
          ],
          practiceTask:
            "Namunadagi blog nomini o‘zgartiring. Keyin “Taomlar” nomli yangi h2 bo‘limini va uning ostiga h3 bilan bir taom nomini qo‘shing.",
          quiz: [
            {
              question:
                "Sahifaning asosiy nomi uchun odatda qaysi teg ishlatiladi?",
              options: ["h1", "h3", "p", "br"],
              correct: 0,
              explanation: "h1 sahifaning asosiy sarlavhasi uchun ishlatiladi.",
            },
            {
              question:
                "h2 bo‘limining ichida kichik bo‘lim ochmoqchisiz. Qaysi teg mos?",
              options: ["h1", "h3", "h6", "p"],
              correct: 1,
              explanation:
                "h3 — h2 dan keyingi daraja, ya’ni uning ichidagi kichik bo‘lim sarlavhasi.",
            },
          ],
        },
        {
          id: "html-paragraphs",
          slug: "paragraflar",
          title: "Paragraflar va yangi qatorlar",
          description: "p, br va hr teglarining farqi",
          sections: [
            {
              id: "p",
              title: "p, br va hr nima qiladi?",
            },
            {
              id: "namuna",
              title: "Bitta oddiy namuna",
            },
          ],
          content: `<h2 id="p">p, br va hr nima qiladi?</h2>
<ul>
  <li><code>&lt;p&gt;</code> — alohida paragraf yaratadi. Har bir yangi fikrni yangi paragrafda yozing.</li>
  <li><code>&lt;br&gt;</code> — shu paragraf ichida yangi qatorga o‘tkazadi. Masalan, manzil yoki she’r yozishda kerak bo‘ladi.</li>
  <li><code>&lt;hr&gt;</code> — mavzu almashganini bildiradi. Brauzer odatda uning o‘rnida chiziq ko‘rsatadi.</li>
</ul>

<h2 id="namuna">Bitta oddiy namuna</h2>
<p>Quyida <code>p</code> matnlarni paragraflarga ajratadi, <code>br</code> shahar nomini yangi qatorga tushiradi, <code>hr</code> esa keyingi mavzuni ajratadi:</p>
<pre><code>&lt;p&gt;Men HTML o‘rganyapman.&lt;/p&gt;
&lt;p&gt;Manzilim:&lt;br&gt;Toshkent shahri&lt;/p&gt;
&lt;hr&gt;
&lt;p&gt;Endi sevimli mashg‘ulotlarim haqida.&lt;/p&gt;</code></pre>
<p><strong>Esda tuting:</strong> kod yozayotganda Enter bosishning o‘zi sahifada yangi qator yaratmaydi. Buning uchun yangi paragraf yoki kerakli joyda <code>br</code> ishlating.</p>`,
          codeExample: {
            title: "Paragraf, yangi qator va ajratish",
            language: "html",
            code: "<p>Men HTML o‘rganyapman.</p>\n<p>Manzilim:<br>Toshkent shahri</p>\n<hr>\n<p>Endi sevimli mashg‘ulotlarim haqida.</p>",
          },
          liveEditorDefault: `<p>Men HTML o‘rganyapman.</p>
<p>Manzilim:<br>Toshkent shahri</p>
<hr>
<p>Endi sevimli mashg‘ulotlarim haqida.</p>`,
          notes: [
            "<code>p</code> tegi <code>&lt;/p&gt;</code> bilan yopiladi. <code>br</code> va <code>hr</code> uchun yopuvchi teg yozilmaydi.",
          ],
          commonMistakes: [
            "Matnlar orasini ochish uchun ketma-ket ko‘p <code>br</code> yozish. Masofani CSS bilan boshqaring.",
          ],
          practiceTask:
            "Namunadagi matnlarni o‘zingizga moslang: birinchi paragrafda o‘zingiz haqingizda yozing, manzildagi shahar nomini almashtiring.",
          quiz: [
            {
              question:
                "Bir paragraf ichida yangi qatorga o‘tish uchun qaysi teg kerak?",
              options: ["br", "hr", "h1", "img"],
              correct: 0,
              explanation:
                "br yangi paragraf ochmaydi, faqat yangi qatorga o‘tkazadi.",
            },
            {
              question: "Alohida paragraf qaysi teg bilan yoziladi?",
              options: ["hr", "p", "br", "title"],
              correct: 1,
              explanation: "p matnni alohida paragraf qilib ko‘rsatadi.",
            },
          ],
        },
        {
          id: "html-formatting",
          slug: "formatlash",
          title: "Matn semantikasi va formatlash",
          description:
            "strong, em, b, i, mark, code va boshqa matn elementlari",
          sections: [
            {
              id: "urgular",
              title: "Muhimlik va urg‘u: strong va em",
            },
            {
              id: "b-i",
              title: "b, i va u ning vazifasi",
            },
            {
              id: "belgilash",
              title: "Belgilash va tahrirlar",
            },
            {
              id: "kod-iqtibos",
              title: "Kod, qisqartma va iqtibos",
            },
          ],
          content: `<h2 id="urgular">Muhimlik va urg‘u: strong va em</h2>
<p><code>&lt;strong&gt;</code> muhimlik, jiddiylik yoki dolzarblikni bildiradi; <code>&lt;em&gt;</code> esa gapdagi urg'uni ifodalaydi. Ular odatda qalin va kursiv ko'rsatiladi, lekin tanlovni ma'nosiga qarab qiling.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p&gt;&lt;strong&gt;Diqqat:&lt;/strong&gt; fayl o'chiriladi.&lt;/p&gt;
&lt;p&gt;Men &lt;em&gt;aynan shu&lt;/em&gt; kitobni tanladim.&lt;/p&gt;</code></pre>


<h2 id="b-i">b, i va u ning vazifasi</h2>
<p><code>&lt;b&gt;</code> qo'shimcha muhimlik bermasdan e'tibor qaratiladigan matn, <code>&lt;i&gt;</code> boshqa ohangdagi matn yoki terminlar, <code>&lt;u&gt;</code> matn bo'lagidagi izoh yoki belgilash uchun ishlatiladi. Faqat qalinlik, kursiv yoki tagchiziq kerak bo'lsa CSS ishlating.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p&gt;Kalit so'z: &lt;b&gt;HTML&lt;/b&gt;.&lt;/p&gt;
&lt;p&gt;&lt;i&gt;Homo sapiens&lt;/i&gt; — ilmiy nom.&lt;/p&gt;
&lt;p&gt;Xato yozuv: &lt;u&gt;kompyuterlarimz&lt;/u&gt;.&lt;/p&gt;</code></pre>


<h2 id="belgilash">Belgilash va tahrirlar</h2>
<ul><li><code>&lt;mark&gt;</code> — joriy kontekstga tegishli ajratilgan matn.</li><li><code>&lt;del&gt;</code> va <code>&lt;ins&gt;</code> — o'chirilgan va qo'shilgan matn.</li><li><code>&lt;small&gt;</code> — izoh yoki mualliflik kabi yon ma'lumot.</li><li><code>&lt;sup&gt;</code> va <code>&lt;sub&gt;</code> — yuqori va pastki indeks: x², H₂O.</li></ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p&gt;Natija: &lt;mark&gt;HTML&lt;/mark&gt; kursi.&lt;/p&gt;
&lt;p&gt;Narx: &lt;del&gt;100 000&lt;/del&gt; &lt;ins&gt;80 000&lt;/ins&gt; so'm.&lt;/p&gt;
&lt;p&gt;&lt;small&gt;Soliqlar narxga kiritilgan.&lt;/small&gt;&lt;/p&gt;
&lt;p&gt;x&lt;sup&gt;2&lt;/sup&gt; va H&lt;sub&gt;2&lt;/sub&gt;O&lt;/p&gt;</code></pre>


<h2 id="kod-iqtibos">Kod, qisqartma va iqtibos</h2>
<p><code>&lt;code&gt;</code> kod bo'lagini, <code>&lt;pre&gt;</code> esa bo'shliqlari va qatorlari saqlanadigan matnni bildiradi. Ularni birga qo'llash mumkin. HTML kodini matn sifatida chiqarishda maxsus belgilarni entity bilan yozing.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;pre&gt;&lt;code&gt;&amp;lt;p&amp;gt;Salom!&amp;lt;/p&amp;gt;&lt;/code&gt;&lt;/pre&gt;</code></pre>
<p><code>&lt;q&gt;</code> qisqa iqtibos, <code>&lt;blockquote&gt;</code> alohida iqtibos bloki, <code>&lt;cite&gt;</code> asar nomi, <code>&lt;abbr&gt;</code> qisqartma uchun ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;p&gt;U &lt;q&gt;Bilim — kuch&lt;/q&gt; dedi.&lt;/p&gt;
&lt;blockquote&gt;&lt;p&gt;O'qish — izlanishning boshlanishi.&lt;/p&gt;&lt;/blockquote&gt;
&lt;p&gt;Asar: &lt;cite&gt;O'tkan kunlar&lt;/cite&gt;.&lt;/p&gt;
&lt;p&gt;&lt;abbr title="HyperText Markup Language"&gt;HTML&lt;/abbr&gt;&lt;/p&gt;</code></pre>
`,
          codeExample: {
            title: "Formatlash teglari",
            language: "html",
            code: `<p>Bu <strong>juda muhim</strong> ma'lumot.</p>
<p>Bu <em>ta'kidlangan</em> so'z.</p>
<p>Narx: <del>50,000</del> <ins>35,000</ins> so'm</p>
<p>Suv formulasi: H<sub>2</sub>O</p>
<p>Kvadrat: x<sup>2</sup></p>
<p>Bu <mark>sariq</mark> bilan ta'kidlangan.</p>
<p><code>console.log("Salom")</code> — kod misoli</p>`,
          },
          liveEditorDefault: `<p>Bu <strong>qalin</strong> matn.</p>
<p>Bu <em>kursiv</em> matn.</p>
<p>Bu <mark>ta'kidlangan</mark> matn.</p>
<p>H<sub>2</sub>O — suvning formulasi</p>
<p>x<sup>2</sup> + y<sup>2</sup></p>`,
          notes: [
            "Tegni ma'nosiga qarab tanlang, tashqi ko'rinishni CSS orqali boshqaring.",
            "Kod ichidagi < va & belgilarini matn sifatida ko'rsatishda escape qiling.",
          ],
          commonMistakes: [
            "strong va em ni faqat bezak uchun ishlatish.",
            "Har qanday tagchiziqli matnni havolaga o'xshatib yuborish.",
          ],
          practiceTask:
            "Kimyoviy formula yozing: CO₂ (karbonat angidrid). H₂SO₄ (sulfat kislota). E=mc² formulasini yozing.",
          quiz: [
            {
              question: "Semantik muhimlikni bildiruvchi element qaysi?",
              options: ["strong", "span", "br", "style"],
              correct: 0,
              explanation:
                "strong muhimlik, jiddiylik yoki dolzarblik bildiradi.",
            },
            {
              question:
                "Qatorlar va bo'shliqlarni saqlagan kod bloki uchun qaysi juftlik mos?",
              options: ["p va br", "pre va code", "b va i", "ul va li"],
              correct: 1,
              explanation:
                "pre formatni saqlaydi, code esa matnning kod ekanini bildiradi.",
            },
          ],
        },
        {
          id: "html-lists",
          slug: "royxatlar",
          title: "Ro‘yxatlar: ul, ol, li, dl, dt va dd",
          description:
            "Tartibsiz, tartiblangan, ta'rif va ichma-ich ro'yxatlar",
          sections: [
            {
              id: "ul",
              title: "Tartibsiz ro‘yxat",
            },
            {
              id: "ol",
              title: "Tartiblangan ro‘yxat",
            },
            {
              id: "nested",
              title: "Ichma-ich ro‘yxatlar",
            },
            {
              id: "dl",
              title: "Atama va ta’rif ro‘yxati",
            },
          ],
          content: `<h2 id="ul">Tartibsiz ro‘yxat</h2>
<p><code>&lt;ul&gt;</code> tartibi muhim bo'lmagan elementlar uchun: xarid ro'yxati, menyu, xususiyatlar. Har bir band <code>&lt;li&gt;</code> ichida yoziladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;ul&gt;
  &lt;li&gt;Olma&lt;/li&gt;
  &lt;li&gt;Anor&lt;/li&gt;
&lt;/ul&gt;</code></pre>


<h2 id="ol">Tartiblangan ro‘yxat</h2>
<p><code>&lt;ol&gt;</code> ketma-ketlik muhim bo'lganda ishlatiladi: yo'riqnoma, bosqichlar, reyting. Brauzer bandlarni avtomatik ravishda 1, 2, 3 deb raqamlaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;ol&gt;
  &lt;li&gt;Faylni oching&lt;/li&gt;
  &lt;li&gt;Matnni yozing&lt;/li&gt;
&lt;/ol&gt;</code></pre>


<h2 id="nested">Ichma-ich ro‘yxatlar</h2>
<p>Kichik ro'yxatni tegishli <code>li</code> ichiga joylashtiring. Boshqa ul yoki ol ni tashqi ro'yxatga li siz bevosita qo'shmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;ul&gt;
  &lt;li&gt;Frontend
    &lt;ul&gt;&lt;li&gt;HTML&lt;/li&gt;&lt;li&gt;CSS&lt;/li&gt;&lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</code></pre>


<h2 id="dl">Atama va ta’rif ro‘yxati</h2>
<p><code>&lt;dl&gt;</code> atamalar yoki nom-qiymat juftliklarini guruhlaydi. <code>&lt;dt&gt;</code> atamani, <code>&lt;dd&gt;</code> uning ta'rifini bildiradi. Bitta atamaga bir necha ta'rif yoki bir ta'rifga bir necha atama berish mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;dl&gt;
  &lt;dt&gt;HTML&lt;/dt&gt;
  &lt;dd&gt;Sahifa tuzilishini belgilovchi til.&lt;/dd&gt;
&lt;/dl&gt;</code></pre>
`,
          codeExample: {
            title: "Ro'yxat turlari",
            language: "html",
            code: `<!-- Tartibsiz ro'yxat -->
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Tartiblangan ro'yxat -->
<ol>
  <li>Kirish qiling</li>
  <li>Ma'lumotlarni to'ldiring</li>
  <li>Tasdiqlang</li>
</ol>

<!-- Ichma-ich ro'yxat -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
    </ul>
  </li>
</ul>`,
          },
          liveEditorDefault: `<h2>Mening sevimli dasturlash tillari</h2>
<ol>
  <li>JavaScript</li>
  <li>Python</li>
  <li>TypeScript</li>
</ol>

<h2>Web texnologiyalari</h2>
<ul>
  <li>HTML — tuzilish</li>
  <li>CSS — ko'rinish</li>
  <li>JS — harakat</li>
</ul>
<dl>
  <dt>HTML</dt>
  <dd>Sahifa tuzilishini belgilovchi til.</dd>
  <dt>CSS</dt>
  <dd>Sahifa ko‘rinishini boshqaruvchi til.</dd>
</dl>`,
          notes: [
            "Ro'yxat bandlarini li ichida, ichki ro'yxatni tegishli band ichida yozing.",
            "dl da atamalar dt, ta'riflar dd bilan beriladi.",
          ],
          commonMistakes: [
            "Ichki ul yoki ol ni li siz tashqi ro'yxatga qo'shish.",
            "Ketma-ketlik ma'noli bo'lganda ul ishlatish.",
          ],
          practiceTask:
            "Xarid ro'yxati, tayyorlash bosqichlari, ichma-ich kurs rejasi va HTML atamalari lug'atini bitta sahifada yarating.",
          quiz: [
            {
              question:
                "Ketma-ket bajariladigan amallar uchun qaysi ro'yxat mos?",
              options: ["ul", "ol", "dl", "p"],
              correct: 1,
              explanation:
                "ol tartibi mazmunli bo'lgan bandlar uchun ishlatiladi.",
            },
            {
              question:
                "Atama va ta'rif juftligi qaysi elementlar bilan yoziladi?",
              options: [
                "ul va li",
                "dl ichida dt va dd",
                "table va tr",
                "div va span",
              ],
              correct: 1,
              explanation:
                "dl atama/ta'rif guruhlari, dt atama, dd ta'rif uchun.",
            },
            {
              question: "Ichki ro'yxat qayerga joylashtiriladi?",
              options: [
                "Tashqi ul dan oldin",
                "Tegishli li ichiga",
                "Faqat head ichiga",
                "Li siz ul ichiga",
              ],
              correct: 1,
              explanation:
                "Ichki ro'yxat tegishli bandning li elementi ichida bo'ladi.",
            },
          ],
        },
        {
          id: "html-tables",
          slug: "jadvallar",
          title: "Jadvallar va ma’lumotlarni guruhlash",
          description:
            "table, caption, thead, tbody, tfoot, scope, colspan va rowspan",
          sections: [
            {
              id: "asosiy",
              title: "Qatorlar va kataklar",
            },
            {
              id: "guruhlar",
              title: "Sarlavha va qator guruhlari",
            },
            {
              id: "scope",
              title: "scope: sarlavha qaysi kataklarga tegishli?",
            },
            {
              id: "birlashtirish",
              title: "Kataklarni birlashtirish",
            },
          ],
          content: `<h2 id="asosiy">Qatorlar va kataklar</h2>
<p>Jadvallar bog'langan ma'lumotlarni qator va ustunlarda ko'rsatadi. <code>table</code> konteyner, <code>tr</code> qator, <code>th</code> sarlavha katagi, <code>td</code> ma'lumot katagidir. Sahifa maketini jadval bilan yaratmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;table border="1"&gt;
  &lt;tr&gt;&lt;th&gt;Kurs&lt;/th&gt;&lt;th&gt;Soat&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;HTML&lt;/td&gt;&lt;td&gt;20&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>


<h2 id="guruhlar">Sarlavha va qator guruhlari</h2>
<p><code>&lt;caption&gt;</code> jadvalning nomi yoki qisqa tavsifini beradi. <code>thead</code> sarlavha qatorlarini, <code>tbody</code> asosiy ma'lumotlarni, <code>tfoot</code> yakuniy yoki jami qatorlarini guruhlaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;table border="1"&gt;
  &lt;caption&gt;Kurs davomiyligi&lt;/caption&gt;
  &lt;thead&gt;&lt;tr&gt;&lt;th&gt;Kurs&lt;/th&gt;&lt;th&gt;Soat&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;
  &lt;tbody&gt;&lt;tr&gt;&lt;td&gt;HTML&lt;/td&gt;&lt;td&gt;20&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;
  &lt;tfoot&gt;&lt;tr&gt;&lt;th&gt;Jami&lt;/th&gt;&lt;td&gt;20&lt;/td&gt;&lt;/tr&gt;&lt;/tfoot&gt;
&lt;/table&gt;</code></pre>


<h2 id="scope">scope: sarlavha qaysi kataklarga tegishli?</h2>
<p><code>&lt;th&gt;</code> sarlavha katagini bildiradi. <code>scope</code> esa shu sarlavha <strong>ustunga tegishlimi yoki qatorgami</strong> — shuni aniq ko‘rsatadi.</p>
<ul>
  <li><code>scope="col"</code> — <strong>ustun sarlavhasi</strong>. <code>col</code> inglizcha “column”, ya’ni ustun so‘zidan olingan. Sarlavha shu ustundagi ma’lumotlarni tushuntiradi. Masalan, tepadagi “Soat” sarlavhasi uning pastidagi 20 va 30 sonlari nimani bildirishini aytadi.</li>
  <li><code>scope="row"</code> — <strong>qator sarlavhasi</strong>. <code>row</code> — qator degani. Sarlavha shu qatordagi ma’lumotlarni tushuntiradi. Masalan, chapdagi “HTML” sarlavhasi uning yonidagi 20 soni qaysi kursga tegishli ekanini bildiradi.</li>
</ul>
<p>Quyidagi jadvalda “Kurs” va “Soat” — ustun sarlavhalari, “HTML” va “CSS” esa qator sarlavhalari:</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th scope="col"&gt;Kurs&lt;/th&gt;
    &lt;th scope="col"&gt;Soat&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;&lt;th scope="row"&gt;HTML&lt;/th&gt;&lt;td&gt;20&lt;/td&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;th scope="row"&gt;CSS&lt;/th&gt;&lt;td&gt;30&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
<p><strong>20 ni o‘qishda:</strong> ustun sarlavhasi “Soat”, qator sarlavhasi “HTML”. Demak, <strong>HTML kursi — 20 soat</strong>. Xuddi shu tartibda CSS kursi 30 soat ekanini tushunamiz.</p>
<p><code>scope</code> jadvalning ko‘rinishini o‘zgartirmaydi va kataklarni birlashtirmaydi. U jadvaldagi bog‘lanishni bildiradi. Ayniqsa, sahifani ovozli o‘qiydigan dasturlarga son qaysi qator va ustunga tegishli ekanini aniqlashda yordam beradi.</p>


<h2 id="birlashtirish">Kataklarni birlashtirish</h2>
<p><code>colspan="2"</code> katakni ikki ustun, <code>rowspan="2"</code> ikki qator bo'ylab yoyadi. Qolgan kataklarni yozishda band bo'lgan joylarni hisobga oling. Chegara, bo'shliq va ranglarni CSS bilan bering.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;table border="1"&gt;
  &lt;tr&gt;&lt;th colspan="2"&gt;Kurs jadvali&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td rowspan="2"&gt;HTML&lt;/td&gt;&lt;td&gt;Dushanba&lt;/td&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Chorshanba&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</code></pre>
`,
          codeExample: {
            title: "Jadvallar va ma’lumotlarni guruhlash",
            language: "html",
            code: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #999; padding: 10px; }
</style>
<table border="1">
  <caption>Kurslarga ajratilgan soatlar</caption>
  <thead><tr><th scope="col">Kurs</th><th scope="col">Nazariya</th><th scope="col">Amaliyot</th></tr></thead>
  <tbody>
    <tr><th scope="row">HTML</th><td>8</td><td>12</td></tr>
    <tr><th scope="row">CSS</th><td>10</td><td>20</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Jami</th><td colspan="2">50 soat</td></tr></tfoot>
</table>`,
          },
          liveEditorDefault: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #999; padding: 10px; }
</style>
<table border="1">
  <caption>Kurslarga ajratilgan soatlar</caption>
  <thead><tr><th scope="col">Kurs</th><th scope="col">Nazariya</th><th scope="col">Amaliyot</th></tr></thead>
  <tbody>
    <tr><th scope="row">HTML</th><td>8</td><td>12</td></tr>
    <tr><th scope="row">CSS</th><td>10</td><td>20</td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Jami</th><td colspan="2">50 soat</td></tr></tfoot>
</table>`,
          notes: [
            "Jadvalni sahifa maketi uchun ishlatmang.",
            "caption va scope jadval tuzilishini tushunishga yordam beradi.",
            "Chegara va bo'shliqlarni CSS bilan sozlang.",
          ],
          commonMistakes: [
            "Kataklarni tr dan tashqariga joylashtirish.",
            "colspan yoki rowspan qo'shganda qolgan kataklar sonini noto'g'ri hisoblash.",
          ],
          practiceTask:
            "5 ta dasturlash tilini o'z ichiga olgan jadval yarating: Til nomi, Ishlatilishi, Qiyinlik darajasi ustunlari bilan.",
          quiz: [
            {
              question: "Jadval sarlavha katagi qaysi element?",
              options: ["td", "tr", "th", "caption"],
              correct: 2,
              explanation: "th qator yoki ustun sarlavhasini bildiradi.",
            },
            {
              question:
                "Bitta katakni ikki ustunga yoyish uchun nima yoziladi?",
              options: ["rowspan=2", "colspan=2", "scope=col", "columns=2"],
              correct: 1,
              explanation:
                "colspan ustunlar, rowspan qatorlar bo'ylab birlashtiradi.",
            },
            {
              question: 'scope="row" nimani bildiradi?',
              options: [
                "Jadval nomini",
                "Qator sarlavhasi ekanini",
                "Ikki qatorni birlashtirishni",
                "Chegara rangini",
              ],
              correct: 1,
              explanation:
                "scope sarlavhaning qaysi kataklar bilan bog'liqligini bildiradi.",
            },
          ],
        },
      ],
    },
    {
      title: "Sahifa tuzilishi va semantika",
      lessons: [
        {
          id: "html-block-inline",
          slug: "blok-inline",
          title: "Blok va inline elementlar",
          description: "Blok va inline farqi hamda ularga tegishli teglar",
          sections: [
            {
              id: "block",
              title: "Blok elementlar",
            },
            {
              id: "inline",
              title: "Inline elementlar",
            },
            {
              id: "eslab-qoling",
              title: "Esda qolsin",
            },
          ],
          content: `<p>Bu darsda brauzer elementlarni <strong>CSS bilan ko‘rinishi o‘zgartirilmagan holatda</strong> qanday joylashtirishini o‘rganamiz. Avval blokni, keyin inline elementni alohida ko‘ramiz.</p>

<h2 id="block">1. Blok elementlar</h2>
<p><strong>Blok element yangi qatordan boshlanadi.</strong> Oddiy blok odatda ota elementidagi mavjud kenglikni egallaydi. Undan keyingi oddiy blok ham yangi qatorga tushadi. Masalan, ikkita div ketma-ket yozilsa, biri ikkinchisining ostida chiqadi.</p>
<pre><code>&lt;div&gt;Birinchi blok&lt;/div&gt;
&lt;div&gt;Ikkinchi blok&lt;/div&gt;</code></pre>
<h3>Blok bo‘lib joylashadigan teglar</h3>
<ul>
  <li><strong>Sahifa va bo‘limlar:</strong> <code>&lt;div&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;hgroup&gt;</code>, <code>&lt;search&gt;</code>.</li>
  <li><strong>Matn va sarlavhalar:</strong> <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code>, <code>&lt;h3&gt;</code>, <code>&lt;h4&gt;</code>, <code>&lt;h5&gt;</code>, <code>&lt;h6&gt;</code>, <code>&lt;blockquote&gt;</code>, <code>&lt;pre&gt;</code>, <code>&lt;address&gt;</code>.</li>
  <li><strong>Ro‘yxatlar:</strong> <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>, <code>&lt;menu&gt;</code>, <code>&lt;dl&gt;</code>, <code>&lt;dt&gt;</code>, <code>&lt;dd&gt;</code>.</li>
  <li><strong>Formani guruhlash:</strong> <code>&lt;form&gt;</code>, <code>&lt;fieldset&gt;</code>, <code>&lt;legend&gt;</code>.</li>
  <li><strong>Boshqa bloklar:</strong> <code>&lt;figure&gt;</code>, <code>&lt;figcaption&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;details&gt;</code>.</li>
  <li><strong>Hujjatning asosiy elementlari:</strong> <code>&lt;html&gt;</code>, <code>&lt;body&gt;</code>.</li>
</ul>
<p>Har bir tegni yodlash shart emas. Eng ko‘p ishlatiladiganlari: div, p, sarlavhalar va sahifa bo‘limlari. Vazifaga mos tegni tanlang: div umumiy guruh, p paragraf, section esa mavzuviy bo‘lim uchun.</p>

<h2 id="inline">2. Inline elementlar</h2>
<p><strong>Inline element o‘zidan oldin yangi qator ochmaydi.</strong> Matn bilan bir qatorda davom etadi va faqat kerakli joyni egallaydi. Qatorda joy yetmasa, kontent keyingi qatorga o‘tishi mumkin.</p>
<p>Quyidagi kod uch qatorda yozilgan bo‘lsa ham, natijadagi matn bir qatorda davom etadi:</p>
<pre><code>&lt;span&gt;Men &lt;/span&gt;
&lt;strong&gt;HTML&lt;/strong&gt;
&lt;span&gt; o‘rganyapman.&lt;/span&gt;</code></pre>
<h3>Oddiy inline teglar</h3>
<ul>
  <li><strong>Matn bo‘lagi, havola va yorliq:</strong> <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;label&gt;</code>.</li>
  <li><strong>Ta’kidlash va formatlash:</strong> <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;b&gt;</code>, <code>&lt;i&gt;</code>, <code>&lt;u&gt;</code>, <code>&lt;s&gt;</code>, <code>&lt;small&gt;</code>, <code>&lt;mark&gt;</code>, <code>&lt;sub&gt;</code>, <code>&lt;sup&gt;</code>.</li>
  <li><strong>Matnga qo‘shimcha ma’no:</strong> <code>&lt;abbr&gt;</code>, <code>&lt;cite&gt;</code>, <code>&lt;dfn&gt;</code>, <code>&lt;q&gt;</code>, <code>&lt;time&gt;</code>, <code>&lt;data&gt;</code>, <code>&lt;bdi&gt;</code>, <code>&lt;bdo&gt;</code>.</li>
  <li><strong>Kod va klaviatura yozuvlari:</strong> <code>&lt;code&gt;</code>, <code>&lt;kbd&gt;</code>, <code>&lt;samp&gt;</code>, <code>&lt;var&gt;</code>.</li>
  <li><strong>Tahrir, natija va konteynerlar:</strong> <code>&lt;ins&gt;</code>, <code>&lt;del&gt;</code>, <code>&lt;output&gt;</code>, <code>&lt;map&gt;</code>, <code>&lt;picture&gt;</code>.</li>
</ul>
<p>Span matn ichidagi kichik bo‘lakni ajratadi. Oddiy inline span ga width va height berish uni blok kabi o‘lchamli qilib qo‘ymaydi. Bunday ko‘rinish CSS dagi display bilan boshqariladi.</p>

<h2 id="eslab-qoling">3. Esda qolsin</h2>
<ul>
  <li><strong>Blok:</strong> yangi qatordan boshlanadi. <strong>Inline:</strong> matn qatorida davom etadi.</li>
  <li>CSS dagi <code>display</code> bilan ko‘rinishni o‘zgartirish mumkin. Masalan, div ni inline, span ni block qilib ko‘rsatish mumkin.</li>
  <li>Ko‘rinish va ichiga qanday teg yozish mumkinligi boshqa-boshqa qoidalar. Masalan, p ichiga div yozilmaydi; div ichida esa p bo‘lishi mumkin.</li>
</ul>`,
          codeExample: {
            title: "Blok va inline farqi",
            language: "html",
            code: "<div>Birinchi blok</div>\n<div>Ikkinchi blok</div>\n\n<span>Men </span>\n<strong>HTML</strong>\n<span> o‘rganyapman.</span>",
          },
          liveEditorDefault: `<div>Birinchi blok</div>
<div>Ikkinchi blok</div>

<span>Men </span>
<strong>HTML</strong>
<span> o‘rganyapman.</span>`,
          notes: [
            "Avval div va span farqini tushuning; barcha teglarni birdan yodlash shart emas.",
            "Ro‘yxatlar brauzerning odatiy ko‘rinishiga asoslangan. CSS bilan bu ko‘rinish o‘zgartirilishi mumkin.",
          ],
          commonMistakes: [
            "Input, button va jadval kataklarini oddiy span bilan bir xil inline deb hisoblash.",
            "Elementni CSS bilan inline qilgach, uni istalgan teg ichiga yozish mumkin deb o‘ylash.",
          ],
          practiceTask:
            "Blok namunasidagi ikkita div matnini o‘zgartiring. Keyin inline namunasida o‘z ismingizni span bilan, o‘rganayotgan texnologiyangizni strong bilan yozing. Natijadagi qatorlar farqini kuzating.",
          quiz: [
            {
              question: "Oddiy blok element odatda qanday joylashadi?",
              options: [
                "Yangi qatordan boshlanadi",
                "Doim matn orasida qoladi",
                "Faqat 10 piksel joy oladi",
                "Doim yashirin bo‘ladi",
              ],
              correct: 0,
              explanation:
                "Oddiy blok yangi qatordan boshlanadi va odatda mavjud kenglikni egallaydi.",
            },
            {
              question:
                "Matn ichidagi kichik bo‘lakni yangi qator ochmasdan ajratish uchun qaysi teg mos?",
              options: [
                "&lt;div&gt;",
                "&lt;span&gt;",
                "&lt;section&gt;",
                "&lt;p&gt;",
              ],
              correct: 1,
              explanation:
                "Span odatda inline bo‘lib, matn bilan bir qatorda davom etadi.",
            },
            {
              question:
                "Elementning blok yoki inline ko‘rinishini CSS da nima bilan o‘zgartirish mumkin?",
              options: ["lang", "id", "display", "href"],
              correct: 2,
              explanation:
                "Display elementning sahifada qanday joylashishini boshqaradi. HTML ichma-ich joylashtirish qoidalari esa alohida saqlanadi.",
            },
          ],
        },
        {
          id: "html-semantic",
          slug: "semantik",
          title: "Semantik HTML va sahifa bo‘limlari",
          description:
            "header, nav, main, section, article, aside, footer va media izohlari",
          sections: [
            {
              id: "maqsad",
              title: "Semantik tuzilish nimaga kerak?",
            },
            {
              id: "asosiy",
              title: "Sahifaning asosiy bo‘limlari",
            },
            {
              id: "maqola",
              title: "section, article va aside farqi",
            },
            {
              id: "qoshimcha",
              title: "figure, figcaption, time va address",
            },
          ],
          content: `<h2 id="maqsad">Semantik tuzilish nimaga kerak?</h2>
<p>Semantik elementlar kontent vazifasini anglatadi. Bu kodni tushunish, yordamchi texnologiyalar bilan foydalanish va sahifa tuzilishini aniqlashni osonlashtiradi. Elementni ko'rinishiga emas, mazmuniga qarab tanlang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;nav aria-label="Asosiy menyu"&gt;
  &lt;a href="/"&gt;Bosh sahifa&lt;/a&gt;
&lt;/nav&gt;</code></pre>


<h2 id="asosiy">Sahifaning asosiy bo‘limlari</h2>
<ul><li><code>header</code> — sahifa yoki bo'limning kirish qismi.</li><li><code>nav</code> — asosiy navigatsiya havolalari.</li><li><code>main</code> — sahifaning asosiy noyob kontenti; bir vaqtda ko'rinadigan bitta asosiy main bo'lsin.</li><li><code>footer</code> — sahifa yoki bo'limga oid yakuniy ma'lumotlar.</li></ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;header&gt;&lt;h1&gt;Mening blogim&lt;/h1&gt;&lt;/header&gt;
&lt;nav&gt;&lt;a href="/"&gt;Bosh sahifa&lt;/a&gt;&lt;/nav&gt;
&lt;main&gt;&lt;p&gt;Asosiy kontent.&lt;/p&gt;&lt;/main&gt;
&lt;footer&gt;&lt;p&gt;Muallif: Ali Valiyev&lt;/p&gt;&lt;/footer&gt;</code></pre>


<h2 id="maqola">section, article va aside farqi</h2>
<p><code>section</code> odatda sarlavhali mavzuviy bo'lim. <code>article</code> alohida tarqatish yoki qayta ishlatish mumkin bo'lgan mustaqil kontent: maqola, post yoki izoh. <code>aside</code> asosiy oqimga bilvosita aloqador qo'shimcha ma'lumotdir.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;section&gt;
  &lt;h2&gt;Yangiliklar&lt;/h2&gt;
  &lt;article&gt;&lt;h3&gt;Yangi kurs&lt;/h3&gt;&lt;p&gt;HTML kursi ochildi.&lt;/p&gt;&lt;/article&gt;
&lt;/section&gt;
&lt;aside&gt;&lt;p&gt;Yaqinlashayotgan tadbirlar.&lt;/p&gt;&lt;/aside&gt;</code></pre>


<h2 id="qoshimcha">figure, figcaption, time va address</h2>
<p><code>figure</code> rasm, diagramma yoki boshqa mustaqil materialni, <code>figcaption</code> uning izohini guruhlaydi. <code>time datetime="2026-11-27"</code> vaqtni mashina o'qiydigan shaklda beradi. <code>address</code> sahifa yoki article muallifiga oid aloqa ma'lumotlari uchun ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;figure&gt;
  &lt;img src="tog.jpg" alt="Chimgan tog'lari"&gt;
  &lt;figcaption&gt;Chimgandagi bahor.&lt;/figcaption&gt;
&lt;/figure&gt;
&lt;time datetime="2026-11-27"&gt;27-noyabr&lt;/time&gt;
&lt;address&gt;&lt;a href="mailto:ali@example.com"&gt;Muallifga yozish&lt;/a&gt;&lt;/address&gt;</code></pre>
`,
          codeExample: {
            title: "Semantik sahifa tuzilishi",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <title>Blog</title>
</head>
<body>
  <header>
    <h1>Mening Blogim</h1>
    <nav>
      <ul>
        <li><a href="/">Bosh sahifa</a></li>
        <li><a href="/maqolalar">Maqolalar</a></li>
        <li><a href="/haqimda">Haqimda</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <article>
      <header>
        <h2>HTML o'rganish</h2>
        <time datetime="2024-01-15">15 yanvar, 2024</time>
      </header>
      <p>Bu maqolada HTML asoslarini o'rganamiz...</p>
    </article>

    <aside>
      <h3>Tegishli maqolalar</h3>
      <ul>
        <li><a href="#">CSS asoslari</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 Mening Blogim</p>
    <address>
      <a href="mailto:info@blog.uz">info@blog.uz</a>
    </address>
  </footer>
</body>
</html>`,
          },
          liveEditorDefault: `<header>
  <h1>Mening Saytim</h1>
  <nav>
    <a href="#">Bosh sahifa</a>
    <a href="#">Haqimda</a>
    <a href="#">Aloqa</a>
  </nav>
</header>

<main>
  <article>
    <h2>Birinchi maqola</h2>
    <p>Bu semantik HTML bilan yozilgan maqola.</p>
    <time datetime="2024-01-15">15 yanvar, 2024</time>
  </article>

  <aside>
    <h3>Tegishli</h3>
    <ul>
      <li><a href="#">CSS asoslari</a></li>
    </ul>
  </aside>
</main>

<footer>
  <p>&copy; 2024 Mening Saytim</p>
</footer>`,
          notes: [
            "Semantik teglar vizual maketni o'zidan-o'zi yaratmaydi.",
            "Har bir div ni section bilan almashtirish shart emas; section mavzuviy bo'limdir.",
            "main navigatsiya va takroriy umumiy qismlardan ajratiladi.",
          ],
          commonMistakes: [
            "section ni faqat CSS uchun konteyner sifatida tanlash.",
            "article bilan section ni vazifasiga qaramasdan almashtirish.",
          ],
          practiceTask:
            "Blog bosh sahifasini to'liq semantik teglar bilan yarating: header, nav, main (3 ta article), aside, footer.",
          quiz: [
            {
              question: "Mustaqil maqola uchun qaysi element mos?",
              options: ["article", "span", "nav", "hr"],
              correct: 0,
              explanation:
                "article alohida ishlatilishi mumkin bo'lgan mustaqil kontent uchun.",
            },
            {
              question:
                "Sahifaning asosiy noyob kontenti qaysi elementga tegishli?",
              options: ["footer", "main", "aside", "head"],
              correct: 1,
              explanation: "main sahifaning asosiy noyob kontentini bildiradi.",
            },
            {
              question: "figure ichidagi izoh qaysi element bilan yoziladi?",
              options: ["legend", "caption", "figcaption", "label"],
              correct: 2,
              explanation: "figcaption figure ichidagi materialga izoh beradi.",
            },
          ],
        },
      ],
    },
    {
      title: "Havolalar, rasmlar va media",
      lessons: [
        {
          id: "html-links",
          slug: "havolalar",
          title: "Havolalar va sahifalar orasida navigatsiya",
          description:
            "a, URL, anchor, target, rel, download, email va telefon",
          sections: [
            {
              id: "href",
              title: "href va manzil turlari",
            },
            {
              id: "target",
              title: "Ochish joyi va xavfsizlik",
            },
            {
              id: "maxsus",
              title: "Email, telefon va fayl yuklash",
            },
            {
              id: "matn",
              title: "Tushunarli havola matni",
            },
          ],
          content: `<h2 id="href">href va manzil turlari</h2>
<p><code>&lt;a href="..."&gt;</code> havola yaratadi. To'liq URL boshqa saytga, nisbiy yo'l joriy sayt fayliga olib boradi. <code>#aloqa</code> esa id si aloqa bo'lgan elementga o'tadi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="https://example.com"&gt;Boshqa sayt&lt;/a&gt;
&lt;a href="about.html"&gt;Biz haqimizda&lt;/a&gt;
&lt;a href="#aloqa"&gt;Aloqaga o'tish&lt;/a&gt;
&lt;h2 id="aloqa"&gt;Aloqa&lt;/h2&gt;</code></pre>


<h2 id="target">Ochish joyi va xavfsizlik</h2>
<p><code>target="_self"</code> joriy oynada, <code>target="_blank"</code> yangi oynada yoki tabda ochadi. Tashqi havolalarda <code>rel="noopener"</code> yangi sahifaning ochuvchi oynaga kirishini cheklaydi; <code>noreferrer</code> qo'shimcha ravishda referrer ma'lumotini yubormaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="https://example.com" target="_blank" rel="noopener noreferrer"&gt;
  Saytni yangi tabda ochish
&lt;/a&gt;</code></pre>


<h2 id="maxsus">Email, telefon va fayl yuklash</h2>
<p><code>mailto:info@example.com</code> email ilovasini, <code>tel:+998901234567</code> telefon ilovasini ochishi mumkin. <code>download</code> brauzerdan resursni yuklab olishni so'raydi; uning ishlashi manba va brauzer cheklovlariga bog'liq.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="mailto:info@example.com"&gt;Email yozish&lt;/a&gt;
&lt;a href="tel:+998901234567"&gt;Qo'ng'iroq qilish&lt;/a&gt;
&lt;a href="qollanma.pdf" download&gt;Qo'llanmani yuklash&lt;/a&gt;</code></pre>


<h2 id="matn">Tushunarli havola matni</h2>
<p>Havola matni qayerga olib borishini bildirsin: “HTML qo'llanmasini yuklab olish”. Harakat bajarish uchun button, manzilga o'tish uchun a ishlating. title atributi tushunarli havola matni o'rnini bosmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="html-qollanma.pdf" download&gt;HTML qo'llanmasini yuklab olish&lt;/a&gt;
&lt;button type="button"&gt;Menyuni ochish&lt;/button&gt;</code></pre>
`,
          codeExample: {
            title: "Havola turlari",
            language: "html",
            code: `<!-- Oddiy havola -->
<a href="https://google.com">Google ga o'ting</a>

<!-- Yangi tabda ochish -->
<a href="https://google.com" target="_blank" rel="noopener noreferrer">
  Google (yangi tab)
</a>

<!-- Sahifa ichida anchor -->
<a href="#kirish">Kirish bo'limiga o'ting</a>

<!-- Email havolasi -->
<a href="mailto:info@example.com">Email yuborish</a>

<!-- Telefon havolasi -->
<a href="tel:+998901234567">+998 90 123 45 67</a>

<!-- Fayl yuklab olish -->
<a href="/resume.pdf" download>CV yuklab olish</a>`,
          },
          liveEditorDefault: `<h2>Foydali havolalar</h2>
<p><a href="https://google.com" target="_blank">Google</a></p>
<p><a href="https://wikipedia.org" target="_blank">Wikipedia</a></p>
<p><a href="mailto:test@test.com">Email yuborish</a></p>
<p><a href="#yuqori">Yuqoriga qaytish</a></p>`,
          notes: [
            "Anchor havola fragmenti kerakli element id siga mos bo'lsin.",
            "Yangi oynaga ochiladigan havolalarda noopener ni xavfsizlik maqsadida aniq yozish mumkin.",
            "Havola matni manzilning vazifasini bildirsin.",
          ],
          commonMistakes: [
            "Havola ichiga boshqa havola joylashtirish.",
            "Amal bajarish uchun button o'rniga href=# ishlatish.",
          ],
          practiceTask:
            "3 ta havola yarating: 1) Google ga tashqi havola, 2) email havolasi, 3) sahifa ichidagi anchor havola.",
          quiz: [
            {
              question: 'Sahifadagi id="aloqa" elementiga havola qaysi?',
              options: [
                'href="#aloqa"',
                'src="aloqa"',
                'target="aloqa"',
                'id="#aloqa"',
              ],
              correct: 0,
              explanation:
                "# belgisi bilan berilgan fragment mos id ga o'tadi.",
            },
            {
              question: "noopener ning vazifasi nima?",
              options: [
                "Faylni yuklash",
                "Yangi oynaning ochuvchi oynaga kirishini cheklash",
                "Email yuborish",
                "URL ni qisqartirish",
              ],
              correct: 1,
              explanation:
                "noopener yangi sahifaning window.opener orqali ochuvchi oynaga kirishini cheklaydi.",
            },
          ],
        },
        {
          id: "html-images",
          slug: "rasmlar",
          title: "Rasmlar va moslashuvchan tasvirlar",
          description:
            "img, alt, o'lchamlar, lazy loading, picture, srcset va sizes",
          sections: [
            {
              id: "img",
              title: "Rasm manbai va muqobil matn",
            },
            {
              id: "olcham",
              title: "O‘lcham va sahifaning siljishi",
            },
            {
              id: "yuklash",
              title: "Yuklashni boshqarish",
            },
            {
              id: "responsive",
              title: "srcset, sizes va picture",
            },
          ],
          content: `<h2 id="img">Rasm manbai va muqobil matn</h2>
<p><code>&lt;img src="images/rasm.jpg" alt="..."&gt;</code> rasm chiqaradi; yopuvchi tegi yo'q. src nisbiy yo'l yoki to'liq URL bo'ladi. alt rasmning kontekstdagi ma'nosini bildiradi; faqat bezak rasmlarda <code>alt=""</code> yoziladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;img src="tog.jpg" alt="Qor bilan qoplangan Chimgan cho'qqisi"&gt;
&lt;img src="bezak.svg" alt=""&gt;</code></pre>


<h2 id="olcham">O‘lcham va sahifaning siljishi</h2>
<p><code>width</code> va <code>height</code> atributlarini piksel sonlari bilan yozish rasm uchun nisbatni oldindan ajratadi va yuklanishdagi siljishni kamaytiradi. Moslashuvchan ko'rinishni CSS dagi max-width va height orqali boshqaring; HTML o'lcham atributlarida foiz yozmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;img src="tog.jpg" alt="Chimgan tog'lari" width="600" height="400"
     style="max-width: 100%; height: auto"&gt;</code></pre>


<h2 id="yuklash">Yuklashni boshqarish</h2>
<p><code>loading="lazy"</code> ekrandan tashqaridagi rasmlarni kechroq yuklaydi. Birinchi ekrandagi asosiy rasmni asossiz kechiktirmang. <code>decoding="async"</code> dekodlashni boshqa kontentni ko'rsatishdan ajratishni so'raydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;img src="galereya.jpg" alt="Ko'rgazma zali"
     loading="lazy" decoding="async" width="600" height="400"&gt;</code></pre>


<h2 id="responsive">srcset, sizes va picture</h2>
<p><code>srcset</code> bir rasmning turli o'lchamlarini taklif qiladi, <code>sizes</code> esa ekranga qarab rasm qancha joy olishini bildiradi. Brauzer mos variantni tanlaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;img src="tog-600.jpg" alt="Tog' manzarasi"
     srcset="tog-600.jpg 600w, tog-1200.jpg 1200w"
     sizes="(max-width: 600px) 100vw, 600px"&gt;</code></pre>
<p><code>&lt;picture&gt;</code> ichidagi source elementlari format yoki ekran shartiga ko'ra manba beradi. Oxirida har doim src va alt bilan img bo'lsin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;picture&gt;
  &lt;source srcset="tog.avif" type="image/avif"&gt;
  &lt;source srcset="tog.webp" type="image/webp"&gt;
  &lt;img src="tog.jpg" alt="Tog' manzarasi"&gt;
&lt;/picture&gt;</code></pre>
`,
          codeExample: {
            title: "Rasm ishlatish",
            language: "html",
            code: `<!-- Oddiy rasm -->
<img src="foto.jpg" alt="Mening fotom" />

<!-- O'lcham bilan -->
<img
  src="https://picsum.photos/400/200"
  alt="Tasodifiy rasm"
  width="400"
  height="200"
/>

<!-- Responsive rasm -->
<img
  src="logo.png"
  alt="Kompaniya logosi"
  width="400"
/>

<!-- Havola ichida rasm -->
<a href="https://example.com">
  <img src="banner.jpg" alt="Saytga kirish" />
</a>`,
          },
          liveEditorDefault: `<h2>Rasmlar misoli</h2>
<img
  src="https://picsum.photos/300/200"
  alt="Tasodifiy chiroyli rasm"
  width="300"
  height="200"
/>
<p>Bu rasm Picsum Photos dan yuklandi.</p>`,
          notes: [
            'Mazmunli rasmga tushunarli alt, bezak rasmga alt="" yozing.',
            "width va height HTML atributlari son bilan beriladi; foizli ko'rinish CSS da belgilanadi.",
          ],
          commonMistakes: [
            "Alt matnni fayl nomi bilan almashtirish.",
            "Asosiy birinchi ekran rasmini lazy yuklash.",
            "HTML width atributiga foizli qiymat yozish.",
          ],
          practiceTask:
            "picsum.photos dan 3 ta rasm qo'shing, har biriga mos alt matn yozing va o'lchamlarini belgilang.",
          quiz: [
            {
              question:
                "Faqat bezak bo'lgan rasmning alt qiymati qanday bo'lishi kerak?",
              options: [
                "Fayl nomi",
                'Bo\'sh: alt=""',
                "Har doim 'rasm'",
                "Yozilmaydi",
              ],
              correct: 1,
              explanation:
                "Bezak rasm uchun bo'sh alt yordamchi texnologiyaga uni o'tkazib yuborishni bildiradi.",
            },
            {
              question:
                "Rasm o'lchamlarini HTML da oldindan berish nimaga yordam beradi?",
              options: [
                "Parolni yashirishga",
                "Yuklanishdagi maket siljishini kamaytirishga",
                "URL ni almashtirishga",
                "Formani yuborishga",
              ],
              correct: 1,
              explanation:
                "width va height rasm nisbatini oldindan ajratishga yordam beradi.",
            },
            {
              question:
                "Bir rasmning turli o'lchamli variantlarini qaysi atribut beradi?",
              options: ["srcset", "alt", "title", "lang"],
              correct: 0,
              explanation:
                "srcset turli manbalarni, sizes esa ularning ko'rsatiladigan joyini bildiradi.",
            },
          ],
        },
        {
          id: "html-media",
          slug: "media",
          title: "Audio va video: manbalar, subtitr va boshqaruv",
          description: "audio, video, source, track va media atributlari",
          sections: [
            {
              id: "elementlar",
              title: "audio va video",
            },
            {
              id: "source",
              title: "Bir necha format va yuklash",
            },
            {
              id: "atributlar",
              title: "Ijro va ko‘rinish atributlari",
            },
            {
              id: "track",
              title: "Subtitr va matn muqobili",
            },
          ],
          content: `<h2 id="elementlar">audio va video</h2>
<p><code>audio</code> ovoz, <code>video</code> video ijro etadi. <code>controls</code> brauzer boshqaruvlarini ko'rsatadi. Media manbasini src bilan yoki ichki source elementlari bilan bering. Qo'llanmasa ko'rinadigan matn va yuklash havolasini ham yozing.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;audio src="dars.mp3" controls&gt;
  &lt;a href="dars.mp3"&gt;Audioni yuklash&lt;/a&gt;
&lt;/audio&gt;
&lt;video src="dars.mp4" controls&gt;
  &lt;a href="dars.mp4"&gt;Videoni yuklash&lt;/a&gt;
&lt;/video&gt;</code></pre>


<h2 id="source">Bir necha format va yuklash</h2>
<p><code>&lt;source src="video.mp4" type="video/mp4"&gt;</code> kabi variantlardan brauzer qo'llab-quvvatlaganini tanlaydi. <code>preload="none"</code>, <code>metadata</code> yoki <code>auto</code> oldindan yuklash bo'yicha maslahat beradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;video controls preload="metadata"&gt;
  &lt;source src="dars.webm" type="video/webm"&gt;
  &lt;source src="dars.mp4" type="video/mp4"&gt;
&lt;/video&gt;</code></pre>


<h2 id="atributlar">Ijro va ko‘rinish atributlari</h2>
<p><code>loop</code> takroriy ijro, <code>muted</code> ovozsiz boshlanish, <code>autoplay</code> avtomatik ijro so'rovini bildiradi. Brauzer autoplay ni cheklashi mumkin. Video uchun <code>poster</code> boshlang'ich tasvir, <code>width</code>/<code>height</code> o'lcham va <code>playsinline</code> ichki ijro uchun ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;video src="lavha.mp4" autoplay muted loop playsinline
       poster="muqova.jpg" width="400" height="225" controls&gt;
&lt;/video&gt;</code></pre>


<h2 id="track">Subtitr va matn muqobili</h2>
<p><code>&lt;track kind="captions" src="subtitr.vtt" srclang="uz" label="O'zbekcha"&gt;</code> video uchun matn yo'lagi beradi. Eshitish imkoniyati cheklanganlar uchun subtitr va zarur holatda transkript taqdim eting.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;video src="dars.mp4" controls&gt;
  &lt;track kind="captions" src="subtitr.vtt" srclang="uz" label="O'zbekcha"&gt;
&lt;/video&gt;
&lt;p&gt;Transkript: Bugun HTML tuzilishini o'rganamiz.&lt;/p&gt;</code></pre>
`,
          codeExample: {
            title: "Audio va video: manbalar, subtitr va boshqaruv",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><title>Audio va video</title></head>
<body>
<h1>Audio va video</h1>
<p>Quyidagi manbalarni o'z media fayllaringiz bilan almashtiring. Ular loyihada bo'lmasa, ijro boshlanmaydi.</p>
<h2>Video va subtitr</h2>
<video controls width="400" preload="metadata">
  <source src="dars.webm" type="video/webm">
  <source src="dars.mp4" type="video/mp4">
  <track kind="captions" src="subtitr.vtt" srclang="uz" label="O'zbekcha" default>
  Brauzeringiz videoni qo'llab-quvvatlamaydi. <a href="dars.mp4">Videoni yuklash</a>
</video>
<h2>Audio</h2>
<audio controls preload="none">
  <source src="dars.mp3" type="audio/mpeg">
  <source src="dars.ogg" type="audio/ogg">
  <a href="dars.mp3">Audioni yuklash</a>
</audio>
<h2>Matn transkripti</h2>
<p>Bu bo'limga audio yoki video mazmunining matnli muqobilini yozing.</p>
</body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><title>Audio va video</title></head>
<body>
<h1>Audio va video</h1>
<p>Quyidagi manbalarni o'z media fayllaringiz bilan almashtiring. Ular loyihada bo'lmasa, ijro boshlanmaydi.</p>
<h2>Video va subtitr</h2>
<video controls width="400" preload="metadata">
  <source src="dars.webm" type="video/webm">
  <source src="dars.mp4" type="video/mp4">
  <track kind="captions" src="subtitr.vtt" srclang="uz" label="O'zbekcha" default>
  Brauzeringiz videoni qo'llab-quvvatlamaydi. <a href="dars.mp4">Videoni yuklash</a>
</video>
<h2>Audio</h2>
<audio controls preload="none">
  <source src="dars.mp3" type="audio/mpeg">
  <source src="dars.ogg" type="audio/ogg">
  <a href="dars.mp3">Audioni yuklash</a>
</audio>
<h2>Matn transkripti</h2>
<p>Bu bo'limga audio yoki video mazmunining matnli muqobilini yozing.</p>
</body>
</html>`,
          notes: [
            "Brauzer autoplay so'rovini bloklashi mumkin.",
            "Zarur formatlar, subtitr va matn muqobilini taqdim eting.",
            "Controls foydalanuvchiga ijroni boshqarish imkonini beradi.",
          ],
          commonMistakes: [
            "Foydalanuvchi roziligisiz ovozli autoplay ga tayanish.",
            "Muhim video uchun subtitr yoki transkript bermaslik.",
          ],
          practiceTask:
            "Video va audio elementlarini controls bilan yarating. O'z fayllaringiz uchun source variantlari, video uchun VTT subtitr, yuklash havolasi va matn transkripti qo'shing.",
          quiz: [
            {
              question: "Audio/video boshqaruvlarini qaysi atribut ko'rsatadi?",
              options: ["panel", "controls", "player", "open"],
              correct: 1,
              explanation:
                "controls brauzerning media boshqaruvlarini ko'rsatadi.",
            },
            {
              question:
                "Video uchun subtitr yo'lagi qaysi element bilan beriladi?",
              options: ["track", "caption", "label", "meta"],
              correct: 0,
              explanation:
                "track matn yo'laklarini, masalan captions yoki subtitles ni beradi.",
            },
          ],
        },
        {
          id: "html-iframe",
          slug: "iframe",
          title: "iframe: tashqi kontent va xavfsizlik",
          description:
            "Embed, title, sandbox, allow, lazy loading va fullscreen",
          sections: [
            {
              id: "embed",
              title: "Tashqi sahifani joylashtirish",
            },
            {
              id: "atributlar",
              title: "Nomi, o‘lchami va yuklash",
            },
            {
              id: "ruxsat",
              title: "sandbox va funksiyalarga ruxsat",
            },
            {
              id: "siyosat",
              title: "Manbani tanlash va siyosatlar",
            },
          ],
          content: `<h2 id="embed">Tashqi sahifani joylashtirish</h2>
<p><code>&lt;iframe&gt;</code> boshqa HTML hujjatini sahifa ichida ko'rsatadi. Video platformasi, xarita yoki vidjet uchun xizmatning embed manzilidan foydalaning. Tashqi sayt xavfsizlik siyosati tufayli iframe da ochilmasligi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;iframe src="https://www.youtube.com/embed/VIDEO_ID"
        title="HTML darsi"&gt;&lt;/iframe&gt;</code></pre>


<h2 id="atributlar">Nomi, o‘lchami va yuklash</h2>
<p><code>src</code> manba, <code>title</code> freym vazifasini bildiruvchi nom, <code>width</code> va <code>height</code> o'lchamlarni beradi. <code>loading="lazy"</code> ekrandan tashqaridagi freymni kechiktiradi. Chegarani eskirgan frameborder o'rniga CSS bilan boshqaring.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;iframe src="https://example.com/embed" title="Namuna hujjati"
        width="400" height="240" loading="lazy"
        style="border: 0"&gt;&lt;/iframe&gt;</code></pre>


<h2 id="ruxsat">sandbox va funksiyalarga ruxsat</h2>
<p><code>sandbox</code> kontent imkoniyatlarini cheklaydi; bo'sh sandbox eng qat'iy boshlang'ich cheklovlarni yoqadi. Faqat kerakli ruxsatlarni qo'shing. <code>allow</code> fullscreen yoki boshqa funksiyalarga ruxsat siyosatini belgilaydi; <code>allowfullscreen</code> to'liq ekran uchun ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;iframe src="https://video.example.com/embed" title="Video"
        sandbox="allow-scripts" allow="fullscreen" allowfullscreen&gt;
&lt;/iframe&gt;</code></pre>
<p>Ishonchsiz kontentni izolyatsiyasiz yuklamang. Ayniqsa bir xil origin kontentida allow-scripts va allow-same-origin ruxsatlarini birga berish sandbox himoyasini zaiflashtirishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;iframe src="https://widget.example.com" title="Tashqi vidjet"
        sandbox="allow-scripts"&gt;
&lt;/iframe&gt;
&lt;!-- Ishonchsiz kontentga allow-same-origin qo'shmang. --&gt;</code></pre>


<h2 id="siyosat">Manbani tanlash va siyosatlar</h2>
<p>Kontent xavfsizligi siyosati (CSP) qaysi manbalar yuklanishini cheklashi mumkin. Freymdagi sahifa boshqa originda bo'lsa, asosiy sahifa uning DOM iga bevosita kira olmaydi. O'zaro xabar almashishda postMessage va origin tekshiruvi kerak bo'ladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>window.addEventListener('message', (event) =&gt; {
  if (event.origin !== 'https://widget.example.com') return;
  console.log(event.data);
});</code></pre>
`,
          codeExample: {
            title: "iframe: tashqi kontent va xavfsizlik",
            language: "html",
            code: `<h1>Izolyatsiyalangan tashqi kontent</h1>
<p>Quyidagi iframe srcdoc orqali alohida HTML hujjatini ko'rsatadi. Haqiqiy xizmat embed kodi bilan ishlaganda src manzilidan foydalaniladi.</p>
<iframe
  title="Ichki namuna hujjati"
  sandbox
  loading="lazy"
  width="400"
  height="220"
  style="max-width: 100%; border: 1px solid #ccc"
  srcdoc="<html lang='uz'><head><title>Namuna</title></head><body><h2>Salom, iframe!</h2><p>Bu kontent alohida hujjatda.</p></body></html>"
></iframe>`,
          },
          liveEditorDefault: `<h1>Izolyatsiyalangan tashqi kontent</h1>
<p>Quyidagi iframe srcdoc orqali alohida HTML hujjatini ko'rsatadi. Haqiqiy xizmat embed kodi bilan ishlaganda src manzilidan foydalaniladi.</p>
<iframe
  title="Ichki namuna hujjati"
  sandbox
  loading="lazy"
  width="400"
  height="220"
  style="max-width: 100%; border: 1px solid #ccc"
  srcdoc="<html lang='uz'><head><title>Namuna</title></head><body><h2>Salom, iframe!</h2><p>Bu kontent alohida hujjatda.</p></body></html>"
></iframe>`,
          notes: [
            "Har bir iframe uchun mazmunini bildiruvchi title yozing.",
            "Faqat zarur sandbox va allow ruxsatlarini bering.",
            "Iframe chegarasini CSS bilan boshqaring.",
          ],
          commonMistakes: [
            "Oddiy sahifa manzilini har doim embed qilish mumkin deb hisoblash.",
            "Ishonchsiz freymga ortiqcha ruxsat berish.",
          ],
          practiceTask:
            "Title, sandbox va srcdoc bilan izolyatsiyalangan namuna yarating. Keyin ishonchli xizmatning embed manzilini src orqali ulab, faqat zarur allow ruxsatlarini qo'shing.",
          quiz: [
            {
              question:
                "iframe ichidagi kontent imkoniyatlarini qaysi atribut cheklaydi?",
              options: ["sandbox", "title", "width", "loading"],
              correct: 0,
              explanation: "sandbox freym imkoniyatlariga cheklovlar qo'yadi.",
            },
            {
              question:
                "iframe ning vazifasini yordamchi texnologiyaga tushuntiruvchi atribut qaysi?",
              options: ["name", "title", "src", "height"],
              correct: 1,
              explanation:
                "title freym mazmunini bildiruvchi tushunarli nom beradi.",
            },
          ],
        },
      ],
    },
    {
      title: "Formalar va foydalanuvchi ma’lumotlari",
      lessons: [
        {
          id: "html-forms",
          slug: "formalar",
          title: "HTML formalar: maydonlar, tanlovlar va validatsiya",
          description:
            "form, input turlari, label, button, select, textarea va fieldset",
          sections: [
            {
              id: "form",
              title: "Forma va ma’lumot yuborish",
            },
            {
              id: "label",
              title: "Label va maydonni bog‘lash",
            },
            {
              id: "matn",
              title: "Matn va son kiritish turlari",
            },
            {
              id: "tanlov",
              title: "Checkbox va radio",
            },
            {
              id: "maxsus",
              title: "Sana, rang, diapazon va fayl",
            },
            {
              id: "select",
              title: "Select, option, optgroup va datalist",
            },
            {
              id: "textarea",
              title: "Ko‘p qatorli matn: textarea",
            },
            {
              id: "fieldset",
              title: "Fieldset va legend",
            },
            {
              id: "validation",
              title: "Validatsiya va maydon holatlari",
            },
            {
              id: "button",
              title: "Tugmalar va forma yuborish",
            },
          ],
          content: `<h2 id="form">Forma va ma’lumot yuborish</h2>
<p><code>&lt;form&gt;</code> foydalanuvchi ma'lumotlarini guruhlaydi. <code>action</code> yuborish manzili, <code>method="get"</code> URL query orqali, <code>method="post"</code> esa so'rov tanasi orqali yuborishni belgilaydi. POST o'zi shifrlash bermaydi: maxfiy ma'lumot uchun HTTPS zarur.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;form action="https://example.com/aloqa" method="post"&gt;
  &lt;input name="ism" type="text"&gt;
  &lt;button type="submit"&gt;Yuborish&lt;/button&gt;
&lt;/form&gt;</code></pre>
<p>Yuboriladigan maydonda <code>name</code> bo'lishi kerak; id uning o'rnini bosmaydi. <code>enctype="multipart/form-data"</code> fayl yuklashda kerak bo'ladi. autocomplete brauzer avtoto'ldirishini boshqaradi; novalidate brauzer validatsiyasini o'chiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;form action="/fayl-yuklash" method="post" enctype="multipart/form-data"&gt;
  &lt;input type="file" name="hujjat"&gt;
  &lt;button type="submit"&gt;Yuklash&lt;/button&gt;
&lt;/form&gt;</code></pre>


<h2 id="label">Label va maydonni bog‘lash</h2>
<p><code>&lt;label for="ism"&gt;Ism&lt;/label&gt;</code> ni <code>&lt;input id="ism" name="ism"&gt;</code> bilan bog'lang yoki input ni label ichiga joylashtiring. Yorliqni bosish maydonni faollashtiradi. Placeholder yordamchi misol bo'lishi mumkin, lekin label o'rnini bosmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label for="ism"&gt;Ism&lt;/label&gt;
&lt;input id="ism" name="ism" placeholder="Masalan, Ali"&gt;</code></pre>


<h2 id="matn">Matn va son kiritish turlari</h2>
<ul><li><code>text</code> — oddiy matn; <code>password</code> — ekranda yashirilgan matn.</li><li><code>email</code> va <code>url</code> — format tekshiruvi; <code>tel</code> — telefon maydoni, telefon formatini o'zi tekshirmaydi.</li><li><code>search</code> — qidiruv; <code>number</code> — son, min, max va step bilan.</li><li><code>hidden</code> — ko'rinmaydigan yuboriluvchi qiymat; uni foydalanuvchi o'zgartira oladi, maxfiy saqlov emas.</li></ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input type="text" name="ism"&gt;
&lt;input type="password" name="parol"&gt;
&lt;input type="email" name="email"&gt;
&lt;input type="url" name="sayt"&gt;
&lt;input type="tel" name="telefon"&gt;
&lt;input type="search" name="qidiruv"&gt;
&lt;input type="number" name="son" min="1" max="10" step="1"&gt;
&lt;input type="hidden" name="kurs" value="html"&gt;</code></pre>


<h2 id="tanlov">Checkbox va radio</h2>
<p><code>checkbox</code> mustaqil belgilar yoki bir necha tanlov uchun. <code>radio</code> bir xil name guruhida faqat bitta tanlov uchun. <code>value</code> yuboriluvchi qiymatni, <code>checked</code> boshlang'ich tanlovni bildiradi. Belgilanmagan checkbox va radio odatda yuborilmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label&gt;&lt;input type="checkbox" name="yangiliklar" value="ha"&gt; Yangiliklar&lt;/label&gt;
&lt;label&gt;&lt;input type="radio" name="format" value="online" checked&gt; Onlayn&lt;/label&gt;
&lt;label&gt;&lt;input type="radio" name="format" value="offline"&gt; Oflayn&lt;/label&gt;</code></pre>


<h2 id="maxsus">Sana, rang, diapazon va fayl</h2>
<p><code>date</code>, <code>time</code>, <code>datetime-local</code>, <code>month</code> va <code>week</code> vaqtga oid qiymatlar uchun. <code>datetime-local</code> vaqt zonasini saqlamaydi. <code>color</code> rang, <code>range</code> diapazon, <code>file</code> fayl tanlaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input type="date" name="sana"&gt;
&lt;input type="time" name="vaqt"&gt;
&lt;input type="datetime-local" name="uchrashuv"&gt;
&lt;input type="month" name="oy"&gt;
&lt;input type="week" name="hafta"&gt;
&lt;input type="color" name="rang"&gt;
&lt;input type="range" name="ovoz" min="0" max="100"&gt;</code></pre>
<p>Fayl uchun <code>accept</code> tanlash maslahatini, <code>multiple</code> bir necha fayl tanlashni beradi. Bular serverdagi fayl turi va hajmini tekshirish o'rnini bosmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input type="file" name="rasmlar" accept="image/*" multiple&gt;</code></pre>


<h2 id="select">Select, option, optgroup va datalist</h2>
<p><code>select</code> tanlov ro'yxati, <code>option</code> uning varianti. Option ning value qiymati yuboriladi, selected boshlang'ich tanlov, disabled taqiqlangan variantdir. <code>optgroup label="..."</code> variantlarni guruhlaydi. select da multiple ko'p tanlovni, size ko'rinadigan qatorlar sonini belgilaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;select name="kurs" multiple size="3"&gt;
  &lt;optgroup label="Frontend"&gt;
    &lt;option value="html" selected&gt;HTML&lt;/option&gt;
    &lt;option value="css"&gt;CSS&lt;/option&gt;
    &lt;option value="react" disabled&gt;React — tez orada&lt;/option&gt;
  &lt;/optgroup&gt;
&lt;/select&gt;</code></pre>
<p><code>datalist</code> input ga tavsiya variantlarini beradi: input ning list qiymati datalist id siga mos bo'ladi. Select dan farqli ravishda foydalanuvchi boshqa qiymat ham yozishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input name="shahar" list="shaharlar"&gt;
&lt;datalist id="shaharlar"&gt;
  &lt;option value="Toshkent"&gt;
  &lt;option value="Samarqand"&gt;
&lt;/datalist&gt;</code></pre>


<h2 id="textarea">Ko‘p qatorli matn: textarea</h2>
<p><code>&lt;textarea&gt;</code> alohida element, input type emas. Boshlang'ich matn ochuvchi va yopuvchi teg orasiga yoziladi. rows, cols, maxlength va wrap orqali maydon boshqariladi; o'lchamini foydalanuvchi o'zgartirishi CSS dagi resize bilan sozlanadi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;textarea name="xabar" rows="4" cols="30" maxlength="500" wrap="soft"&gt;
Boshlang'ich xabar.
&lt;/textarea&gt;</code></pre>


<h2 id="fieldset">Fieldset va legend</h2>
<p><code>fieldset</code> o'zaro bog'liq maydonlarni, <code>legend</code> guruh nomini bildiradi. Masalan, aloqa ma'lumotlari yoki yetkazib berish usulini bir guruhga birlashtiring.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;fieldset&gt;
  &lt;legend&gt;Aloqa ma'lumotlari&lt;/legend&gt;
  &lt;label for="email"&gt;Email&lt;/label&gt;
  &lt;input id="email" name="email" type="email"&gt;
&lt;/fieldset&gt;</code></pre>


<h2 id="validation">Validatsiya va maydon holatlari</h2>
<p><code>required</code> majburiy qiymat, <code>minlength</code>/<code>maxlength</code> matn uzunligi, <code>min</code>/<code>max</code>/<code>step</code> son va vaqt chegaralari, <code>pattern</code> mos matn formatini belgilaydi. Ular har bir input turida bir xil ishlamaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input name="login" required minlength="3" maxlength="20" pattern="[a-z]+"&gt;
&lt;input name="yosh" type="number" min="18" max="100" step="1"&gt;</code></pre>
<p><code>disabled</code> maydon o'chiriladi va yuborilmaydi. Qo'llab-quvvatlanadigan maydonda <code>readonly</code> tahrirni to'xtatadi, lekin qiymat yuboriladi. Brauzer validatsiyasi foydalanuvchiga yordam beradi; server har doim ma'lumotni qayta tekshirishi kerak.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;input name="kod" value="HTML-01" readonly&gt;
&lt;input name="chegirma" value="0" disabled&gt;
&lt;!-- kod yuboriladi; disabled bo'lgan chegirma yuborilmaydi. --&gt;</code></pre>


<h2 id="button">Tugmalar va forma yuborish</h2>
<p><code>&lt;button type="submit"&gt;</code> yuboradi, <code>type="reset"</code> boshlang'ich qiymatlarga qaytaradi, <code>type="button"</code> avtomatik yubormaydi. Forma ichidagi button ning type qiymatini aniq yozing. Input ning submit, reset va button turlari ham mavjud, lekin button ichida matn bilan birga boshqa mos HTML kontentni berish mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;button type="submit"&gt;Yuborish&lt;/button&gt;
&lt;button type="reset"&gt;Boshlang'ich holatga qaytarish&lt;/button&gt;
&lt;button type="button"&gt;Oddiy amal&lt;/button&gt;</code></pre>
`,
          codeExample: {
            title: "Ro'yxatdan o'tish formasi",
            language: "html",
            code: `<form action="/submit" method="POST">
  <div>
    <label for="ism">Ismingiz:</label>
    <input type="text" id="ism" name="ism" placeholder="Jasur" required />
  </div>

  <div>
    <label for="email">Email:</label>
    <input type="email" id="email" name="email"
           placeholder="jasur@example.com" required />
  </div>

  <div>
    <label for="parol">Parol:</label>
    <input type="password" id="parol" name="parol"
           minlength="8" required />
  </div>

  <div>
    <label>
      <input type="checkbox" name="shartlar" required />
      Shartlar bilan roziman
    </label>
  </div>

  <button type="submit">Ro'yxatdan o'tish</button>
</form>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kursga yozilish</title></head>
<body>
<h1>Kursga yozilish</h1>
<form action="/royxatdan-otish" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Aloqa ma'lumotlari</legend>
    <p><label for="ism">Ism</label><br><input id="ism" name="ism" required minlength="2" autocomplete="given-name"></p>
    <p><label for="email">Email</label><br><input id="email" name="email" type="email" required autocomplete="email"></p>
    <p><label for="tel">Telefon</label><br><input id="tel" name="tel" type="tel" autocomplete="tel"></p>
  </fieldset>
  <fieldset>
    <legend>O'qish usuli</legend>
    <label><input type="radio" name="format" value="online" checked> Onlayn</label>
    <label><input type="radio" name="format" value="offline"> Oflayn</label>
    <p><label for="kurs">Kurs</label><select id="kurs" name="kurs"><optgroup label="Frontend"><option value="html">HTML</option><option value="css">CSS</option></optgroup></select></p>
    <p><label for="boshlash">Boshlash sanasi</label><input id="boshlash" name="boshlash" type="date"></p>
    <p><label for="fayl">Portfolio fayli</label><input id="fayl" name="portfolio" type="file" accept=".pdf"></p>
    <p><label for="xabar">Xabar</label><br><textarea id="xabar" name="xabar" rows="4" maxlength="500"></textarea></p>
  </fieldset>
  <p><label><input type="checkbox" name="rozilik" value="ha" required> Shartlarga roziman</label></p>
  <button type="submit">Yuborish</button>
  <button type="reset">Tiklash</button>
</form>
<p>Bu namuna forma tuzilishi va brauzer validatsiyasini ko'rsatadi. Qabul qiluvchi server alohida yaratiladi.</p>
</body>
</html>`,
          notes: [
            "Serverga yuboriladigan maydonga name yozing.",
            "POST shifrlash emas; maxfiy ma'lumotni HTTPS orqali yuboring.",
            "disabled qiymat yuborilmaydi; qo'llab-quvvatlanadigan readonly qiymat esa yuboriladi.",
            "Placeholder label o'rnini bosmaydi; textarea esa input turi emas.",
            "Mijozdagi tekshiruvdan qat'i nazar, serverda ham tekshiring.",
          ],
          commonMistakes: [
            "Maydonda id bo'lsa yetarli deb name yozmaslik.",
            "Radio guruhidagi maydonlarga turli name berish.",
            "button type ni yozmay, tasodifan formani yuborish.",
            "POST va hidden ni maxfiylik kafolati deb hisoblash.",
            "Fayl tekshiruvini faqat accept bilan cheklash.",
          ],
          practiceTask:
            "Kursga yozilish formasini yarating: label bilan bog'langan ism/email, radio orqali o'qish usuli, select orqali kurs, sana, portfolio fayli, textarea, rozilik checkbox va submit tugmasi. Maydonlarni fieldset/legend bilan guruhlang; name va validatsiya atributlarini qo'shing.",
          quiz: [
            {
              question:
                "Forma bilan yuboriladigan input da qaysi atribut kerak?",
              options: ["class", "name", "title", "placeholder"],
              correct: 1,
              explanation:
                "name qiymat serverga qaysi kalit bilan yuborilishini bildiradi.",
            },
            {
              question: "POST haqida qaysi fikr to'g'ri?",
              options: [
                "U o'zi ma'lumotni shifrlaydi",
                "Qiymatlar so'rov tanasida yuboriladi; shifrlash uchun HTTPS kerak",
                "U URL query ishlatadi",
                "Unda name kerak emas",
              ],
              correct: 1,
              explanation:
                "POST yuborish usuli, HTTPS esa transport shifrlashini ta'minlaydi.",
            },
            {
              question:
                "Bitta guruhdan bitta variant tanlash uchun nima ishlatiladi?",
              options: [
                "Bir xil name bilan radio",
                "Turli name bilan radio",
                "Faqat textarea",
                "hidden",
              ],
              correct: 0,
              explanation:
                "Bir xil name bilan radio lar bitta tanlov guruhini tashkil qiladi.",
            },
            {
              question:
                "Select da ko'p variant tanlashga qaysi atribut ruxsat beradi?",
              options: ["multi", "multiple", "many", "checked"],
              correct: 1,
              explanation:
                "multiple select da bir nechta variant tanlash imkonini beradi.",
            },
            {
              question:
                "Textarea ning boshlang'ich matni HTML da qayerga yoziladi?",
              options: [
                "value atributiga",
                "Teglar orasiga",
                "name atributiga",
                "rows atributiga",
              ],
              correct: 1,
              explanation:
                "Textarea boshlang'ich matni ochuvchi va yopuvchi teg orasida yoziladi.",
            },
            {
              question:
                "disabled maydon bilan readonly maydonning yuborilishdagi farqi nima?",
              options: [
                "Ikkalasi ham yuborilmaydi",
                "disabled yuborilmaydi, qo'llab-quvvatlanadigan readonly qiymat yuboriladi",
                "Faqat disabled yuboriladi",
                "Farqi yo'q",
              ],
              correct: 1,
              explanation:
                "disabled boshqaruv yuborilmaydi; readonly qo'llab-quvvatlangan maydonda qiymat saqlanib yuboriladi.",
            },
            {
              question:
                "Formani yubormasdan oddiy amal bajaradigan tugma type qaysi?",
              options: ["submit", "reset", "button", "action"],
              correct: 2,
              explanation:
                "type=button o'zidan-o'zi forma yubormaydi yoki tiklamaydi.",
            },
          ],
        },
      ],
    },
    {
      title: "Metama’lumotlar va tashqi resurslar",
      lessons: [
        {
          id: "html-meta-tags",
          slug: "meta-teglar",
          title: "Head, meta teglar va HTML uchun SEO",
          description:
            "title, charset, viewport, description, robots, canonical va ulashish kartalari",
          sections: [
            {
              id: "title",
              title: "Sahifa sarlavhasi va tavsifi",
            },
            {
              id: "charset-viewport",
              title: "Kodlash va mobil viewport",
            },
            {
              id: "robots-canonical",
              title: "Indekslash va asosiy URL",
            },
            {
              id: "ulashish",
              title: "Open Graph va Twitter Card",
            },
            {
              id: "boshqa",
              title: "Boshqa meta sozlamalari",
            },
          ],
          content: `<h2 id="title">Sahifa sarlavhasi va tavsifi</h2>
<p><code>&lt;title&gt;</code> brauzer tabidagi sahifa nomini beradi va qidiruv tizimlari uchun sarlavha manbalaridan biri hisoblanadi. Har bir sahifaga mazmuniga mos, noyob va tushunarli nom yozing.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;title&gt;HTML kursi — Learner&lt;/title&gt;</code></pre>
<p><code>&lt;meta name="description" content="..."&gt;</code> sahifaning qisqa tavsifi. Qidiruv tizimi uni natijada ishlatishi mumkin, ammo ko'rsatiladigan matn yoki belgilar soni qat'iy kafolatlanmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;meta name="description" content="HTML asoslarini o'zbek tilida o'rganing."&gt;</code></pre>


<h2 id="charset-viewport">Kodlash va mobil viewport</h2>
<p><code>&lt;meta charset="UTF-8"&gt;</code> kodlashni bildiradi; hujjat boshiga yaqin yozing. <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code> mobil qurilmada sahifa kengligini moslashtiradi. Foydalanuvchi zoom ini cheklamang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;meta charset="UTF-8"&gt;
&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code></pre>


<h2 id="robots-canonical">Indekslash va asosiy URL</h2>
<p><code>&lt;meta name="robots" content="noindex"&gt;</code> qo'llab-quvvatlovchi qidiruv botlariga indekslamaslikni bildiradi; bu kirish himoyasi emas. <code>&lt;link rel="canonical" href="https://example.com/sahifa"&gt;</code> o'xshash sahifalar orasida afzal URL ni bildiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;meta name="robots" content="noindex"&gt;
&lt;link rel="canonical" href="https://example.com/html"&gt;</code></pre>
<p>HTML semantikasi, tushunarli havolalar va sarlavhalar ham sahifani tushunishga yordam beradi. Meta keywords ga tayanib SEO natijasi kutmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;main&gt;
  &lt;h1&gt;HTML kursi&lt;/h1&gt;
  &lt;a href="/kurs/html"&gt;Kurs dasturini ko'rish&lt;/a&gt;
&lt;/main&gt;</code></pre>


<h2 id="ulashish">Open Graph va Twitter Card</h2>
<p>Ijtimoiy tarmoqlardagi ulashish tasviri uchun <code>og:title</code>, <code>og:description</code>, <code>og:image</code>, <code>og:url</code>, <code>og:type</code> metama'lumotlarini bering. Twitter/X kartasi uchun <code>twitter:card</code> qiymati summary yoki summary_large_image bo'lishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;meta property="og:title" content="HTML kursi"&gt;
&lt;meta property="og:description" content="HTML asoslarini o'rganing."&gt;
&lt;meta property="og:image" content="https://example.com/html.jpg"&gt;
&lt;meta property="og:url" content="https://example.com/html"&gt;
&lt;meta property="og:type" content="website"&gt;
&lt;meta name="twitter:card" content="summary_large_image"&gt;</code></pre>


<h2 id="boshqa">Boshqa meta sozlamalari</h2>
<p><code>meta name="author"</code> muallifni bildiradi. <code>http-equiv</code> ba'zi hujjat ko'rsatmalarini beradi; refresh orqali yo'naltirish o'rniga imkon bo'lsa server yo'naltirishidan foydalaning. Head ichidagi har bir sozlama vazifaga xizmat qilsin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;meta name="author" content="Ali Valiyev"&gt;</code></pre>
`,
          codeExample: {
            title: "Head, meta teglar va HTML uchun SEO",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ali Valiyev — frontend portfolio</title>
  <meta name="description" content="Ali Valiyevning loyihalari, ko'nikmalari va aloqa ma'lumotlari.">
  <meta name="author" content="Ali Valiyev">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://example.com/portfolio">
  <meta property="og:title" content="Ali Valiyev — portfolio">
  <meta property="og:description" content="Loyihalarim va ko'nikmalarim bilan tanishing.">
  <meta property="og:image" content="https://example.com/portfolio-preview.jpg">
  <meta property="og:url" content="https://example.com/portfolio">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <h1>Ali Valiyev</h1>
  <p>Head ichidagi sozlamalarni o'z ma'lumotlaringizga moslang.</p>
</body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ali Valiyev — frontend portfolio</title>
  <meta name="description" content="Ali Valiyevning loyihalari, ko'nikmalari va aloqa ma'lumotlari.">
  <meta name="author" content="Ali Valiyev">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://example.com/portfolio">
  <meta property="og:title" content="Ali Valiyev — portfolio">
  <meta property="og:description" content="Loyihalarim va ko'nikmalarim bilan tanishing.">
  <meta property="og:image" content="https://example.com/portfolio-preview.jpg">
  <meta property="og:url" content="https://example.com/portfolio">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
</head>
<body>
  <h1>Ali Valiyev</h1>
  <p>Head ichidagi sozlamalarni o'z ma'lumotlaringizga moslang.</p>
</body>
</html>`,
          notes: [
            "description qidiruv natijasida aynan shu matn chiqishini kafolatlamaydi.",
            "robots va noindex maxfiy sahifa uchun kirish himoyasi emas.",
            "Meta teglar head ichida yoziladi.",
            "UTF-8 va viewport odatda sahifaning asosiy sozlamalaridir.",
          ],
          commonMistakes: [
            "Barcha sahifalarda bir xil title va description ishlatish.",
            "maximum-scale orqali foydalanuvchi zoom ini cheklash.",
            "noindex ni autentifikatsiya o'rnida ishlatish.",
          ],
          practiceTask:
            "Portfolio sahifangiz head qismiga noyob title, description, UTF-8, viewport, canonical va Open Graph ma'lumotlarini qo'shing. Zoom ni cheklamang.",
          quiz: [
            {
              question:
                "Mobil sahifa kengligini moslashtirish uchun qaysi meta sozlamasi kerak?",
              options: ["viewport", "keywords", "author", "refresh"],
              correct: 0,
              explanation:
                "Viewport dagi width=device-width va initial-scale=1 mobil kenglikka moslashadi.",
            },
            {
              question: "canonical nimani bildiradi?",
              options: [
                "Kirish parolini",
                "O'xshash sahifalar orasidagi afzal URL ni",
                "Shrift o'lchamini",
                "Fayl kodlashini",
              ],
              correct: 1,
              explanation: "rel=canonical afzal asosiy URL ni bildiradi.",
            },
            {
              question:
                "Ijtimoiy ulashish tasviri qaysi Open Graph xususiyati bilan beriladi?",
              options: ["og:image", "og:title", "og:type", "og:url"],
              correct: 0,
              explanation:
                "og:image sahifa ulashilganda ishlatiladigan tasvir manzilini beradi.",
            },
            {
              question: "noindex maxfiy sahifaga kirishni cheklaydimi?",
              options: [
                "Ha, parol o'rnini bosadi",
                "Yo'q, bu qidiruv botlari uchun ko'rsatma",
                "Faqat CSS ni cheklaydi",
                "Barcha tarmoq so'rovlarini bloklaydi",
              ],
              correct: 1,
              explanation:
                "noindex autentifikatsiya emas; haqiqiy kirish nazorati serverda bo'ladi.",
            },
          ],
        },
        {
          id: "tag-link",
          slug: "resurslar",
          title: "CSS, JavaScript va tashqi resurslarni ulash",
          description:
            "link, style, script, favicon, media, defer, async va modullar",
          sections: [
            {
              id: "link",
              title: "Link: tashqi resurs va favicon",
            },
            {
              id: "style",
              title: "Style: hujjat ichidagi CSS",
            },
            {
              id: "script",
              title: "Script: ichki va tashqi JavaScript",
            },
            {
              id: "yuklash",
              title: "Oddiy, defer, async va module yuklash",
            },
          ],
          content: `<h2 id="link">Link: tashqi resurs va favicon</h2>
<p><code>&lt;link rel="stylesheet" href="styles.css"&gt;</code> CSS faylni, <code>&lt;link rel="icon" href="/favicon.svg" type="image/svg+xml"&gt;</code> ikonani ulaydi. Link bo'sh element bo'lib, odatda head ichida yoziladi. <code>media="print"</code> kabi shart resursning qo'llanish muhitini belgilaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;link rel="stylesheet" href="styles.css"&gt;
&lt;link rel="icon" href="/favicon.svg" type="image/svg+xml"&gt;
&lt;link rel="stylesheet" href="print.css" media="print"&gt;</code></pre>
<p><code>rel="preconnect"</code> kerakli tashqi manbaga ulanishni oldindan tayyorlash uchun maslahat beradi. Ortiqcha resurslar va keraksiz ulanishlarni qo'shmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;link rel="preconnect" href="https://fonts.example.com"&gt;</code></pre>


<h2 id="style">Style: hujjat ichidagi CSS</h2>
<p><code>&lt;style&gt;</code> head ichida shu sahifaga oid CSS qoidalarini yozadi. Bir necha sahifada qayta ishlatiladigan uslublarni tashqi CSS fayliga ajratish qulay. Elementdagi style atributi esa faqat shu elementga taalluqli inline uslubdir.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;style&gt;
  p { color: navy; }
&lt;/style&gt;
&lt;p style="color: green"&gt;Faqat shu paragraf yashil.&lt;/p&gt;</code></pre>


<h2 id="script">Script: ichki va tashqi JavaScript</h2>
<p><code>&lt;script src="app.js"&gt;&lt;/script&gt;</code> tashqi faylni, src siz script esa ichki kodni bajaradi. Script yopuvchi teg talab qiladi. Faqat ishonchli manbalarni ulang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;script src="app.js"&gt;&lt;/script&gt;
&lt;script&gt;
  console.log('Ichki JavaScript');
&lt;/script&gt;</code></pre>


<h2 id="yuklash">Oddiy, defer, async va module yuklash</h2>
<ul><li>Oddiy tashqi klassik script HTML parsing ini yuklanish va bajarilish vaqtida to'xtatishi mumkin.</li><li><code>defer</code> tashqi klassik skriptni parallel yuklaydi va HTML parsing idan so'ng hujjat tartibida bajaradi.</li><li><code>async</code> tayyor bo'lishi bilan bajaradi; skriptlar tartibi kafolatlanmaydi.</li><li><code>type="module"</code> modullarni yoqadi va odatda parsing tugashini kutadi; unga defer yozish zarur emas.</li></ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;script src="oddiy.js"&gt;&lt;/script&gt;
&lt;script src="birinchi.js" defer&gt;&lt;/script&gt;
&lt;script src="ikkinchi.js" defer&gt;&lt;/script&gt;
&lt;script src="mustaqil.js" async&gt;&lt;/script&gt;
&lt;script src="modul.js" type="module"&gt;&lt;/script&gt;</code></pre>
<p>DOM ga bog'liq klassik skriptga defer, mustaqil tahlil skriptiga zarurat bo'lsa async tanlang. Inline klassik script uchun defer ishlashini kutmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;script src="dom-bilan-ishlash.js" defer&gt;&lt;/script&gt;
&lt;script src="statistika.js" async&gt;&lt;/script&gt;</code></pre>
`,
          codeExample: {
            title: "<link> tegi misollari",
            language: "html",
            code: `<head>
  <!-- CSS fayl ulash -->
  <link rel="stylesheet" href="style.css">

  <!-- Favicon -->
  <link rel="icon" href="favicon.ico">
  <link rel="icon" type="image/png" href="favicon.png">

  <!-- Apple qurilmalar uchun icon -->
  <link rel="apple-touch-icon" href="apple-icon.png">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto&display=swap">

  <!-- Faqat chop etish uchun CSS -->
  <link rel="stylesheet" href="print.css" media="print">
</head>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>CSS va JavaScript ulash</title>
  <!-- Haqiqiy loyihada: <link rel="stylesheet" href="styles.css"> -->
  <!-- Haqiqiy loyihada: <script src="app.js" defer></script> -->
  <style>
    body { font-family: sans-serif; padding: 24px; }
    button { padding: 10px 16px; }
    .active { color: #2965f1; }
  </style>
</head>
<body>
  <h1 id="sarlavha">Tashqi resurslar</h1>
  <button type="button" id="tugma">Rangni almashtirish</button>
  <script>
    document.getElementById('tugma').addEventListener('click', function () {
      document.getElementById('sarlavha').classList.toggle('active');
    });
  </script>
</body>
</html>`,
          notes: [
            "link bo'sh element, style va script esa yopuvchi teg talab qiladi.",
            "Tashqi klassik script da defer bajarilish tartibini saqlaydi; async saqlamaydi.",
            "Jonli muharrirda tashqi mahalliy fayllar yo'qligi sababli namuna ichki style va script bilan berilgan.",
          ],
          commonMistakes: [
            "async bilan ulangan skriptlar doim ketma-ket bajariladi deb o'ylash.",
            "Bir elementda src bilan birga ichki JavaScript ham bajarilishini kutish.",
            "Sahifaga ishonchsiz tashqi skript ulash.",
          ],
          practiceTask:
            "Mahalliy loyihada index.html, styles.css va app.js yarating. CSS ni link, JavaScript ni defer bilan ulang. Favicon qo'shing va tugma orqali sarlavha ko'rinishini almashtiring.",
          quiz: [
            {
              question: "Tashqi CSS fayl qaysi element bilan ulanadi?",
              options: ["link", "script", "meta", "iframe"],
              correct: 0,
              explanation:
                "link rel=stylesheet va href orqali CSS fayl ulanadi.",
            },
            {
              question:
                "Tashqi klassik script lar uchun defer nimani ta'minlaydi?",
              options: [
                "Darhol tartibsiz bajarishni",
                "Parsing dan so'ng hujjat tartibida bajarishni",
                "Faqat offline rejimni",
                "CSS yuklashni",
              ],
              correct: 1,
              explanation:
                "defer parallel yuklaydi va hujjat parsing i tugagach skriptlarni tartibda bajaradi.",
            },
            {
              question:
                "Skriptlar bajarilish tartibi kafolatlanmaydigan atribut qaysi?",
              options: ["defer", "async", "src", "lang"],
              correct: 1,
              explanation: "async skript tayyor bo'lishi bilan bajariladi.",
            },
          ],
        },
      ],
    },
    {
      title: "Interaktiv elementlar va grafika",
      lessons: [
        {
          id: "html-special-elements",
          slug: "maxsus-elementlar",
          title: "Interaktiv elementlar: details, dialog, progress va meter",
          description:
            "Ochiluvchi bo'limlar, modal oyna, jarayon, o'lchov va template",
          sections: [
            {
              id: "details",
              title: "Details va summary",
            },
            {
              id: "dialog",
              title: "Dialog: modal va oddiy oyna",
            },
            {
              id: "progress",
              title: "Progress: bajarilish jarayoni",
            },
            {
              id: "meter",
              title: "Meter: chegaradagi o‘lchov",
            },
            {
              id: "template",
              title: "Template: keyin ishlatiladigan markup",
            },
          ],
          content: `<h2 id="details">Details va summary</h2>
<p><code>details</code> ochiluvchi kontent, uning birinchi summary elementi esa bosiladigan sarlavhadir. JavaScript siz ochiladi va yopiladi. <code>open</code> atributi boshlang'ich ochiq holatni beradi. FAQ yoki qo'shimcha izohlar uchun mos.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;details open&gt;
  &lt;summary&gt;Kurs qancha davom etadi?&lt;/summary&gt;
  &lt;p&gt;Kursni o'z tezligingizda o'tishingiz mumkin.&lt;/p&gt;
&lt;/details&gt;</code></pre>


<h2 id="dialog">Dialog: modal va oddiy oyna</h2>
<p><code>&lt;dialog&gt;</code> dialog oynasini bildiradi. <code>showModal()</code> uni modal qilib ochadi va tashqi kontent bilan aloqani cheklaydi; <code>show()</code> yoki open atributi esa modal bo'lmagan holatni ko'rsatadi. <code>close()</code> yopadi. Ichidagi <code>&lt;form method="dialog"&gt;</code> tugmasi ham dialogni yopishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;dialog id="oyna"&gt;
  &lt;form method="dialog"&gt;&lt;button&gt;Yopish&lt;/button&gt;&lt;/form&gt;
&lt;/dialog&gt;
&lt;button type="button" onclick="document.getElementById('oyna').showModal()"&gt;
  Modal ochish
&lt;/button&gt;</code></pre>
<p>Oynaga tushunarli sarlavha bering, klaviatura orqali yopish va fokus qaytishini tekshiring.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;dialog id="tasdiq" aria-labelledby="oyna-nomi"&gt;
  &lt;h2 id="oyna-nomi"&gt;Amalni tasdiqlang&lt;/h2&gt;
  &lt;form method="dialog"&gt;&lt;button autofocus&gt;Bekor qilish&lt;/button&gt;&lt;/form&gt;
&lt;/dialog&gt;</code></pre>


<h2 id="progress">Progress: bajarilish jarayoni</h2>
<p><code>&lt;progress value="40" max="100"&gt;</code> jarayonning bajarilgan qismini bildiradi. value berilmasa, davomiyligi noma'lum jarayon holati ko'rsatiladi. Tushunarli yorliq bilan birga ishlating.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label for="yuklanish"&gt;Yuklanish&lt;/label&gt;
&lt;progress id="yuklanish" value="40" max="100"&gt;40%&lt;/progress&gt;
&lt;progress aria-label="Kutilmoqda"&gt;&lt;/progress&gt;</code></pre>


<h2 id="meter">Meter: chegaradagi o‘lchov</h2>
<p><code>meter</code> disk hajmi yoki o'lchov kabi ma'lum oraliqdagi qiymat uchun. min, max va value chegaralar va qiymatni; low, high va optimum ma'qul oraliqni belgilaydi. Yuklanish jarayoni uchun meter o'rniga progress ishlating.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label for="disk"&gt;Disk bandligi&lt;/label&gt;
&lt;meter id="disk" min="0" max="100" value="65"
       low="20" high="80" optimum="10"&gt;65%&lt;/meter&gt;</code></pre>


<h2 id="template">Template: keyin ishlatiladigan markup</h2>
<p><code>&lt;template&gt;</code> ichidagi markup darhol sahifada ko'rsatilmaydi. JavaScript uning <code>content</code> qismini klonlab hujjatga qo'shishi mumkin. Masalan, bir xil kartochkalar yaratishda ishlatiladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;template id="shablon"&gt;&lt;p&gt;Yangi karta&lt;/p&gt;&lt;/template&gt;
&lt;script&gt;
  const shablon = document.getElementById('shablon');
  document.body.appendChild(shablon.content.cloneNode(true));
&lt;/script&gt;</code></pre>
`,
          codeExample: {
            title: "Interaktiv elementlar: details, dialog, progress va meter",
            language: "html",
            code: `<h1>Interaktiv HTML</h1>
<details><summary>Qo'shimcha ma'lumot</summary><p>Bu bo'lim JavaScript siz ochiladi.</p></details>
<p><label for="yuklanish">Yuklanish</label> <progress id="yuklanish" value="45" max="100">45%</progress></p>
<p><label for="disk">Disk bandligi</label> <meter id="disk" value="6" min="0" max="10" low="3" high="8" optimum="2">6 / 10 GB</meter></p>
<button type="button" id="ochish">Dialog ochish</button>
<dialog id="oyna" aria-labelledby="oyna-nomi">
  <h2 id="oyna-nomi">Aloqa oynasi</h2>
  <p>Bu modal dialog. Escape yoki Yopish orqali yoping.</p>
  <form method="dialog"><button>Yopish</button></form>
</dialog>
<h2>Template dan yaratilgan kartalar</h2>
<template id="karta-shabloni"><article><h3></h3><p>HTML bilan yaratilgan karta.</p></article></template>
<div id="kartalar"></div>
<script>
  document.getElementById('ochish').addEventListener('click', function () {
    document.getElementById('oyna').showModal();
  });
  const karta = document.getElementById('karta-shabloni').content.cloneNode(true);
  karta.querySelector('h3').textContent = 'Birinchi karta';
  document.getElementById('kartalar').appendChild(karta);
</script>`,
          },
          liveEditorDefault: `<h1>Interaktiv HTML</h1>
<details><summary>Qo'shimcha ma'lumot</summary><p>Bu bo'lim JavaScript siz ochiladi.</p></details>
<p><label for="yuklanish">Yuklanish</label> <progress id="yuklanish" value="45" max="100">45%</progress></p>
<p><label for="disk">Disk bandligi</label> <meter id="disk" value="6" min="0" max="10" low="3" high="8" optimum="2">6 / 10 GB</meter></p>
<button type="button" id="ochish">Dialog ochish</button>
<dialog id="oyna" aria-labelledby="oyna-nomi">
  <h2 id="oyna-nomi">Aloqa oynasi</h2>
  <p>Bu modal dialog. Escape yoki Yopish orqali yoping.</p>
  <form method="dialog"><button>Yopish</button></form>
</dialog>
<h2>Template dan yaratilgan kartalar</h2>
<template id="karta-shabloni"><article><h3></h3><p>HTML bilan yaratilgan karta.</p></article></template>
<div id="kartalar"></div>
<script>
  document.getElementById('ochish').addEventListener('click', function () {
    document.getElementById('oyna').showModal();
  });
  const karta = document.getElementById('karta-shabloni').content.cloneNode(true);
  karta.querySelector('h3').textContent = 'Birinchi karta';
  document.getElementById('kartalar').appendChild(karta);
</script>`,
          notes: [
            "dialog ning open atributi uni modal qilmaydi; modal uchun showModal() ishlatiladi.",
            "Progress jarayon, meter esa ma'lum oraliqdagi o'lchov uchun.",
            "Template ichidagi kontent qo'shimcha amal qilinmaguncha ko'rsatilmaydi.",
          ],
          commonMistakes: [
            "Progress va meter ni bir ma'noda ishlatish.",
            "open bilan ochilgan dialog ni modal deb hisoblash.",
            "Dialog ga sarlavha va yopish usulini bermaslik.",
          ],
          practiceTask:
            "FAQ uchun details/summary, aloqa uchun dialog, yuklanish uchun progress va disk sig'imi uchun meter yarating. Kartochka markup ini template ichida saqlang.",
          quiz: [
            {
              question:
                "details sahifa ochilganda ochiq bo'lishi uchun nima yoziladi?",
              options: ["open", "visible", "show", "checked"],
              correct: 0,
              explanation:
                "open mavjud bo'lsa details boshlang'ich ochiq bo'ladi.",
            },
            {
              question: "Dialog ni modal qilib qaysi metod ochadi?",
              options: ["show()", "showModal()", "open()", "focus()"],
              correct: 1,
              explanation:
                "showModal modal ochadi; show yoki open atributi modal bo'lmagan holat uchun.",
            },
            {
              question:
                "Yuklash jarayoni va disk bandligi uchun mos elementlar jufti qaysi?",
              options: [
                "meter va progress",
                "progress va meter",
                "details va summary",
                "dialog va template",
              ],
              correct: 1,
              explanation:
                "Progress jarayon, meter esa ma'lum oraliqdagi o'lchov uchun.",
            },
            {
              question: "Template ichidagi markup qachon ko'rinadi?",
              options: [
                "Har doim avtomatik",
                "Kontenti klonlanib hujjatga qo'shilganda",
                "Faqat hover da",
                "DOCTYPE bo'lmaganda",
              ],
              correct: 1,
              explanation:
                "Template kontenti odatda skript orqali hujjatga qo'shilmaguncha ko'rinmaydi.",
            },
          ],
        },
        {
          id: "tag-canvas-svg",
          slug: "grafika",
          title: "SVG va Canvas: vebda grafika",
          description:
            "Vektor va raster grafika, o'lchamlar va muqobil kontent",
          sections: [
            {
              id: "svg",
              title: "SVG: vektorli elementlar",
            },
            {
              id: "canvas",
              title: "Canvas: pikselli chizish maydoni",
            },
            {
              id: "tanlash",
              title: "Qaysi birini tanlash kerak?",
            },
          ],
          content: `<h2 id="svg">SVG: vektorli elementlar</h2>
<p><code>&lt;svg&gt;</code> ichida circle, rect, path kabi shakllar yoziladi. Grafika istalgan o'lchamda aniqligini saqlaydi. <code>viewBox</code> ichki koordinatalar maydonini belgilaydi. SVG elementlari DOM tarkibida bo'lib, CSS va JavaScript bilan boshqariladi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;svg viewBox="0 0 100 100" width="100" height="100"&gt;
  &lt;circle cx="50" cy="50" r="30" fill="blue" /&gt;
&lt;/svg&gt;</code></pre>


<h2 id="canvas">Canvas: pikselli chizish maydoni</h2>
<p><code>&lt;canvas&gt;</code> JavaScript orqali chiziladigan bitmap yuzani beradi. <code>getContext('2d')</code> orqali chizish kontekstini oling. width va height atributlari chizish yuzasining o'lchamini belgilaydi; faqat CSS orqali kattalashtirish tasvirni cho'zishi mumkin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;canvas id="rasm" width="150" height="100"&gt;&lt;/canvas&gt;
&lt;script&gt;
  const ctx = document.getElementById('rasm').getContext('2d');
  ctx.fillRect(20, 20, 80, 50);
&lt;/script&gt;</code></pre>


<h2 id="tanlash">Qaysi birini tanlash kerak?</h2>
<p>Logo, ikonka va elementlari alohida boshqariladigan diagrammalarga SVG qulay. Pikselli rasm tahriri, o'yin yoki tez-tez qayta chiziladigan sahnaga canvas mos kelishi mumkin. Tezlik sahna murakkabligi va amalga oshirishga bog'liq.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;!-- Vektorli ikonka --&gt;
&lt;svg viewBox="0 0 20 20" width="20" height="20"&gt;
  &lt;circle cx="10" cy="10" r="8" /&gt;
&lt;/svg&gt;
&lt;!-- JavaScript bilan chiziladigan maydon --&gt;
&lt;canvas id="sahna" width="300" height="150"&gt;&lt;/canvas&gt;</code></pre>
<p>Mazmunli grafikaga matn tavsifi yoki muqobil ma'lumot bering. Canvas ichidagi chizilgan obyektlar avtomatik ravishda alohida DOM elementiga aylanmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;svg role="img" aria-labelledby="grafik-nomi" viewBox="0 0 100 100"&gt;
  &lt;title id="grafik-nomi"&gt;Ko'k doira&lt;/title&gt;
  &lt;circle cx="50" cy="50" r="30" fill="blue" /&gt;
&lt;/svg&gt;</code></pre>
`,
          codeExample: {
            title: "SVG va Canvas: vebda grafika",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Canvas va SVG</title>
</head>
<body>
  <h2>SVG misoli</h2>
  <svg role="img" aria-labelledby="svg-nomi" viewBox="0 0 300 150" width="300" height="150" style="border:1px solid #eee; border-radius:8px">
    <title id="svg-nomi">To‘q sariq to‘rtburchak va ko‘k doira</title>
    <rect x="20" y="20" width="100" height="70" fill="#e34c26" rx="10"/>
    <circle cx="200" cy="55" r="40" fill="#2965f1" opacity="0.8"/>
    <text x="150" y="130" text-anchor="middle" font-family="Arial" font-size="14" fill="#333">Inline SVG</text>
  </svg>

  <h2>Canvas misoli</h2>
  <canvas role="img" aria-label="To‘q sariq to‘rtburchak va ko‘k doira" id="c" width="300" height="150" style="border:1px solid #eee; border-radius:8px">To‘q sariq to‘rtburchak va ko‘k doira.</canvas>
  <script>
    const ctx = document.getElementById('c').getContext('2d');
    ctx.fillStyle = '#e34c26';
    ctx.fillRect(20, 20, 100, 70);
    ctx.fillStyle = 'rgba(41,101,241,0.8)';
    ctx.beginPath();
    ctx.arc(200, 55, 40, 0, Math.PI * 2);
    ctx.fill();
  </script>
</body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <title>Canvas va SVG</title>
</head>
<body>
  <h2>SVG misoli</h2>
  <svg role="img" aria-labelledby="svg-nomi" viewBox="0 0 300 150" width="300" height="150" style="border:1px solid #eee; border-radius:8px">
    <title id="svg-nomi">To‘q sariq to‘rtburchak va ko‘k doira</title>
    <rect x="20" y="20" width="100" height="70" fill="#e34c26" rx="10"/>
    <circle cx="200" cy="55" r="40" fill="#2965f1" opacity="0.8"/>
    <text x="150" y="130" text-anchor="middle" font-family="Arial" font-size="14" fill="#333">Inline SVG</text>
  </svg>

  <h2>Canvas misoli</h2>
  <canvas role="img" aria-label="To‘q sariq to‘rtburchak va ko‘k doira" id="c" width="300" height="150" style="border:1px solid #eee; border-radius:8px">To‘q sariq to‘rtburchak va ko‘k doira.</canvas>
  <script>
    const ctx = document.getElementById('c').getContext('2d');
    ctx.fillStyle = '#e34c26';
    ctx.fillRect(20, 20, 100, 70);
    ctx.fillStyle = 'rgba(41,101,241,0.8)';
    ctx.beginPath();
    ctx.arc(200, 55, 40, 0, Math.PI * 2);
    ctx.fill();
  </script>
</body>
</html>`,
          notes: [
            "SVG vektor, canvas esa bitmap chizish yuzasidir.",
            "Canvas uchun width va height atributlarini chizish o'lchamiga moslang.",
            "Grafikadagi muhim ma'lumotning matnli muqobili ham bo'lsin.",
          ],
          commonMistakes: [
            "Canvas ni faqat CSS bilan kattalashtirib, sifatni yo'qotish.",
            "Grafikadagi ma'lumotga muqobil tavsif bermaslik.",
          ],
          practiceTask:
            "SVG bilan oddiy logo (doira, to'rtburchak, matn) yarating.",
          quiz: [
            {
              question: "SVG va canvas ning asosiy farqi nima?",
              options: [
                "SVG vektorli DOM, canvas bitmap yuzadir",
                "Ikkalasi faqat rastr",
                "Canvas vektorli DOM",
                "SVG faqat video uchun",
              ],
              correct: 0,
              explanation:
                "SVG elementlari DOM da; canvas da JavaScript piksel yuzasiga chizadi.",
            },
            {
              question:
                "SVG ning ichki koordinatalar maydonini nima belgilaydi?",
              options: ["viewBox", "src", "alt", "action"],
              correct: 0,
              explanation:
                "viewBox ichki koordinatalar to'rtburchagini belgilaydi.",
            },
          ],
        },
      ],
    },
    {
      title: "Sifat va foydalanish qulayligi",
      lessons: [
        {
          id: "html-accessibility",
          slug: "accessibility",
          title: "Accessibility: hamma uchun qulay HTML",
          description: "Semantika, yorliqlar, klaviatura, fokus va ARIA",
          sections: [
            {
              id: "asoslar",
              title: "Mazmun va boshqaruvlarni tushunarli qilish",
            },
            {
              id: "klaviatura",
              title: "Klaviatura va ko‘rinadigan fokus",
            },
            {
              id: "aria",
              title: "ARIA: faqat zarur qo‘shimcha ma’no",
            },
            {
              id: "tekshirish",
              title: "Amaliy tekshirish",
            },
          ],
          content: `<h2 id="asoslar">Mazmun va boshqaruvlarni tushunarli qilish</h2>
<p>Accessibility turli ko'rish, eshitish va harakat imkoniyatlariga ega foydalanuvchilar uchun sahifani qulay qiladi. Mazmunli rasmlarga muqobil matn, maydonlarga label, bo'limlarga mantiqiy sarlavhalar bering. Audio va video uchun kerakli subtitr yoki transkript bo'lsin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;img src="xarita.png" alt="Kutubxonaga kirish asosiy ko'chadan"&gt;
&lt;label for="ism"&gt;Ismingiz&lt;/label&gt;
&lt;input id="ism" name="ism"&gt;</code></pre>


<h2 id="klaviatura">Klaviatura va ko‘rinadigan fokus</h2>
<p>Havola va button kabi mahalliy interaktiv elementlardan foydalaning. Ularni Tab orqali bosib o'tish va klaviatura bilan ishlatishni tekshiring. Fokus chizig'ini muqobilsiz olib tashlamang; vizual va DOM tartibi mantiqiy bo'lsin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="/kurs/html"&gt;HTML kursi&lt;/a&gt;
&lt;button type="button"&gt;Menyuni ochish&lt;/button&gt;
&lt;style&gt;
  :focus-visible { outline: 3px solid blue; outline-offset: 3px; }
&lt;/style&gt;</code></pre>
<p><code>tabindex="0"</code> elementni odatiy fokus tartibiga qo'shadi; <code>-1</code> dasturiy fokusga imkon beradi. Musbat tabindex bilan tartibni sun'iy o'zgartirishdan saqlaning. Kliklanadigan div ni button o'rnida ishlatmang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;div tabindex="0"&gt;Klaviatura bilan fokuslanadigan hudud&lt;/div&gt;
&lt;h2 id="natija" tabindex="-1"&gt;Natija&lt;/h2&gt;</code></pre>


<h2 id="aria">ARIA: faqat zarur qo‘shimcha ma’no</h2>
<p>Mahalliy HTML semantikasi yetarli bo'lsa, qo'shimcha role shart emas. <code>aria-label</code> ko'rinadigan nomi bo'lmagan boshqaruvga nom beradi; <code>aria-labelledby</code> mavjud matnga bog'laydi. <code>aria-expanded</code> ochiluvchi bo'lim holatini bildiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;button type="button" aria-label="Qidirish"&gt;⌕&lt;/button&gt;
&lt;button type="button" aria-expanded="false" aria-controls="menyu"&gt;
  Menyu
&lt;/button&gt;
&lt;nav id="menyu" hidden&gt;&lt;a href="/"&gt;Bosh sahifa&lt;/a&gt;&lt;/nav&gt;</code></pre>
<p><code>aria-hidden="true"</code> elementni yordamchi texnologiyalardan yashiradi; fokus oladigan boshqaruvni shu tarzda yashirmang. ARIA yozishning o'zi klaviatura xatti-harakatini yaratmaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;button type="button"&gt;
  &lt;span aria-hidden="true"&gt;★&lt;/span&gt; Sevimlilarga qo'shish
&lt;/button&gt;</code></pre>


<h2 id="tekshirish">Amaliy tekshirish</h2>
<p>Sahifani sichqonchasiz ishlating, brauzer zoom ini kattalashtiring, matn va fon kontrastini tekshiring. Xatolarni faqat rang bilan bildirmang; matnli izoh ham bering. Muhim sahifalarni screenreader bilan ham sinang.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label for="email"&gt;Email&lt;/label&gt;
&lt;input id="email" name="email" type="email"
       aria-invalid="true" aria-describedby="email-xatosi"&gt;
&lt;p id="email-xatosi"&gt;Email manzilini to'g'ri kiriting.&lt;/p&gt;</code></pre>
`,
          codeExample: {
            title: "Accessible forma",
            language: "html",
            code: `<!-- Yaxshi accessibility -->
<form>
  <!-- Label to'g'ri bog'langan -->
  <div>
    <label for="email">Email manzil:</label>
    <input
      type="email"
      id="email"
      name="email"
      aria-required="true"
      aria-describedby="email-hint"
    />
    <small id="email-hint">Misol: jasur@example.com</small>
  </div>

  <!-- Icon tugma uchun aria-label -->
  <button type="button" aria-label="Qidirish">
    🔍
  </button>
</form>

<!-- Skip navigation -->
<a href="#main-content" class="skip-link">
  Asosiy kontentga o'tish
</a>`,
          },
          liveEditorDefault: `<form>
  <div>
    <label for="ism">Ismingiz: *</label><br/>
    <input
      type="text"
      id="ism"
      name="ism"
      required
      aria-required="true"
      placeholder="Jasur Toshmatov"
    />
  </div>
  <br/>
  <button type="submit">Yuborish</button>
</form>`,
          notes: [
            "Avval to'g'ri HTML elementini tanlang, keyin zarur ARIA ni qo'shing.",
            "Placeholder yoki tooltip ko'rinadigan label o'rnini bosmaydi.",
            "Klaviatura fokusi doim ko'rinib tursin.",
          ],
          commonMistakes: [
            "Button o'rniga faqat onClick berilgan div ishlatish.",
            "outline ni muqobilsiz o'chirish.",
            "ARIA atributlari interaktiv xatti-harakatni ham yaratadi deb o'ylash.",
          ],
          practiceTask:
            "Oldingi darsda yaratgan loginni to'liq accessible qiling: labellar, aria atributlari, keyboard navigatsiyasi.",
          quiz: [
            {
              question:
                "Oddiy amal bajaruvchi boshqaruv uchun qaysi yechim yaxshiroq?",
              options: [
                "Faqat onClick li div",
                "Mahalliy button elementi",
                "Yorliqsiz span",
                "Faqat rasm",
              ],
              correct: 1,
              explanation:
                "Button klaviatura va semantik xatti-harakatni mahalliy qo'llab-quvvatlaydi.",
            },
            {
              question:
                "Faqat yordamchi texnologiyalardan yashirib, vizual ko'rinishni saqlaydigan atribut qaysi?",
              options: ["hidden", "aria-hidden=true", "disabled", "readonly"],
              correct: 1,
              explanation:
                "aria-hidden vizual ko'rinishni o'zgartirmaydi; fokus oladigan elementga ehtiyotsiz qo'llamang.",
            },
          ],
        },
        {
          id: "html-best-practices",
          slug: "yaxshi-amaliyotlar",
          title: "HTML sifati, validatsiya va yakuniy tekshiruv",
          description: "Kod uslubi, validator, yo'llar va sahifani tekshirish",
          sections: [
            {
              id: "uslub",
              title: "Tushunarli va tartibli kod",
            },
            {
              id: "validator",
              title: "HTML validatsiyasi",
            },
            {
              id: "yakuniy",
              title: "Ishlashini tekshirish",
            },
          ],
          content: `<h2 id="uslub">Tushunarli va tartibli kod</h2>
<p>Teg va atributlarni kichik harfda yozing, qiymatlarni qo'shtirnoqqa oling, bir xil indentation ishlating. Fayl nomlari qisqa va izchil bo'lsin, masalan <code>about-us.html</code>. Izohlar kodning nima uchun shunday yozilganini tushuntirsin.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;!-- about-us.html: aloqa ma'lumotlari --&gt;
&lt;section class="aloqa"&gt;
  &lt;h2&gt;Aloqa&lt;/h2&gt;
  &lt;p&gt;info@example.com&lt;/p&gt;
&lt;/section&gt;</code></pre>


<h2 id="validator">HTML validatsiyasi</h2>
<p>W3C HTML validator yordamida hujjatni tekshiring. Noto'g'ri joylashtirilgan elementlar, takroriy id, yetishmayotgan kerakli atributlar va sintaksis muammolarini tuzating. Validator natijasi foydalanish qulayligi yoki kontent sifatini to'liq kafolatlamaydi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;label for="email"&gt;Email&lt;/label&gt;
&lt;input id="email" name="email" type="email"&gt;
&lt;!-- id noyob, for esa unga mos. --&gt;</code></pre>


<h2 id="yakuniy">Ishlashini tekshirish</h2>
<p>Havolalar va fayl yo'llarini, rasmlar yuklanishini, maydon yorliqlarini va forma yuborilishini tekshiring. Mobil kenglikda, kattalashtirilgan matnda va klaviatura bilan foydalanib ko'ring. Brauzer konsoli va tarmoqdagi yuklanish xatolariga e'tibor bering.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;a href="about-us.html"&gt;Biz haqimizda&lt;/a&gt;
&lt;img src="images/profil.jpg" alt="Ali Valiyev" width="100" height="100"&gt;
&lt;!-- Havola va rasm manzili ishlashini tekshiring. --&gt;</code></pre>
`,
          codeExample: {
            title: "Yaxshi va yomon HTML",
            language: "html",
            code: `<!-- ❌ Yomon HTML -->
<DIV CLASS=header>
<H1>Sarlavha
<p>Matn</DIV>
<IMG SRC=rasm.jpg>

<!-- ✅ Yaxshi HTML -->
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <title>Sahifa sarlavhasi</title>
  </head>
  <body>
    <!-- Navigatsiya -->
    <header>
      <h1>Sarlavha</h1>
    </header>

    <main>
      <p>Matn to'g'ri joylashtirilgan.</p>
      <img src="rasm.jpg" alt="Rasm tavsifi" />
    </main>
  </body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Professional HTML</title>
</head>
<body>
  <!-- Bosh qism -->
  <header>
    <h1>Professional HTML Yozish</h1>
  </header>

  <!-- Asosiy kontent -->
  <main>
    <section>
      <h2>Qoidalar</h2>
      <ul>
        <li>Semantik teglar ishlating</li>
        <li>Kichik harfda yozing</li>
        <li>Alt atributini unutmang</li>
      </ul>
    </section>
  </main>

  <!-- Alt qism -->
  <footer>
    <p>&copy; 2024</p>
  </footer>
</body>
</html>`,
          notes: [
            "Brauzer xatoni yashirib tuzatishi mumkin; sahifa ochilishi markup to'g'ri degani emas.",
            "Validator, klaviatura tekshiruvi va vizual tekshiruv bir-birini to'ldiradi.",
          ],
          commonMistakes: [
            "Sahifa ko'rinsa bo'ldi deb validator va havolalarni tekshirmaslik.",
            "input type atributi berilmasa har doim HTML xato bo'ladi deb hisoblash; standart turi text.",
          ],
          practiceTask:
            "Oldingi darslarda yozgan kodlaringizni qayta ko'rib chiqing va professional standartlarga moslashtiring.",
          quiz: [
            {
              question:
                "HTML sintaksisi va tuzilishini qaysi vosita tekshiradi?",
              options: [
                "W3C HTML validator",
                "Fayl arxivatori",
                "Faqat rasm muharriri",
                "Tarjima lug'ati",
              ],
              correct: 0,
              explanation:
                "HTML validator markup muammolarini aniqlashga yordam beradi.",
            },
            {
              question: "Sahifa brauzerda ko'rinishi nimani anglatadi?",
              options: [
                "Barcha tekshiruvlar o'tgan",
                "Markup va qulaylikni baribir tekshirish kerak",
                "Hech qanday xato yo'q",
                "Mobil ko'rinish doim yaxshi",
              ],
              correct: 1,
              explanation:
                "Brauzer xatoli HTML ni tiklashi mumkin; validator va amaliy tekshiruvlar ham zarur.",
            },
          ],
        },
      ],
    },
    {
      title: "Ish jarayoni va yakuniy loyiha",
      lessons: [
        {
          id: "html-emmet",
          slug: "emmet",
          title: "Emmet bilan HTML yozishni tezlashtirish",
          description: "Qisqartmalar, ichma-ich elementlar va takrorlash",
          sections: [
            {
              id: "nima-emmet",
              title: "Emmet nima?",
            },
            {
              id: "asosiy-sintaksis",
              title: "Asosiy sintaksis",
            },
            {
              id: "qisqartmalar",
              title: "Foydali qisqartmalar",
            },
          ],
          content: `
<p>Emmet — HTML va CSS ni juda tez yozishga yordam beruvchi vosita. VS Code, WebStorm va boshqa redaktorlarda o'rnatilgan bo'ladi. Tab bosib kengaytiradi.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>div.karta
&lt;!-- Tab bosilganda: --&gt;
&lt;div class="karta"&gt;&lt;/div&gt;</code></pre>


<h2 id="nima-emmet">Emmet nima?</h2>
<p>Qisqa ifoda yozasiz → Tab bosasiz → To'liq HTML kengayadi. Masalan:</p>
<ul>
  <li><code>div</code> → <code>&lt;div&gt;&lt;/div&gt;</code></li>
  <li><code>h1</code> → <code>&lt;h1&gt;&lt;/h1&gt;</code></li>
  <li><code>!</code> → To'liq HTML5 tuzilishi</li>
</ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>h1{Salom}
&lt;!-- Kengaytirilgan HTML: --&gt;
&lt;h1&gt;Salom&lt;/h1&gt;</code></pre>


<h2 id="asosiy-sintaksis">Asosiy sintaksis</h2>
<ul>
  <li><code>div&gt;p</code> — div ichida p (child)</li>
  <li><code>div+p</code> — div dan keyin p (sibling)</li>
  <li><code>div*3</code> — 3 ta div</li>
  <li><code>ul&gt;li*5</code> — 5 ta li bo'lgan ul</li>
  <li><code>div.klass</code> — class bilan div</li>
  <li><code>div#id</code> — id bilan div</li>
  <li><code>div.a.b.c</code> — bir nechta class</li>
  <li><code>a[href="#"]</code> — atribut bilan</li>
  <li><code>p{Matn}</code> — kontent bilan</li>
  <li><code>div*3&gt;h2{Sarlavha $}+p{Matn $}</code> — $ raqam</li>
  <li><code>(div&gt;h2+p)*3</code> — qavslar bilan guruh</li>
</ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>ul&gt;li*2
&lt;!-- Kengaytirilgan HTML: --&gt;
&lt;ul&gt;
  &lt;li&gt;&lt;/li&gt;
  &lt;li&gt;&lt;/li&gt;
&lt;/ul&gt;</code></pre>


<h2 id="qisqartmalar">Muhim qisqartmalar</h2>
<ul>
  <li><code>!</code> — to'liq HTML5 shablon</li>
  <li><code>a:link</code> → <code>&lt;a href=""&gt;&lt;/a&gt;</code></li>
  <li><code>img</code> → <code>&lt;img src="" alt="" /&gt;</code></li>
  <li><code>inp</code> → <code>&lt;input type="text" /&gt;</code></li>
  <li><code>form:post</code> → <code>&lt;form action="" method="post"&gt;</code></li>
  <li><code>link:css</code> → CSS fayl ulash</li>
  <li><code>script:src</code> → JS fayl ulash</li>
  <li><code>meta:vp</code> → viewport meta</li>
</ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>form:post
&lt;!-- Kengaytirilgan HTML: --&gt;
&lt;form action="" method="post"&gt;&lt;/form&gt;</code></pre>

          `,
          codeExample: {
            title: "Emmet misollari — kengaytirilgan natija",
            language: "html",
            code: `<!-- ! → yoziladi -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
</head>
<body>

</body>
</html>

<!-- nav>ul>li*4>a[href="#"]{Menyu $} yoziladi -->
<nav>
  <ul>
    <li><a href="#">Menyu 1</a></li>
    <li><a href="#">Menyu 2</a></li>
    <li><a href="#">Menyu 3</a></li>
    <li><a href="#">Menyu 4</a></li>
  </ul>
</nav>

<!-- .card*3>img+h3{Sarlavha $}+p{Tavsif}+a.btn[href="#"]{Ko'rish}
     yoziladi -->
<div class="card">
  <img src="" alt="" />
  <h3>Sarlavha 1</h3>
  <p>Tavsif</p>
  <a href="#" class="btn">Ko'rish</a>
</div>
<div class="card">
  <img src="" alt="" />
  <h3>Sarlavha 2</h3>
  <p>Tavsif</p>
  <a href="#" class="btn">Ko'rish</a>
</div>
<div class="card">
  <img src="" alt="" />
  <h3>Sarlavha 3</h3>
  <p>Tavsif</p>
  <a href="#" class="btn">Ko'rish</a>
</div>

<!-- form>label+input[type="email" placeholder="Email"]+button{Yuborish}
     yoziladi -->
<form>
  <label></label>
  <input type="email" placeholder="Email" />
  <button>Yuborish</button>
</form>

<!-- table>thead>tr>th*4^tbody>tr*3>td*4 yoziladi -->
<table>
  <thead>
    <tr>
      <th></th><th></th><th></th><th></th>
    </tr>
  </thead>
  <tbody>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
    <tr><td></td><td></td><td></td><td></td></tr>
  </tbody>
</table>`,
          },
          liveEditorDefault: `<!-- Emmet natijasi — qo'lda yozilgan -->
<header>
  <nav>
    <ul>
      <li><a href="#">Bosh sahifa</a></li>
      <li><a href="#">Blog</a></li>
      <li><a href="#">Portfolio</a></li>
      <li><a href="#">Aloqa</a></li>
    </ul>
  </nav>
</header>

<main>
  <div class="card">
    <h2>Karta 1</h2>
    <p>Tavsif matni</p>
    <a href="#">Ko'rish</a>
  </div>
  <div class="card">
    <h2>Karta 2</h2>
    <p>Tavsif matni</p>
    <a href="#">Ko'rish</a>
  </div>
</main>`,
          notes: [
            "Emmet VS Code da o'rnatilgan — hech nima yuklamasdan ishlaydi.",
            "Emmet qisqartmalarini eslab qolmasangiz ham, <code>div.klass</code> va <code>ul&gt;li*5</code> ni bilsangiz yetarli.",
          ],
          commonMistakes: [
            "Emmet da bo'sh joy qo'yish — bo'sh joy ifodani tugatadi, Tab bosguncha bo'sh joy bo'lmasin",
          ],
          practiceTask:
            "Emmet bilan quyidagilarni yozing: 1) To'liq HTML shablon (!). 2) 5 ta li li bo'lgan nav. 3) 4 ta karta (div.card>img+h3+p+a). 4) 3 ustun 4 qatorli jadval.",
          quiz: [
            {
              question: "Uchta div uchun qaysi Emmet ifodasi ishlatiladi?",
              options: ["div*3", "div.3", "3div", "div x3"],
              correct: 0,
              explanation:
                "* operatori elementni berilgan miqdorda takrorlaydi.",
            },
            {
              question: "div ichida p yaratish ifodasi qaysi?",
              options: ["div+p", "div&gt;p", "div*p", "div#p"],
              correct: 1,
              explanation:
                "&gt; ichki element, + yonma-yon element operatoridir.",
            },
          ],
        },
        {
          id: "html-mini-project",
          slug: "mini-loyiha",
          title: "Yakuniy loyiha: shaxsiy portfolio",
          description: "Barcha mavzularni bitta tekshirilgan sahifada qo'llash",
          sections: [
            {
              id: "loyiha-talablari",
              title: "Loyiha talablari",
            },
            {
              id: "bosqichlar",
              title: "Bosqichlar",
            },
          ],
          content: `
<p>Ushbu mini loyihada siz HTML da o'rganganlarningizni amalda qo'llaysiz va to'liq shaxsiy portfolio sahifasi yaratasiz.</p>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;main&gt;
  &lt;h1&gt;Ali Valiyev&lt;/h1&gt;
  &lt;p&gt;Frontend o'rganuvchisi.&lt;/p&gt;
&lt;/main&gt;</code></pre>


<h2 id="loyiha-talablari">Loyiha talablari</h2>
<p>Sahifangiz quyidagi bo'limlarni o'z ichiga olishi kerak:</p>
<ul>
  <li><strong>Header:</strong> Nav menyu (bosh sahifa, ko'nikmalar, loyihalar, aloqa) va ism</li>
  <li><strong>Hero bo'lim:</strong> Rasmingiz, qisqacha tavsifingiz</li>
  <li><strong>Ko'nikmalar:</strong> HTML, CSS, JS va boshqa ko'nikmalar ro'yxati</li>
  <li><strong>Loyihalar:</strong> 2-3 ta loyiha kartochkasi (rasm, tavsif, havola)</li>
  <li><strong>Bog'lanish formasi:</strong> Ism, email, xabar va yuborish tugmasi</li>
  <li><strong>Footer:</strong> Copyright va ijtimoiy tarmoqlar</li>
</ul>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;header&gt;&lt;nav&gt;&lt;a href="#aloqa"&gt;Aloqa&lt;/a&gt;&lt;/nav&gt;&lt;/header&gt;
&lt;main&gt;
  &lt;section&gt;&lt;h1&gt;Ali Valiyev&lt;/h1&gt;&lt;p&gt;Men haqimda.&lt;/p&gt;&lt;/section&gt;
  &lt;section&gt;&lt;h2&gt;Ko'nikmalar&lt;/h2&gt;&lt;/section&gt;
  &lt;section&gt;&lt;h2&gt;Loyihalar&lt;/h2&gt;&lt;/section&gt;
  &lt;section id="aloqa"&gt;&lt;h2&gt;Aloqa&lt;/h2&gt;&lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;&lt;p&gt;&amp;copy; Ali Valiyev&lt;/p&gt;&lt;/footer&gt;</code></pre>


<h2 id="bosqichlar">Yaratish bosqichlari</h2>
<ol>
  <li>HTML tuzilishini yarating (DOCTYPE, html, head, body)</li>
  <li>Meta teglar va title ni to'ldiring</li>
  <li>Header va nav menyuni yarating</li>
  <li>Hero bo'limni qo'shing</li>
  <li>Ko'nikmalar ro'yxatini yozing</li>
  <li>Loyihalar bo'limini yarating</li>
  <li>Bog'lanish formasini qo'shing</li>
  <li>Footer ni to'ldiring</li>
</ol>
<pre class="my-4 overflow-x-auto rounded-xl bg-[#0f172a] p-4 text-sm leading-relaxed text-slate-200"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="uz"&gt;
  &lt;head&gt;&lt;meta charset="UTF-8"&gt;&lt;title&gt;Mening portfoliom&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;!-- Rejadagi bo'limlarni shu yerga bosqichma-bosqich qo'shing. --&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>

          `,
          codeExample: {
            title: "Yakuniy loyiha: shaxsiy portfolio",
            language: "html",
            code: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Mening loyihalarim va ko‘nikmalarim.">
  <title>Mening Portfoliom</title>
</head>
<body>

  <header>
    <img src="https://picsum.photos/100/100" alt="Profil rasmi" />
    <h1>Ismingiz</h1>
    <p>Frontend Dasturchi</p>
    <nav>
      <a href="#skills">Ko'nikmalar</a>
      <a href="#contact">Aloqa</a>
    </nav>
  </header>

  <main>
    <section id="skills">
      <h2>Ko'nikmalarim</h2>
      <ul>
        <li>HTML5 — <strong>Yaxshi</strong></li>
        <li>CSS3 — <strong>O'rta</strong></li>
        <li>JavaScript — <strong>Boshlang'ich</strong></li>
      </ul>
    </section>

    <section id="contact">
      <h2>Bog'lanish</h2>
      <form action="/aloqa" method="post">
        <p><label for="n">Ism:</label><br/>
        <input type="text" id="n" name="ism" required autocomplete="given-name" /></p>
        <p><label for="e">Email:</label><br/>
        <input type="email" id="e" name="email" required autocomplete="email" /></p>
        <p><label for="xabar">Xabar</label><br><textarea id="xabar" name="xabar" required rows="4"></textarea></p>
        <button type="submit">Yuborish</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Ismingiz</p>
  </footer>

</body>
</html>`,
          },
          liveEditorDefault: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Mening loyihalarim va ko‘nikmalarim.">
  <title>Mening Portfoliom</title>
</head>
<body>

  <header>
    <img src="https://picsum.photos/100/100" alt="Profil rasmi" />
    <h1>Ismingiz</h1>
    <p>Frontend Dasturchi</p>
    <nav>
      <a href="#skills">Ko'nikmalar</a>
      <a href="#contact">Aloqa</a>
    </nav>
  </header>

  <main>
    <section id="skills">
      <h2>Ko'nikmalarim</h2>
      <ul>
        <li>HTML5 — <strong>Yaxshi</strong></li>
        <li>CSS3 — <strong>O'rta</strong></li>
        <li>JavaScript — <strong>Boshlang'ich</strong></li>
      </ul>
    </section>

    <section id="contact">
      <h2>Bog'lanish</h2>
      <form action="/aloqa" method="post">
        <p><label for="n">Ism:</label><br/>
        <input type="text" id="n" name="ism" required autocomplete="given-name" /></p>
        <p><label for="e">Email:</label><br/>
        <input type="email" id="e" name="email" required autocomplete="email" /></p>
        <p><label for="xabar">Xabar</label><br><textarea id="xabar" name="xabar" required rows="4"></textarea></p>
        <button type="submit">Yuborish</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Ismingiz</p>
  </footer>

</body>
</html>`,
          notes: [
            "Hozircha sahifa brauzer standart stillari bilan ko'rinadi — CSS kursida uni chiroyli qilishni o'rganasiz.",
            "Haqiqiy portfolio uchun rasm va ma'lumotlarni o'z bilgilaringiz bilan to'ldiring.",
            "Forma ma'lumotlarini qabul qilish uchun alohida server kerak; bu dars HTML tuzilishini yaratadi.",
          ],
          commonMistakes: [
            "Loyihani boshlashdan oldin tuzilishni rejalashtirmaslik",
          ],
          practiceTask:
            "Ushbu templateni o'z ma'lumotlaringiz bilan to'ldiring va haqiqiy portfolio sahifa yarating.",
          quiz: [
            {
              question: "Portfolio tayyor bo'lgach qaysi tekshiruvlar kerak?",
              options: [
                "Faqat ranglarni ko'rish",
                "HTML validatsiyasi, havolalar, klaviatura va mobil ko'rinish",
                "Faqat fayl nomi",
                "Faqat rasmlar soni",
              ],
              correct: 1,
              explanation:
                "Yakuniy loyiha tuzilish, ishlash va foydalanish qulayligi bo'yicha tekshiriladi.",
            },
          ],
        },
      ],
    },
  ],
};
