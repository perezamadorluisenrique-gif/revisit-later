import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.reviewOn': 'このノートを指定日に見直す…',
  'command.tomorrow': 'このノートを明日見直す',
  'command.nextWeek': 'このノートを来週見直す',
  'command.nextMonth': 'このノートを来月見直す',
  'command.showScheduled': '見直しを予定しているノートを表示',
  'menu.reviewOn': '指定日に見直す…',

  'notice.openNote': '先にノートを開いてください。',
  'notice.scheduled': '「{name}」は {date} に戻ってきます。',
  'notice.alreadyScheduled': '「{name}」はすでに {date} に予定されています。',
  'notice.failed': 'ノートをデイリーノートに追加できませんでした。何も変更していません。',
  'notice.nothingScheduled': '見直しの予定はありません。',

  'modal.placeholder': '見直す日… （英語で入力: tomorrow、next monday、in 2 weeks、2026-11-01、nov 1）',
  'modal.empty': 'まだ日付ではありません。 “friday”、“in 3 days”、“nov 1” のように英語で入力してください。',
  'modal.instr.note': '短いメモを追加',
  'modal.instr.schedule': '予定に追加',
  'modal.instr.cancel': 'キャンセル',
  'modal.default': '既定: {date}',
  'pick.tomorrow': '明日',
  'pick.nextWeek': '来週',
  'pick.nextMonth': '来月',

  'list.placeholder': '見直しを予定しているノート',
  'list.empty': '一致するものがありません。',

  'settings.group.daily': 'デイリーノート',
  'settings.group.dates': '日付',
  'settings.group.interface': 'インターフェース',
  'settings.heading.name': '見直し用の見出し',
  'settings.heading.desc': 'リンクを追加するデイリーノート内のセクションです。なければノートの末尾に作成されます。# 付き（"## Review"）でも、なし（レベル 2）でも書けます。',
  'settings.linePrefix.name': '行の接頭辞',
  'settings.linePrefix.desc': '各行の書き出し: 箇条書きは "- "、タスクは "- [ ] "。末尾の空白は残してください。',
  'settings.defaultDate.name': '既定の日付',
  'settings.defaultDate.desc': '入力欄が空のまま Enter を押したときに使われます。"tomorrow" や "in 3 days" のように、入力欄が理解できる（英語の）日付を指定できます。',
  'settings.weekStart.name': '週の開始日',
  'settings.weekStart.desc': '「来週」が指す日: 次の週の最初の日です。',
  'settings.weekStart.monday': '月曜日',
  'settings.weekStart.sunday': '日曜日',
  'settings.includeSelection.name': '選択したテキストを残す',
  'settings.includeSelection.desc': 'テキストを選択している場合、リンクの下に引用ブロックとして追加します。',
  'settings.ribbon.name': 'リボンのアイコン',
  'settings.ribbon.desc': '左のリボンに、入力欄を開くアイコンを表示します。',
};

export default ja;
