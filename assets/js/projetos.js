// Projetos de engenharia publicados no portfólio.
// Cada projeto aparece como cartão na sua área (data-area no index.html)
// e ganha uma página própria em projeto.html?id=<id>, organizada pelas fases 0 a 5.
//
// Formato de um projeto:
// {
//   id: "morsa-de-bancada",              // só letras minúsculas, números e hífens; vira o endereço da página
//   area: "modelagem",                   // "modelagem", "simulacao", "eletromecanica" ou "industria"
//   titulo: "Nome do projeto",
//   descricao: "O problema e o que o projeto entrega, em duas ou três frases.",
//   status: "andamento",                 // "andamento" ou "concluido"
//   faseAtual: 2,                        // em andamento: a fase em que o projeto está; concluído: a última fase entregue
//   imagem: "assets/img/projetos/arquivo.jpg",   // opcional
//   ferramentas: ["FreeCAD", "Python"],
//   ramificacoes: ["Desenho técnico", "Elementos de máquinas"],   // ramificações do guia que o projeto usa
//   links: [{ texto: "Repositório", url: "https://..." }],       // opcional
//   fases: {
//     // Só as fases já trabalhadas. Todos os campos de cada fase são opcionais.
//     0: {
//       paragrafos: ["Texto corrido da fase."],
//       itens: ["Uma decisão ou entrega por linha."],
//       tabela: { colunas: ["Requisito", "Meta"], linhas: [["Força de aperto", "≥ 6 kN"]] },
//       imagens: [{ src: "assets/img/projetos/arquivo.png", legenda: "O que a imagem mostra" }],
//       arquivos: [{ texto: "Memorial de cálculo (PDF)", url: "assets/docs/arquivo.pdf" }]
//     }
//   }
// }
export const projetos = [
    {
        id: 'morsa-de-bancada',
        area: 'modelagem',
        titulo: 'Morsa de bancada',
        descricao: 'Morsa de 100 mm para oficina, com fuso trapezoidal autotravante, guia em eixos retificados e corpo de aço soldado, pensada para ser fabricada com torno, fresadora e solda.',
        status: 'andamento',
        faseAtual: 3,
        ferramentas: ['FreeCAD'],
        ramificacoes: ['Elementos de máquinas', 'Resistência dos materiais', 'Materiais', 'Fabricação', 'Desenho técnico', 'CAD/CAE'],
        fases: {
            0: {
                paragrafos: [
                    'Primeiro projeto de uma série de projetos de estudo de pequeno, médio e grande porte. A morsa foi escolhida por ser pequena e ainda assim reunir o dia a dia do projetista: fuso, guia, ajustes, tolerâncias e itens comerciais.'
                ],
                itens: [
                    'Objetivo: projetar uma morsa de bancada que possa ser fabricada de verdade, com cada decisão justificada.',
                    'Escopo: modelo 3D, montagem, desenhos de fabricação, memorial de cálculo e análise por elementos finitos.',
                    'Ferramenta: todo o ciclo no FreeCAD (Part Design, Spreadsheet, Assembly, TechDraw e FEM).',
                    'Fora do escopo por enquanto: corpo fundido, que fica como versão "evolução".'
                ]
            },
            1: {
                paragrafos: ['Os requisitos que o projeto precisa atender:'],
                tabela: {
                    colunas: ['Requisito', 'Meta'],
                    linhas: [
                        ['Largura dos mordentes', '100 mm'],
                        ['Abertura máxima', '100 mm'],
                        ['Força de aperto', 'Cerca de 7 kN, com uma pessoa apertando normalmente'],
                        ['Uso', 'Bancada de oficina: limar, serrar e furar à mão'],
                        ['Fixação na bancada', '2 parafusos M10 passantes'],
                        ['Fabricação', 'Oficina comum: torno, fresadora, furadeira e solda']
                    ]
                }
            },
            2: {
                paragrafos: ['As três escolhas de princípio de solução, cada uma com a alternativa descartada:'],
                tabela: {
                    colunas: ['Função', 'Escolha', 'Alternativa', 'Por quê'],
                    linhas: [
                        ['Gerar a força de aperto', 'Fuso de rosca trapezoidal Tr16x4 com porca de bronze', '—', 'A rosca trapezoidal aguenta carga axial e, com este passo, é autotravante: a morsa não afrouxa com a vibração da lima.'],
                        ['Corpo', 'Aço SAE 1020 usinado e soldado, a partir de barra chata', 'Ferro fundido FC-250, como nas morsas comerciais', 'Qualquer oficina fabrica, sem modelo de fundição, ângulos de saída nem sobremetal. O fundido fica para uma versão futura.'],
                        ['Guiar o mordente móvel', 'Dois eixos retificados Ø20 h6 (item comercial)', 'Guia prismática usinada no corpo', 'O eixo já vem h6 de fábrica: basta usinar os furos em H7 para ter um ajuste deslizante H7/h6, sem retificar nada na oficina.']
                    ]
                }
            },
            3: {
                paragrafos: [
                    'Arquitetura: o corpo é formado por três peças de barra chata soldadas (chapa de base com abas para os parafusos, bloco do mordente fixo e placa frontal, que segura a porca). Os dois eixos-guia atravessam o bloco fixo e a placa frontal, e o mordente móvel desliza neles.'
                ],
                tabela: {
                    colunas: ['Peça', 'Medidas principais'],
                    linhas: [
                        ['Chapa de base', '220 × 160 × 12 mm'],
                        ['Bloco fixo', '120 × 30 × 70 mm'],
                        ['Mordente móvel', '120 × 40 × 70 mm (espessura de 2× o diâmetro do eixo, para não emperrar)'],
                        ['Placa frontal', '120 × 25 × 70 mm'],
                        ['Eixos-guia', 'Ø20 h6 × 200 mm, a ±40 mm do centro'],
                        ['Mordentes postiços', '100 × 25 × 10 mm'],
                        ['Fuso', 'Pivô Ø12 f7 · colar Ø24 · rosca Tr16x4 de 150 mm · ponta Ø14 h9'],
                        ['Porca do fuso', 'Bronze, 32 mm de comprimento (8 filetes)']
                    ]
                },
                itens: [
                    'Força de aperto: com 150 N num manípulo de 150 mm (22,5 N·m), descontado o atrito na rosca e no colar, a força chega a cerca de 6,9 kN.',
                    'Autotravamento: o ângulo de hélice (5,2°) é menor que o ângulo de atrito da rosca (8,8°), então o fuso não volta sozinho.',
                    'Resistência do fuso: tensão equivalente de von Mises de 96 MPa no núcleo, contra cerca de 310 MPa de escoamento do SAE 1045. Fator de segurança de aproximadamente 3,2.',
                    'Porca: com pressão admissível de 10 MPa no bronze, são necessários 8 filetes, ou seja, 32 mm.',
                    'Montagem: a cabeça do manípulo é uma peça separada, presa por pino elástico. Inteiriça, ela e o colar impediriam o fuso de entrar na porca.',
                    'Fabricação: os furos dos eixos-guia são usinados depois da solda, numa única passada, para ficarem alinhados apesar do empeno.',
                    'Falta nesta fase: o leiaute em 3D no FreeCAD, começando pelo fuso, e a análise de falhas (DFMEA).'
                ]
            }
        }
    }
];
