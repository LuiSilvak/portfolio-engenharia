// Galeria de mapas: busca, filtro por tema e visor com dois modos de leitura.
import { MAPAS } from './mapas-dados.js?v=11';
import { iniciarMenu } from './comum.js?v=1';

iniciarMenu();
document.getElementById('ano').textContent = new Date().getFullYear();

{
    const $ = (id) => document.getElementById(id);
    const lista = $('lista'), busca = $('busca'), tema = $('tema'), visor = $('visor'), area = $('area');
    const estreito = matchMedia('(max-width: 620px)');

    // Todas as folhas têm o mesmo leiaute. Medidas na escala 1600 × 1131: x, y, largura, altura.
    const PARTES = [
        ['Desenho', 34, 127, 1110, 616],
        ['Fórmulas', 1160, 120, 425, 632],
        ['Variáveis', 24, 755, 384, 330],
        ['Como resolver', 414, 755, 386, 330],
        ['Exemplo', 803, 755, 392, 330],
        ['Erros comuns', 1198, 755, 384, 330]
    ];

    const simples = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const el = (tag, classe, texto) => {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto) e.textContent = texto;
        return e;
    };
    const imagem = (m) => `assets/img/mapas/${m.num}.webp`;

    let visiveis = MAPAS, atual = null, modo = 'folha', nivel = 1;

    // ---------- Lista e filtros ----------
    for (const t of [...new Set(MAPAS.map((m) => m.tema))]) tema.append(new Option(t, t));
    for (const m of MAPAS) m.texto = simples([m.num, m.titulo, m.tema, m.resumo, m.ref].join(' '));

    function cartao(m) {
        const li = el('li'), b = el('button', 'mapa'), corpo = el('span', 'mapa-corpo');
        b.type = 'button';
        b.style.setProperty('--cor', m.cor);
        const img = el('img');
        Object.assign(img, { alt: '', loading: 'lazy', width: 640, height: 355, src: `assets/img/mapas/${m.num}-mini.webp` });
        const faixa = el('span', 'mapa-faixa');
        faixa.append(el('span', 'mapa-num', m.num), el('span', 'mapa-tema', m.tema));
        corpo.append(el('span', 'mapa-titulo', m.titulo), el('span', 'mapa-resumo', m.resumo));
        b.append(faixa, img, corpo);
        b.addEventListener('click', () => abrir(m));
        li.append(b);
        return li;
    }

    function filtrar() {
        const termos = simples(busca.value).split(/\s+/).filter(Boolean);
        visiveis = MAPAS.filter((m) => (!tema.value || m.tema === tema.value) && termos.every((t) => m.texto.includes(t)));
        lista.replaceChildren(...visiveis.map(cartao));
        $('vazio').hidden = visiveis.length > 0;
        $('contagem').textContent = `${visiveis.length} de ${MAPAS.length} mapas`;
    }

    // ---------- Visor ----------
    function abrir(m) {
        if (!visor.open) {
            modo = estreito.matches ? 'partes' : 'folha';
            visor.showModal();
        }
        atual = m;
        nivel = 1;
        visor.style.setProperty('--cor', m.cor);
        $('visor-num').textContent = m.num;
        $('visor-tema').textContent = m.tema;
        $('visor-titulo').textContent = m.titulo;
        $('pdf').href = `assets/pdf/mapas/${m.num}.pdf`;
        $('pdf').download = `Mapa ${m.num} - ${m.titulo}.pdf`;
        const i = visiveis.indexOf(m);
        $('anterior').disabled = i <= 0;
        $('proximo').disabled = i < 0 || i >= visiveis.length - 1;
        history.replaceState(null, '', `#mapa-${m.num}`);
        desenhar();
    }

    function passar(d) {
        const m = visiveis[visiveis.indexOf(atual) + d];
        if (m) abrir(m);
    }

    function desenhar() {
        for (const b of visor.querySelectorAll('[data-modo]')) b.setAttribute('aria-pressed', String(b.dataset.modo === modo));
        $('zoom').hidden = modo !== 'folha';
        area.className = `visor-area modo-${modo}`;
        area.scrollTo(0, 0);
        if (modo === 'folha') {
            const img = el('img');
            Object.assign(img, { src: imagem(atual), alt: `${atual.titulo}. ${atual.resumo}`, width: 2000, height: 1414, draggable: false });
            area.replaceChildren(img);
            ajustar();
        } else {
            const caixa = el('div', 'partes');
            for (const [i, [nome, x, y, l, max]] of PARTES.entries()) {
                const a = i < 2 ? max : atual.alturas[i - 2]; // sem o espaço vazio do fim
                const parte = el('section', 'parte' + (nome === 'Desenho' ? ' desenho' : '')), rola = el('div', 'parte-rola'), r = el('div', 'recorte'), img = el('img');
                parte.setAttribute('aria-label', nome);
                for (const [k, v] of Object.entries({ x, y, l, a })) r.style.setProperty(`--${k}`, v);
                Object.assign(img, { src: imagem(atual), alt: `${nome}: ${atual.titulo}` });
                r.append(img);
                rola.append(r);
                parte.append(rola);
                if (nome === 'Desenho') parte.append(el('p', 'parte-dica', 'Arraste o desenho para o lado.'));
                caixa.append(parte);
            }
            caixa.append(el('p', 'parte-ref', `Para aprofundar: ${atual.ref}`));
            area.replaceChildren(caixa);
        }
    }

    // 100% = folha inteira cabendo na tela.
    function ajustar() {
        const img = area.querySelector('img');
        if (modo !== 'folha' || !img) return;
        const s = getComputedStyle(area), folga = parseFloat(s.paddingLeft) * 2;
        const base = Math.min(area.offsetWidth - folga, (area.offsetHeight - folga) * 2000 / 1414);
        const cx = (area.scrollLeft + area.clientWidth / 2) / area.scrollWidth, cy = (area.scrollTop + area.clientHeight / 2) / area.scrollHeight;
        img.style.width = `${Math.floor(base * nivel)}px`;
        area.scrollLeft = cx * area.scrollWidth - area.clientWidth / 2;
        area.scrollTop = cy * area.scrollHeight - area.clientHeight / 2;
        $('nivel').textContent = `${Math.round(nivel * 100)}%`;
        $('menos').disabled = nivel <= 1;
        $('mais').disabled = nivel >= 5;
        area.classList.toggle('arrasta', nivel > 1);
    }
    const zoom = (d) => { nivel = Math.min(5, Math.max(1, nivel + d)); ajustar(); };

    // Arrastar com o mouse; no toque, a rolagem do próprio navegador já resolve.
    let pega = null;
    area.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || modo !== 'folha' || nivel === 1) return;
        pega = { x: e.clientX, y: e.clientY, l: area.scrollLeft, t: area.scrollTop };
        area.setPointerCapture(e.pointerId);
        area.classList.add('arrastando');
    });
    area.addEventListener('pointermove', (e) => {
        if (!pega) return;
        area.scrollLeft = pega.l - (e.clientX - pega.x);
        area.scrollTop = pega.t - (e.clientY - pega.y);
    });
    for (const ev of ['pointerup', 'pointercancel']) area.addEventListener(ev, () => { pega = null; area.classList.remove('arrastando'); });

    // Clique duplo aproxima ou volta; Ctrl + roda do mouse também muda o zoom.
    area.addEventListener('dblclick', () => { if (modo === 'folha') zoom(nivel > 1 ? 1 - nivel : 1); });
    area.addEventListener('wheel', (e) => {
        if (!e.ctrlKey || modo !== 'folha') return;
        e.preventDefault();
        zoom(e.deltaY < 0 ? 0.5 : -0.5);
    }, { passive: false });

    busca.addEventListener('input', filtrar);
    tema.addEventListener('change', filtrar);
    $('filtros').addEventListener('submit', (e) => e.preventDefault());
    $('limpar').addEventListener('click', () => { busca.value = ''; tema.value = ''; filtrar(); busca.focus(); });
    $('fechar').addEventListener('click', () => visor.close());
    $('anterior').addEventListener('click', () => passar(-1));
    $('proximo').addEventListener('click', () => passar(1));
    $('mais').addEventListener('click', () => zoom(0.5));
    $('menos').addEventListener('click', () => zoom(-0.5));
    for (const b of visor.querySelectorAll('[data-modo]')) b.addEventListener('click', () => { modo = b.dataset.modo; nivel = 1; desenhar(); });
    visor.addEventListener('close', () => history.replaceState(null, '', location.pathname + location.search));
    visor.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && nivel === 1) passar(1);
        if (e.key === 'ArrowLeft' && nivel === 1) passar(-1);
        if (e.key === '+' && modo === 'folha') zoom(0.5);
        if (e.key === '-' && modo === 'folha') zoom(-0.5);
    });
    addEventListener('resize', ajustar);

    filtrar();
    const pedido = MAPAS.find((m) => location.hash === `#mapa-${m.num}`);
    if (pedido) abrir(pedido);
}
