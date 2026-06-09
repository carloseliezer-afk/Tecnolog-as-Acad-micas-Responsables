const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#menu-principal');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const topicData = {
  ia: {
    title: 'Inteligencia artificial',
    text: 'Utiliza IA como apoyo para estudiar, resumir conceptos y practicar preguntas, pero revisa siempre la exactitud de sus respuestas.',
    tips: [
      'Comparar la respuesta con apuntes de clase.',
      'Usar la herramienta para aprender, no para sustituir el criterio propio.'
    ]
  },
  seguridad: {
    title: 'Ciberseguridad',
    text: 'La seguridad digital protege las cuentas universitarias, los archivos personales y la comunicacion dentro de plataformas academicas.',
    tips: [
      'Crear contrasenas largas y diferentes para cada servicio.',
      'Cerrar sesion cuando se usa una computadora compartida.'
    ]
  },
  nube: {
    title: 'Computacion en la nube',
    text: 'Los servicios en la nube permiten guardar documentos, colaborar en equipo y recuperar tareas desde distintos dispositivos.',
    tips: [
      'Revisar permisos antes de compartir un enlace.',
      'Mantener copias organizadas por asignatura o proyecto.'
    ]
  }
};

const dynamicCard = document.querySelector('#tema-dinamico');
const topicButtons = document.querySelectorAll('.topic-button');

topicButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedTopic = button.dataset.topic;
    const topic = topicData[selectedTopic];

    if (!topic || !dynamicCard) {
      return;
    }

    topicButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    dynamicCard.innerHTML = `
      <h3>${topic.title}</h3>
      <p>${topic.text}</p>
      <ul>
        ${topic.tips.map((tip) => `<li>${tip}</li>`).join('')}
      </ul>
    `;
  });
});

const feedbackForm = document.querySelector('#formulario-comentario');
const formMessage = document.querySelector('#mensaje-formulario');

if (feedbackForm && formMessage) {
  feedbackForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = feedbackForm.nombre.value.trim();
    const comment = feedbackForm.comentario.value.trim();

    if (name.length < 3 || comment.length < 12) {
      formMessage.textContent = 'Completa tu nombre y escribe una idea de al menos 12 caracteres.';
      formMessage.style.color = '#b42318';
      return;
    }

    formMessage.textContent = `Gracias, ${name}. Tu comentario fue registrado para la revision del articulo.`;
    formMessage.style.color = '#115e59';
    feedbackForm.reset();
  });
}
