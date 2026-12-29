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
  id: 'wallet' | 'stash' | 'stack' | 'dock' | 'garagem' | 'streak'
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

// guardados por enquanto: para voltar, tire da lista
const ocultos: Sistema['id'][] = ['stash', 'stack', 'dock', 'garagem']

// na ordem em que foram criados
const todos: Sistema[] = [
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
    id: 'stash',
    nome: 'Stash',
    inicio: { area: 'Minhas ideias', fala: 'Qual era aquela ideia?', resposta: 'Stash: está guardada', antes: 'Pensar em algo bom e esquecer no dia seguinte.', depois: 'Você escreve uma frase e ela fica guardada no assunto certo.' },
    marca: 'stash<i>.</i>',
    dor: 'Tive uma ideia e esqueci.',
    curto: 'Sua segunda mente.',
    resumo: 'Uma segunda mente. Você escreve uma frase, ele organiza por assunto, entende a data e mostra o que está chegando.',
    porque: { titulo: 'São muitos pensamentos, e alguns escapam.', texto: 'Um projeto que você quer repetir, algo que quer aprender. O Stash é o lugar para guardar antes de esquecer.' },
    vantagens: [
      { titulo: 'Escreva do seu jeito', texto: '“Pagar o boleto sexta” já fica guardado com a data.' },
      { titulo: 'Documentos à mão', texto: 'Fotos e arquivos em pastas, com aviso de validade.' },
      { titulo: 'Contas no mesmo lugar', texto: 'Mostra o que vem do Wallet, sem alterar nada nele.' },
    ],
    site: 'https://app-one-lake-83.vercel.app',
    botao: 'Abrir o Stash',
    telas: [
      { id: 'mente', nome: 'Mente', descricao: 'Mapa com os pensamentos ligados a áreas como Faculdade, Moto e Casa' },
      { id: 'hoje', nome: 'Hoje', descricao: 'Datas da semana, uma pergunta do dia e o que ficou esquecido' },
      { id: 'cofre', nome: 'Cofre', descricao: 'Documentos guardados em pastas' },
      { id: 'financas', nome: 'Finanças', descricao: 'Quanto ainda dá para gastar no mês e as próximas contas' },
    ],
  },
  {
    id: 'stack',
    nome: 'Stack',
    inicio: { area: 'Meus estudos', fala: 'Por onde eu começo?', resposta: 'Stack: o próximo passo está ali', antes: 'Querer aprender e não saber por onde começar.', depois: 'Uma trilha mostra o próximo passo e onde você parou.' },
    marca: 'stack<i>_</i>',
    dor: 'Não sei por onde começar a estudar.',
    curto: 'O que estudar e onde você parou.',
    resumo: 'Estudo de desenvolvimento, programação e IA. Mostra o que estudar, onde procurar e guarda onde você parou.',
    porque: { titulo: 'Por onde começo? O que eu faço? O que eu vejo?', texto: 'O Stack nasceu dessas perguntas, para quem estuda por conta própria.' },
    vantagens: [
      { titulo: 'Saiba o que estudar', texto: 'Trilhas prontas, do começo ao avançado, ou as suas.' },
      { titulo: 'Volte de onde parou', texto: 'O próximo passo e a sua nota aparecem ao abrir.' },
      { titulo: 'Código junto', texto: 'Anotações com trechos de código, links e projetos de prática.' },
    ],
    site: 'https://stack-ten-gray.vercel.app',
    botao: 'Abrir o Stack',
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
    inicio: { area: 'Meu computador', fala: 'O Claude está esperando.', resposta: 'Dock: responda sem trocar de janela', antes: 'Voltar ao app toda hora para ver se ele precisa de você.', depois: 'O aviso vem até você, numa ilha no topo do Windows.' },
    marca: '<img src="/dock-escuro.svg" width="404" height="92" alt="Dock">',
    dor: 'Fico voltando ao app para responder.',
    curto: 'Uma ilha no Windows para o Claude Code.',
    resumo: 'Uma ilha para Windows que mostra quando o Claude Code precisa de você: perguntas, permissões e avisos de término.',
    porque: { titulo: 'Uma mão na roda para quem está fazendo outra coisa.', texto: 'A pergunta aparece na ilha e você responde dali, sem trocar de janela.' },
    vantagens: [
      { titulo: 'Só o seu clique aprova', texto: 'Sem resposta, o pedido volta para o app.' },
      { titulo: 'Prateleira de arquivos', texto: 'Arraste para a ilha e arraste de volta para onde quiser.' },
      { titulo: 'O que você copiou', texto: 'Os últimos textos copiados, só na memória.' },
    ],
    site: 'https://github.com/lucasemanuelcrc/dock/releases/download/v0.2.0/Dock_0.2.0_x64-setup.exe',
    botao: 'Baixar para Windows',
    telas: [
      { id: 'pergunta', nome: 'Pergunta', descricao: 'A ilha aberta com uma pergunta do Claude Code e duas opções de resposta' },
      { id: 'permissao', nome: 'Permissão', descricao: 'A ilha pedindo permissão para rodar um comando, com os botões Negar e Permitir' },
      { id: 'terminou', nome: 'Terminou', descricao: 'A pílula avisando que o projeto de exemplo terminou' },
    ],
  },
  {
    id: 'garagem',
    nome: 'Garagem',
    inicio: { area: 'Minha moto', fala: 'Quando foi a última troca de óleo?', resposta: 'Garagem: você sabe quanto falta', antes: 'Confiar na memória e passar da hora.', depois: 'Óleo, filtro e corrente mostram quantos km faltam.' },
    marca: '<img src="/garagem.svg" width="588" height="112" alt="Garagem">',
    dor: 'Não lembro quando troquei o óleo.',
    curto: 'Manutenção e gasolina da sua moto.',
    resumo: 'A garagem virtual da sua moto: manutenção, abastecimento, consumo e gastos, com cópia na sua conta.',
    porque: { titulo: 'O que foi feito na moto, e quando?', texto: 'A Garagem nasceu para guardar numa tela cada serviço: a data, os km, o produto e quanto custou.' },
    vantagens: [
      { titulo: 'Saiba o que vence', texto: 'Óleo, filtro e corrente com os km que faltam.' },
      { titulo: 'Gasolina sem chute', texto: 'Gasto por semana e por mês, e a média em km/l.' },
      { titulo: 'Cópia na sua conta', texto: 'Entre com e-mail e os registros ficam guardados.' },
    ],
    site: 'https://github.com/lucasemanuelcrc/garagem/releases/download/v1.4/garagem-1.4.apk',
    botao: 'Baixar para Android',
    telas: [
      { id: 'inicio', nome: 'Início', descricao: 'Quilometragem, a moto e as faixas de manutenção' },
      { id: 'registro', nome: 'Registro', descricao: 'Registro da troca de óleo, com marca, valor, km e data' },
      { id: 'abastecer', nome: 'Abastecer', descricao: 'Registro de abastecimento, com litros, valor, km e tanque' },
      { id: 'numeros', nome: 'Números', descricao: 'Consumo em km por litro e gastos' },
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
]

export const sistemas = todos.filter(s => !ocultos.includes(s.id))
