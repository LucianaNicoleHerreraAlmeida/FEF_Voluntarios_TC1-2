import { opportunities } from './opportunities.js';
const detailDescriptions = {
  1: 'Descubre las tareas y requisitos de una experiencia de voluntariado en logística deportiva en Quito, desde orientar equipos hasta preparar espacios.',
  2: 'Conoce una experiencia de voluntariado en comunicación y prensa deportiva en Guayaquil: cobertura, acreditaciones y organización de materiales.',
  3: 'Explora cómo apoyar una jornada de fútbol en Quito: orientación de asistentes, coordinación de encuentros y trabajo con el equipo de organización.',
  4: 'Conoce una experiencia de voluntariado comunitario en Cuenca que combina fútbol, talleres, dinámicas inclusivas y encuentros con participantes.',
};
export const routes = [
 {route:'convocatorias',page:'convocatorias',title:'Convocatorias | FEF Voluntarios',description:'Explora oportunidades de ejemplo en comunicación, logística, eventos y comunidad. Filtra por ciudad y área en este portal académico de fútbol.'},
 {route:'programa',page:'programa',title:'Programa de voluntariado | FEF Voluntarios',description:'Conoce el propósito, los beneficios y las preguntas frecuentes del programa conceptual de voluntariado deportivo en el fútbol ecuatoriano.'},
 {route:'perfil',page:'perfil',title:'Mi perfil | FEF Voluntarios',description:'Consulta y administra tus postulaciones de demostración, tus registros y tu experiencia de voluntariado guardados únicamente en tu navegador.'},
 {route:'postulacion',page:'postulacion',title:'Postulación | FEF Voluntarios',description:'Completa una postulación de prueba y descubre cómo sería el proceso para participar en experiencias de voluntariado deportivo en Ecuador.'},
 ...opportunities.map(op=>({route:`detalle/${op.id}`,page:'detalle',selectedId:op.id,title:`${op.title} | FEF Voluntarios`,description:detailDescriptions[op.id] ?? op.desc}))
];
