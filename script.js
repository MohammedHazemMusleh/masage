window.addEventListener('scroll',()=>
{
    const header=document.querySelector('.main-header');
    if(window.scrollY>50){
        header.classList.add('scrolled');
    }else{
        header.classList.remove('scrolled');
    }
});
const sliderContent = [
    {
        img: "images/hero1.png",
        title: "استعد توازنك استعد حيويتك",
        desc: "تجربة استرخاء فريدة بأيدي خبراء في مساج نبض الحياة"
    },
    {
        img: "images/hero3.png",
        title: "رفاهيه تستحقها كل يوم",
        desc: "تستخدم أفخر أنواع الزيوت العطرية لنمنحك تجربة لا تنسى"
    },
    {
        img: "images/hero2.png",
        title:"علاج عميق للعضلات والأعصاب",
        desc: "تخلص من الالام الظهر والاراد لاأحجار الساخنة والتقنيات الحديثة"
    },
    {
        img: "images/hero4.png",
        title: "عالم من الراحة والجمال",
        desc: "اهرب من ضجيج الحياة الى جنة الاسترخاء الخاصة بنا"
    }
];

let currentIndex = 0;
const heroSection = document.getElementById('hero-slider');
const heroTitle = document.getElementById('hero-title');
const heroDesc = document.getElementById('hero-desc');
const dots = document.querySelectorAll('.dot');
function updateSlider() {
    // 1. إزالة كلاس الأنميشن فوراً لتصفير وضعية النص
    heroSection.classList.remove('animate-hero');

    setTimeout(() => {
        const currentItem = sliderContent[currentIndex];
        
        heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('${currentItem.img}')`;
        
        // 3. تحديث النصوص
        heroTitle.textContent = currentItem.title;
        heroDesc.textContent = currentItem.desc;

        // 4. إعادة إضافة الكلاس لتشغيل "سلاسة" صعود النص وزووم الصورة
        heroSection.classList.add('animate-hero');

        // تحديث النقاط (Dots)
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });

        currentIndex = (currentIndex + 1) % sliderContent.length;
    }, 100); // تأخير بسيط لضمان استجابة المتصفح للأنميشن
}
window.addEventListener('DOMContentLoaded', () => {
    updateSlider(); 
    setInterval(updateSlider, 5000); 
});
/* ---- Header Scroll ---- */
(function () {
  var header = document.querySelector('.main-header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
})();


/* ---- Hamburger Menu ---- */
(function () {
  var header  = document.querySelector('.main-header');
  var navbar  = document.querySelector('.navbar');

  var btn = document.createElement('button');
  btn.className = 'hamburger';
  btn.setAttribute('aria-label', 'القائمة');
  btn.innerHTML = '<span></span><span></span><span></span>';

  var overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  document.body.appendChild(overlay);
  header.insertBefore(btn, navbar);

  function open() {
    btn.classList.add('open');
    navbar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    btn.classList.remove('open');
    navbar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', function () {
    btn.classList.contains('open') ? close() : open();
  });
  overlay.addEventListener('click', close);
  /* ---- تعديل جزء الضغط على الروابط ---- */
  document.querySelectorAll('.nav-menu a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      // 1. إغلاق القائمة أولاً
      close();
      var targetId = this.getAttribute('href');
      if (targetId.startsWith('#')) {
      }
    });
});
//   document.querySelectorAll('.nav-menu a').forEach(function (a) {
//     a.addEventListener('click', close);
//   });
})();
// /* ---- Smooth Scroll ---- */
//   document.querySelectorAll('a[href^="#"]').forEach(function (link) {
//     link.addEventListener('click', function (e) {
//       var targetId = this.getAttribute('href');
//       var target = document.querySelector(targetId);
//       if (target) {
//         e.preventDefault();
//         closeMenu();
//         setTimeout(function () {
//           window.scrollTo({
//             top: target.offsetTop - 80,
//             behavior: 'smooth'
//           });
//         }, 400);
//       }
//     });
//   });
// document.querySelectorAll('a[href^="#"]').forEach(function (link) {
//   link.addEventListener('click', function (e) {
//     var target = document.querySelector(this.getAttribute('href'));
//     if (target) {
//       e.preventDefault();
//       target.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }
//   });
// });

