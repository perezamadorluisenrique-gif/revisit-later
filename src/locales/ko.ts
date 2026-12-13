import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.reviewOn': '이 노트를 지정한 날짜에 복습…',
  'command.tomorrow': '이 노트를 내일 복습',
  'command.nextWeek': '이 노트를 다음 주에 복습',
  'command.nextMonth': '이 노트를 다음 달에 복습',
  'command.showScheduled': '복습 예정인 노트 보기',
  'menu.reviewOn': '지정한 날짜에 복습…',

  'notice.openNote': '먼저 노트를 여세요.',
  'notice.scheduled': '“{name}” 노트가 {date}에 다시 나타납니다.',
  'notice.alreadyScheduled': '“{name}” 노트는 이미 {date}에 예정되어 있습니다.',
  'notice.failed': '노트를 일일 노트에 추가하지 못했습니다. 아무것도 바뀌지 않았습니다.',
  'notice.nothingScheduled': '복습 예정인 노트가 없습니다.',

  'modal.placeholder': '복습 날짜… (영어로 입력: tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': '아직 날짜가 아닙니다. 영어로 “friday”, “in 3 days”, “nov 1”처럼 입력해 보세요.',
  'modal.instr.note': '짧은 메모 추가',
  'modal.instr.schedule': '예약',
  'modal.instr.cancel': '취소',
  'modal.default': '기본값: {date}',
  'pick.tomorrow': '내일',
  'pick.nextWeek': '다음 주',
  'pick.nextMonth': '다음 달',

  'list.placeholder': '복습 예정인 노트',
  'list.empty': '일치하는 항목이 없습니다.',

  'settings.group.daily': '일일 노트',
  'settings.group.dates': '날짜',
  'settings.group.interface': '인터페이스',
  'settings.heading.name': '복습 제목',
  'settings.heading.desc': '링크가 추가되는 일일 노트의 섹션입니다. 없으면 노트 끝에 만들어집니다. # 기호를 붙여("## Review") 쓰거나 생략할 수 있습니다(2단계).',
  'settings.linePrefix.name': '줄 접두사',
  'settings.linePrefix.desc': '각 줄의 시작: 글머리 기호는 "- ", 작업은 "- [ ] ". 끝의 공백은 그대로 두세요.',
  'settings.defaultDate.name': '기본 날짜',
  'settings.defaultDate.desc': '입력창이 빈 상태에서 Enter를 누르면 사용됩니다. "tomorrow"나 "in 3 days"처럼 입력창이 이해하는(영어) 날짜면 무엇이든 됩니다.',
  'settings.weekStart.name': '한 주의 시작',
  'settings.weekStart.desc': '“다음 주”가 가리키는 날: 다음 주의 첫째 날입니다.',
  'settings.weekStart.monday': '월요일',
  'settings.weekStart.sunday': '일요일',
  'settings.includeSelection.name': '선택한 텍스트 유지',
  'settings.includeSelection.desc': '텍스트를 선택한 경우 링크 아래에 인용 블록으로 추가합니다.',
  'settings.ribbon.name': '리본 아이콘',
  'settings.ribbon.desc': '왼쪽 리본에 입력창을 여는 아이콘을 표시합니다.',
};

export default ko;
