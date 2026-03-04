(function () {
  const DATA = window.QUIZ_DATA;
  if (!DATA) return;

  const totalSteps = 1 + DATA.questions.length + DATA.resultSlides.length;
  let currentStep = 0;
  let answers = {};
  let selectedMulti = [];

  const $ = (id) => document.getElementById(id);
  const screenIntro = $('screenIntro');
  const screenQuestion = $('screenQuestion');
  const screenResult = $('screenResult');
  const screenLead = $('screenLead');
  const screenThanks = $('screenThanks');
  const progressBar = $('progressBar');
  const optionsIntro = $('optionsIntro');
  const questionTitle = $('questionTitle');
  const questionHint = $('questionHint');
  const optionsQuestion = $('optionsQuestion');
  const btnContinue = $('btnContinue');
  const btnBack = $('btnBack');
  const resultContent = $('resultContent');
  const btnResultContinue = $('btnResultContinue');
  const leadForm = $('leadForm');

  function showScreen(screen) {
    [screenIntro, screenQuestion, screenResult, screenLead, screenThanks].forEach(el => {
      el.classList.add('hidden');
    });
    screen.classList.remove('hidden');
  }

  function updateProgress() {
    const maxStep = Math.max(1, totalSteps - 1);
    const pct = Math.min(100, Math.round((currentStep / maxStep) * 100));
    progressBar.style.width = pct + '%';
    progressBar.setAttribute('aria-valuenow', pct);
  }

  function renderIntro() {
    const intro = DATA.intro;
    optionsIntro.innerHTML = intro.options.map(opt =>
      `<button type="button" class="option-btn" data-id="${opt.id}">
        ${opt.emoji ? `<span class="emoji">${opt.emoji}</span>` : ''}
        <span class="label">${opt.label}</span>
        <span class="arrow">›</span>
      </button>`
    ).join('');
    optionsIntro.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        answers.age = btn.dataset.id;
        goNext();
      });
    });
  }

  function renderQuestion(index) {
    const q = DATA.questions[index];
    questionTitle.textContent = q.title;
    if (q.hint) {
      questionHint.textContent = q.hint;
      questionHint.classList.remove('hidden');
    } else {
      questionHint.classList.add('hidden');
    }
    selectedMulti = [];
    const isMulti = q.multi === true;
    optionsQuestion.innerHTML = q.options.map(opt =>
      `<button type="button" class="option-btn" data-id="${opt.id}" data-multi="${isMulti}">
        ${opt.emoji ? `<span class="emoji">${opt.emoji}</span>` : ''}
        <span class="label">${opt.label}</span>
        ${!isMulti ? '<span class="arrow">›</span>' : ''}
      </button>`
    ).join('');

    optionsQuestion.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isMulti) {
          btn.classList.toggle('selected');
          const id = btn.dataset.id;
          if (selectedMulti.includes(id)) {
            selectedMulti = selectedMulti.filter(x => x !== id);
          } else {
            selectedMulti.push(id);
          }
          btnContinue.classList.toggle('hidden', selectedMulti.length === 0);
        } else {
          answers[q.id] = btn.dataset.id;
          goNext();
        }
      });
    });

    btnContinue.classList.toggle('hidden', !isMulti);
    if (isMulti) {
      btnContinue.onclick = () => {
        answers[q.id] = selectedMulti;
        goNext();
      };
    }
  }

  function renderResult(index) {
    const slide = DATA.resultSlides[index];
    resultContent.innerHTML = slide.content;
    btnResultContinue.onclick = goNext;
  }

  function goNext() {
    currentStep++;
    updateProgress();

    if (currentStep === 1) {
      renderQuestion(0);
      showScreen(screenQuestion);
      btnBack.classList.remove('hidden');
      return;
    }

    const questionCount = DATA.questions.length;
    if (currentStep <= questionCount) {
      renderQuestion(currentStep - 1);
      showScreen(screenQuestion);
      return;
    }

    const resultStart = questionCount + 1;
    const resultIndex = currentStep - resultStart;
    if (resultIndex < DATA.resultSlides.length) {
      renderResult(resultIndex);
      showScreen(screenResult);
      return;
    }

    showScreen(screenLead);
    btnBack.classList.add('hidden');
  }

  function goBack() {
    if (currentStep <= 0) return;
    currentStep--;
    updateProgress();

    if (currentStep === 0) {
      showScreen(screenIntro);
      btnBack.classList.add('hidden');
      return;
    }

    const questionCount = DATA.questions.length;
    if (currentStep <= questionCount) {
      renderQuestion(currentStep - 1);
      showScreen(screenQuestion);
      return;
    }

    const resultStart = questionCount + 1;
    const resultIndex = currentStep - resultStart;
    renderResult(resultIndex);
    showScreen(screenResult);
  }

  btnBack.addEventListener('click', goBack);
  btnBack.classList.add('hidden');

  leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    console.log('Lead:', { name, email, answers });
    showScreen(screenThanks);
  });

  renderIntro();
  updateProgress();
  showScreen(screenIntro);
})();
