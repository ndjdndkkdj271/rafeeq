// قسم مواقيت الصلاة
const prayerBody = document.getElementById("prayerBody");
const prayerNames = { Fajr: "الفجر", Sunrise: "الشروق", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };

function loadPrayer() {
  const city = localStorage.getItem("city");
  if (!city) {
    prayerBody.innerHTML = '<p>اكتب اسم مدينتك بالإنجليزي عشان نجيب المواقيت:</p>' +
      '<input id="cityInput" placeholder="Cairo مثلاً">' +
      '<button class="small" onclick="saveCity()">حفظ</button>';
    return;
  }
  prayerBody.innerHTML = "<p>جاري تحميل المواقيت...</p>";
  fetch("https://api.aladhan.com/v1/timingsByCity?city=" + encodeURIComponent(city) + "&country=Egypt&method=5")
    .then(r => r.json())
    .then(data => {
      const t = data.data.timings;
      let html = "<h3>مواقيت " + city + "</h3>";
      Object.keys(prayerNames).forEach(k => {
        html += '<div class="prayerRow"><span>' + prayerNames[k] + '</span><span>' + to12(t[k]) + '</span></div>';
      });
      html += '<button class="small" onclick="changeCity()">تغيير المدينة</button>';
      prayerBody.innerHTML = html;
    })
    .catch(() => {
      prayerBody.innerHTML = "<p>مفيش نت أو حصل خطأ. افتح التطبيق تاني.</p>";
    });
}

function to12(time) {
  time = time.split(" ")[0];
  let parts = time.split(":");
  let h = Number(parts[0]);
  const m = parts[1];
  const period = h >= 12 ? "م" : "ص";
  h = h % 12;
  if (h === 0) h = 12;
  return h + ":" + m + " " + period;
}

function saveCity() {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    localStorage.setItem("city", city);
    loadPrayer();
  }
}

function changeCity() {
  localStorage.removeItem("city");
  loadPrayer();
}

loadPrayer();
