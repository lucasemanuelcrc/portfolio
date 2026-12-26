// Todo o texto do site fica aqui.
export const pessoa = {
  nome: 'Prumo',
  titulo: 'Um ecossistema para o dia a dia.',
  apoio: 'Stash, Wallet e Stack são o começo do nosso ecossistema, e funcionam com a mesma conta.',
  convite: 'Precisa de um sistema para o seu dia a dia?',
  email: 'lucasemanuelcrc@gmail.com',
  github: 'https://github.com/lucasemanuelcrc',
}

export type Tela = { id: string; nome: string; descricao: string }
export type Sistema = {
  id: 'stash' | 'wallet' | 'stack'
  nome: string
  marca: string
  resumo: string
  site: string
  codigo: string
  acesso: string
  /** A primeira é a que aparece ao abrir. Cada uma tem duas imagens em public/telas. */
  telas: [Tela, ...Tela[]]
  vantagens: { titulo: string; texto: string }[]
}

export const sistemas: Sistema[] = [
  {
    id: 'stash',
    nome: 'Stash',
    marca: 'stash<i></i>',
    resumo: 'Uma segunda mente. Você escreve uma frase, ele organiza por assunto, entende a data e mostra o que está chegando.',
    site: 'https://app-one-lake-83.vercel.app',
    codigo: 'https://github.com/lucasemanuelcrc/stash',
    acesso: 'Entra com a mesma conta do Wallet.',
    telas: [
      { id: 'mente', nome: 'Mente', descricao: 'Mapa com os pensamentos ligados a áreas como Faculdade, Moto e Casa' },
      { id: 'hoje', nome: 'Hoje', descricao: 'Datas da semana, uma pergunta do dia e o que ficou esquecido' },
      { id: 'cofre', nome: 'Cofre', descricao: 'Documentos guardados em pastas' },
      { id: 'financas', nome: 'Finanças', descricao: 'Quanto ainda dá para gastar no mês e as próximas contas' },
    ],
    vantagens: [
      { titulo: 'Escreva do seu jeito', texto: '“Pagar o boleto sexta” já fica guardado com a data.' },
      { titulo: 'Documentos à mão', texto: 'Fotos e arquivos em pastas, com aviso de validade.' },
      { titulo: 'Contas no mesmo lugar', texto: 'Mostra o que vem do Wallet, sem alterar nada nele.' },
    ],
  },
  {
    id: 'wallet',
    nome: 'Wallet',
    marca: 'Wallet<i>.</i>',
    resumo: 'Contas, cartões e planejamento em um só lugar, para saber quanto ainda dá para gastar no mês.',
    site: 'https://wallet-phi-ivory.vercel.app/',
    codigo: 'https://github.com/lucasemanuelcrc/wallet',
    acesso: 'É preciso criar uma conta para usar.',
    telas: [
      { id: 'inicio', nome: 'Início', descricao: 'Saldo geral, últimos lançamentos, metas e cobranças chegando' },
      { id: 'extrato', nome: 'Extrato', descricao: 'Receitas e despesas do mês, separadas por dia' },
      { id: 'contas', nome: 'Contas e cartões', descricao: 'Saldo de cada conta e fatura do cartão' },
      { id: 'planejamento', nome: 'Planejamento', descricao: 'Gastos fixos, metas, limites e orçamento do mês' },
    ],
    vantagens: [
      { titulo: 'O mês em uma tela', texto: 'Saldo, gastos e quanto sobra por dia.' },
      { titulo: 'Cartão sem surpresa', texto: 'Faturas e compras parceladas, mês a mês.' },
      { titulo: 'Aviso antes da cobrança', texto: 'Mostra o que será cobrado nos próximos cinco dias.' },
    ],
  },
  {
    id: 'stack',
    nome: 'Stack',
    marca: 'stack<i></i>',
    resumo: 'Estudo de desenvolvimento, programação e IA. Mostra o que estudar, onde procurar e guarda onde você parou.',
    site: 'https://stack-ten-gray.vercel.app',
    codigo: 'https://github.com/lucasemanuelcrc/stack',
    acesso: 'Entra com a mesma conta do Wallet.',
    telas: [
      { id: 'hoje', nome: 'Hoje', descricao: 'Próximo passo da trilha, a nota de onde parou e o caminho já percorrido' },
      { id: 'trilhas', nome: 'Trilhas', descricao: 'Trilhas em andamento, com os passos ligados por um caminho' },
      { id: 'prontas', nome: 'Trilhas prontas', descricao: 'Trilhas prontas de base, web, IA e avançado' },
      { id: 'notas', nome: 'Anotações', descricao: 'Anotação com texto e um trecho de código' },
    ],
    vantagens: [
      { titulo: 'Saiba o que estudar', texto: 'Trilhas prontas, do começo ao avançado, ou as suas.' },
      { titulo: 'Volte de onde parou', texto: 'O próximo passo e a sua nota aparecem ao abrir.' },
      { titulo: 'Código junto', texto: 'Anotações com trechos de código, links e projetos de prática.' },
    ],
  },
]
