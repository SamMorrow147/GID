  /* IMAGE SLIDER (left images) */
  const imgSwiper = new Swiper('.ab-testimonial-img', {
    slidesPerView: 1,
    speed: 700,
    effect: 'slide',
    loop: true,
  });

  /* TEXT SLIDER (right content) */
  const textSwiper = new Swiper('.ab-testimonial-text', {
    slidesPerView: 1,
    speed: 700,
    effect: 'slide',
    loop: true,
    autoHeight: true,
    pagination: {
      el: ".swiper-pagination-testi",
      type: "fraction",
    }
  });

  /* sync both sliders */
  imgSwiper.controller.control = textSwiper;
  textSwiper.controller.control = imgSwiper;

  /* your existing arrows */
  const next = document.querySelector('.next-btn');
  const Prev = document.querySelector('.prev-btn');

  if (next) {
    $(document).on('click', '.next-btn', function () {
      imgSwiper.slideNext();
    });
  } else {
    console.warn('Button not found in DOM');
  }

  if (Prev) {
    $(document).on('click', '.prev-btn', function () {
      imgSwiper.slidePrev();
    });
  } else {
    console.warn('Button not found in DOM');
  }