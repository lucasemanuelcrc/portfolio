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

const secao = (rotulo: string, miolo: string, classe = '') => `
<section class="bloco largura${classe}"><p class="rotulo">${rotulo}</p><div>${miolo}</div></section>`

const itens = (lista: { titulo: string; texto: string }[]) =>
  `<ul class="tres">${lista.map(v => `<li><h3>${v.titulo}</h3>${v.texto}</li>`).join('')}</ul>`

const acao = (site?: string, botao?: string) => site ? `<a class="botao" href="${site}" ${externo}>${botao}</a>` : ''

// sem JavaScript os painéis aparecem um embaixo do outro
const painel = ({ id, nome, site, botao, telas, inicio: { antes, depois } }: Sistema) => `
<div class="painel" data-painel="${id}"><div>
<p class="mono">antes</p><p class="antes">${antes}</p><p class="mono">no prumo</p><p class="depois">${depois}</p>
${acao(site, botao)}<a class="saber" href="/${id}.html">Saber mais sobre ${id === 'garagem' ? 'a' : 'o'} ${nome}</a></div>
<div class="tela ${id}${soCelular(id) ? ' celulares' : ''}"><div class="quadro">${soCelular(id)
  // um app de celular sozinho deixa o espaço vazio: mostra as quatro primeiras telas
  ? telas.slice(0, 4).map(t => `<img src="${imagem(id, t.id, 'celular')}" alt="${t.descricao}" loading="lazy">`).join('')
  : `<img class="pc" src="${imagem(id, telas[0].id, 'computador')}" alt="${telas[0].descricao}" loading="lazy">${!temComputador(id) ? '' : `<img class="cel" src="${imagem(id, telas[0].id, 'celular')}" alt="${telas[0].descricao} no celular" loading="lazy">`}`}</div></div></div>`

const inicio = () => `
<div class="nivel">
<header class="largura"><a class="nome" href="/">${pessoa.nome}</a><nav aria-label="Principal"><a href="#resolver">Experimente</a><a href="#porque">Por que prumo</a><a href="/sobre.html">Sobre nós</a><a href="#contato">Contato</a></nav></header>
<main>
<section class="abre largura">
<h1>Sistemas que põem em ordem o seu <em>dinheiro</em> e o seu <em>treino</em>.</h1>
<div class="palco"><div class="fio" aria-hidden="true"></div>${sistemas.map(s => `<a class="coisa" href="#resolver" data-area="${s.id}"><q>${s.inicio.fala}</q><span class="mono">→ ${s.inicio.resposta}</span></a>`).join('')}</div>
</section>
<section class="secao largura" id="resolver"><p class="mono">experimente</p><h2>${pessoa.escolha}</h2>
<div class="areas" role="group" aria-label="Escolha o assunto" hidden>${sistemas.map(s => `<button type="button" data-area="${s.id}">${s.inicio.area}</button>`).join('')}</div>
<div class="paineis">${sistemas.map(painel).join('')}</div>
</section>
<section class="secao largura" id="porque"><p class="mono">por que prumo</p><h2>${pessoa.porque.titulo}</h2>
<ul class="pq">${pessoa.porque.itens.map((v, i) => `<li><span class="mono">0${i + 1} · ${v.rotulo}</span><h3>${v.titulo}</h3><p>${v.texto}</p></li>`).join('')}</ul>
<p class="lema">${pessoa.lema}</p>
</section>
</main>
${rodape(' · Telas com dados de exemplo')}
</div>`

const sobre = () => `${topo()}
<main>
${secao('Quem somos', `<h1>${pessoa.quem.titulo}</h1><p>${pessoa.quem.texto}</p>`)}
${secao('O que significamos para você', `<h2>${pessoa.significado.titulo}</h2>${itens(pessoa.significado.itens)}`)}
<section class="intencao"><div class="largura"><p class="rotulo">Nossa intenção</p><h2>${pessoa.intencao}</h2></div></section>
</main>${rodape('')}`

// o Dock é uma ilha de computador; Garagem e Streak são apps de celular; os outros têm a tela grande e a do celular
const soCelular = (id: Sistema['id']) => id === 'garagem' || id === 'streak'
const temComputador = (id: Sistema['id']) => id !== 'dock' && !soCelular(id)
const imagem = (id: Sistema['id'], tela: string, aparelho: 'computador' | 'celular') => `/telas/${id}-${tela}${id === 'dock' ? '' : `-${temComputador(id) ? aparelho : 'celular'}`}.webp`

const detalhe = (s: Sistema) => {
  const { id, marca, nome, dor, curto, resumo, porque, vantagens, site, botao, telas } = s
  const [primeira] = telas
  const proximo = sistemas[(sistemas.indexOf(s) + 1) % sistemas.length]!
  return `
<div class="topo ${id}">${topo()}
<main class="largura">
<a class="voltar" href="/#resolver">← Todos os sistemas</a>
<h1 class="marca ${id}">${marca}</h1><q>${dor}</q><p class="resumo">${resumo}</p><p class="curto">${curto}</p>${acao(site, botao)}
<div class="abas" role="group" aria-label="Telas do ${nome}" hidden>${telas.map((t, i) => `<button type="button" data-computador="${imagem(id, t.id, 'computador')}" data-celular="${imagem(id, t.id, 'celular')}" data-descricao="${t.descricao}" aria-pressed="${i === 0}">${t.nome}</button>`).join('')}</div>
<div class="fotos${soCelular(id) ? ' celulares' : ''}">${!temComputador(id) ? '' : `<img class="computador" src="${imagem(id, primeira.id, 'computador')}" width="2160" height="1350" alt="${primeira.descricao}">`}<img class="celular" src="${imagem(id, primeira.id, 'celular')}" alt="${primeira.descricao}"></div>
</main></div>
${secao('Por que existe', `<h2>${porque.titulo}</h2><p>${porque.texto}</p>`, ' dobra')}
${secao('O que você ganha', itens(vantagens), ' dobra')}
<section class="lista proximo largura" aria-label="Próximo sistema">${linha(proximo)}</section>
${rodape(' · Telas com dados de exemplo')}`
}

export const pagina = (nome: string) => {
  const sistema = sistemas.find(s => s.id === nome)
  return sistema ? detalhe(sistema) : nome === 'sobre' ? sobre() : inicio()
}
