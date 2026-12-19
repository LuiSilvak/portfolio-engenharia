import { projetos } from './projetos.js?v=2';
import { FASES, AREAS, escapar, estadoFase, rotuloStatus, barraFases, iniciarMenu } from './comum.js?v=1';

const principal = document.getElementById('conteudo');
const id = new URLSearchParams(location.search).get('id');
const projeto = projetos.find((p) => p.id === id);

iniciarMenu();
document.getElementById('ano').textContent = new Date().getFullYear();

if (!projeto) {
    principal.innerHTML = `
        <section class="container proj-vazio">
            <a class="voltar" href="index.html#areas"><i class="fas fa-arrow-left" aria-hidden="true"></i> Voltar ao portfólio</a>
            <h1>Projeto não encontrado</h1>
            <p>O endereço pode estar incompleto. Os projetos publicados estão nas áreas do portfólio.</p>
        </section>`;
} else {
    document.title = `${projeto.titulo} | Luís Silva · Engenharia Mecânica`;
    const descricao = document.querySelector('meta[name="description"]');
    if (descricao) descricao.setAttribute('content', projeto.descricao);
    principal.innerHTML = topo(projeto) + FASES.map((f, n) => secaoFase(projeto, f, n)).join('') + nota();
}

function lista(itens) {
    return (itens || []).map((t) => `<li>${escapar(t)}</li>`).join('');
}

function topo(p) {
    const area = AREAS[p.area] || '';
    const ultima = `Fase ${p.faseAtual}, ${FASES[p.faseAtual].nome}`;
    return `
        <section class="proj-topo">
            <div class="container">
                <a class="voltar" href="index.html#${escapar(p.area)}"><i class="fas fa-arrow-left" aria-hidden="true"></i> ${escapar(area || 'Voltar ao portfólio')}</a>
                <p class="rotulo">Projeto de estudo</p>
                <h1>${escapar(p.titulo)}</h1>
                <p class="proj-desc">${escapar(p.descricao)}</p>
                <span class="status status-${p.status === 'concluido' ? 'concluido' : 'andamento'}">${escapar(rotuloStatus(p))}</span>
                <dl class="carimbo-dados">
                    <div><dt>Área</dt><dd>${escapar(area)}</dd></div>
                    <div><dt>${p.status === 'concluido' ? 'Última fase' : 'Fase atual'}</dt><dd>${escapar(ultima)}</dd></div>
                    <div><dt>Ferramentas</dt><dd>${escapar((p.ferramentas || []).join(' · ') || '—')}</dd></div>
                    <div><dt>Tipo</dt><dd>Projeto de estudo, sem ART</dd></div>
                </dl>
                ${(p.ramificacoes || []).length ? `<p class="ramos"><span>Ramificações do guia</span> ${escapar(p.ramificacoes.join(' · '))}</p>` : ''}
                ${(p.links || []).length ? `<div class="hero-botoes" style="margin-top:1.4rem">${p.links.map((l) =>
                    `<a class="btn" href="${escapar(l.url)}" target="_blank" rel="noopener">${escapar(l.texto)} <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`).join('')}</div>` : ''}
                <div class="proj-fases-nav">
                    <p>Fases do projeto · clique para ir direto</p>
                    ${barraFases(p, { nomes: true })}
                </div>
            </div>
        </section>`;
}

function secaoFase(p, f, n) {
    const estado = estadoFase(p, n);
    const dados = (p.fases || {})[n];
    const selo = { feita: 'Concluída', atual: 'Em andamento', pendente: 'Ainda não iniciada' }[estado];
    return `
        <section class="fase-secao ${estado === 'pendente' ? 'pendente' : ''}" id="fase-${n}">
            <div class="container">
                <div class="fase-cabeca">
                    <span class="area-num grande">${n}</span>
                    <div>
                        <p class="rotulo">Fase ${n} · ${selo}</p>
                        <h2>${escapar(f.nome)}</h2>
                        <p class="fase-pergunta">${escapar(f.pergunta)}</p>
                        <p class="fase-meta"><span><span class="fase-entrega-tag">Entrega</span>${escapar(f.entrega)}</span></p>
                    </div>
                </div>
                <div class="fase-corpo">${dados ? conteudo(dados) : vazio(estado)}</div>
            </div>
        </section>`;
}

function vazio(estado) {
    const texto = estado === 'pendente'
        ? 'Esta fase ainda não começou.'
        : 'O registro desta fase está sendo escrito.';
    return `<p class="fase-vazia"><i class="fas fa-pen-ruler" aria-hidden="true"></i>${texto}</p>`;
}

function conteudo(d) {
    const partes = [];
    (d.paragrafos || []).forEach((t) => partes.push(`<p>${escapar(t)}</p>`));
    if ((d.itens || []).length) partes.push(`<ul>${lista(d.itens)}</ul>`);
    if (d.tabela) {
        const cab = d.tabela.colunas.map((c) => `<th scope="col">${escapar(c)}</th>`).join('');
        const linhas = d.tabela.linhas.map((l) => `<tr>${l.map((c) => `<td>${escapar(c)}</td>`).join('')}</tr>`).join('');
        partes.push(`<div class="tabela-rolagem"><table><thead><tr>${cab}</tr></thead><tbody>${linhas}</tbody></table></div>`);
    }
    (d.imagens || []).forEach((img) => partes.push(`
        <figure><img src="${escapar(img.src)}" alt="${escapar(img.legenda || '')}" loading="lazy">
        ${img.legenda ? `<figcaption>${escapar(img.legenda)}</figcaption>` : ''}</figure>`));
    if ((d.arquivos || []).length) {
        partes.push(`<ul class="fase-arquivos">${d.arquivos.map((a) =>
            `<li><a class="btn" href="${escapar(a.url)}" target="_blank" rel="noopener"><i class="fas fa-file-lines" aria-hidden="true"></i> ${escapar(a.texto)}</a></li>`).join('')}</ul>`);
    }
    return partes.join('');
}

function nota() {
    return `
        <section class="secao">
            <div class="container">
                <p class="metodo-nota"><i class="fas fa-circle-info" aria-hidden="true"></i> Este é um <strong>projeto de estudo</strong>: vai até a fase 5, com protótipo virtual. Fabricação, entrega e pós-projeto (fases 6 a 8) dependem de um produto real, e não há ART. <a href="index.html#metodo">Como eu trabalho</a>.</p>
            </div>
        </section>`;
}
