import { projetos } from './projetos.js?v=2';
import { escapar, barraFases, rotuloStatus, iniciarMenu } from './comum.js?v=1';

// Projetos de cada área: um cartão por projeto, com link para a página dele
document.querySelectorAll('.projetos-grid[data-area]').forEach((grade) => {
    const lista = projetos.filter((p) => p.area === grade.dataset.area);
    if (!lista.length) {
        grade.innerHTML = `<p class="projeto-vazio"><i class="fas fa-pen-ruler" aria-hidden="true"></i>Projetos desta área em preparação.</p>`;
        return;
    }
    grade.innerHTML = lista.map((p) => {
        const pagina = `projeto.html?id=${encodeURIComponent(p.id)}`;
        return `
        <article class="projeto">
            ${p.imagem ? `<img src="${escapar(p.imagem)}" alt="" loading="lazy">` : ''}
            <div class="projeto-corpo">
                <span class="status status-${p.status === 'concluido' ? 'concluido' : 'andamento'}">${escapar(rotuloStatus(p))}</span>
                <h3><a href="${pagina}">${escapar(p.titulo)}</a></h3>
                <p>${escapar(p.descricao)}</p>
                ${barraFases(p)}
                <ul class="chips">${(p.ferramentas || []).map((f) => `<li>${escapar(f)}</li>`).join('')}</ul>
                <div class="projeto-links"><a href="${pagina}">Ver projeto fase a fase <i class="fas fa-arrow-right" aria-hidden="true"></i></a></div>
            </div>
        </article>`;
    }).join('');
});

iniciarMenu();
const menu = document.getElementById('nav-links');

// Destaca no menu a seção visível
const links = [...menu.querySelectorAll('a[href^="#"]')];
const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const grupos = { modelagem: 'areas', simulacao: 'areas', eletromecanica: 'areas', industria: 'areas' };
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = grupos[entrada.target.id] || entrada.target.id;
        links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${id}`));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => observador.observe(s));
document.querySelectorAll('.secao-area').forEach((s) => observador.observe(s));

document.getElementById('ano').textContent = new Date().getFullYear();
