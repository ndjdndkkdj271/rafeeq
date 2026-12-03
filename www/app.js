// التنقل بين الصفحات
function show(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.getElementById("back").style.display = id === "home" ? "none" : "block";
}

// المسبحة (بتتحفظ في الموبايل)
let count = Number(localStorage.getItem("count")) || 0;
const numEl = document.getElementById("num");
numEl.innerText = count;

function tasbeeh() {
  count = count + 1;
  numEl.innerText = count;
  localStorage.setItem("count", count);
}

function resetTasbeeh() {
  count = 0;
  numEl.innerText = count;
  localStorage.setItem("count", count);
}

// الأذكار (ضيف عليها بنفسك)
const azkar = {
  "أذكار الصباح": [
    { text: "أصبحنا وأصبح الملك لله", times: 1 },
    { text: "سبحان الله وبحمده", times: 100 }
  ],
  "أذكار المساء": [
    { text: "أمسينا وأمسى الملك لله", times: 1 }
  ],
  "أذكار الصلاة": [
    { text: "أستغفر الله", times: 3 } 
  ]
  أذكار النوم": [
    { text: "باسمك اللهم أموت وأحيا", times: 1 }
  ]
};

const catsEl = document.getElementById("azkarCats");
const listEl = document.getElementById("azkarList");

Object.keys(azkar).forEach(name => {
  const btn = document.createElement("button");
  btn.className = "card";
  btn.innerText = name;
  btn.onclick = () => showCategory(name);
  catsEl.appendChild(btn);
});

function showCategory(name) {
  listEl.innerHTML = "<h3>" + name + "</h3>";
  azkar[name].forEach(z => {
    const box = document.createElement("div");
    box.className = "zekr";
    box.innerHTML = z.text + "<br>التكرار: " + z.times;
    listEl.appendChild(box);
  });
}

const listEl = document.getElementById("azkarList");
azkar.forEach(z => {
  const box = document.createElement("div");
  box.className = "zekr";
  box.innerHTML = z.text + "<br>التكرار: " + z.times;
  listEl.appendChild(box);
});
ط
