import { pessoa, sistemas, type Sistema } from './dados.ts'

const bloco = ({ id, nome, marca, resumo, site, codigo, acesso, telas, vantagens }: Sistema) => `
<section class="app ${id}" id="${id}" aria-labelledby="nome-${id}"><div class="largura">
  <div class="topo"><h2 id="nome-${id}">${marca}</h2><p>${resumo}</p></div>
  <div class="abas" role="group" aria-label="Telas do ${nome}" hidden>
    ${telas.map((t, i) => `<button type="button" data-tela="${id}-${t.id}" data-descricao="${t.descricao}" aria-pressed="${i === 0}">${t.nome}</button>`).join('')}
  </div>
  <div class="telas">
    <img class="computador" src="/telas/${id}-${telas[0].id}-computador.webp" width="2160" height="1350" alt="${telas[0].descricao}">
    <img class="celular" src="/telas/${id}-${telas[0].id}-celular.webp" width="780" height="1688" alt="${telas[0].descricao}, no celular">
  </div>
  <ul>${vantagens.map(v => `<li><h3>${v.titulo}</h3>${v.texto}</li>`).join('')}</ul>
  <div class="acoes"><a class="botao" href="${site}" target="_blank" rel="noreferrer">Abrir o ${nome}</a><a href="${codigo}" target="_blank" rel="noreferrer">Ver o código</a><small>${acesso} Telas com dados de exemplo.</small></div>
</div></section>`

export const pagina = () => `
<header class="largura"><b>${pessoa.nome}</b><nav aria-label="Principal">${sistemas.map(s => `<a href="#${s.id}">${s.nome}</a>`).join('')}<a href="#contato">Contato</a></nav></header>
<main>
<div class="largura intro"><h1>${pessoa.titulo}</h1><p>${pessoa.apoio}</p></div>
${sistemas.map(bloco).join('')}
</main>
<footer class="largura contato" id="contato"><h2>${pessoa.convite}</h2><div class="acoes"><a class="botao" href="mailto:${pessoa.email}">${pessoa.email}</a><a href="${pessoa.github}" target="_blank" rel="noreferrer">GitHub</a></div></footer>`
