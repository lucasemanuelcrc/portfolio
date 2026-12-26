// Todo o texto do site fica aqui.
export const pessoa = {
  nome: 'Prumo',
  titulo: 'Sistemas para o dia a dia.',
  apoio: 'Cada um resolve uma coisa. Escolha o que serve para você.',
  convite: 'Precisa de um sistema?',
  email: 'lucasemanuelcrc@gmail.com',
  github: 'https://github.com/lucasemanuelcrc',
}

export type Tela = { id: string; nome: string; descricao: string }
export type Sistema = {
  id: 'stash' | 'wallet' | 'stack' | 'dock'
  nome: string
  marca: string
  resumo: string
  nota: string
  site: string
  /** Texto do botão principal; sem ele, "Abrir o nome". */
  botao?: string
  /** A primeira é a que aparece ao abrir. Cada uma tem uma imagem em public/telas. */
  telas: [Tela, ...Tela[]]
}

export const sistemas: Sistema[] = [
  {
    id: 'stash',
    nome: 'Stash',
    marca: 'stash<i></i>',
    resumo: 'Uma segunda mente. Você escreve uma frase e ele organiza por assunto e data.',
    nota: 'Mostra também as contas do Wallet.',
    site: 'https://app-one-lake-83.vercel.app',
    telas: [
      { id: 'mente', nome: 'Mente', descricao: 'Mapa com os pensamentos ligados a áreas como Faculdade, Moto e Casa' },
      { id: 'hoje', nome: 'Hoje', descricao: 'Datas da semana, uma pergunta do dia e o que ficou esquecido' },
      { id: 'cofre', nome: 'Cofre', descricao: 'Documentos guardados em pastas' },
      { id: 'financas', nome: 'Finanças', descricao: 'Quanto ainda dá para gastar no mês e as próximas contas' },
    ],
  },
  {
    id: 'wallet',
    nome: 'Wallet',
    marca: 'Wallet<i>.</i>',
    resumo: 'Contas, cartões e planejamento, para saber quanto ainda dá para gastar no mês.',
    nota: 'Conversa com o Stash, com a mesma conta.',
    site: 'https://wallet-phi-ivory.vercel.app/',
    telas: [
      { id: 'inicio', nome: 'Início', descricao: 'Saldo geral, últimos lançamentos, metas e cobranças chegando' },
      { id: 'extrato', nome: 'Extrato', descricao: 'Receitas e despesas do mês, separadas por dia' },
      { id: 'contas', nome: 'Contas', descricao: 'Saldo de cada conta e fatura do cartão' },
      { id: 'planejamento', nome: 'Plano', descricao: 'Gastos fixos, metas, limites e orçamento do mês' },
    ],
  },
  {
    id: 'stack',
    nome: 'Stack',
    marca: 'stack<i></i>',
    resumo: 'Estudo de programação e IA: o que estudar, onde procurar e onde você parou.',
    nota: 'Trilhas, anotações e projetos de prática.',
    site: 'https://stack-ten-gray.vercel.app',
    telas: [
      { id: 'hoje', nome: 'Hoje', descricao: 'Próximo passo da trilha, a nota de onde parou e o caminho já percorrido' },
      { id: 'trilhas', nome: 'Trilhas', descricao: 'Trilhas em andamento, com os passos ligados por um caminho' },
      { id: 'prontas', nome: 'Prontas', descricao: 'Trilhas prontas de base, web, IA e avançado' },
      { id: 'notas', nome: 'Anotações', descricao: 'Anotação com texto e um trecho de código' },
    ],
  },
  {
    id: 'dock',
    nome: 'Dock',
    marca: '<img src="/dock.svg" width="404" height="92" alt="Dock">',
    resumo: 'Uma ilha para Windows que mostra quando o Claude Code precisa de você: perguntas, permissões e avisos de término.',
    nota: 'Só o seu clique aprova. Também guarda arquivos e textos copiados.',
    site: 'https://github.com/lucasemanuelcrc/dock/releases/tag/v0.1.0',
    botao: 'Baixar para Windows',
    telas: [
      { id: 'pergunta', nome: 'Pergunta', descricao: 'A ilha aberta com uma pergunta do Claude Code e duas opções de resposta' },
      { id: 'permissao', nome: 'Permissão', descricao: 'A ilha pedindo permissão para rodar um comando, com os botões Negar e Permitir' },
      { id: 'terminou', nome: 'Terminou', descricao: 'A pílula avisando que o projeto de exemplo terminou' },
    ],
  },
]
