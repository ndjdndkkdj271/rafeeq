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
const azkar = [
  { text: "سبحان الله وبحمده", times: 100 },
  { text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", times: 10 },
  { text: "أستغفر الله وأتوب إليه", times: 100 }
];

const listEl = document.getElementById("azkarList");
azkar.forEach(z => {
  const box = document.createElement("div");
  box.className = "zekr";
  box.innerHTML = z.text + "<br>التكرار: " + z.times;
  listEl.appendChild(box);
});
