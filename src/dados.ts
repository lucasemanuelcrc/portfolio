// Todo o texto do site fica aqui.
export const pessoa = {
  nome: 'prumo',
  lema: 'Tudo no seu prumo.',
  quem: {
    titulo: 'Começou com uma pergunta: para onde está indo o meu dinheiro?',
    texto: 'Da resposta veio o primeiro sistema. Depois vieram outros, sempre do mesmo jeito: uma dificuldade do dia a dia que precisava de solução.',
  },
  significado: {
    titulo: 'Menos coisa na cabeça, mais clareza para seguir.',
    itens: [
      { titulo: 'Saber', texto: 'quanto ainda pode gastar.' },
      { titulo: 'Lembrar', texto: 'da carga da última vez.' },
      { titulo: 'Começar', texto: 'o treino sabendo o que fazer.' },
    ],
  },
  intencao: 'Criar ferramentas que a gente usa de verdade, simples de entender, para você se sentir no controle.',
  escolha: 'O que está fora do lugar?',
  porque: {
    titulo: 'Um fio, um peso, e você sabe o que está torto.',
    itens: [
      { rotulo: 'a ferramenta', titulo: 'O prumo', texto: 'Quem constrói usa um fio com um peso para ver se a parede está reta.' },
      { rotulo: 'a ideia', titulo: 'No seu dia', texto: 'Fazemos o mesmo com o que se acumula: contas, treino, rotina.' },
      { rotulo: 'a origem', titulo: 'Problemas reais', texto: 'Cada sistema começou numa dificuldade nossa, antes de virar produto.' },
    ],
  },
  convite: 'Precisa de um sistema?',
  email: 'lucasemanuelcrc@gmail.com',
  github: 'https://github.com/lucasemanuelcrc',
}

export type Tela = { id: string; nome: string; descricao: string }
export type Sistema = {
  id: 'wallet' | 'streak' | 'garagem'
  nome: string
  marca: string
  /** A situação de quem usa: não é depoimento. */
  dor: string
  curto: string
  /** Página inicial: o assunto, o que passa na cabeça, a resposta, e o antes e depois. */
  inicio: { area: string; fala: string; resposta: string; antes: string; depois: string }
  resumo: string
  porque: { titulo: string; texto: string }
  vantagens: { titulo: string; texto: string }[]
  /** Sem link público, o sistema fica sem botão. */
  site?: string
  botao?: string
  /** A primeira é a que aparece ao abrir. As imagens ficam em public/telas. */
  telas: [Tela, ...Tela[]]
}

// na ordem em que foram criados
export const sistemas: Sistema[] = [
  {
    id: 'wallet',
    nome: 'Wallet',
    inicio: { area: 'Meu dinheiro', fala: 'A fatura vence sexta.', resposta: 'Wallet: você sabe quanto ainda pode gastar', antes: 'Comprar no cartão e não saber quanto vai sobrar.', depois: 'Cartões, faturas e o que dá para gastar no mês, numa tela.' },
    marca: 'wallet',
    dor: 'Não sei para onde o dinheiro vai.',
    curto: 'Cartões, faturas e o quanto dá para gastar.',
    resumo: 'Contas, cartões e planejamento em um só lugar, para saber quanto ainda dá para gastar no mês.',
    porque: { titulo: 'Três cartões, muitas compras e nenhuma direção.', texto: 'O Wallet nasceu para entender as faturas, ver quanto fica tudo e saber quanto dá para gastar sem faltar.' },
    vantagens: [
      { titulo: 'O mês em uma tela', texto: 'Saldo, gastos e quanto sobra por dia.' },
      { titulo: 'Cartão sem surpresa', texto: 'Faturas e compras parceladas, mês a mês.' },
      { titulo: 'Aviso antes da cobrança', texto: 'O que será cobrado nos próximos cinco dias.' },
    ],
    site: 'https://wallet-phi-ivory.vercel.app/',
    botao: 'Abrir o Wallet',
    telas: [
      { id: 'inicio', nome: 'Início', descricao: 'Saldo nas contas, contas a confirmar, últimos lançamentos e metas' },
      { id: 'extrato', nome: 'Extrato', descricao: 'Receitas e despesas do mês, separadas por dia' },
      { id: 'contas', nome: 'Contas', descricao: 'Saldo de cada conta e fatura do cartão' },
      { id: 'planejamento', nome: 'Plano', descricao: 'Gastos fixos, metas, limites e orçamento do mês' },
    ],
  },
  {
    id: 'streak',
    nome: 'Streak',
    inicio: { area: 'Meu treino', fala: 'Qual é o treino de hoje?', resposta: 'Streak: já está na tela', antes: 'Chegar na academia sem lembrar a carga da última vez.', depois: 'O treino do dia, a carga e o descanso, uma série por vez.' },
    // trocar a versão no link a cada lançamento
    site: 'https://github.com/lucasemanuelcrc/streak/releases/download/v0.23/streak-0.23.apk',
    botao: 'Baixar para Android',
    marca: '<img src="/streak.svg" width="488" height="120" alt="Streak">',
    dor: 'Não lembro quanto peguei da última vez.',
    curto: 'Treino de academia, série a série.',
    resumo: 'Diário de musculação para Android: o que treinar hoje, quanto colocar na barra e se você está evoluindo. Também lembra do dia de treino, da água, da creatina e do whey, e avisa quando sai versão nova. Funciona sem internet.',
    porque: { titulo: 'O que eu treino hoje, e com quanto?', texto: 'O Streak responde numa tela só, sem rede social nem dieta no caminho. Monte o seu treino ou comece por um pronto.' },
    vantagens: [
      { titulo: 'Do exercício à série', texto: 'Seis partes do corpo e busca para achar; depois, carga, repetições e descanso na tela.' },
      { titulo: 'Veja se evoluiu', texto: 'Carga, recordes e constância. O treino feito vira imagem para compartilhar.' },
      { titulo: 'Sem conta também', texto: 'Funciona offline; a conta Google é opcional, e dá para baixar ou apagar seus dados.' },
    ],
    telas: [
      { id: 'hoje', nome: 'Hoje', descricao: 'O treino do dia e o botão de começar' },
      { id: 'treino', nome: 'Treino', descricao: 'Série de supino, com carga, repetições e o descanso contando' },
      { id: 'exercicios', nome: 'Exercícios', descricao: 'Exercícios separados em seis partes do corpo, com busca' },
      { id: 'evolucao', nome: 'Evolução', descricao: 'Gráfico de carga da puxada e o recorde' },
      { id: 'suplementos', nome: 'Suplementos', descricao: 'Água do dia, com a meta, e as abas de creatina e whey' },
    ],
  },
  {
    id: 'garagem',
    nome: 'Garagem',
    inicio: { area: 'Minha moto', fala: 'Quando foi a última troca de óleo?', resposta: 'Garagem: você sabe o que vence', antes: 'Confiar na memória e passar da hora.', depois: 'A próxima manutenção, quantos km faltam e a data prevista pelo seu ritmo.' },
    marca: 'garagem',
    dor: 'Não lembro quando troquei o óleo.',
    curto: 'Manutenção, abastecimento e gastos da moto.',
    resumo: 'A garagem virtual da sua moto, para Android. Você anota abastecimentos, manutenções e gastos, e o app diz o que vence e quando. Funciona sem conta e sem internet.',
    porque: { titulo: 'O que vence na moto, e quando?', texto: 'Óleo, pneus, pastilhas e documento têm cada um o seu prazo. A Garagem guarda o que foi feito e avisa o que vem depois.' },
    vantagens: [
      { titulo: 'Saiba o que vence', texto: 'Itens por km e por meses, documentos com vencimento e o histórico.' },
      { titulo: 'No posto, sem procurar', texto: 'As pressões em números grandes e um lembrete para calibrar.' },
      { titulo: 'Quanto a moto custa', texto: 'Total do mês, custo por km, consumo e para onde foi o dinheiro.' },
    ],
    // sem site: ainda não há versão publicada para baixar
    telas: [
      { id: 'hoje', nome: 'Hoje', descricao: 'A próxima manutenção, quantos km faltam e o fio que desenha a moto' },
      { id: 'revisoes', nome: 'Revisões', descricao: 'Itens da moto por km e por meses, calibragem e documento' },
      { id: 'calibragem', nome: 'Calibragem', descricao: 'Pressão dos pneus dianteiro e traseiro em números grandes' },
      { id: 'gastos', nome: 'Gastos', descricao: 'Total do mês, custo por km, consumo e para onde foi o dinheiro' },
      { id: 'abastecer', nome: 'Abastecer', descricao: 'Registro de abastecimento, com valor, preço do litro e km' },
    ],
  },
]
