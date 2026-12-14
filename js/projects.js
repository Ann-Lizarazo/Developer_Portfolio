// Fichas independientes del diseño. Actualizar con enlaces, imágenes y resultados verificados.
const PROJECTS = {
  tecno: {
    number: 'EX – 01',
    name: 'TecnoCenter',
    type: 'Proyecto grupal · E-commerce',
    image: 'assets/images/tecnocenter-inicio.webp',
    imageAlt: 'Captura real de la página de inicio publicada de TecnoCenter',
    imageCaption: 'Captura del sitio publicado · Inicio',
    description: 'Tienda de celulares con catálogo de productos, carrito y panel administrativo. El proyecto conecta la experiencia de compra con una estructura de gestión de productos.',
    highlights: [
      'Navegación, catálogo y presentación de productos.',
      'Gestión de productos, stock y estados desde el panel administrativo.',
      'Integración de frontend, backend y base de datos como parte del proyecto.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Java', 'Spring Boot', 'SQL', 'Git']
  },
  planner: {
    number: 'EX – 02',
    name: 'AETHRIS · Task Planner',
    type: 'Proyecto individual · Productividad',
    image: 'assets/images/aethris-inicio.webp',
    imageAlt: 'Captura real de la vista de inicio de AETHRIS, con reloj, música, tareas y métricas',
    imageCaption: 'Captura del sitio publicado · Inicio',
    description: 'Aplicación de productividad con un panel de inicio personalizado, gestión de tareas, calendario, objetivos, notas, música y visualización de métricas.',
    highlights: [
      'Gestión de tareas mediante operaciones CRUD.',
      'Organización por estado y prioridad.',
      'Panel de productividad con estadísticas semanales, reloj y reproductor de música.',
      'Frontend publicado en GitHub Pages; frontend y backend en repositorios separados.'
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'SQL']
  },
  choburguer: {
    number: 'EX – 03',
    name: 'Choburguer',
    type: 'Proyecto de hackatón',
    description: 'Proyecto colaborativo desarrollado durante una hackatón.',
    highlights: [
      'Trabajo en equipo durante una hackatón.',
      'Demo disponible para explorar el proyecto.'
    ],
    technologies: []
  },
  blogcolombia: {
    number: 'EX – 04',
    name: 'Blog Colombia A La Carta',
    type: 'Proyecto web',
    description: 'Repositorio del proyecto disponible en GitHub.',
    highlights: [],
    technologies: []
  },
  domi: {
    number: 'EX – 05',
    name: 'Domi · Sistema de domicilios',
    type: 'Backend · Java · Programación orientada a objetos',
    description: 'Aplicación de consola que gestiona clientes, repartidores y pedidos, y asigna cada pedido al repartidor de menor costo. Si hay empate, elige al más rápido.',
    highlights: [
      'Modelos para clientes, pedidos y distintos tipos de repartidor.',
      'Herencia, polimorfismo, abstracción e interfaces.',
      'Reglas de negocio separadas entre modelos, servicios y aplicación.'
    ],
    technologies: ['Java']
  }
};
