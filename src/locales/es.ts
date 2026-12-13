import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.reviewOn': 'Revisar esta nota el...',
  'command.tomorrow': 'Revisar esta nota mañana',
  'command.nextWeek': 'Revisar esta nota la semana próxima',
  'command.nextMonth': 'Revisar esta nota el mes próximo',
  'command.showScheduled': 'Mostrar las notas programadas para revisar',
  'menu.reviewOn': 'Revisar el...',

  'notice.openNote': 'Abre primero una nota.',
  'notice.scheduled': '«{name}» volverá el {date}.',
  'notice.alreadyScheduled': '«{name}» ya está programada para el {date}.',
  'notice.failed': 'No se pudo añadir la nota a la nota diaria. No se cambió nada.',
  'notice.nothingScheduled': 'No hay nada programado para revisar.',

  'modal.placeholder': 'Revisar el… (en inglés: tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': 'Aún no es una fecha. Prueba, en inglés, “friday”, “in 3 days” o “nov 1”.',
  'modal.instr.note': 'añadir una nota corta',
  'modal.instr.schedule': 'programar',
  'modal.instr.cancel': 'cancelar',
  'modal.default': 'Predeterminada: {date}',
  'pick.tomorrow': 'Mañana',
  'pick.nextWeek': 'La semana próxima',
  'pick.nextMonth': 'El mes próximo',

  'list.placeholder': 'Notas programadas para revisar',
  'list.empty': 'Sin coincidencias.',

  'settings.group.daily': 'Nota diaria',
  'settings.group.dates': 'Fechas',
  'settings.group.interface': 'Interfaz',
  'settings.heading.name': 'Encabezado de revisión',
  'settings.heading.desc': 'La sección de la nota diaria que recibe los enlaces. Se crea al final de la nota si falta. Escríbelo con sus almohadillas («## Review») o sin ellas (nivel 2).',
  'settings.linePrefix.name': 'Prefijo de línea',
  'settings.linePrefix.desc': 'Cómo empieza cada línea: «- » para una viñeta, «- [ ] » para una tarea. Conserva el espacio final.',
  'settings.defaultDate.name': 'Fecha predeterminada',
  'settings.defaultDate.desc': 'Se usa al pulsar Intro con el cuadro vacío. Cualquier fecha que el cuadro entienda (en inglés), como «tomorrow» o «in 3 days».',
  'settings.weekStart.name': 'La semana empieza el',
  'settings.weekStart.desc': 'Dónde cae «la semana próxima»: el primer día de la semana siguiente.',
  'settings.weekStart.monday': 'Lunes',
  'settings.weekStart.sunday': 'Domingo',
  'settings.includeSelection.name': 'Conservar el texto seleccionado',
  'settings.includeSelection.desc': 'Con texto seleccionado, lo añade bajo el enlace como cita en bloque.',
  'settings.ribbon.name': 'Icono en la cinta',
  'settings.ribbon.desc': 'Muestra en la cinta izquierda un icono que abre el cuadro.',
};

export default es;
