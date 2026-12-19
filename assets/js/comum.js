// Partes usadas pela página inicial e pela página de projeto.

// Fases que os projetos de estudo cobrem (as mesmas da seção "Como eu trabalho").
export const FASES = [
    { nome: 'Planejamento', pergunta: 'Vale a pena fazer?', entrega: 'Termo de abertura e escopo' },
    { nome: 'Projeto informacional', pergunta: 'O que o produto precisa fazer, em números?', entrega: 'Especificações-meta' },
    { nome: 'Projeto conceitual', pergunta: 'Qual princípio de solução usar?', entrega: 'Matriz de decisão e concepção escolhida' },
    { nome: 'Projeto preliminar', pergunta: 'Como fica a arquitetura do produto?', entrega: 'Leiaute, pré-dimensionamento e DFMEA' },
    { nome: 'Projeto detalhado', pergunta: 'Como é cada peça, exatamente?', entrega: 'Desenhos de fabricação, lista de materiais e memorial de cálculo' },
    { nome: 'Protótipo e testes', pergunta: 'Funciona como previsto?', entrega: 'Protótipo virtual: simulação conferida com o cálculo' }
];

export const AREAS = {
    modelagem: 'Modelagem 3D e desenho técnico',
    simulacao: 'Simulação e cálculo',
    eletromecanica: 'Eletromecânica e manutenção',
    industria: 'Indústria 4.0'
};

export function escapar(texto) {
    return String(texto)
        .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

// Situação de uma fase: "feita", "atual" ou "pendente".
export function estadoFase(projeto, n) {
    if (n < projeto.faseAtual) return 'feita';
    if (n === projeto.faseAtual) return projeto.status === 'concluido' ? 'feita' : 'atual';
    return 'pendente';
}

export function rotuloStatus(projeto) {
    return projeto.status === 'concluido'
        ? 'Concluído'
        : `Em andamento · fase ${projeto.faseAtual}`;
}

const TEXTO_ESTADO = { feita: 'concluída', atual: 'em andamento', pendente: 'pendente' };

// Barra com as fases 0 a 5. Com "nomes", mostra o nome de cada fase e vira navegação.
export function barraFases(projeto, { nomes = false } = {}) {
    const itens = FASES.map((f, n) => {
        const estado = estadoFase(projeto, n);
        const titulo = `Fase ${n}, ${f.nome}: ${TEXTO_ESTADO[estado]}`;
        const miolo = `<span class="bf-num">${n}</span>${nomes ? `<span class="bf-nome">${escapar(f.nome)}</span>` : ''}`;
        return nomes
            ? `<li class="bf-${estado}"><a href="#fase-${n}" title="${titulo}">${miolo}</a></li>`
            : `<li class="bf-${estado}" title="${titulo}">${miolo}</li>`;
    }).join('');
    return `<ol class="barra-fases${nomes ? ' com-nomes' : ''}" aria-label="Fases do projeto">${itens}</ol>`;
}

export function iniciarMenu() {
    const botao = document.querySelector('.nav-toggle');
    const menu = document.getElementById('nav-links');
    if (!botao || !menu) return;
    botao.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        botao.setAttribute('aria-expanded', String(aberto));
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    menu.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
            menu.classList.remove('aberto');
            botao.setAttribute('aria-expanded', 'false');
        }
    });
}
