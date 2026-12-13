import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.reviewOn': 'Revisar esta nota em...',
  'command.tomorrow': 'Revisar esta nota amanhã',
  'command.nextWeek': 'Revisar esta nota na próxima semana',
  'command.nextMonth': 'Revisar esta nota no próximo mês',
  'command.showScheduled': 'Mostrar as notas agendadas para revisão',
  'menu.reviewOn': 'Revisar em...',

  'notice.openNote': 'Abra uma nota primeiro.',
  'notice.scheduled': '“{name}” voltará em {date}.',
  'notice.alreadyScheduled': '“{name}” já está agendada para {date}.',
  'notice.failed': 'Não foi possível adicionar a nota à nota diária. Nada foi alterado.',
  'notice.nothingScheduled': 'Nada está agendado para revisão.',

  'modal.placeholder': 'Revisar em… (em inglês: tomorrow, next monday, in 2 weeks, 2026-11-01, nov 1)',
  'modal.empty': 'Ainda não é uma data. Tente, em inglês, “friday”, “in 3 days” ou “nov 1”.',
  'modal.instr.note': 'adicionar uma nota curta',
  'modal.instr.schedule': 'agendar',
  'modal.instr.cancel': 'cancelar',
  'modal.default': 'Padrão: {date}',
  'pick.tomorrow': 'Amanhã',
  'pick.nextWeek': 'Próxima semana',
  'pick.nextMonth': 'Próximo mês',

  'list.placeholder': 'Notas agendadas para revisão',
  'list.empty': 'Nenhuma correspondência.',

  'settings.group.daily': 'Nota diária',
  'settings.group.dates': 'Datas',
  'settings.group.interface': 'Interface',
  'settings.heading.name': 'Título da revisão',
  'settings.heading.desc': 'A seção da nota diária que recebe os links. É criada no fim da nota se não existir. Escreva com os jogos da velha («## Review») ou sem eles (nível 2).',
  'settings.linePrefix.name': 'Prefixo da linha',
  'settings.linePrefix.desc': 'Como cada linha começa: "- " para um marcador, "- [ ] " para uma tarefa. Mantenha o espaço no final.',
  'settings.defaultDate.name': 'Data padrão',
  'settings.defaultDate.desc': 'Usada ao pressionar Enter com o campo vazio. Qualquer data que o campo entenda (em inglês), como "tomorrow" ou "in 3 days".',
  'settings.weekStart.name': 'A semana começa em',
  'settings.weekStart.desc': 'Onde cai “próxima semana”: o primeiro dia da semana seguinte.',
  'settings.weekStart.monday': 'Segunda-feira',
  'settings.weekStart.sunday': 'Domingo',
  'settings.includeSelection.name': 'Manter o texto selecionado',
  'settings.includeSelection.desc': 'Com texto selecionado, adiciona-o sob o link como citação em bloco.',
  'settings.ribbon.name': 'Ícone na faixa de opções',
  'settings.ribbon.desc': 'Mostra na faixa de opções à esquerda um ícone que abre o campo.',
};

export default ptBR;
