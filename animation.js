const innerCircle = document.querySelector('#inner-circle');
const clickBtn = document.querySelector('#click-btn');
const toggle = document.querySelector('#toggle');
const clicked = false; 

clickBtn.addEventListener('click', () => {
    clickBtn.classList.toggle('click');
    toggle.style.backgroundColor = "hsl(0, 0%, 80%)"
});


// innerCircle.addEventListener('click', () => {
//     toggle.classList.remove('active');
// });


const swiper = new Swiper('.slider-wrapper', {
    loop: true,
  
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // Responsive breakpoint
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        620: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
  
  });