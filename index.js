

document.addEventListener('DOMContentLoaded', function () {
  const modalBackdrop = document.querySelector('.order-process__modal-bacdrop');

  function loadVideoPosters() {
    const videos = document.querySelectorAll('.order-process__video');
    videos.forEach(video => {
      video.load();

      video.addEventListener('loadeddata', function () {
        console.log('Video poster loaded:', video.src);
      });

      video.addEventListener('canplay', function () {
        console.log('Video can play:', video.src);
      });
    });
  }

  loadVideoPosters();

  function showModal() {
    modalBackdrop.style.display = 'block';
  }

  function hideModal() {
    modalBackdrop.style.display = 'none';
  }

  function removeModalVideo(modalContent) {
    const videoContainer = modalContent.querySelector('.order-process__video-container');
    if (videoContainer) videoContainer.remove();
  }

  function handleModalClose(modalContent, listeners) {
    removeModalVideo(modalContent);
    listeners.forEach(({ el, type, fn }) => el.removeEventListener(type, fn));
    hideModal();
    document.body.classList.remove('no-scroll');
  }

  function playVideo(video, playBtn, event) {
    event.stopPropagation();
    video.muted = false;
    video.play().then(() => {
      playBtn.style.display = 'none';
    }).catch((error) => {
      console.log('Video play failed:', error);
      playBtn.style.display = 'block';
    });
  }

  function pauseVideo(video, playBtn, event) {
    event.stopPropagation();
    video.pause();
    playBtn.style.display = 'block';
  }

  function initVideoInModal(slide) {
    const modalContent = modalBackdrop.querySelector('.order-process__modal-content');
    const videoContainer = slide.querySelector('.order-process__video-container');
    if (!videoContainer) return;

    removeModalVideo(modalContent);
    const videoClone = videoContainer.cloneNode(true);
    modalContent.appendChild(videoClone);

    const video = modalContent.querySelector('video');
    const playBtn = modalContent.querySelector('.order-process__slide-video-play');
    const overlay = modalContent.querySelector('.order-process__video-overlay');
    const closeBtn = document.querySelector('.order-process__modal-close');

    videoClone.classList.toggle('full-width-full-height');
    if (video) video.classList.toggle('full-width-full-height');

    const listeners = [];
    if (playBtn) {
      playBtn.style.display = 'none';
      const playHandler = (e) => playVideo(video, playBtn, e);
      playBtn.addEventListener('click', playHandler);
      listeners.push({ el: playBtn, type: 'click', fn: playHandler });
    }
    if (overlay) {
      const pauseHandler = (e) => pauseVideo(video, playBtn, e);
      overlay.addEventListener('click', pauseHandler);
      listeners.push({ el: overlay, type: 'click', fn: pauseHandler });
    }
    if (closeBtn) {
      const closeHandler = (e) => {
        e.stopPropagation();
        handleModalClose(modalContent, listeners);
      };
      closeBtn.addEventListener('click', closeHandler);
      listeners.push({ el: closeBtn, type: 'click', fn: closeHandler });
    }

    const backdropHandler = (e) => {
      if (e.target === modalBackdrop) {
        handleModalClose(modalContent, listeners);
      }
    };
    modalBackdrop.addEventListener('click', backdropHandler);
    listeners.push({ el: modalBackdrop, type: 'click', fn: backdropHandler });

    if (video) {
      video.muted = false;
      video.play().catch((error) => {
        console.log('Modal video autoplay failed:', error);
      });
    }
  }

  function openModalForSlide(slide, type) {
    if (!modalBackdrop) return;
    showModal();
    if (type === 'video') {
      initVideoInModal(slide);
    }
  }

  const splideInstances = new WeakMap();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const splideEl = entry.target;

      const slidesToShowOnThePage = Number(splideEl?.dataset?.slidesCount) || 1;
      const slidesCount = splideEl.querySelectorAll('.splide__slide').length;

      const enableModal = splideEl?.dataset?.enableModal === 'true';

      if (enableModal) {
        splideEl.querySelectorAll('.splide__slide').forEach(slide => {
          const playBtn = slide.querySelector('.order-process__slide-video-play');
          if (playBtn && !playBtn.dataset.modalBound) {
            playBtn.addEventListener('click', (event) => {
              event.stopPropagation();
              openModalForSlide(slide, 'video');
            });
            playBtn.dataset.modalBound = 'true';
          }
        });
      }

      let splide = splideInstances.get(splideEl);

      if (entry.isIntersecting) {
        if (!splide) {
          const splideOptions = {
            type: 'loop',
            perPage: slidesToShowOnThePage ? slidesToShowOnThePage : 1,
            arrows: false,
            pagination: true,
            gap: 20,
            breakpoints: getSplideBreakpoints(slidesToShowOnThePage),
          };
          splide = new Splide(splideEl, splideOptions);
          splide.mount();
          splideInstances.set(splideEl, splide);

          const prevBtn = splideEl.querySelector('.splider-custom__arrow--prev-custom');
          const nextBtn = splideEl.querySelector('.splider-custom__arrow--next-custom');
          if (prevBtn && nextBtn) {
            if (slidesCount > 1) {
              prevBtn.style.display = 'flex';
              nextBtn.style.display = 'flex';
              prevBtn.addEventListener('click', () => splide.go('<'));
              nextBtn.addEventListener('click', () => splide.go('>'));
            } else {
              prevBtn.style.display = 'none';
              nextBtn.style.display = 'none';
            }
          }
        } else {
          if (slidesCount > 1 && splide.options.autoplay && splide.Components.Autoplay) {
            splide.Components.Autoplay.play();
          }
        }
      } else {
        if (splide && slidesCount > 1 && splide.options.autoplay && splide.Components.Autoplay) {
          splide.Components.Autoplay.pause();
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.splide').forEach((splideEl) => {
    observer.observe(splideEl);
  });
});

function getSplideBreakpoints(slidesCount) {
  if (slidesCount > 1) {
    return {
      1439: { perPage: 3 },
      1023: { perPage: 2 },
      767: { perPage: 1 },
    };
  } else {
    return {
      1439: { perPage: 1 },
    };
  }
}

(function () {
  emailjs.init("Hn9ySpjdSSjOfx4r-");
})();

document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contacts-form');
  const textareaCounter = contactForm.querySelector('.contacts__input-container-textarea-counter');

  const textarea = document.querySelector('#message');
  textarea.addEventListener('input', function (event) {
    const value = event.target.value;
    const valueLength = value.length;
    textareaCounter.querySelector('.contacts__input-container-textarea-counter-value').textContent = valueLength;

    if (valueLength > 180) {
      event.target.value = value.slice(0, 180);
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;

      submitButton.textContent = 'Відправляємо...';
      submitButton.disabled = true;

      const formData = {
        to_name: 'УКРОПТЕР',
        to_email: 'pm.ukropter@gmail.com',
        from_name: contactForm.querySelector('#name').value,
        from_phone: contactForm.querySelector('#tel').value,
        from_email: contactForm.querySelector('#email').value,
        message: contactForm.querySelector('#message').value,
        reply_to: contactForm.querySelector('#email').value
      };

      console.log('Sending form data:', formData);

      emailjs.send('service_axm24vo', 'template_yx8oeea', formData)
        .then(function (response) {
          console.log('SUCCESS!', response.status, response.text);
          alert('Дякуємо! Ваше повідомлення успішно відправлено.');
          contactForm.reset();
        }, function (error) {
          console.log('FAILED...', error);
          console.log('Error details:', error.text);
          alert('Вибачте, сталася помилка при відправці. Спробуйте ще раз.');
        })
        .finally(() => {
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        });
    });
  }
});
