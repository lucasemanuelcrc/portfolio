import { pessoa, sistemas, type Sistema } from './dados.ts'

// o Dock é uma ilha de computador; os outros mostram a tela do celular
const imagem = (id: Sistema['id'], tela: string) => `/telas/${id}-${tela}${id === 'dock' ? '' : '-celular'}.webp`

const cartao = ({ id, nome, marca, resumo, nota, site, botao, telas }: Sistema) => `
<article class="${id}" id="${id}" aria-labelledby="nome-${id}">
  <h2 id="nome-${id}">${marca}</h2>
  <p>${resumo}<small>${nota}</small></p>
  <div class="acoes"><a class="botao" href="${site}" target="_blank" rel="noreferrer">${botao ?? `Abrir o ${nome}`}</a></div>
  <div class="abas" role="group" aria-label="Telas do ${nome}" hidden>
    ${telas.map((t, i) => `<button type="button" data-img="${imagem(id, t.id)}" data-descricao="${t.descricao}" aria-pressed="${i === 0}">${t.nome}</button>`).join('')}
  </div>
  <div class="foto"><img src="${imagem(id, telas[0].id)}" alt="${telas[0].descricao}"></div>
</article>`

export const pagina = () => `
<header class="largura"><b>${pessoa.nome}</b><a href="#contato">Contato</a></header>
<main class="largura">
<div class="intro"><h1>${pessoa.titulo}</h1><p>${pessoa.apoio}</p></div>
<div class="grade">${sistemas.map(cartao).join('')}</div>
</main>
<footer class="largura" id="contato"><h2>${pessoa.convite}</h2><div><p><a href="mailto:${pessoa.email}">E-mail</a><a href="${pessoa.github}" target="_blank" rel="noreferrer">GitHub</a></p><small>Telas com dados de exemplo.</small></div></footer>`
