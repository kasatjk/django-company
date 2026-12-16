/**
 * Snap.edu frontend interactions
 * - Single-lesson demo, mobile navigation, news filters, and contact form
 */
(function () {
  'use strict';

  // Mobile navigation drawer toggle
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-open', !expanded);
    });
  }

  // News category filter (news/index.html)
  const filterBtns = document.querySelectorAll('[data-news-filter]');
  const newsCards = document.querySelectorAll('[data-news-category]');
  if (filterBtns.length && newsCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const category = btn.getAttribute('data-news-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        newsCards.forEach(function (card) {
          const cardCat = card.getAttribute('data-news-category');
          card.style.display = category === 'all' || cardCat === category ? '' : 'none';
        });
      });
    });
  }

  // Contacts form interactive preview submission (contacts/region.html)
  const contactForm = document.getElementById('contactDemoForm');
  const contactAlert = document.getElementById('contactSuccessAlert');
  if (contactForm && contactAlert) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const nameInput = contactForm.querySelector('#contactName');
      const senderName = nameInput ? nameInput.value.trim() : '';
      contactAlert.hidden = false;
      contactAlert.textContent = senderName
        ? 'Дякуємо, ' + senderName + '! Команда Snap.edu відповість протягом одного робочого дня.'
        : 'Дякуємо! Команда Snap.edu відповість протягом одного робочого дня.';
      contactForm.reset();
    });
  }

  // Snap.edu lesson demo (home.html)
  const studio = document.getElementById('snapDemoStudio');
  if (!studio) return;

  const modeChips = studio.querySelectorAll('[data-snap-mode]');
  const generateBtn = document.getElementById('demoGenerateBtn');

  const stageExample = document.getElementById('demoStageExample');
  const stageProcess = document.getElementById('demoStageProcess');
  const stageResult = document.getElementById('demoStageResult');

  const statusText = document.getElementById('demoStatusText');
  const statusDot = document.getElementById('demoStatusDot');
  const progressFill = document.getElementById('demoProgressFill');
  const progressTrack = document.getElementById('demoProgressTrack');
  const processItems = studio.querySelectorAll('[data-process-step]');

  const snapVideo = document.getElementById('snapOutputVideo');
  const resultSourceLabel = document.getElementById('snapSourceLabel');
  const resultRatioLabel = document.getElementById('snapRatioLabel');
  const resultModeLabel = document.getElementById('snapModeLabel');
  const resultHighlightsList = document.getElementById('snapHighlightsList');
  const resetDemoBtn = document.getElementById('demoResetBtn');

  const modeHighlights = {
    'Основні поняття': [
      'Корпускулярно-хвильовий дуалізм описує властивості частинок і хвиль.',
      'Світло й матерія можуть виявляти як хвильові, так і корпускулярні властивості.',
      'Дослід із двома щілинами допомагає побачити це явище.'
    ],
    'Підготовка до іспиту': [
      'Повторіть визначення корпускулярно-хвильового дуалізму.',
      'Згадайте, що результат досліду залежить від способу спостереження.',
      'Пов’яжіть поняття з прикладом досліду із двома щілинами.'
    ],
    'Візуальний огляд': [
      'Схема показує, як частинки утворюють інтерференційну картину.',
      'Порівняйте хвильову та корпускулярну моделі світла.',
      'Зверніть увагу на дослід із двома щілинами.'
    ]
  };

  const selectedLesson = {
    name: 'Розробка вебдодатків з використанням Python',
    ratio: '3 год → 30 с'
  };
  let selectedMode = 'Головна ідея';
  let processTimer = null;

  modeChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      modeChips.forEach(function (c) {
        c.classList.remove('is-active');
      });
      chip.classList.add('is-active');
      selectedMode = chip.getAttribute('data-snap-mode');
    });
  });

  function showStage(stageName) {
    stageExample.hidden = stageName !== 'example';
    stageProcess.hidden = stageName !== 'process';
    stageResult.hidden = stageName !== 'result';
  }

  function startProcessingSimulation() {
    if (processTimer) clearInterval(processTimer);

    showStage('process');
    statusText.textContent = 'Готуємо коротке відео…';
    statusDot.classList.remove('status-dot--ready');
    progressFill.style.width = '0%';

    processItems.forEach(function (item) {
      item.classList.remove('is-running', 'is-done');
    });

    let progress = 0;
    const stepThresholds = [10, 35, 65, 88];

    processTimer = setInterval(function () {
      progress += 4;
      if (progress > 100) progress = 100;
      progressFill.style.width = progress + '%';
      progressTrack.setAttribute('aria-valuenow', String(progress));

      processItems.forEach(function (item, idx) {
        const threshold = stepThresholds[idx] || 0;
        const nextThreshold = stepThresholds[idx + 1] || 101;
        if (progress >= nextThreshold) {
          item.classList.remove('is-running');
          item.classList.add('is-done');
        } else if (progress >= threshold) {
          item.classList.add('is-running');
          item.classList.remove('is-done');
        }
      });

      if (progress >= 100) {
        clearInterval(processTimer);
        processTimer = null;
        revealSnapOutput();
      }
    }, 95);
  }

  function revealSnapOutput() {
    showStage('result');
    statusText.textContent = 'Коротке відео готове';
    statusDot.classList.add('status-dot--ready');

    if (resultSourceLabel) {
      resultSourceLabel.textContent = selectedLesson.name;
    }
    if (resultRatioLabel) {
      resultRatioLabel.textContent = selectedLesson.ratio;
    }
    if (resultModeLabel) {
      resultModeLabel.textContent = selectedMode;
    }
    if (resultHighlightsList) {
      const bullets = modeHighlights[selectedMode] || modeHighlights['Основні поняття'];
      resultHighlightsList.innerHTML = '';
      bullets.forEach(function (text) {
        const li = document.createElement('li');
        li.textContent = text;
        resultHighlightsList.appendChild(li);
      });
    }

    if (snapVideo) {
      snapVideo.load();
      const playPromise = snapVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          // Autoplay may be blocked by browser policy; controls remain available
        });
      }
    }
  }

  if (generateBtn) {
    generateBtn.addEventListener('click', startProcessingSimulation);
  }

  if (resetDemoBtn) {
    resetDemoBtn.addEventListener('click', function () {
      if (processTimer) {
        clearInterval(processTimer);
        processTimer = null;
      }
      if (snapVideo) {
        snapVideo.pause();
        snapVideo.load();
      }
      statusText.textContent = 'Демо Snap.edu · готове';
      statusDot.classList.remove('status-dot--ready');
      showStage('example');
    });
  }
})();
