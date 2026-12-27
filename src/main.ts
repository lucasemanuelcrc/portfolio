// o fundo escuro é um só e desliza até o botão escolhido
function deslizar(caixa: HTMLElement, botoes: HTMLButtonElement[]) {
  const pilula = document.createElement('span')
  pilula.className = 'pilula'
  caixa.prepend(pilula)
  const mover = () => {
    const b = botoes.find(b => b.ariaPressed === 'true')
    if (!b?.offsetWidth) return
    Object.assign(pilula.style, { translate: `${b.offsetLeft}px ${b.offsetTop}px`, width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px` })
  }
  // reposiciona quando a janela ou a fonte mudam o tamanho dos botões; só depois passa a animar
  const tamanhos = new ResizeObserver(mover)
  for (const el of [caixa, ...botoes]) tamanhos.observe(el)
  requestAnimationFrame(() => requestAnimationFrame(() => pilula.classList.add('anima')))
  return { pilula, mover }
}

const abas = document.querySelector<HTMLElement>('.abas')

if (abas) {
  const computador = document.querySelector<HTMLImageElement>('.fotos .computador')
  const celular = document.querySelector<HTMLImageElement>('.fotos .celular')!
  const botoes = [...abas.querySelectorAll('button')]
  let pedido = 0
  const { mover } = deslizar(abas, botoes)

  // baixa antes de trocar, para a imagem não piscar; imagem escondida na tela atual não é baixada
  const baixar = (dados: DOMStringMap) => Promise.all([[computador, dados.computador], [celular, dados.celular]]
    .filter(([img]) => (img as HTMLImageElement | null)?.checkVisibility())
    .map(([, src]) => Object.assign(new Image(), { src: src as string }).decode().catch(() => {})))

  for (const botao of botoes) {
    botao.addEventListener('pointerenter', () => void baixar(botao.dataset))
    botao.addEventListener('click', async () => {
      for (const b of botoes) b.ariaPressed = String(b === botao)
      mover()
      const meu = ++pedido
      await baixar(botao.dataset)
      if (meu !== pedido) return // já clicaram em outra
      const { computador: grande, celular: pequeno, descricao } = botao.dataset
      for (const [img, src] of [[computador, grande], [celular, pequeno]] as const) {
        if (!img) continue
        img.src = src!
        img.alt = descricao!
      }
    })
  }
  abas.hidden = false // sem JavaScript os botões não fariam nada, então ficam escondidos
}

const areas = document.querySelector<HTMLElement>('.areas')

if (areas) {
  const botoes = [...areas.querySelectorAll('button')]
  const paineis = [...document.querySelectorAll<HTMLElement>('.painel')]
  const { pilula, mover } = deslizar(areas, botoes)
  const ver = (id: string) => {
    for (const b of botoes) b.ariaPressed = String(b.dataset.area === id)
    for (const p of paineis) p.hidden = p.dataset.painel !== id
    mover()
  }
  // os cartões da abertura e os botões de assunto
  document.addEventListener('click', e => {
    const alvo = (e.target as Element).closest<HTMLElement>('[data-area]')
    if (alvo) ver(alvo.dataset.area!)
  })
  // um painel em cima do outro: a altura é a do maior, e nada se mexe ao trocar
  document.querySelector('.paineis')!.classList.add('empilhados')
  ver(botoes[0]!.dataset.area!)
  areas.hidden = false

  // troca sozinho enquanto a seção está na tela; um clique segura a escolha por mais tempo
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const VEZ = 5000, DEPOIS_DO_CLIQUE = 15000
    const secao = areas.closest('section')!
    let espera = Date.now() + VEZ
    let total = VEZ
    let visivel = false
    const segurar = (ms: number) => {
      if (Date.now() + ms <= espera) return
      espera = Date.now() + ms
      total = ms
    }
    // a linha verde dentro do botão enche até a hora da troca
    const linha = (p: number) => pilula.style.setProperty('--p', String(Math.min(1, Math.max(0, p))))
    new IntersectionObserver(([e]) => { visivel = e!.isIntersecting; segurar(VEZ) }, { threshold: .4 }).observe(secao)
    document.addEventListener('click', e => { if ((e.target as Element).closest('[data-area]')) segurar(DEPOIS_DO_CLIQUE) })
    for (const evento of ['pointermove', 'pointerdown', 'keydown']) secao.addEventListener(evento, () => segurar(VEZ))
    setInterval(() => {
      // quem navega pelo teclado não perde o lugar
      const parado = !visivel || document.hidden || !!secao.querySelector(':focus-visible')
      linha(parado ? 0 : 1 - (espera - Date.now()) / total)
      if (parado || Date.now() < espera) return
      const atual = botoes.findIndex(b => b.ariaPressed === 'true')
      ver(botoes[(atual + 1) % botoes.length]!.dataset.area!)
      espera = Date.now() + VEZ
      total = VEZ
      linha(0)
    }, 250)
  }
}
