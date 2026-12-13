// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.reviewOn': 'Review this note on...',
  'command.tomorrow': 'Review this note tomorrow',
  'command.nextWeek': 'Review this note next week',
  'command.nextMonth': 'Review this note next month',
  'command.showScheduled': 'Show notes scheduled for review',
  'menu.reviewOn': 'Review on...',

  // Notices
  'notice.openNote': 'Open a note first.',
  'notice.scheduled': '“{name}” will come back on {date}.',
  'notice.alreadyScheduled': '“{name}” is already scheduled for {date}.',
  'notice.failed': 'Could not add the note to the daily note. Nothing was changed.',
  'notice.nothingScheduled': 'Nothing is scheduled for review.',

  // Date prompt
  'modal.placeholder': 'Review on… tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1',
  'modal.empty': 'Not a date yet. Try “friday”, “in 3 days” or “nov 1”.',
  'modal.instr.note': 'add a short note',
  'modal.instr.schedule': 'schedule',
  'modal.instr.cancel': 'cancel',
  'modal.default': 'Default: {date}',
  'pick.tomorrow': 'Tomorrow',
  'pick.nextWeek': 'Next week',
  'pick.nextMonth': 'Next month',

  // Scheduled list
  'list.placeholder': 'Notes scheduled for review',
  'list.empty': 'No match.',

  // Settings
  'settings.group.daily': 'Daily note',
  'settings.group.dates': 'Dates',
  'settings.group.interface': 'Interface',
  'settings.heading.name': 'Review heading',
  'settings.heading.desc': 'The section of the daily note that gets the links. Created at the end of the note if missing. Write it with its hashes ("## Review") or without (level 2).',
  'settings.linePrefix.name': 'Line prefix',
  'settings.linePrefix.desc': 'How each line starts: "- " for a bullet, "- [ ] " for a task. Keep the trailing space.',
  'settings.defaultDate.name': 'Default date',
  'settings.defaultDate.desc': 'Used when you press Enter on an empty prompt. Any date the prompt understands, such as "tomorrow" or "in 3 days".',
  'settings.weekStart.name': 'Week starts on',
  'settings.weekStart.desc': 'Where “next week” lands: the first day of the following week.',
  'settings.weekStart.monday': 'Monday',
  'settings.weekStart.sunday': 'Sunday',
  'settings.includeSelection.name': 'Keep selected text',
  'settings.includeSelection.desc': 'With text selected, add it under the link as a block quote.',
  'settings.ribbon.name': 'Ribbon icon',
  'settings.ribbon.desc': 'Show an icon in the left ribbon that opens the prompt.',
} as const;

export default en;
