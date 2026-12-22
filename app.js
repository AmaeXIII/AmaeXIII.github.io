const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const sliderContainer = document.querySelector('.slider-container');
const sliderCounter = document.querySelector('.slider-counter');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let sliderInterval;
let touchStartX = 0;

// Устанавливаем обработчики событий для кнопок
prevButton.addEventListener('click', () => {
  showPreviousSlide();
  startSliderAutoplay();
});
nextButton.addEventListener('click', () => {
  showNextSlide();
  startSliderAutoplay();
});

// Функция для показа предыдущего слайда
function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

// Функция для показа следующего слайда
function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

// Функция для обновления отображения слайдера
function updateSlider() {
  slides.forEach((slide, index) => {
    if (index === slideIndex) {
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });
  sliderCounter.textContent = `${slideIndex + 1} / ${slideCount}`;
}

function startSliderAutoplay() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(showNextSlide, 3000);
}

sliderContainer.tabIndex = 0;

sliderContainer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') {
    showPreviousSlide();
    startSliderAutoplay();
  }
  if (event.key === 'ArrowRight') {
    showNextSlide();
    startSliderAutoplay();
  }
});

sliderContainer.addEventListener('mouseenter', () => clearInterval(sliderInterval));
sliderContainer.addEventListener('mouseleave', startSliderAutoplay);
sliderContainer.addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].screenX;
  clearInterval(sliderInterval);
}, { passive: true });

sliderContainer.addEventListener('touchend', event => {
  const touchEndX = event.changedTouches[0].screenX;
  const swipeDistance = touchEndX - touchStartX;

  if (Math.abs(swipeDistance) > 50) {
    swipeDistance > 0 ? showPreviousSlide() : showNextSlide();
  }
  startSliderAutoplay();
}, { passive: true });

// Инициализация слайдера
updateSlider();
startSliderAutoplay();


//открытие на полный экран
function openFullscreenImage(element) {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  const fullscreenImage = document.getElementById('fullscreen-image');

  fullscreenImage.src = element.src;
  fullscreenContainer.style.display = 'block';
}

function closeFullscreenImage() {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  fullscreenContainer.style.display = 'none';
}

// Когда пользователь прокручивает страницу вниз 20px от верха, показать кнопку
window.onscroll = function() {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      document.getElementById('scrollToTopButton').style.display = 'block';
  } else {
      document.getElementById('scrollToTopButton').style.display = 'none';
  }
}

// Плавный скроллинг при клике на кнопку "Наверх"
document.getElementById('scrollToTopButton').addEventListener('click', function() {
  scrollToTop();
});

function scrollToTop() {
  const scrollStep = -window.scrollY / 15;
  const scrollInterval = setInterval(function() {
      if (window.scrollY !== 0) {
          window.scrollBy(0, scrollStep);
      } else {
          clearInterval(scrollInterval);
      }
  }, 15);
}

const sections = Array.from(document.querySelectorAll('section[id^="section"]'));
const sectionDots = Array.from(document.querySelectorAll('.section-dot'));
const currentSectionName = document.getElementById('current-section-name');
let sectionUpdateQueued = false;

function updateCurrentSection() {
  const marker = window.innerHeight * 0.35;
  let currentSection = sections[0];

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) {
      currentSection = section;
      break;
    }
  }

  if (!sections.some(section => {
    const rect = section.getBoundingClientRect();
    return rect.top <= marker && rect.bottom > marker;
  })) {
    currentSection = sections.reduce((closest, section) =>
      Math.abs(section.getBoundingClientRect().top - marker) <
      Math.abs(closest.getBoundingClientRect().top - marker)
        ? section
        : closest
    );
  }

  const activeDot = sectionDots.find(dot => dot.getAttribute('href') === `#${currentSection.id}`);
  if (activeDot) {
    currentSectionName.textContent = activeDot.dataset.sectionTitle;
  }

  sectionDots.forEach(dot => {
    const isActive = dot === activeDot;
    dot.classList.toggle('active', isActive);
    if (isActive) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });

  sectionUpdateQueued = false;
}

function queueSectionUpdate() {
  if (!sectionUpdateQueued) {
    sectionUpdateQueued = true;
    window.requestAnimationFrame(updateCurrentSection);
  }
}

window.addEventListener('scroll', queueSectionUpdate, { passive: true });
window.addEventListener('resize', queueSectionUpdate);
updateCurrentSection();