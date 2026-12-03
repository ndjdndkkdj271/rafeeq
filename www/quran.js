// قسم القرآن الكريم: قراءة وتلاوة
const surahListEl = document.getElementById("surahList");
const quranViewEl = document.getElementById("quranViewBody");

function loadSurahs() {
  surahListEl.innerHTML = "<p>جاري تحميل السور...</p>";
  fetch("https://api.alquran.cloud/v1/surah")
    .then(r => r.json())
    .then(data => {
      surahListEl.innerHTML = "";
      data.data.forEach(s => {
        const btn = document.createElement("button");
        btn.className = "card surahCard";
        btn.innerText = s.number + ". " + s.name;
        btn.onclick = () => openSurah(s.number, s.name);
        surahListEl.appendChild(btn);
      });
    })
    .catch(() => {
      surahListEl.innerHTML = "<p>مفيش نت أو حصل خطأ. افتح التطبيق تاني.</p>";
    });
}

function openSurah(num, name) {
  quranViewEl.innerHTML = "<p>جاري تحميل السورة...</p>";
  show("quranView");
  fetch("https://api.alquran.cloud/v1/surah/" + num + "/quran-uthmani")
    .then(r => r.json())
    .then(data => {
      const s = data.data;
      let html = "<h3>" + name + "</h3>";
      html += '<audio controls preload="none" src="' + surahAudio(num) + '"></audio>';
      html += '<div class="quranText">';
      s.ayahs.forEach(a => {
        html += a.text.replace(/\uFEFF/g, "") + ' <span class="ayahNum">﴿' + toArabicNum(a.numberInSurah) + '﴾</span> ';
      });
    
    .catch(() => {
      quranViewEl.innerHTML = "<p>مفيش نت أو حصل خطأ.</p>";
    });
}

function surahAudio(num) {
  let n = String(num);
  while (n.length < 3) n = "0" + n;
  return "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/" + n + ".mp3";
}

function toArabicNum(n) {
  const digits = "٠١٢٣٤٥٦٧٨٩";
  return String(n).split("").map(d => digits[Number(d)]).join("");
}

loadSurahs();
