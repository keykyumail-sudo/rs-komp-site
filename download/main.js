const root = document.documentElement;
const setLang = (lang) => {
  root.lang = lang;
  document.title = lang === 'uz' ? 'RS Komp ilovasini yuklab olish' : 'Скачать RS Komp';
};
let saved = null;
try {
  saved = localStorage.getItem('rs-komp-lang');
} catch {}
setLang((saved || navigator.language).startsWith('uz') ? 'uz' : 'ru');
document.getElementById('lang').addEventListener('click', () => {
  setLang(root.lang === 'ru' ? 'uz' : 'ru');
  try {
    localStorage.setItem('rs-komp-lang', root.lang);
  } catch {}
});

// On an iPhone or a computer the APK is useless, so the main button opens the store there
if (!/Android/i.test(navigator.userAgent)) {
  const android = document.getElementById('cta-android');
  const web = document.getElementById('cta-web');
  android.classList.remove('main');
  web.classList.add('main');
  web.after(android);
  if (/iPhone|iPad/i.test(navigator.userAgent)) {
    android.remove();
    document.querySelector('.ways').prepend(document.getElementById('iphone'));
  }
}
