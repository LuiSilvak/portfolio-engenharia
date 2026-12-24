// Galeria de mapas: busca, filtro por tema, páginas, visor e aviso por e-mail com dois modos de leitura.
// Serve às duas coleções. A página escolhe a sua em <body data-colecao="...">.
import { iniciarMenu } from './comum.js?v=1';

// Partes: em cada coleção todas as folhas têm o mesmo leiaute. Medidas na escala 1600 × 1131: x, y, largura, altura.
const COLECOES = {
    mapas: {
        dados: './mapas-dados.js?v=25', pasta: 'mapas', nome: 'Mapas de Engenharia Mecânica', mapa: 'Mapa',
        partes: [
            ['Desenho', 34, 127, 1110, 616],
            ['Fórmulas', 1160, 120, 425, 632],
            ['Variáveis', 24, 755, 384, 330],
            ['Como resolver', 414, 755, 386, 330],
            ['Exemplo', 803, 755, 392, 330],
            ['Erros comuns', 1198, 755, 384, 330]
        ]
    },
    projetos: {
        dados: './projetos-mecanicos-dados.js?v=1', pasta: 'projetos-mecanicos', nome: 'Mapas de Projetos Mecânicos', mapa: 'Projetos Mecânicos, mapa',
        partes: [
            ['Desenho', 26, 106, 1180, 534],
            ['Fórmulas', 1212, 106, 364, 538],
            ['Aplicação e variáveis', 22, 652, 342, 440],
            ['Procedimento', 374, 652, 290, 440],
            ['Exemplo', 674, 652, 498, 440],
            ['Critérios e erros', 1183, 652, 394, 440]
        ]
    }
};
const COLECAO = COLECOES[document.body.dataset.colecao] || COLECOES.mapas;
const { MAPAS } = await import(COLECAO.dados);

iniciarMenu();
document.getElementById('ano').textContent = new Date().getFullYear();

{
    const $ = (id) => document.getElementById(id);
    const lista = $('lista'), busca = $('busca'), tema = $('tema'), visor = $('visor'), area = $('area');
    const estreito = matchMedia('(max-width: 620px)');

    const simples = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const el = (tag, classe, texto) => {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto) e.textContent = texto;
        return e;
    };
    const imagem = (m) => `assets/img/${COLECAO.pasta}/${m.num}.webp`;

    const POR_PAGINA = 24; // fecha linhas inteiras com 2, 3 ou 4 colunas
    let visiveis = MAPAS, pagina = 1, atual = null, modo = 'folha', nivel = 1;

    // ---------- Lista e filtros ----------
    for (const t of [...new Set(MAPAS.map((m) => m.tema))]) tema.append(new Option(t, t));
    for (const m of MAPAS) m.texto = simples([m.num, m.titulo, m.tema, m.resumo, m.ref].join(' '));

    function cartao(m) {
        const li = el('li'), b = el('button', 'mapa'), corpo = el('span', 'mapa-corpo');
        b.type = 'button';
        b.style.setProperty('--cor', m.cor);
        const img = el('img');
        Object.assign(img, { alt: '', loading: 'lazy', width: 640, height: 355, src: `assets/img/${COLECAO.pasta}/${m.num}-mini.webp` });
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
        $('vazio').hidden = visiveis.length > 0;
        mostrar(1);
    }

    // ---------- Páginas ----------
    const total = () => Math.max(1, Math.ceil(visiveis.length / POR_PAGINA));

    function endereco(n) {
        const p = new URLSearchParams();
        if (busca.value.trim()) p.set('busca', busca.value.trim());
        if (tema.value) p.set('tema', tema.value);
        if (n > 1) p.set('pagina', n);
        return location.pathname + (String(p) && `?${p}`);
    }

    function mostrar(n) {
        pagina = Math.min(total(), Math.max(1, n));
        const i = (pagina - 1) * POR_PAGINA, folha = visiveis.slice(i, i + POR_PAGINA);
        lista.replaceChildren(...folha.map(cartao));
        $('contagem').textContent = folha.length ? `${i + 1} a ${i + folha.length} de ${visiveis.length} mapas` : '0 mapas';
        numerar();
    }

    // Links de verdade: dá para abrir uma página em outra aba.
    function numerar() {
        const t = total(), nav = $('paginas');
        const link = (n, texto, classe, nome) => {
            const a = el(n < 1 || n > t ? 'span' : 'a', classe, texto);
            if (a.tagName === 'A') { a.href = endereco(n); a.dataset.pagina = n; } else a.setAttribute('aria-hidden', 'true');
            if (nome) a.setAttribute('aria-label', nome);
            return a;
        };
        const itens = [link(pagina - 1, '←', 'pagina seta', 'Página anterior')];
        let ultima = 0;
        for (let n = 1; n <= t; n++) {
            if (n !== 1 && n !== t && Math.abs(n - pagina) > 1) continue;
            if (n - ultima > 1) itens.push(el('span', 'pagina-salto', '…'));
            const a = link(n, String(n), n === 1 || n === t || n === pagina ? 'pagina' : 'pagina vizinha', `Página ${n}`);
            if (n === pagina) a.setAttribute('aria-current', 'page');
            itens.push(a);
            ultima = n;
        }
        itens.push(link(pagina + 1, '→', 'pagina seta', 'Próxima página'));
        nav.replaceChildren(...itens);
        nav.hidden = t < 2;
    }

    function irPara(n) {
        mostrar(n);
        history.pushState(null, '', endereco(pagina));
        $('filtros').scrollIntoView({ behavior: 'instant' });
        lista.focus({ preventScroll: true });
    }

    function lerEndereco() {
        const p = new URLSearchParams(location.search);
        busca.value = p.get('busca') || '';
        tema.value = p.get('tema') || '';
        if (tema.selectedIndex < 0) tema.value = '';
        filtrar();
        mostrar(parseInt(p.get('pagina'), 10) || 1);
    }

    // Ao fechar o visor, a galeria fica na página do último mapa visto.
    function voltarAoMapa() {
        const i = visiveis.indexOf(atual);
        if (i >= 0 && Math.floor(i / POR_PAGINA) + 1 !== pagina) mostrar(Math.floor(i / POR_PAGINA) + 1);
        history.replaceState(null, '', endereco(pagina));
        if (i >= 0) lista.children[i % POR_PAGINA].firstChild.focus();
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
        $('pdf').href = `assets/pdf/${COLECAO.pasta}/${m.num}.pdf`;
        $('pdf').download = `${COLECAO.mapa} ${m.num} - ${m.titulo}.pdf`;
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
            for (const [i, [nome, x, y, l, max]] of COLECAO.partes.entries()) {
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

    const refiltrar = () => { filtrar(); history.replaceState(null, '', endereco(1)); };
    busca.addEventListener('input', refiltrar);
    tema.addEventListener('change', refiltrar);
    $('paginas').addEventListener('click', (e) => {
        const a = e.target.closest('a');
        if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        irPara(Number(a.dataset.pagina));
    });
    addEventListener('popstate', lerEndereco);
    $('filtros').addEventListener('submit', (e) => e.preventDefault());
    $('limpar').addEventListener('click', () => { busca.value = ''; tema.value = ''; refiltrar(); busca.focus(); });
    $('fechar').addEventListener('click', () => visor.close());
    $('anterior').addEventListener('click', () => passar(-1));
    $('proximo').addEventListener('click', () => passar(1));
    $('mais').addEventListener('click', () => zoom(0.5));
    $('menos').addEventListener('click', () => zoom(-0.5));
    for (const b of visor.querySelectorAll('[data-modo]')) b.addEventListener('click', () => { modo = b.dataset.modo; nivel = 1; desenhar(); });
    visor.addEventListener('close', voltarAoMapa);
    visor.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && nivel === 1) passar(1);
        if (e.key === 'ArrowLeft' && nivel === 1) passar(-1);
        if (e.key === '+' && modo === 'folha') zoom(0.5);
        if (e.key === '-' && modo === 'folha') zoom(-0.5);
    });
    addEventListener('resize', ajustar);

    // ---------- Aviso por e-mail ----------
    // O site não envia nada: monta a mensagem e abre no e-mail de quem escreve.
    const EMAIL = 'tec.eng.python@gmail.com';
    const aviso = $('aviso');
    let sobre = null;

    function avisar(m) {
        if (sobre !== m) $('aviso-texto').value = '';
        sobre = m;
        $('aviso-mapa').textContent = m ? `${COLECAO.mapa} ${m.num} · ${m.titulo}` : 'Sobre os mapas em geral';
        $('aviso-estado').textContent = '';
        aviso.showModal();
        $('aviso-texto').focus();
    }

    $('avisar').addEventListener('click', () => avisar(atual));
    $('colaborar').addEventListener('click', () => avisar(null));
    $('aviso-fechar').addEventListener('click', () => aviso.close());
    $('aviso-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = sobre ? `${COLECAO.mapa} ${sobre.num}: ${sobre.titulo}` : COLECAO.nome;
        const assunto = `[${$('aviso-tipo').value}] ${nome}`;
        const linhas = [$('aviso-texto').value.trim()];
        if (sobre) linhas.push('', `Mapa: ${location.origin}${location.pathname}#mapa-${sobre.num}`);
        const corpo = linhas.join('\r\n'), c = encodeURIComponent, como = e.submitter?.value;
        if (como === 'copiar') {
            try {
                await navigator.clipboard.writeText(`Para: ${EMAIL}\r\nAssunto: ${assunto}\r\n\r\n${corpo}`);
                $('aviso-estado').textContent = 'Mensagem copiada. Cole no seu e-mail.';
            } catch {
                $('aviso-estado').textContent = `Não deu para copiar. Escreva para ${EMAIL}.`;
            }
            return;
        }
        if (como === 'gmail') open(`https://mail.google.com/mail/?view=cm&fs=1&to=${c(EMAIL)}&su=${c(assunto)}&body=${c(corpo)}`, '_blank', 'noopener');
        else location.href = `mailto:${EMAIL}?subject=${c(assunto)}&body=${c(corpo)}`;
        $('aviso-estado').textContent = 'Não abriu? Use Copiar mensagem e cole no seu e-mail.';
    });

    lerEndereco();
    const pedido = MAPAS.find((m) => location.hash === `#mapa-${m.num}`);
    if (pedido) abrir(pedido);
}
