const abas = document.querySelector<HTMLElement>('.abas')

if (abas) {
  const computador = document.querySelector<HTMLImageElement>('.fotos .computador')
  const celular = document.querySelector<HTMLImageElement>('.fotos .celular')!
  const botoes = [...abas.querySelectorAll('button')]
  let pedido = 0

  // baixa antes de trocar, para a imagem não piscar; imagem escondida na tela atual não é baixada
  const baixar = (dados: DOMStringMap) => Promise.all([[computador, dados.computador], [celular, dados.celular]]
    .filter(([img]) => (img as HTMLImageElement | null)?.checkVisibility())
    .map(([, src]) => Object.assign(new Image(), { src: src as string }).decode().catch(() => {})))

  for (const botao of botoes) {
    botao.addEventListener('pointerenter', () => void baixar(botao.dataset))
    botao.addEventListener('click', async () => {
      for (const b of botoes) b.ariaPressed = String(b === botao)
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
