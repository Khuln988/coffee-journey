// ===== 02 Миний аялал: картууд массиваас үүснэ =====
const STAGES = [
  {
    stage: "1 · HTML",
    icon: "🧱",
    title: "Семантик бүтэц",
    learned: "div-ээр бүхнийг хийхийн оронд header, main, section, footer ашиглавал код уншигдахад амар, screen reader ч зөв ойлгодог гэдгийг мэдсэн.",
    code: `<main>
  <section aria-labelledby="t">
    <h2 id="t">Миний аялал</h2>
  </section>
</main>`
  },
  {
    stage: "1 · CSS",
    icon: "🎨",
    title: "Mobile-first ба Grid",
    learned: "Эхлээд утсанд зориулж бичээд, том дэлгэцэд media query-гээр багана нэмэх нь эсрэгээрээ хийхээс хамаагүй цэвэр болдог.",
    code: `.grid { display: grid; gap: 1rem; }
@media (min-width: 768px) {
  .grid { grid-template-columns: 1fr 1fr; }
}`
  },
  {
    stage: "2 · JavaScript",
    icon: "⚡",
    title: "DOM ба үйл явдал",
    learned: "Хуудсыг гараар бичихгүйгээр өгөгдлөөс үүсгэж, товч дарахад хариу үйлдэл хийлгэж сурсан. Хэрэглэгчийн текстийг textContent-оор харуулах нь XSS-ээс хамгаалдаг.",
    code: `items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item.name;
  list.append(li);
});`
  },
  {
    stage: "3 · React",
    icon: "⚛️",
    title: "Компонент ба state",
    learned: "BookIt-ийг React-аар бүтээхдээ UI-г жижиг компонентуудад хувааж, state өөрчлөгдөхөд дэлгэц өөрөө шинэчлэгддэгийг ойлгосон.",
    code: `const [cups, setCups] = useState(1);
<button onClick={() => setCups(2)}>
  2 кофе
</button>`
  },
  {
    stage: "Өгөгдлийн сан",
    icon: "🗄️",
    title: "Supabase ба RLS",
    learned: "Хүснэгтээ нийтэд нээлттэй API болгохоос өмнө Row Level Security-гээр хэн юуг харахыг заавал хязгаарлах хэрэгтэйг BookIt дээр туршиж мэдсэн.",
    code: `create policy "own bookings"
on bookings for select
using (auth.uid() = owner_id);`
  },
  {
    stage: "9 · Deploy",
    icon: "🚀",
    title: "GitHub + Vercel",
    learned: "Push хийх бүрт сайт автоматаар шинэчлэгддэг болгосон. Нууц түлхүүрийг кодонд биш, environment variable-д хадгалдаг болсон.",
    code: `git add .
git commit -m "Кофе хэсэг нэмэв"
git push origin main  # → Vercel auto deploy`
  },
  {
    stage: "11 · Хүртээмж",
    icon: "♿",
    title: "Бүх хүнд зориулсан вэб",
    learned: "Зураг бүрт alt, input бүрт label өгөх, товчны төлөвийг aria-pressed-ээр хэлэх нь жижиг ажил ч олон хүнд том ялгаа гаргадаг.",
    code: `<label for="name">Таны нэр</label>
<input id="name" required>
<img src="cup.svg" alt="Аяга кофе">`
  }
];

const journeyList = document.getElementById("journey-list");

STAGES.forEach((s) => {
  const card = document.createElement("article");
  card.className = "stage-card";

  const icon = document.createElement("span");
  icon.className = "icon-badge";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = s.icon;

  const tag = document.createElement("p");
  tag.className = "stage-tag";
  tag.textContent = s.stage;

  const h3 = document.createElement("h3");
  h3.textContent = s.title;

  const p = document.createElement("p");
  p.textContent = s.learned;

  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = s.code;
  pre.append(code);

  card.append(icon, tag, h3, p, pre);
  journeyList.append(card);
});

// ===== 05 Кофе хандив =====
const PRICE = 5000;
const STORAGE_KEY = "coffee-supporters";

const cupButtons = document.querySelectorAll(".cup-btn");
const form = document.getElementById("coffee-form");
const nameInput = document.getElementById("donor-name");
const messageInput = document.getElementById("donor-message");
const nameError = document.getElementById("name-error");
const donateBtn = document.getElementById("donate-btn");
const thanks = document.getElementById("thanks");
const list = document.getElementById("supporters");
const totalEl = document.getElementById("total");
const emptyEl = document.getElementById("empty");

let selectedCups = 1;
let supporters = loadSupporters();

function formatMNT(n) {
  return n.toLocaleString("en-US") + "₮";
}

function loadSupporters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveSupporters() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(supporters));
  } catch {
    // localStorage хаалттай үед (жишээ нь private горим) зүгээр алгасна
  }
}

function selectCups(cups) {
  selectedCups = cups;
  cupButtons.forEach((btn) => {
    const active = Number(btn.dataset.cups) === cups;
    btn.classList.toggle("selected", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  donateBtn.textContent = `Хандивлах · ${formatMNT(cups * PRICE)}`;
}

function renderSupporters() {
  list.replaceChildren();

  // Шинэ дэмжигч дээрээ харагдана
  [...supporters].reverse().forEach((s) => {
    const li = document.createElement("li");
    li.className = "supporter";

    const top = document.createElement("div");
    top.className = "supporter-top";

    const name = document.createElement("strong");
    name.textContent = s.name; // innerHTML биш

    const cups = document.createElement("span");
    cups.className = "supporter-cups";
    cups.textContent = `${"☕".repeat(s.cups)} ${formatMNT(s.cups * PRICE)}`;

    top.append(name, cups);
    li.append(top);

    if (s.message) {
      const msg = document.createElement("p");
      msg.textContent = s.message; // innerHTML биш
      li.append(msg);
    }
    list.append(li);
  });

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0);
  totalEl.textContent = `☕ ${totalCups} кофе · ${formatMNT(totalCups * PRICE)}`;
  emptyEl.hidden = supporters.length > 0;
}

cupButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectCups(Number(btn.dataset.cups)));
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (!name) {
    nameError.textContent = "Нэрээ бичээрэй.";
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    thanks.textContent = "";
    return;
  }

  supporters.push({ name, message, cups: selectedCups, date: new Date().toISOString() });
  saveSupporters();
  renderSupporters();

  thanks.textContent = `Баярлалаа, ${name}! ${selectedCups} кофе маань урам өглөө ☕`;
  form.reset();
  selectCups(1);
});

selectCups(1);
renderSupporters();
