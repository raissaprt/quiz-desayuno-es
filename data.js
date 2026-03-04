// Quiz "La Revolución del Desayuno" - Español LATAM
window.QUIZ_DATA = {
  title: 'La Revolución del Desayuno',
  intro: {
    headline: 'Controla tu hambre de forma natural en hasta 7 días con el desayuno',
    subtitle: 'Selecciona tu edad para comenzar 👇',
    options: [
      { id: 'age1', label: 'Menos de 30 años', emoji: '' },
      { id: 'age2', label: '30 a 39 años', emoji: '' },
      { id: 'age3', label: '40 a 49 años', emoji: '' },
      { id: 'age4', label: '50 años o más', emoji: '' }
    ]
  },
  questions: [
    {
      id: 'q1',
      title: '☀️ ¿Cómo te sientes 1 hora después del desayuno?',
      multi: false,
      options: [
        { id: 'a1', label: 'Con energía total', emoji: '😁' },
        { id: 'a2', label: 'Somnolienta o sin foco', emoji: '😴' },
        { id: 'a3', label: 'Con hambre de nuevo', emoji: '😥' },
        { id: 'a4', label: 'Ansiosa por picar algo', emoji: '🤤' }
      ]
    },
    {
      id: 'q2',
      title: '🍫 ¿Y las ganas de dulce suelen aparecer en qué momento del día?',
      multi: true,
      hint: 'Selecciona una o más opciones para avanzar',
      options: [
        { id: 'b1', label: 'Ya por la mañana', emoji: '😏' },
        { id: 'b2', label: 'Después del almuerzo', emoji: '🤨' },
        { id: 'b3', label: 'Al final del día y por la noche', emoji: '😞' },
        { id: 'b4', label: 'Tengo ganas de dulces todo el tiempo', emoji: '😔' },
        { id: 'b5', label: 'En cuanto a lo dulce me controlo bien', emoji: '😌' }
      ]
    },
    {
      id: 'q3',
      title: '⏰ ¿Cuánto tiempo después del desayuno sueles sentir hambre de nuevo?',
      multi: false,
      options: [
        { id: 'c1', label: 'En menos de 1 hora', emoji: '🕐' },
        { id: 'c2', label: 'Entre 1 y 2 horas', emoji: '🕜' },
        { id: 'c3', label: 'Llego hasta el almuerzo tranquila', emoji: '🍽️' },
        { id: 'c4', label: 'No sé, ni me doy cuenta del tiempo', emoji: '🤷‍♀️' }
      ]
    },
    {
      id: 'q4',
      title: '¿Sientes que comes sin darte cuenta, como en "piloto automático"?',
      multi: false,
      options: [
        { id: 'd1', label: 'Sí, varias veces al día', emoji: '' },
        { id: 'd2', label: 'A veces, sobre todo por la tarde', emoji: '' },
        { id: 'd3', label: 'Raramente', emoji: '' },
        { id: 'd4', label: 'Nunca', emoji: '' }
      ]
    },
    {
      id: 'q5',
      title: 'Cuando eso pasa, te sientes:',
      multi: false,
      options: [
        { id: 'e1', label: 'Frustrada por no poder resistir', emoji: '😔' },
        { id: 'e2', label: 'Culpable después de comer', emoji: '😐' },
        { id: 'e3', label: 'Sin energía y arrepentida', emoji: '😒' },
        { id: 'e4', label: 'Tranquila, no me afecta', emoji: '😌' }
      ]
    },
    {
      id: 'q6',
      title: '¿Crees que tu desayuno influye en el resto de tu día?',
      multi: false,
      options: [
        { id: 'f1', label: 'Sí, totalmente', emoji: '🎯' },
        { id: 'f2', label: 'Tal vez un poco', emoji: '🤔' },
        { id: 'f3', label: 'Nunca me detuve a pensarlo', emoji: '🙅‍♀️' }
      ]
    },
    {
      id: 'q7',
      title: '¿Cómo es tu rutina por la mañana?',
      multi: false,
      options: [
        { id: 'g1', label: 'Corrida, apenas tengo tiempo para comer', emoji: '' },
        { id: 'g2', label: 'Tengo 15-20 minutitos para el desayuno', emoji: '' },
        { id: 'g3', label: 'Tomo el desayuno con calma, es mi momento', emoji: '' },
        { id: 'g4', label: 'Depende del día', emoji: '' }
      ]
    }
  ],
  resultSlides: [
    {
      type: 'text',
      content: `
        <p class="result-highlight">🧠 ¡La verdad es que lo que comes por la mañana define tu hambre durante todo el día!</p>
        <p class="result-sub">Médicos endocrinólogos y nutrólogos afirman:</p>
        <p class="result-title">Por qué un buen desayuno es esencial para ayudar en la pérdida de peso</p>
      `
    },
    {
      type: 'comparison',
      content: `
        <p class="result-text">Cuando el desayuno no activa las hormonas de la saciedad, el cuerpo dispara hormonas del hambre (como grelina e insulina)</p>
        <p class="result-text">👉 Es por eso que sientes hambre poco después, aunque creas que "comiste bien".</p>
        <p class="result-label">NIVEL DE HAMBRE 1H DESPUÉS DE COMER:</p>
        <div class="comparison-cards">
          <div class="comparison-card">
            <div class="bar-value">90%</div>
            <div class="bar-wrap"><div class="bar-fill bar-orange" style="height: 90%"></div></div>
            <span class="comparison-label">CAFÉ COMÚN</span>
          </div>
          <div class="comparison-card highlight">
            <div class="bar-value">25%</div>
            <div class="bar-wrap"><div class="bar-fill bar-green" style="height: 25%"></div></div>
            <span class="comparison-label">CAFÉ ANTI-HAMBRE</span>
          </div>
        </div>
      `
    }
  ]
};
