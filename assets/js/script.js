// restaurantSlider
var swiperRestaurant = new Swiper(".restaurantSlider", {
  slidesPerView: 4,
  spaceBetween: 30,
  loop: true,
  speed: 800,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    1200: { slidesPerView: 4, spaceBetween: 30 },
    992: { slidesPerView: 3, spaceBetween: 25 },
    768: { slidesPerView: 2, spaceBetween: 20 },
    576: { slidesPerView: 2, spaceBetween: 15 },
    0: { slidesPerView: 1, spaceBetween: 10 },
  },
});

// discountSlider
var swiperDiscount = new Swiper(".discountSlider", {
  slidesPerView: 2,
  spaceBetween: 30,
  loop: true,
  speed: 500,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-nextt",
    prevEl: ".swiper-button-prevv",
  },
  breakpoints: {
    1200: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    992: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
    768: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
    576: {
      slidesPerView: 1.2,
      spaceBetween: 15,
    },
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    }
  }
});


// restaurentSlider
var swiperRestaurent = new Swiper(".restaurentSlider ", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  speed: 1200,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".restaurent-next",
    prevEl: ".restaurent-prev",
  },
  breakpoints: {
    1200: { slidesPerView: 3, spaceBetween: 30 },
    992: { slidesPerView: 2.5, spaceBetween: 25 },
    768: { slidesPerView: 2, spaceBetween: 20, },
    576: { slidesPerView: 1.5, spaceBetween: 15, },
    0: { slidesPerView: 1, spaceBetween: 10 },
  },
});

// locationSlider
var swiperLocation = new Swiper(".locationSlider", {
  slidesPerView: 5,
  spaceBetween: 30,
  loop: true,
  speed: 3000,
  autoplay: {
    delay: 1000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".location-next",
    prevEl: ".location-prev",
  },
  breakpoints: {
    1200: { slidesPerView: 5, spaceBetween: 30 },
    992: { slidesPerView: 4, spaceBetween: 25 },
    768: { slidesPerView: 3, spaceBetween: 20 },
    576: { slidesPerView: 2, spaceBetween: 15 },
    0: { slidesPerView: 1, spaceBetween: 10 },
  },
});


// partner Slider
  var partnerSwiper = new Swiper(".partnerLogo", {
    loop: true,
    speed: 4000, // long duration for smooth scroll
    autoplay: {
      delay: 0, // no delay between slides
      disableOnInteraction: false,
    },
    allowTouchMove: false, // user touch ko disable karta hai for smoother auto scroll
    grabCursor: false,
    spaceBetween: 30,

    breakpoints: {
      320: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      576: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 5,
      },
    },
  });

  // menu js
  const menuBtn = document.querySelector(".MenuButton");
  const closeBtn = document.querySelector(".closeMenu");
  const menu = document.querySelector(".headerMiddle");

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

  closeBtn.addEventListener("click", () => {
    menu.classList.remove("active");
  });
