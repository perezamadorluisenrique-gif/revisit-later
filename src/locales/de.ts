import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.reviewOn': 'Diese Notiz am ... wiederansehen',
  'command.tomorrow': 'Diese Notiz morgen wiederansehen',
  'command.nextWeek': 'Diese Notiz nächste Woche wiederansehen',
  'command.nextMonth': 'Diese Notiz nächsten Monat wiederansehen',
  'command.showScheduled': 'Für die Wiedervorlage geplante Notizen anzeigen',
  'menu.reviewOn': 'Wiederansehen am ...',

  'notice.openNote': 'Öffne zuerst eine Notiz.',
  'notice.scheduled': '„{name}“ kommt am {date} wieder.',
  'notice.alreadyScheduled': '„{name}“ ist bereits für den {date} geplant.',
  'notice.failed': 'Die Notiz konnte nicht zur täglichen Notiz hinzugefügt werden. Es wurde nichts geändert.',
  'notice.nothingScheduled': 'Es ist nichts zur Wiedervorlage geplant.',

  'modal.placeholder': 'Wiederansehen am… (auf Englisch: tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': 'Noch kein Datum. Versuche auf Englisch „friday“, „in 3 days“ oder „nov 1“.',
  'modal.instr.note': 'kurze Anmerkung hinzufügen',
  'modal.instr.schedule': 'planen',
  'modal.instr.cancel': 'abbrechen',
  'modal.default': 'Standard: {date}',
  'pick.tomorrow': 'Morgen',
  'pick.nextWeek': 'Nächste Woche',
  'pick.nextMonth': 'Nächsten Monat',

  'list.placeholder': 'Für die Wiedervorlage geplante Notizen',
  'list.empty': 'Keine Treffer.',

  'settings.group.daily': 'Tägliche Notiz',
  'settings.group.dates': 'Daten',
  'settings.group.interface': 'Oberfläche',
  'settings.heading.name': 'Überschrift für die Wiedervorlage',
  'settings.heading.desc': 'Der Abschnitt der täglichen Notiz, der die Links aufnimmt. Wird am Ende der Notiz angelegt, falls er fehlt. Mit Rauten („## Review“) oder ohne (Ebene 2) schreiben.',
  'settings.linePrefix.name': 'Zeilenpräfix',
  'settings.linePrefix.desc': 'Womit jede Zeile beginnt: "- " für einen Listenpunkt, "- [ ] " für eine Aufgabe. Das Leerzeichen am Ende beibehalten.',
  'settings.defaultDate.name': 'Standarddatum',
  'settings.defaultDate.desc': 'Wird verwendet, wenn du bei leerem Eingabefeld die Eingabetaste drückst. Jedes Datum, das das Feld versteht (auf Englisch), etwa „tomorrow“ oder „in 3 days“.',
  'settings.weekStart.name': 'Woche beginnt am',
  'settings.weekStart.desc': 'Worauf „nächste Woche“ fällt: der erste Tag der folgenden Woche.',
  'settings.weekStart.monday': 'Montag',
  'settings.weekStart.sunday': 'Sonntag',
  'settings.includeSelection.name': 'Markierten Text behalten',
  'settings.includeSelection.desc': 'Ist Text markiert, wird er als Zitatblock unter dem Link eingefügt.',
  'settings.ribbon.name': 'Symbol in der Seitenleiste',
  'settings.ribbon.desc': 'Zeigt in der linken Seitenleiste ein Symbol, das die Eingabe öffnet.',
};

export default de;
