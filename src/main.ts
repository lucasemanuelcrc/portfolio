for (const cartao of document.querySelectorAll('article')) {
  const abas = cartao.querySelector<HTMLElement>('.abas')!
  const imagem = cartao.querySelector<HTMLImageElement>('.foto img')!
  const botoes = [...abas.querySelectorAll('button')]
  let pedido = 0

  // baixa antes de trocar, para a imagem não piscar
  const baixar = (src: string) => Object.assign(new Image(), { src }).decode().catch(() => {})

  for (const botao of botoes) {
    const { img, descricao } = botao.dataset as { img: string; descricao: string }
    botao.addEventListener('pointerenter', () => void baixar(img))
    botao.addEventListener('click', async () => {
      for (const b of botoes) b.ariaPressed = String(b === botao)
      const meu = ++pedido
      await baixar(img)
      if (meu !== pedido) return // já clicaram em outra
      imagem.src = img
      imagem.alt = descricao
    })
  }
  abas.hidden = false // sem JavaScript os botões não fariam nada, então ficam escondidos
}
