
// Simple language switcher
(function(){
  const langs = document.querySelectorAll('.lang');
  const texts = document.querySelectorAll('[data-fr]');
  function setLang(lang){
    texts.forEach(el => {
      const fr = el.getAttribute('data-fr');
      const en = el.getAttribute('data-en') || fr;
      el.textContent = (lang === 'en') ? en : fr;
    });
    document.documentElement.lang = (lang === 'en') ? 'en' : 'fr';
    langs.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  }
  langs.forEach(b => b.addEventListener('click', ()=> setLang(b.dataset.lang)));
  // default fr
  setLang('fr');
})();

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});
