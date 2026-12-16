# Portfólio de Engenharia Mecânica — Luís Silva

Portfólio dedicado à engenharia mecânica e às áreas que derivam dela:

1. **Modelagem 3D e desenho técnico**: SolidWorks, Autodesk Inventor, AutoCAD e FreeCAD
2. **Simulação e cálculo**: elementos finitos (ANSYS), resistência dos materiais, MATLAB e Python
3. **Eletromecânica e manutenção**
4. **Indústria 4.0**: sensores, automação e dados de chão de fábrica

**Site:** https://luisilvak.github.io/portfolio-engenharia/
**Portfólio de dados e tecnologia:** https://luisilvak.github.io/portfolio_luis-silva/

## Como adicionar um projeto

Os projetos ficam em `assets/js/projetos.js`. Cada projeto indica a área em que aparece (`modelagem`, `simulacao`, `eletromecanica` ou `industria`). As imagens vão em `assets/img/projetos/`.

```js
{
  area: "modelagem",
  titulo: "Nome do projeto",
  descricao: "O problema, o que foi feito e o resultado.",
  imagem: "assets/img/projetos/arquivo.jpg",
  ferramentas: ["SolidWorks", "Desenho técnico"],
  links: [{ texto: "Ver projeto", url: "https://..." }]
}
```

## Tecnologias

HTML, CSS e JavaScript, sem frameworks. Publicado com GitHub Pages.
