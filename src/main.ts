const endereco = (tela: string, aparelho: string) => `/telas/${tela}-${aparelho}.webp`

for (const app of document.querySelectorAll<HTMLElement>('.app')) {
  const abas = app.querySelector<HTMLElement>('.abas')!
  const computador = app.querySelector<HTMLImageElement>('.computador')!
  const celular = app.querySelector<HTMLImageElement>('.celular')!
  const botoes = [...abas.querySelectorAll('button')]
  let pedido = 0

  // baixa antes de trocar, para a imagem não piscar; imagem escondida na tela atual não é baixada
  const baixar = async (tela: string) => {
    await Promise.all([[computador, 'computador'] as const, [celular, 'celular'] as const]
      .filter(([img]) => img.checkVisibility())
      .map(([, aparelho]) => Object.assign(new Image(), { src: endereco(tela, aparelho) }).decode().catch(() => {})))
  }

  for (const botao of botoes) {
    const { tela, descricao } = botao.dataset as { tela: string; descricao: string }
    botao.addEventListener('pointerenter', () => void baixar(tela))
    botao.addEventListener('click', async () => {
      for (const b of botoes) b.ariaPressed = String(b === botao)
      const meu = ++pedido
      await baixar(tela)
      if (meu !== pedido) return // já clicaram em outra
      computador.src = endereco(tela, 'computador')
      celular.src = endereco(tela, 'celular')
      computador.alt = descricao
      celular.alt = `${descricao}, no celular`
    })
  }
  abas.hidden = false // sem JavaScript os botões não fariam nada, então ficam escondidos
}
