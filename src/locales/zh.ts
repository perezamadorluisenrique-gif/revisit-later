import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.reviewOn': '在指定日期复习这篇笔记…',
  'command.tomorrow': '明天复习这篇笔记',
  'command.nextWeek': '下周复习这篇笔记',
  'command.nextMonth': '下个月复习这篇笔记',
  'command.showScheduled': '显示已安排复习的笔记',
  'menu.reviewOn': '在指定日期复习…',

  'notice.openNote': '请先打开一篇笔记。',
  'notice.scheduled': '“{name}”将在 {date} 回到你面前。',
  'notice.alreadyScheduled': '“{name}”已安排在 {date}。',
  'notice.failed': '无法把这篇笔记添加到日记中。没有做任何更改。',
  'notice.nothingScheduled': '没有安排任何复习。',

  'modal.placeholder': '复习日期…（用英文输入，如 tomorrow、next monday、in 2 weeks、2026-11-01、nov 1）',
  'modal.empty': '还不是日期。试试 “friday”、“in 3 days” 或 “nov 1”（用英文）。',
  'modal.instr.note': '添加简短备注',
  'modal.instr.schedule': '安排',
  'modal.instr.cancel': '取消',
  'modal.default': '默认：{date}',
  'pick.tomorrow': '明天',
  'pick.nextWeek': '下周',
  'pick.nextMonth': '下个月',

  'list.placeholder': '已安排复习的笔记',
  'list.empty': '没有匹配项。',

  'settings.group.daily': '日记',
  'settings.group.dates': '日期',
  'settings.group.interface': '界面',
  'settings.heading.name': '复习标题',
  'settings.heading.desc': '日记中接收链接的小节。如果不存在，会在笔记末尾创建。可以带井号（"## Review"），也可以不带（二级标题）。',
  'settings.linePrefix.name': '行前缀',
  'settings.linePrefix.desc': '每行的开头："- " 为列表项，"- [ ] " 为任务。请保留末尾的空格。',
  'settings.defaultDate.name': '默认日期',
  'settings.defaultDate.desc': '在空输入框中按回车时使用。可以是输入框能理解的任何（英文）日期，如 "tomorrow" 或 "in 3 days"。',
  'settings.weekStart.name': '每周开始于',
  'settings.weekStart.desc': '“下周”落在哪一天：下一周的第一天。',
  'settings.weekStart.monday': '星期一',
  'settings.weekStart.sunday': '星期日',
  'settings.includeSelection.name': '保留所选文字',
  'settings.includeSelection.desc': '选中文字时，将其作为引用块添加到链接下方。',
  'settings.ribbon.name': '功能区图标',
  'settings.ribbon.desc': '在左侧功能区显示一个图标，点击后打开输入框。',
};

export default zh;
