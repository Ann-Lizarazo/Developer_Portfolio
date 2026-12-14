'use strict';

const menuToggle = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#navigation');
const navLinks = [...navigation.querySelectorAll('.nav-link')];

function closeMenu() {
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menú');
  menuToggle.querySelector('use').setAttribute('href', '#i-menu');
}

function openMenu() {
  navigation.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Cerrar menú');
  menuToggle.querySelector('use').setAttribute('href', '#i-close');
}

menuToggle.addEventListener('click', () => {
  navigation.classList.contains('is-open') ? closeMenu() : openMenu();
});

function setActiveNav(id) {
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === '#' + id;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setActiveNav(link.getAttribute('href').slice(1));
    closeMenu();
  });
});

document.addEventListener('click', event => {
  if (!event.target.closest('.nav-shell')) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 971px)').addEventListener('change', event => {
  if (event.matches) closeMenu();
});

// Marca la sección que corresponde a la posición de lectura.
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scrollPending = false;

function updateActiveSection() {
  const readingLine = window.innerHeight * 0.28;
  let activeSection = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= readingLine) activeSection = section;
  }
  const reachedBottom = window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  if (reachedBottom) activeSection = sections[sections.length - 1];
  setActiveNav(activeSection.id);
  scrollPending = false;
}

window.addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    window.requestAnimationFrame(updateActiveSection);
  }
}, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();

// Diálogo reutilizable para fichas de proyectos y elementos de contacto.
const dialog = document.querySelector('#detail-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogKicker = document.querySelector('#dialog-kicker');
const dialogContent = document.querySelector('#dialog-content');
const dialogActions = document.querySelector('#dialog-actions');
let previousFocus = null;

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function dialogButton(label, callback, primary = false) {
  const button = createElement('button', label, 'button ' + (primary ? 'button-dark' : 'button-light'));
  button.type = 'button';
  button.addEventListener('click', callback);
  return button;
}

function dialogLink(label, url, download = false) {
  const link = createElement('a', label, 'button button-light');
  link.href = url;
  if (download) link.download = '';
  else {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  return link;
}

function openDialog(kicker, title, content, actions = []) {
  if (!dialog.open) previousFocus = document.activeElement;
  dialogKicker.textContent = kicker;
  dialogTitle.textContent = title;
  dialogContent.replaceChildren(...content);
  dialogActions.replaceChildren(...actions);
  if (!dialog.open) dialog.showModal();
  document.querySelector('#dialog-close').focus();
}

document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());

dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right ||
       event.clientY < bounds.top || event.clientY > bounds.bottom)) {
    dialog.close();
  }
});

dialog.addEventListener('close', () => {
  if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus();
  previousFocus = null;
});

function openProject(id) {
  const project = PROJECTS[id];
  if (!project) return;

  const highlights = createElement('ul');
  project.highlights.forEach(highlight => highlights.append(createElement('li', highlight)));
  const links = PORTFOLIO_CONFIG.projectLinks[id];
  const actions = [dialogButton('Volver a proyectos', showAllProjects)];
  if (links.demo) actions.push(dialogLink('Ver sitio', links.demo));
  if (links.repository) actions.push(dialogLink('Ver repositorio', links.repository));
  const content = [
    createElement('p', project.type),
    createElement('p', project.description),
    ...(project.highlights.length ? [createElement('h3', 'Características'), highlights] : [])
  ];
  if (project.technologies.length) {
    content.push(createElement('h3', 'Tecnologías'));
    content.push(createElement('p', project.technologies.join(' · ')));
  }
  if (project.image) {
    const figure = createElement('figure', undefined, 'dialog-preview');
    const image = createElement('img');
    const cover = document.querySelector('[data-project-cover="' + id + '"]');
    image.src = cover ? cover.src : project.image;
    image.alt = project.imageAlt;
    figure.append(image, createElement('figcaption', project.imageCaption || 'Diseño de interfaz del proyecto'));
    content.splice(1, 0, figure);
  }
  if (!links.demo && !links.repository) {
    content.push(createElement('p', 'Enlaces del proyecto pendientes de incorporar.'));
  }
  openDialog(project.number, project.name, content, actions);
}

function showAllProjects() {
  const list = createElement('div', undefined, 'dialog-projects');
  Object.entries(PROJECTS).forEach(([id, project]) => {
    const button = createElement('button');
    button.type = 'button';
    const info = createElement('span');
    info.append(createElement('strong', project.name), createElement('p', project.type));
    button.append(info, createElement('span', '↗'));
    button.addEventListener('click', () => openProject(id));
    list.append(button);
  });
  openDialog('02 / PROYECTOS', 'Proyectos en exhibición', [list], [
    dialogButton('Cerrar', () => dialog.close())
  ]);
}

document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => openProject(button.dataset.project));
});
document.querySelector('#all-projects').addEventListener('click', showAllProjects);

document.querySelector('#about-more').addEventListener('click', () => {
  const headings = [
    ['Comprender', 'Identifico el problema, separo los requisitos y priorizo lo que aporta valor.'],
    ['Diseñar', 'Organizo responsabilidades, datos y lógica para que el código sea comprensible y mantenible.'],
    ['Construir y comprobar', 'Implemento soluciones incrementales, pruebo la lógica y reviso la experiencia del usuario.'],
    ['Iterar', 'Aprendo de los errores y refino el resultado con criterio técnico.']
  ];
  const content = headings.flatMap(([title, description]) => [
    createElement('h3', title),
    createElement('p', description)
  ]);
  openDialog('04 / SOBRE MÍ', 'Mi enfoque de desarrollo', content, [
    dialogButton('Explorar proyectos', () => {
      dialog.close();
      document.querySelector('#proyectos').scrollIntoView();
    }, true)
  ]);
});

// Los botones de CV funcionan al conectar el PDF real; mientras tanto informan su estado.
document.querySelectorAll('[data-cv]').forEach(button => {
  button.addEventListener('click', () => {
    if (PORTFOLIO_CONFIG.cv) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_CONFIG.cv;
      link.download = '';
      document.body.append(link);
      link.click();
      link.remove();
      return;
    }
    openDialog('CURRÍCULUM', 'Currículum vitae', [
      createElement('p', 'El archivo del CV está pendiente de incorporarse. Mientras tanto puedes consultar mi perfil y mis proyectos.')
    ], [
      dialogButton('Ver perfil', () => {
        dialog.close();
        document.querySelector('#sobre-mi').scrollIntoView();
      }, true)
    ]);
  });
});

const githubLink = document.querySelector('#github-link');
githubLink.href = PORTFOLIO_CONFIG.github;

document.querySelector('#linkedin-link').addEventListener('click', () => {
  if (PORTFOLIO_CONFIG.linkedin) {
    window.open(PORTFOLIO_CONFIG.linkedin, '_blank', 'noopener,noreferrer');
  } else {
    openDialog('CONTACTO', 'LinkedIn', [
      createElement('p', 'El enlace al perfil profesional de LinkedIn está pendiente de incorporarse.')
    ], [dialogLink('Ver GitHub', PORTFOLIO_CONFIG.github)]);
  }
});

const emailLink = document.querySelector('#email-link');
if (PORTFOLIO_CONFIG.email) emailLink.href = 'mailto:' + PORTFOLIO_CONFIG.email;

const contactForm = document.querySelector('#contact-form');
const messageInput = document.querySelector('#message');
const messageCount = document.querySelector('#message-count');
const formStatus = document.querySelector('#form-status');

messageInput.addEventListener('input', () => {
  messageCount.textContent = messageInput.value.length + ' / ' + messageInput.maxLength;
});

if (PORTFOLIO_CONFIG.email) {
  document.querySelector('#contact-submit').firstChild.textContent = 'Enviar mensaje ';
  document.querySelector('#contact-note').textContent = 'Abre tu aplicación de correo para enviar el mensaje.';
}

async function copyDraft(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Mensaje copiado';
    formStatus.textContent = 'El mensaje se copió. No se ha enviado.';
  } catch {
    // También funciona en navegadores que no habilitan el portapapeles en file://.
    const area = createElement('textarea');
    area.value = text;
    area.className = 'draft-message';
    area.setAttribute('aria-label', 'Mensaje para copiar manualmente');
    area.rows = 6;
    dialogContent.append(area);
    area.focus();
    area.select();
    button.textContent = 'Seleccionado para copiar';
    formStatus.textContent = 'Copia manualmente el mensaje seleccionado.';
  }
}

contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const values = new FormData(contactForm);
  const name = String(values.get('name')).trim();
  const email = String(values.get('email')).trim();
  const message = String(values.get('message')).trim();
  if (!name || !message) {
    const emptyField = !name ? document.querySelector('#name') : messageInput;
    emptyField.setCustomValidity('Por favor, escribe un contenido válido.');
    emptyField.reportValidity();
    emptyField.addEventListener('input', () => emptyField.setCustomValidity(''), { once: true });
    return;
  }

  const draft = 'Hola, Ana C. Lizarazo:\n\n' + message + '\n\nNombre: ' + name + '\nCorreo: ' + email;
  if (PORTFOLIO_CONFIG.email) {
    const subject = encodeURIComponent('Contacto desde el portafolio');
    window.location.href = 'mailto:' + PORTFOLIO_CONFIG.email + '?subject=' + subject + '&body=' + encodeURIComponent(draft);
    formStatus.textContent = 'Se solicitó abrir tu aplicación de correo. Envía el mensaje desde ella.';
    return;
  }

  const copyButton = dialogButton('Copiar mensaje', () => copyDraft(draft, copyButton), true);
  openDialog('05 / CONTACTO', 'Mensaje preparado', [
    createElement('p', 'El correo de contacto aún no está configurado. Puedes copiar el borrador; no se ha enviado ningún mensaje.'),
    createElement('pre', draft, 'draft-message')
  ], [copyButton, dialogButton('Volver al formulario', () => dialog.close())]);
});

document.querySelector('#footer-year').textContent = new Date().getFullYear();
