import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.reviewOn': 'Пересмотреть эту заметку в...',
  'command.tomorrow': 'Пересмотреть эту заметку завтра',
  'command.nextWeek': 'Пересмотреть эту заметку на следующей неделе',
  'command.nextMonth': 'Пересмотреть эту заметку в следующем месяце',
  'command.showScheduled': 'Показать заметки, запланированные к пересмотру',
  'menu.reviewOn': 'Пересмотреть в...',

  'notice.openNote': 'Сначала откройте заметку.',
  'notice.scheduled': '«{name}» вернётся {date}.',
  'notice.alreadyScheduled': '«{name}» уже запланирована на {date}.',
  'notice.failed': 'Не удалось добавить заметку в ежедневную заметку. Ничего не изменено.',
  'notice.nothingScheduled': 'Ничего не запланировано к пересмотру.',

  'modal.placeholder': 'Пересмотреть в… (по-английски: tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': 'Это пока не дата. Попробуйте по-английски «friday», «in 3 days» или «nov 1».',
  'modal.instr.note': 'добавить короткую пометку',
  'modal.instr.schedule': 'запланировать',
  'modal.instr.cancel': 'отмена',
  'modal.default': 'По умолчанию: {date}',
  'pick.tomorrow': 'Завтра',
  'pick.nextWeek': 'На следующей неделе',
  'pick.nextMonth': 'В следующем месяце',

  'list.placeholder': 'Заметки, запланированные к пересмотру',
  'list.empty': 'Совпадений нет.',

  'settings.group.daily': 'Ежедневная заметка',
  'settings.group.dates': 'Даты',
  'settings.group.interface': 'Интерфейс',
  'settings.heading.name': 'Заголовок раздела пересмотра',
  'settings.heading.desc': 'Раздел ежедневной заметки, в который попадают ссылки. Если его нет, он создаётся в конце заметки. Пишите с решётками («## Review») или без них (уровень 2).',
  'settings.linePrefix.name': 'Префикс строки',
  'settings.linePrefix.desc': 'Как начинается каждая строка: "- " для пункта списка, "- [ ] " для задачи. Сохраните пробел в конце.',
  'settings.defaultDate.name': 'Дата по умолчанию',
  'settings.defaultDate.desc': 'Используется, когда вы нажимаете Enter в пустом поле. Любая дата, которую поле понимает (по-английски), например «tomorrow» или «in 3 days».',
  'settings.weekStart.name': 'Неделя начинается в',
  'settings.weekStart.desc': 'На какой день приходится «следующая неделя»: первый день следующей недели.',
  'settings.weekStart.monday': 'Понедельник',
  'settings.weekStart.sunday': 'Воскресенье',
  'settings.includeSelection.name': 'Сохранять выделенный текст',
  'settings.includeSelection.desc': 'Если текст выделен, он добавляется под ссылкой как цитата.',
  'settings.ribbon.name': 'Значок на ленте',
  'settings.ribbon.desc': 'Показывает на левой ленте значок, открывающий поле ввода.',
};

export default ru;
