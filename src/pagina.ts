import { pessoa, sistemas, type Sistema } from './dados.ts'

const externo = 'target="_blank" rel="noreferrer"'

const topo = () => `
<header class="largura"><a class="nome" href="/">${pessoa.nome}</a><nav aria-label="Principal"><a href="/#quem">Quem somos</a><a href="/#intencao">Intenção</a><a href="/#sistemas">Sistemas</a><a href="#contato">Contato</a></nav></header>`

const rodape = (nota: string) => `
<footer class="largura" id="contato"><h2>${pessoa.convite}</h2><a class="botao" href="mailto:${pessoa.email}">Fale com a gente</a>
<small>${pessoa.nome} · ${pessoa.lema}${nota} · <a href="${pessoa.github}" ${externo}>GitHub</a></small></footer>`

const linha = ({ id, marca, dor, curto }: Sistema) => `
<a class="linha" href="/${id}.html"><strong class="marca ${id}">${marca}</strong><span><q>${dor}</q>${curto}</span><b aria-hidden="true">→</b></a>`

const secao = (rotulo: string, miolo: string, id = '') => `
<section class="bloco largura"${id && ` id="${id}"`}><p class="rotulo">${rotulo}</p><div>${miolo}</div></section>`

const itens = (lista: { titulo: string; texto: string }[]) =>
  `<ul class="tres">${lista.map(v => `<li><h3>${v.titulo}</h3>${v.texto}</li>`).join('')}</ul>`

const inicio = () => `${topo()}
<main>
<section class="abertura largura"><div class="fio" aria-hidden="true"></div><h1>${pessoa.lema}</h1><p>${pessoa.apoio}</p><a class="botao" href="#sistemas">Conhecer os sistemas</a></section>
${secao('Quem somos', `<h2>${pessoa.quem.titulo}</h2><p>${pessoa.quem.texto}</p>`, 'quem')}
${secao('O que significamos para você', `<h2>${pessoa.significado.titulo}</h2>${itens(pessoa.significado.itens)}`)}
<section class="intencao" id="intencao"><div class="largura"><p class="rotulo">Nossa intenção</p><h2>${pessoa.intencao}</h2></div></section>
<section class="lista largura" id="sistemas"><h2>${pessoa.escolha}</h2>${sistemas.map(linha).join('')}</section>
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
<a class="voltar" href="/#sistemas">← Todos os sistemas</a>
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
  return sistema ? detalhe(sistema) : inicio()
}
