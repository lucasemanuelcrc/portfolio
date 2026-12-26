const endereco = (tela: string) => `/telas/${tela}-celular.webp`

for (const cartao of document.querySelectorAll('article')) {
  const abas = cartao.querySelector<HTMLElement>('.abas')!
  const imagem = cartao.querySelector('img')!
  const botoes = [...abas.querySelectorAll('button')]
  let pedido = 0

  // baixa antes de trocar, para a imagem não piscar
  const baixar = (tela: string) => Object.assign(new Image(), { src: endereco(tela) }).decode().catch(() => {})

  for (const botao of botoes) {
    const { tela, descricao } = botao.dataset as { tela: string; descricao: string }
    botao.addEventListener('pointerenter', () => void baixar(tela))
    botao.addEventListener('click', async () => {
      for (const b of botoes) b.ariaPressed = String(b === botao)
      const meu = ++pedido
      await baixar(tela)
      if (meu !== pedido) return // já clicaram em outra
      imagem.src = endereco(tela)
      imagem.alt = descricao
    })
  }
  abas.hidden = false // sem JavaScript os botões não fariam nada, então ficam escondidos
}
