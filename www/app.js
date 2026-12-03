let current = "home";
history.replaceState({ id: "home" }, "");

function show(id, push = true) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.getElementById("back").style.display = id === "home" ? "none" : "block";
  current = id;
  window.scrollTo(0, 0);
  if (push && id !== "home") {
    history.pushState({ id: id }, "");
  }
}

window.addEventListener("popstate", function (e) {
  const id = e.state && e.state.id ? e.state.id : "home";
  show(id, false);
});

function goBack() {
  history.back();
}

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
  ],
  "أذكار النوم": [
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

    const txt = document.createElement("div");
    txt.innerText = z.text;
    box.appendChild(txt);

    let left = z.times;
    const counter = document.createElement("button");
    counter.className = "counter";
    counter.innerText = left;
    counter.onclick = () => {
      if (left > 0) {
        left = left - 1;
        counter.innerText = left === 0 ? "✓" : left;
        if (left === 0) {
          counter.classList.add("done");
        }
      }
    };
    box.appendChild(counter);

    listEl.appendChild(box);
  });
  show("azkarView");
}

function checkUpdate() {
  const sig = localStorage.getItem("sig") || "";
  Promise.all([
    fetch("app.js?t=" + Date.now(), { cache: "no-store" }).then(r => r.text()),
    fetch("style.css?t=" + Date.now(), { cache: "no-store" }).then(r => r.text())
  ]).then(function(parts) {
    const newSig = parts[0].length + ":" + parts[1].length;
    if (sig && sig !== newSig) {
      localStorage.setItem("sig", newSig);
      location.reload();
    } else {
      localStorage.setItem("sig", newSig);
    }
  }).catch(() => {});
}
checkUpdate();
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) checkUpdate();
});

function checkUpdate() {
  const sig = localStorage.getItem("sig") || "";
  Promise.all([
    fetch("app.js?t=" + Date.now(), { cache: "no-store" }).then(r => r.text()),
    fetch("style.css?t=" + Date.now(), { cache: "no-store" }).then(r => r.text())
  ]).then(function(parts) {
    const newSig = parts[0].length + ":" + parts[1].length;
    if (sig && sig !== newSig) {
      localStorage.setItem("sig", newSig);
      location.reload();
    } else {
      localStorage.setItem("sig", newSig);
    }
  }).catch(() => {});
}
checkUpdate();
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) checkUpdate();
});

if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App) {
  window.Capacitor.Plugins.App.addListener("backButton", function () {
    if (current !== "home") {
      goBack();
    } else {
      window.Capacitor.Plugins.App.minimizeApp();
    }
  });
}
