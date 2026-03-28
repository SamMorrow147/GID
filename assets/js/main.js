


(function ($) {
  "use strict";

  /*-----------------------------------
            MagnificPopup  view    
    -----------------------------------*/

  $(".popup-video").magnificPopup({
    type: "iframe",
    removalDelay: 260,
    mainClass: "mfp-zoom-in",
  });

  var windowOn = $(window);
  // loader js
  windowOn.on("load", function () {
    $(".sb-page-loader").fadeOut("slow", function () {
      $(this).remove(1000);
    });
  });


  function mousecursor() {
    if ($("body")) {
      const e = document.querySelector(".ab-cursor-inner"),
        t = document.querySelector(".ab-cursor-outer");
      let n,
        i = 0,
        o = !1;
      (window.onmousemove = function (s) {
        o ||
          (t.style.transform =
            "translate(" + s.clientX + "px, " + s.clientY + "px)"),
          (e.style.transform =
            "translate(" + s.clientX + "px, " + s.clientY + "px)"),
          (n = s.clientY),
          (i = s.clientX);
      }),
        $("body").on("mouseenter", "a, .cursor-pointer", function () {
          e.classList.add("cursor-hover");
          t.classList.add("cursor-hover");
        }),
        $("body").on("mouseleave", "a, .cursor-pointer", function () {
          ($(this).is("a") && $(this).closest(".cursor-pointer").length) ||
            (e.classList.remove("cursor-hover"),
              t.classList.remove("cursor-hover"));
        }),
        (e.style.visibility = "visible"),
        (t.style.visibility = "visible");
    }
  }
  $(function () {
    mousecursor();
  });


  new WOW().init();


  // Mouse Cursor    









  /*-----------------------------------
         Set Background Image  
      -----------------------------------*/
  if ($("[data-bg-src]").length > 0) {
    $("[data-bg-src]").each(function () {
      var src = $(this).attr("data-bg-src");
      $(this).css("background-image", "url(" + src + ")");
      $(this).removeAttr("data-bg-src").addClass("background-image");
    });
  }
  if ($("[data-mask-src]").length > 0) {
    $("[data-mask-src]").each(function () {
      var mask = $(this).attr("data-mask-src");
      $(this).css({
        "mask-image": "url(" + mask + ")",
        "-webkit-mask-image": "url(" + mask + ")",
      });
      $(this).addClass("bg-mask");
      $(this).removeAttr("data-mask-src");
    });
  }






  // Scroll to top when button is clicked
  windowOn.on('scroll', function () {
    let scroll = windowOn.scrollTop();

    if (scroll > 100) {
      $('#backToTop').addClass('visible');
    } else {
      $('#backToTop').removeClass('visible');
    }
  });

  $(document).on('click', '#backToTop', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 2000);
  });






  /*-----------------------------------
            mpbile menu open  view    
    -----------------------------------*/


  $('.header-menu').on('click', function () {

    $('.ab-offcanvas').addClass('ab-offcanvas-open');
    $('.ab-offcanvas-overlay').addClass('ab-offcanvas-overlay-open');
  })
  $('.ab-offcanvas-close button, .ab-offcanvas-overlay').on('click', function () {

    $('.ab-offcanvas').removeClass('ab-offcanvas-open');
    $('.ab-offcanvas-overlay').removeClass('ab-offcanvas-overlay-open');

  })



  //  sticky menu




  windowOn.on('scroll', function () {
    let scroll = windowOn.scrollTop();


    if (scroll > 100) {
      $('#header-area').addClass('header-sticky')
      $('#header-area-2').addClass('header-sticky-dark')
    }
    else {
      $('#header-area').removeClass('header-sticky')
      $('#header-area-2').removeClass('header-sticky-dark')

    }
  })


  $('.ab-header-search').on('click', function () {

    $('.ab-search-bar').addClass('ab-search-bar-open');
    $('.ab-offcanvas-overlay').addClass('ab-offcanvas-overlay-open');
  })

  $('.ab-search-close, .ab-offcanvas-overlay').on('click', function () {

    $('.ab-search-bar').removeClass('ab-search-bar-open');
    $('.ab-offcanvas-overlay').removeClass('ab-offcanvas-overlay-open');
    console.log('first')

  })





  // mobile menu 

  var abMenuWrap = $('.mobile-menu-active > ul').clone();
  var abSideMenu = $('.ab-offcanvas-menu nav');
  abSideMenu.append(abMenuWrap);
  if ($(abSideMenu).find('.sub-menu, .mega-menu').length !== 0) {
    $(abSideMenu).find('.sub-menu, .mega-menu').parent().append('<button class="menu-close"><i class="fas fa-chevron-right"></i></button>');
  }
  var sideMenuList = $('.ab-offcanvas-menu nav > ul > li > a, .ab-offcanvas-menu nav > ul > li > button');

  $(sideMenuList).on('click', function (e) {
    var $submenu = $(this).siblings('.sub-menu, .mega-menu');

    // Only proceed if submenu exists
    if ($submenu.length) {
      e.preventDefault();  // prevent default link behavior if submenu exists

      if (!$(this).parent().hasClass('active')) {
        $(this).parent().addClass('active');
        $submenu.slideDown();
      } else {
        $submenu.slideUp();
        $(this).parent().removeClass('active');
      }
    }
    // If no submenu, do nothing (normal link behavior continues)
  });



  // tp search bar


  $('.search-menu').on('click', function () {

    $('.ab-search-bar').addClass('ab-search-bar-open');
    $('.mobile-offcanvas-overlay').addClass('mobile-offcanvas-overlay-open');
  })

  $('.ab-search-close, .mobile-offcanvas-overlay').on('click', function () {

    $('.ab-search-bar').removeClass('ab-search-bar-open');
    $('.mobile-offcanvas-overlay').removeClass('mobile-offcanvas-overlay-open');
    console.log('first')

  })





  /*-----------------------------------
     Counterup 
   -----------------------------------*/
  if ($.fn.counterUp && $('.sb-fact-item').length) {
    $('.fact-num').counterUp({
      delay: 10,
      time: 1000
    });
  }





  document.addEventListener("DOMContentLoaded", function () {




    // Split text animation
    if ($(".split-text").length > 0) {
      let st = $(".split-text");
      if (st.length === 0) return;
      gsap.registerPlugin(SplitText);
      st.each(function (index, el) {
        el.split = new SplitText(el, {
          type: "lines,words,chars",
          linesClass: "tp-split-line"
        });
        gsap.set(el, {
          perspective: 400
        });
        if ($(el).hasClass('right')) {
          gsap.set(el.split.chars, {
            opacity: 0,
            x: "50",
            ease: "Back.easeOut",
          });
        }
        if ($(el).hasClass('left')) {
          gsap.set(el.split.chars, {
            opacity: 0,
            x: "-50",
            ease: "circ.out",
          });
        }
        if ($(el).hasClass('up')) {
          gsap.set(el.split.chars, {
            opacity: 0,
            y: "80",
            ease: "circ.out",
          });
        }
        if ($(el).hasClass('down')) {
          gsap.set(el.split.chars, {
            opacity: 0,
            y: "-80",
            ease: "circ.out",
          });
        }
        el.anim = gsap.to(el.split.chars, {
          scrollTrigger: {
            trigger: el,
            start: "top 100%",
          },
          x: "0",
          y: "0",
          rotateX: "0",
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.03,
        });
      });
    }


    // Image reveal js

    gsap.registerPlugin(ScrollTrigger);

    let revealContainers = document.querySelectorAll(".reveal");
    revealContainers.forEach((container) => {
      let image = container.querySelector("img");
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 100%",
          toggleActions: "play none none none"
        }
      });

      tl.set(container, {
        autoAlpha: 1
      });

      if (container.classList.contains('zoom-out')) {
        // Zoom-out effect
        tl.from(image, 1.5, {
          scale: 1.4,
          ease: Power2.out
        });
      } else if (container.classList.contains('left') || container.classList.contains('right')) {
        let xPercent = container.classList.contains('left') ? -100 : 100;
        tl.from(container, 1.5, {
          xPercent,
          ease: Power2.out
        });
        tl.from(image, 1.5, {
          xPercent: -xPercent,
          scale: 1,
          delay: -1.5,
          ease: Power2.out
        });
      } else if (container.classList.contains('up') || container.classList.contains('down')) {
        let yPercent = container.classList.contains('up') ? 100 : -100;
        tl.from(container, 1.5, {
          yPercent,
          ease: Power2.out
        });
        tl.from(image, 1.5, {
          yPercent: -yPercent,
          scale: 1,
          delay: -1.5,
          ease: Power2.out
        });
      }
    });



    // Fade-up effect animation
    $(".content").each(function (i) {
      let target = $(this).find(".fade-up");

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: $(this),
          start: 'top 70%',
          toggleActions: 'play none none none',
          markers: false,
        }
      });

      if (target.length) {
        tl.from(target, {
          opacity: 0,
          y: 60,
          duration: 1.6,
          stagger: 0.2,
        });
      }
    });
    $(".content").each(function (i) {
      let target = $(this).find(".fade-left, .fade-right");

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: $(this),
          start: 'top 100%',
          toggleActions: 'play none none none',
          markers: false,
        }
      });

      if (target.length) {
        target.each(function () {
          let animProps = {
            opacity: 0,
            duration: 1.6,
            stagger: 0.2,
          };
          if ($(this).hasClass("fade-left")) {
            animProps.x = -90; // fade from left
          } else if ($(this).hasClass("fade-right")) {
            animProps.x = 90; // fade from right
          }

          tl.from(this, animProps); // apply per element
        });
      }
    });



  });






  // Project slider js
  const swiperOne = new Swiper(".project-slider", {
    slidesPerView: 5,
    spaceBetween: 30,
    loop: true,
    centeredSlides: true,
    speed: 1200,

    navigation: {
      nextEl: ".project-btn-next",
      prevEl: ".project-btn-prev",
    },

    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1200: { slidesPerView: 3 },
      1600: { slidesPerView: 4 },
    }
  });

  function highlightVisible(swiper) {
    // Run only for screens 1600px and above
    if (window.innerWidth < 1600) return;

    // Remove old highlights
    swiper.slides.forEach(slide => slide.querySelector('.project-item')?.classList.remove("highlighted"));

    // Get Swiper container rect
    const containerRect = swiper.el.getBoundingClientRect();

    // Filter slides that are actually visible in viewport
    const visibleSlides = Array.from(swiper.slides).filter(slide => {
      const rect = slide.getBoundingClientRect();
      return rect.right > containerRect.left && rect.left < containerRect.right;
    });

    if (!visibleSlides.length) return;

    const first = visibleSlides[0].querySelector('.project-item');
    const middle = visibleSlides[Math.floor(visibleSlides.length / 2)]?.querySelector('.project-item');
    const last = visibleSlides[visibleSlides.length - 1]?.querySelector('.project-item');

    if (first) first.classList.add("highlighted");
    if (middle) middle.classList.add("highlighted");
    if (last) last.classList.add("highlighted");
  }

  // Highlight on init, slide change, and resize
  swiperOne.on('init', () => highlightVisible(swiperOne));
  swiperOne.on('slideChangeTransitionEnd', () => highlightVisible(swiperOne));
  swiperOne.on('resize', () => highlightVisible(swiperOne));

  // Initialize Swiper
  swiperOne.init();
  /*-----------------------------------
    brand active 
    -----------------------------------*/
  var swiper7 = new Swiper(".ab-brand-active", {
    loop: true,
    freemode: false,
    slidesPerView: "auto",
    spaceBetween: 40,

    centeredSlides: true,
    speed: 2000,
    autoplay: {
      delay: 1,
      disableOnInteraction: true,
    },



  });





// Initialize image slider with cards effect
var projectThumbs = new Swiper(".ab-project-home3", {
  effect: "cards",
  grabCursor: true,
  loop: true,
  slidesPerView: 1,
  pagination: {
    el: ".swiper-pagination-project3",
    type: "fraction", // Shows 1/6 style
  },
});



// Initialize text slider
var projectText = new Swiper(".ab-project-text", {
  slidesPerView: 1,
  loop: true,
  allowTouchMove: true,
  controller: {
    control: projectThumbs, // sync with images
  },
  
});

// Link image slider back to text slider
projectThumbs.controller.control = projectText;




  // home three testimonial
  let TestiImg;

  function initTestiSwiper() {

    if (TestiImg) {
      TestiImg.destroy(true, true);
    }

    const width = window.innerWidth;

    if (width >= 992) {
      // DESKTOP → CARDS EFFECT
      TestiImg = new Swiper(".ab-testi-home3", {
        effect: "cards",
        grabCursor: true,
        slidesPerView: 1,
        loop: true,
        pagination: {
          el: ".swiper-pagination-testi3",
          type: "fraction",
        },
      });
    } else if (width >= 768 && width < 992) {
      // MEDIUM → SLIDE EFFECT 2 PER VIEW
      TestiImg = new Swiper(".ab-testi-home3", {
        slidesPerView: 2,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        pagination: {
          el: ".swiper-pagination-testi3",
          type: "fraction",
        },
      });
    } else {
      // MOBILE → SLIDE EFFECT 1 PER VIEW
      TestiImg = new Swiper(".ab-testi-home3", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        pagination: {
          el: ".swiper-pagination-testi3",
          type: "fraction",
        },
      });
    }
  }

  // INIT
  initTestiSwiper();

  // Re-init on resize 
  $(window).on("resize", initTestiSwiper);


  /*-----------------------------------g
    testimonial active 2
    -----------------------------------*/

  var swiper = new Swiper(".ab-testimonial-active-2", {
    loop: true,
    spaceBetween: 10,
    slidesPerView: 1,
    freeMode: true,
    watchSlidesProgress: true,
    navigation: {
      nextEl: ".button-next",
      prevEl: ".button-prev",
    },
    thumbs: {
      swiper: swiper,
    },
  });








  // Initialize the home 1 team member swiper (optional — omitted on layouts without .ab-team1-swiper)

  function updatePreview(TeamHome) {
    const activeSlide = TeamHome.slides[TeamHome.activeIndex];
    const image = activeSlide.dataset.image;
    const text = activeSlide.dataset.text;
    const title = activeSlide.dataset.title;
    const previewImg = document.getElementById("previewImage");
    const previewText = document.getElementById("previewText");
    const previewTitle = document.getElementById("previewTitle");
    if (!previewImg || !previewText || !previewTitle) return;
    previewText.innerText = text;
    previewTitle.innerText = title;
    previewImg.classList.remove("show");
    void previewImg.offsetWidth;
    previewImg.src = image;
    previewImg.classList.add("show");
  }

  if (document.querySelector(".ab-team1-swiper")) {
    const TeamHome = new Swiper(".ab-team1-swiper", {
      slidesPerView: 1,
      spaceBetween: 20,
      centeredSlides: true,
      loop: true,
      navigation: {
        nextEl: '.team-next-btn',
        prevEl: '.team-prev-btn',
      },
      on: {
        init: function () {
          updatePreview(this);
        },
        slideChange: function () {
          updatePreview(this);
        }
      }
    });
  }




  /*-----------------------------------
        service active 
        -----------------------------------*/
  var swiper5 = new Swiper(".ab-service-active", {
    loop: true,
    freemode: true,
    slidesPerView: 1,
    spaceBetween: 30,

    grabCurser: true,

    navigation: {
      nextEl: ".service-button-next",
      prevEl: ".service-button-prev",
    },

    breakpoints: {
      // when window width is >= 320px
      768: {
        slidesPerView: 2,
      },

      // when window width is >= 720px
      992: {
        slidesPerView: 3,
      },
      // when window width is >= 1250PX
      1250: {
        slidesPerView: 3,
      },
    },

  });

  //   ab-service-active 2
  var swiper5 = new Swiper(".ab-service-active-home-2", {
    loop: true,
    freemode: true,
    slidesPerView: 1,
    spaceBetween: 30,

    grabCurser: true,

    navigation: {
      nextEl: ".service-button-next",
      prevEl: ".service-button-prev",
    },

    breakpoints: {
      // when window width is >= 320px
      768: {
        slidesPerView: 2,
      },

      // when window width is >= 720px
      992: {
        slidesPerView: 3,
      },
      // when window width is >= 1250PX
      1250: {
        slidesPerView: 4,
      },
    },

  });
  /*-----------------------------------
        member active 
        -----------------------------------*/
  var swiper6 = new Swiper(".ab-member-active", {
    loop: true,
    freemode: true,
    slidesPerView: 1,
    spaceBetween: 30,

    grabCurser: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,


    },

    navigation: {
      nextEl: ".service-button-next",
      prevEl: ".service-button-prev",
    },
    breakpoints: {
      // when window width is >= 320px
      0: {
        slidesPerView: 1,
      },

      576: {
        slidesPerView: 2,
      },

      768: {
        slidesPerView: 3,
      },

      // when window width is >= 720px
      992: {
        slidesPerView: 5,
      },
      // when window width is >= 1250PX
      1250: {
        slidesPerView: 5,
      },
    },

  });




  /*-----------------------------------
        project active 
        -----------------------------------*/
  var swiper7 = new Swiper(".ab-project-active", {


    freemode: true,
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    grabCurser: true,
    // autoplay:{
    //   delay:2500,

    // },
    navigation: {
      nextEl: ".service-button-next",
      prevEl: ".service-button-prev",
    },

    breakpoints: {
      // when window width is >= 320px
      400: {
        slidesPerView: 1,
      },

      // when window width is >= 720px
      768: {
        slidesPerView: 2,
      },

      // when window width is >= 1250PX
      1250: {
        slidesPerView: 2,
      },
    },

  });





  // ab-hero-slider
  var project = new Swiper(".ab-hero-slider-active", {
    slidesPerView: 2,
    spaceBetween: 20,
    loop: true,
    navigation: false,
    speed: 1200,
    pagination: false,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },

    breakpoints: {
      0: {
        slidesPerView: 2,
        spaceBetween: 20,
      },

      768: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 2,
      },
    },
  });
















  $('.ab-portfolio-menu-item').on('click', function () {
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({ filter: filterValue });
  });
  $('.ab-portfolio-menu-item').on('click', function (event) {


    $(this).siblings('.active').removeClass('active')
    $(this).addClass('active');
    event.preventDefault();
  });






})(jQuery);










