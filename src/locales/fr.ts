import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.reviewOn': 'Revoir cette note le...',
  'command.tomorrow': 'Revoir cette note demain',
  'command.nextWeek': 'Revoir cette note la semaine prochaine',
  'command.nextMonth': 'Revoir cette note le mois prochain',
  'command.showScheduled': 'Afficher les notes prévues pour révision',
  'menu.reviewOn': 'Revoir le...',

  'notice.openNote': 'Ouvrez d’abord une note.',
  'notice.scheduled': '« {name} » reviendra le {date}.',
  'notice.alreadyScheduled': '« {name} » est déjà prévue pour le {date}.',
  'notice.failed': 'Impossible d’ajouter la note à la note quotidienne. Rien n’a été modifié.',
  'notice.nothingScheduled': 'Rien n’est prévu pour révision.',

  'modal.placeholder': 'Revoir le… (en anglais : tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': 'Ce n’est pas encore une date. Essayez, en anglais, « friday », « in 3 days » ou « nov 1 ».',
  'modal.instr.note': 'ajouter une courte note',
  'modal.instr.schedule': 'planifier',
  'modal.instr.cancel': 'annuler',
  'modal.default': 'Par défaut : {date}',
  'pick.tomorrow': 'Demain',
  'pick.nextWeek': 'La semaine prochaine',
  'pick.nextMonth': 'Le mois prochain',

  'list.placeholder': 'Notes prévues pour révision',
  'list.empty': 'Aucun résultat.',

  'settings.group.daily': 'Note quotidienne',
  'settings.group.dates': 'Dates',
  'settings.group.interface': 'Interface',
  'settings.heading.name': 'Titre de la section de révision',
  'settings.heading.desc': 'La section de la note quotidienne qui reçoit les liens. Elle est créée à la fin de la note si elle manque. Écrivez-la avec ses dièses (« ## Review ») ou sans (niveau 2).',
  'settings.linePrefix.name': 'Préfixe de ligne',
  'settings.linePrefix.desc': 'Le début de chaque ligne : « - » pour une puce, « - [ ] » pour une tâche. Conservez l’espace final.',
  'settings.defaultDate.name': 'Date par défaut',
  'settings.defaultDate.desc': 'Utilisée quand vous appuyez sur Entrée dans un champ vide. Toute date que le champ comprend (en anglais), comme « tomorrow » ou « in 3 days ».',
  'settings.weekStart.name': 'La semaine commence le',
  'settings.weekStart.desc': 'Le jour visé par « la semaine prochaine » : le premier jour de la semaine suivante.',
  'settings.weekStart.monday': 'Lundi',
  'settings.weekStart.sunday': 'Dimanche',
  'settings.includeSelection.name': 'Conserver le texte sélectionné',
  'settings.includeSelection.desc': 'Si du texte est sélectionné, il est ajouté sous le lien sous forme de citation.',
  'settings.ribbon.name': 'Icône du ruban',
  'settings.ribbon.desc': 'Affiche dans le ruban de gauche une icône qui ouvre le champ.',
};

export default fr;
