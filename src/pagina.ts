import { pessoa, sistemas, type Sistema } from './dados.ts'

const externo = 'target="_blank" rel="noreferrer"'

const nav = () => `<nav aria-label="Principal"><a href="/#resolver">Sistemas</a><a href="/sobre.html">Sobre nós</a><a href="#contato">Contato</a></nav>`
const topo = () => `
<header class="largura"><a class="nome" href="/">${pessoa.nome}</a>${nav()}</header>`

// o link do Gmail abre no navegador; um link mailto não faz nada sem um programa de e-mail
const rodape = (nota: string) => `
<footer class="rodape" id="contato"><div class="largura">
<div class="faixa">
<div><a class="nome" href="/">${pessoa.nome}</a><p>${pessoa.lema}</p></div>
<nav aria-label="Rodapé">${sistemas.map(s => `<a href="/${s.id}.html">${s.nome}</a>`).join('')}<a href="/sobre.html">Sobre nós</a><a href="${pessoa.github}" ${externo}>GitHub</a></nav>
<div class="chamada"><span>${pessoa.convite}</span><a class="botao" href="https://mail.google.com/mail/?view=cm&fs=1&to=${pessoa.email}" ${externo}>Enviar e-mail</a></div>
</div>
<div class="fim"><span>© 2026 ${pessoa.nome}${nota}</span><a href="#">Voltar ao topo ↑</a></div>
</div></footer>`

const linha = ({ id, marca, dor, curto }: Sistema) => `
<a class="linha" href="/${id}.html"><strong class="marca ${id}">${marca}</strong><span><q>${dor}</q>${curto}</span><b aria-hidden="true">→</b></a>`

const secao = (rotulo: string, miolo: string) => `
<section class="bloco largura"><p class="rotulo">${rotulo}</p><div>${miolo}</div></section>`

const itens = (lista: { titulo: string; texto: string }[]) =>
  `<ul class="tres">${lista.map(v => `<li><h3>${v.titulo}</h3>${v.texto}</li>`).join('')}</ul>`

const cartao = ({ id, marca, dor, curto }: Sistema) => `
<a class="cartao" href="/${id}.html"><q>${dor}</q><span>${curto}</span><b class="marca ${id}">${marca}<em aria-hidden="true">→</em></b></a>`

const inicio = () => `
<main>
<section class="abertura largura">${nav()}<div class="logo" role="img" aria-label="prumo"><div class="pendulo"></div><strong>${pessoa.nome}</strong></div><h1>${pessoa.lema}</h1><a class="botao" href="#resolver">Começar ↓</a></section>
<section class="escolha largura" id="resolver"><h2>${pessoa.escolha}</h2><div>${sistemas.map(cartao).join('')}</div></section>
</main>
${rodape('')}`

const sobre = () => `${topo()}
<main>
${secao('Quem somos', `<h1>${pessoa.quem.titulo}</h1><p>${pessoa.quem.texto}</p>`)}
${secao('O que significamos para você', `<h2>${pessoa.significado.titulo}</h2>${itens(pessoa.significado.itens)}`)}
<section class="intencao"><div class="largura"><p class="rotulo">Nossa intenção</p><h2>${pessoa.intencao}</h2></div></section>
</main>${rodape('')}`

// o Dock é uma ilha de computador; os outros têm a tela grande e a do celular
const imagem = (id: Sistema['id'], tela: string, aparelho: 'computador' | 'celular') => `/telas/${id}-${tela}${id === 'dock' ? '' : `-${aparelho}`}.webp`

const detalhe = (s: Sistema) => {
  const { id, marca, nome, dor, resumo, porque, vantagens, site, botao, telas } = s
  const [primeira] = telas
  const proximo = sistemas[(sistemas.indexOf(s) + 1) % sistemas.length]!
  return `
<div class="topo ${id}">${topo()}
<main class="largura">
<a class="voltar" href="/#resolver">← Todos os sistemas</a>
<h1 class="marca ${id}">${marca}</h1><q>${dor}</q><p class="resumo">${resumo}</p><a class="botao" href="${site}" ${externo}>${botao}</a>
<div class="abas" role="group" aria-label="Telas do ${nome}" hidden>${telas.map((t, i) => `<button type="button" data-computador="${imagem(id, t.id, 'computador')}" data-celular="${imagem(id, t.id, 'celular')}" data-descricao="${t.descricao}" aria-pressed="${i === 0}">${t.nome}</button>`).join('')}</div>
<div class="fotos">${id === 'dock' ? '' : `<img class="computador" src="${imagem(id, primeira.id, 'computador')}" width="2160" height="1350" alt="${primeira.descricao}">`}<img class="celular" src="${imagem(id, primeira.id, 'celular')}" alt="${primeira.descricao}"></div>
</main></div>
${secao('Por que existe', `<h2>${porque.titulo}</h2><p>${porque.texto}</p>`)}
${secao('O que você ganha', itens(vantagens))}
<section class="lista proximo largura" aria-label="Próximo sistema">${linha(proximo)}</section>
${rodape(' · Telas com dados de exemplo')}`
}

export const pagina = (nome: string) => {
  const sistema = sistemas.find(s => s.id === nome)
  return sistema ? detalhe(sistema) : nome === 'sobre' ? sobre() : inicio()
}
