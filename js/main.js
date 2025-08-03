// DOM yuklangandan keyin ishga tushir
document.addEventListener("DOMContentLoaded", function () {
  // 1-navbar funksiyalari
  function openNavbar1() {
    document.getElementById("navbar-responsive").style.left = "0";
  }

  function closeNavbar1() {
    document.getElementById("navbar-responsive").style.left = "-100%";
  }

  // 2-navbar funksiyalari
  function openNavbar2() {
    document.getElementById("navbar-responsive-1").style.left = "0";
  }

  function closeNavbar2() {
    document.getElementById("navbar-responsive-1").style.left = "-100%";
  }

  // Event Listenerlar — birinchi menyu uchun
  const openBtn1 = document.getElementById("navbar-open");
  const closeBtn1 = document.getElementById("navbar-close");
  if (openBtn1 && closeBtn1) {
    openBtn1.addEventListener("click", openNavbar1);
    closeBtn1.addEventListener("click", closeNavbar1);
  }

  // Event Listenerlar — ikkinchi menyu uchun
  const openBtn2 = document.getElementById("navbar-open-1");
  const closeBtn2 = document.getElementById("navbar-close-1");
  if (openBtn2 && closeBtn2) {
    openBtn2.addEventListener("click", openNavbar2);
    closeBtn2.addEventListener("click", closeNavbar2);
  }
});


// script.js
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('back-to-top');

    // Scroll hodisasini tinglash
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'block'; // Tugmani ko'rsatish
        } else {
            backToTopButton.style.display = 'none'; // Tugmani yashirish
        }
    });

    // Tugma bosilganda yuqoriga qaytish
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
