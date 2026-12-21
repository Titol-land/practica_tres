import Swiper from 'swiper';
import { Navigation, Pagination, EffectCoverflow, Keyboard } from 'swiper/modules';

// Importa todo el CSS de Swiper de golpe para evitar el bloqueo de rutas de Parcel
import 'swiper/swiper-bundle.css';

document.addEventListener('DOMContentLoaded', () => {
  const swiper = new Swiper('.pasillo-swiper', {
    modules: [Navigation, Pagination, EffectCoverflow, Keyboard],
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
      rotate: 25,
      stretch: 0,
      depth: 150,
      modifier: 1,
      slideShadows: true,
    },
    keyboard: {
      enabled: true,
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'fraction',
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
});
