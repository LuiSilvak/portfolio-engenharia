// Um registro por mapa de Projetos Mecânicos. Imagens em assets/img/projetos-mecanicos/, PDF em assets/pdf/projetos-mecanicos/. alturas: Variáveis, Como resolver, Exemplo, Critérios e erros.
export const MAPAS = [
    {
        "num": "001",
        "titulo": "Etapas de desenvolvimento de um projeto mecânico",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "Projeto avança por fases, e cada portão decide com dados: seguir, corrigir ou parar.",
        "ref": "Pahl, Beitz, Feldhusen e Grote, Projeto na Engenharia; VDI 2221-1:2019; Vargas, Gerenciamento de Projetos",
        "alturas": [
            407,
            367,
            334,
            387
        ]
    },
    {
        "num": "002",
        "titulo": "Levantamento de requisitos técnicos",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "Requisito bom diz o que a máquina deve cumprir, com número, condição e forma de verificar.",
        "ref": "ISO/IEC/IEEE 29148:2018; Pahl, Beitz, Feldhusen e Grote, Projeto na Engenharia; NR-12",
        "alturas": [
            376,
            367,
            356,
            387
        ]
    },
    {
        "num": "003",
        "titulo": "Especificações técnicas de máquinas e equipamentos",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "A especificação traduz cada requisito em grandeza de engenharia, com valor, condição e margem.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas; WEG, Guia de Especificação de Motores Elétricos",
        "alturas": [
            430,
            367,
            367,
            362
        ]
    },
    {
        "num": "004",
        "titulo": "Projeto conceitual e matriz morfológica",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "Primeiro as funções, depois as formas: a matriz cruza opções e revela conceitos que passariam despercebidos.",
        "ref": "Pahl, Beitz, Feldhusen e Grote, Projeto na Engenharia; Back et al., Projeto Integrado de Produtos; Norton, Projeto de Máquinas",
        "alturas": [
            352,
            343,
            356,
            338
        ]
    },
    {
        "num": "005",
        "titulo": "Seleção de soluções e matriz de decisão",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "A matriz não decide sozinha: ela mostra o porquê da escolha e o quanto ela resiste a outra opinião.",
        "ref": "Pahl, Beitz, Feldhusen e Grote, Projeto na Engenharia; Back et al., Projeto Integrado de Produtos",
        "alturas": [
            376,
            343,
            377,
            387
        ]
    },
    {
        "num": "006",
        "titulo": "Projeto preliminar e análise de viabilidade",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "O projeto preliminar fixa o leiaute e prova, com contas rápidas, que a ideia funciona e se paga.",
        "ref": "Hibbeler, Resistência dos Materiais; Casarotto e Kopittke, Análise de Investimentos. O limite h/500 é critério deste projeto, não de norma",
        "alturas": [
            352,
            343,
            358,
            338
        ]
    },
    {
        "num": "007",
        "titulo": "Dimensionamento mecânico e critérios de falha",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "Dimensionar é achar o modo de falha que manda. O desenho 3D dá a forma; só a conta diz se ela aguenta.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley (SAE 1045, fatores de superfície, tamanho e entalhe); Norton, Projeto de Máquinas",
        "alturas": [
            390,
            318,
            384,
            338
        ]
    },
    {
        "num": "008",
        "titulo": "Fatores de segurança e confiabilidade no projeto",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "O fator de segurança cobre incerteza. A confiabilidade mostra quanto dela ele de fato cobre.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; O’Connor e Kleyner, Practical Reliability Engineering",
        "alturas": [
            352,
            318,
            394,
            387
        ]
    },
    {
        "num": "009",
        "titulo": "Projeto detalhado e revisão de engenharia",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "O detalhado transforma decisão em instrução de fabricação. A revisão acha o erro enquanto ele ainda é de papel.",
        "ref": "DIN 6885-1:2021 (chavetas); ISO 286-1 e 286-2 (ajustes); ISO 2768:2026; ISO 9001:2026; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            367,
            318,
            356,
            314
        ]
    },
    {
        "num": "010",
        "titulo": "Prototipagem, testes e validação de projetos",
        "tema": "1. Metodologia de Projetos",
        "cor": "#1f4e9e",
        "resumo": "Verificar mostra que a máquina cumpre a especificação. Validar mostra que ela resolve o problema do cliente.",
        "ref": "O’Connor e Kleyner, Practical Reliability Engineering; INMETRO, GUM; ISO 12100:2010; NR-12 (Portaria MTE 344/2024)",
        "alturas": [
            406,
            318,
            329,
            338
        ]
    },
    {
        "num": "011",
        "titulo": "Projeções ortográficas e vistas auxiliares",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Cada vista mostra a peça de uma direção. Face inclinada só aparece no tamanho real em vista auxiliar.",
        "ref": "ABNT NBR 17006:2021; ISO 128-3:2022; ISO 5456-2:1996; ASME Y14.3 (3º diedro)",
        "alturas": [
            352,
            343,
            329,
            392
        ]
    },
    {
        "num": "012",
        "titulo": "Cortes, seções e detalhes construtivos",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "O corte abre a peça no papel e troca linhas ocultas por contornos claros, que se podem cotar.",
        "ref": "ABNT NBR 17067:2022; ISO 128-3:2022; Budynas e Nisbett, Elementos de Máquinas de Shigley (parafusos)",
        "alturas": [
            352,
            367,
            353,
            392
        ]
    },
    {
        "num": "013",
        "titulo": "Cotagem funcional de peças mecânicas",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Cote direto o que a função exige. Cada cota somada no caminho leva junto a tolerância dela.",
        "ref": "ABNT NBR 17068:2022; ISO 129-1:2018 e Amd 1:2020; ISO 14405-1:2025; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios",
        "alturas": [
            344,
            343,
            380,
            392
        ]
    },
    {
        "num": "014",
        "titulo": "Tolerâncias dimensionais",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Nenhuma peça sai exata. A tolerância diz quanto pode errar sem perder a função, e quanto isso custa.",
        "ref": "ISO 286-1:2010; ISO 286-2:2010; ISO 14405-1:2025; Montgomery, Controle Estatístico da Qualidade",
        "alturas": [
            364,
            343,
            408,
            368
        ]
    },
    {
        "num": "015",
        "titulo": "Sistemas de ajustes e tolerâncias ISO",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "O ajuste nasce de dois campos: o do furo e o do eixo. A diferença entre eles é folga ou aperto.",
        "ref": "ISO 286-1:2010 e 286-2:2010; Budynas e Nisbett, Elementos de Máquinas de Shigley; DIN 7190-1 (perda por rugosidade)",
        "alturas": [
            406,
            367,
            356,
            344
        ]
    },
    {
        "num": "016",
        "titulo": "Rugosidade e acabamento superficial",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "A superfície tem relevo. Ele decide vedação, atrito, fadiga, ajuste e o tempo de usinagem.",
        "ref": "ISO 21920-1, -2 e -3:2021; Machado, Abrão, Coelho e Silva, Teoria da Usinagem dos Materiais",
        "alturas": [
            436,
            367,
            359,
            344
        ]
    },
    {
        "num": "017",
        "titulo": "Tolerâncias de forma e orientação",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Medida certa não garante peça reta nem face no esquadro. Forma e orientação são exigências à parte.",
        "ref": "ISO 1101:2017; ISO 8015:2011; ISO 14405-1:2025; ASME Y14.5-2018 (R2024), citada só na comparação",
        "alturas": [
            352,
            367,
            356,
            319
        ]
    },
    {
        "num": "018",
        "titulo": "Tolerâncias de posição e batimento",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Posição diz onde o furo pode estar. Batimento diz quanto a superfície oscila quando a peça gira.",
        "ref": "ISO 1101:2017; ISO 5458:2018; ISO 2692:2021; ASME Y14.5-2018 (R2024), citada só na comparação",
        "alturas": [
            328,
            343,
            332,
            368
        ]
    },
    {
        "num": "019",
        "titulo": "Datums e sistemas de referência",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "Datum é a referência ideal de onde se mede. A ordem A, B, C imita como a peça se apoia de verdade.",
        "ref": "ISO 5459:2024; ISO 1101:2017; ASME Y14.5-2018 (R2024), citada só na comparação",
        "alturas": [
            327,
            367,
            331,
            319
        ]
    },
    {
        "num": "020",
        "titulo": "Análise de cadeias de tolerâncias",
        "tema": "2. Desenho Técnico e GPS",
        "cor": "#0b6b74",
        "resumo": "A folga final é a soma das peças. Some as tolerâncias antes de fabricar, e não na bancada.",
        "ref": "Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios; Drake, Dimensioning and Tolerancing Handbook",
        "alturas": [
            312,
            318,
            348,
            368
        ]
    },
    {
        "num": "021",
        "titulo": "Levantamento de cargas e diagramas de corpo livre",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Antes de qualquer tensão, isole a peça e troque cada apoio por força. Erro aqui passa para todo o projeto.",
        "ref": "Hibbeler, Estática; Beer, Johnston e outros, Mecânica Vetorial para Engenheiros; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            367,
            367,
            358,
            368
        ]
    },
    {
        "num": "022",
        "titulo": "Tração e compressão",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Força no eixo da peça gera tensão uniforme. A menor seção manda na resistência; o comprimento, no deslocamento.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; ASTM A36/A36M-19",
        "alturas": [
            366,
            294,
            360,
            344
        ]
    },
    {
        "num": "023",
        "titulo": "Cisalhamento",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Cortar é só um dos modos. Pino e olhal também entortam, esmagam e rasgam, e o pior deles decide.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas",
        "alturas": [
            352,
            294,
            334,
            344
        ]
    },
    {
        "num": "024",
        "titulo": "Flexão de vigas e componentes",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Na flexão, só as bordas trabalham de verdade. Altura vale mais que material: dobra a altura, cai a flecha.",
        "ref": "Hibbeler, Resistência dos Materiais; Beer, Johnston e outros, Mecânica dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            269,
            371,
            344
        ]
    },
    {
        "num": "025",
        "titulo": "Torção de eixos",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Torque torce a peça como um pano. O miolo quase não trabalha, e o limite costuma ser o giro, não a tensão.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas",
        "alturas": [
            421,
            367,
            358,
            319
        ]
    },
    {
        "num": "026",
        "titulo": "Combinação de esforços",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Peça real raramente recebe um esforço só. Some o que tem a mesma direção; o resto, combine com critério.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; Beer, Johnston e outros, Mecânica dos Materiais",
        "alturas": [
            382,
            318,
            335,
            368
        ]
    },
    {
        "num": "027",
        "titulo": "Critérios de falha de Tresca e von Mises",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "O critério transforma várias tensões em um número só, que se compara com o ensaio de tração.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas; Dowling, Mechanical Behavior of Materials",
        "alturas": [
            352,
            318,
            335,
            344
        ]
    },
    {
        "num": "028",
        "titulo": "Concentração de tensões e entalhes",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Furo, canto e rasgo juntam tensão num ponto. A média engana, e a trinca nasce no pico.",
        "ref": "Pilkey, Bi e Pilkey, Peterson's Stress Concentration Factors; Norton, Projeto de Máquinas; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            346,
            356,
            327
        ]
    },
    {
        "num": "029",
        "titulo": "Fadiga: Goodman, Soderberg e Gerber",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Carga que se repete quebra peça que aguentaria a mesma carga parada. Média e amplitude decidem.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas; Dowling, Mechanical Behavior of Materials",
        "alturas": [
            344,
            322,
            340,
            344
        ]
    },
    {
        "num": "030",
        "titulo": "Flambagem, deformações e limites de rigidez",
        "tema": "3. Resistência Aplicada",
        "cor": "#2e6b2e",
        "resumo": "Peça esbelta comprimida cai sem escoar. E peça que não quebra ainda pode ser flexível demais para a função.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; ABNT NBR 8800:2024 (edificações, não máquinas)",
        "alturas": [
            366,
            343,
            385,
            319
        ]
    },
    {
        "num": "031",
        "titulo": "Projeto e dimensionamento de eixos",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "O eixo se calcula três vezes: para não quebrar por fadiga, para não escoar na partida e para não flexionar demais.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas; Pilkey, Peterson's Stress Concentration Factors",
        "alturas": [
            421,
            318,
            361,
            319
        ]
    },
    {
        "num": "032",
        "titulo": "Chavetas e ligações eixo-cubo",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "A chaveta é uma peça barata que protege o eixo. Quase sempre ela falha esmagada, não cortada.",
        "ref": "DIN 6885-1:2021 (medidas); DIN 6892:2025 (cálculo); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            352,
            318,
            361,
            368
        ]
    },
    {
        "num": "033",
        "titulo": "Estrias e acoplamentos deslizantes",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "Muitos dentes dividem a força e deixam o cubo deslizar. Em troca, o núcleo do eixo fica menor.",
        "ref": "ISO 14:1982 (lados retos); ISO 4156 (evolvente); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            343,
            336,
            319
        ]
    },
    {
        "num": "034",
        "titulo": "Parafusos, porcas e pré-carga",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "O parafuso bom trabalha esticado. A pré-carga prensa as chapas, e é o atrito delas que segura a carga.",
        "ref": "ISO 898-1:2013; VDI 2230-1:2015; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            436,
            343,
            360,
            368
        ]
    },
    {
        "num": "035",
        "titulo": "Parafusos de potência e fusos",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "Parafuso de potência troca giro por força. O ângulo da rosca decide se ele rende ou se trava sozinho.",
        "ref": "ISO 2904:2020 (rosca trapezoidal); Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas",
        "alturas": [
            390,
            343,
            359,
            319
        ]
    },
    {
        "num": "036",
        "titulo": "Seleção e montagem de rolamentos",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "Rolamento se escolhe pela carga e pela vida, mas dura o que a montagem e a graxa deixarem.",
        "ref": "ISO 281:2007 e ISO 76 (cálculo); catálogo SKF (6007 e 6207); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            406,
            318,
            335,
            319
        ]
    },
    {
        "num": "037",
        "titulo": "Mancais de deslizamento e buchas",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "Bucha é um mancal sem esferas nem rolos. Em giro lento ela trabalha encostando, e o produto pressão × velocidade manda.",
        "ref": "ISO 7902-1 (cálculo do filme); catálogo McMaster-Carr, bronze 841; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            421,
            318,
            336,
            319
        ]
    },
    {
        "num": "038",
        "titulo": "Acoplamentos rígidos e flexíveis",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "O rígido une como peça única e cobra alinhamento perfeito. O flexível perdoa pouco erro, não todo erro.",
        "ref": "DIN 740-2:1986 (seleção; revisão em projeto); catálogos de fabricantes; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            382,
            367,
            334,
            319
        ]
    },
    {
        "num": "039",
        "titulo": "Molas helicoidais de compressão",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "Mola é uma barra de torção enrolada. A força se controla pelo arame, e o arame manda com a quarta potência.",
        "ref": "EN 13906-1:2013 (cálculo); ASTM A228/A228M (arame); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            382,
            269,
            339,
            319
        ]
    },
    {
        "num": "040",
        "titulo": "Pinos, anéis de retenção e elementos de fixação",
        "tema": "4. Elementos de Máquinas",
        "cor": "#8e1f4f",
        "resumo": "As peças pequenas seguram as grandes no lugar. Cada uma trava uma direção e cobra um preço no eixo.",
        "ref": "DIN 471:2026; ISO 8752:2009; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            318,
            356,
            319
        ]
    },
    {
        "num": "041",
        "titulo": "Potência, torque e rotação",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Redutor não cria potência: ele troca rotação por torque e cobra uma taxa em calor. Comece sempre pela saída.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Norton, Projeto de Máquinas; Hibbeler, Dinâmica",
        "alturas": [
            390,
            294,
            358,
            368
        ]
    },
    {
        "num": "042",
        "titulo": "Engrenagens cilíndricas de dentes retos",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Módulo e dentes dizem se as rodas encaixam. Se elas aguentam, quem diz é a flexão no pé e a pressão no flanco.",
        "ref": "ISO 6336-2 e 6336-3:2019 (cálculo); ISO 6336-5:2016 (materiais); ISO 53 e ISO 54; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            421,
            294,
            334,
            319
        ]
    },
    {
        "num": "043",
        "titulo": "Engrenagens cilíndricas helicoidais",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "O dente inclinado entra aos poucos. Fica mais silencioso e resistente, e em troca empurra o eixo de lado.",
        "ref": "ISO 6336-1 a 6336-3:2019; ISO 21771 (geometria); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            406,
            318,
            360,
            323
        ]
    },
    {
        "num": "044",
        "titulo": "Engrenagens cônicas",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Dois cones que rolam um no outro com o mesmo vértice. Se os vértices não coincidem, o dente apoia só na ponta.",
        "ref": "ISO 23509-1:2025 (geometria); ISO 10300-1:2023 (carga); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            406,
            318,
            360,
            319
        ]
    },
    {
        "num": "045",
        "titulo": "Coroa e parafuso sem-fim",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "O sem-fim reduz muito em pouco espaço, porque os dentes escorregam. Esse mesmo escorregar vira calor.",
        "ref": "ISO 14521:2026 (carga); AGMA 6034 (atrito e potência); Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            421,
            318,
            339,
            319
        ]
    },
    {
        "num": "046",
        "titulo": "Correias e polias",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "A correia transmite por atrito e perdoa choque, distância e desalinhamento pequeno. Paga com deslizamento e carga no eixo.",
        "ref": "ISO 4184 (perfis em V); fórmula de potência da seção A em catálogo DRB; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            421,
            294,
            333,
            319
        ]
    },
    {
        "num": "047",
        "titulo": "Correntes e rodas dentadas",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Corrente não desliza e leva muita força em baixa rotação. Mas anda aos trancos, faz barulho e precisa de óleo.",
        "ref": "ISO 606:2015 (medidas e ruptura); ISO 10823 (seleção); fórmula de potência da ACA em Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            294,
            330,
            319
        ]
    },
    {
        "num": "048",
        "titulo": "Trens de engrenagens e planetários",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Com três planetas a força se divide em três caminhos. Por isso o planetário faz o mesmo na metade do espaço.",
        "ref": "ISO 6336-1:2019; Norton, Cinemática e Dinâmica dos Mecanismos; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            269,
            360,
            323
        ]
    },
    {
        "num": "049",
        "titulo": "Seleção de motores e motorredutores",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "O motor certo aguenta o regime, vence a partida e não sobra demais. O pedido precisa dizer os três.",
        "ref": "ABNT NBR 17094-1; IEC 60034-30-1 (classes de rendimento); Portaria Interministerial 1/2017; catálogo WEG W22",
        "alturas": [
            436,
            269,
            370,
            319
        ]
    },
    {
        "num": "050",
        "titulo": "Projeto integrado de um redutor industrial",
        "tema": "5. Transmissão de Potência",
        "cor": "#94480a",
        "resumo": "Integrar é fazer dentes, eixos, mancais e carcaça concordarem. Mudou um, os outros são recalculados.",
        "ref": "as dos mapas 031 a 049; ISO 6336:2019; ISO 281:2007; Niemann, Elementos de Máquinas",
        "alturas": [
            421,
            269,
            420,
            319
        ]
    },
    {
        "num": "051",
        "titulo": "Seleção de materiais",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "Não existe o melhor material. Existe o que cumpre a função, passa nos limites e custa menos para este caso.",
        "ref": "Ashby, Materials Selection in Mechanical Design; Budynas e Nisbett, Elementos de Máquinas de Shigley; ASTM A36",
        "alturas": [
            390,
            318,
            369,
            344
        ]
    },
    {
        "num": "052",
        "titulo": "Aços-carbono, aços-liga e aços inoxidáveis",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "O carbono dá dureza e tira soldabilidade. A liga leva a dureza para dentro da peça. O cromo protege da ferrugem.",
        "ref": "ISO 683-2 (beneficiáveis); ASTM A240 (inox); catálogo ArcelorMittal; Callister, Ciência e Engenharia de Materiais",
        "alturas": [
            406,
            269,
            331,
            344
        ]
    },
    {
        "num": "053",
        "titulo": "Alumínio, ferros fundidos e polímeros",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "Alumínio é leve e cede. Ferro cinzento amortece e quebra. Plástico corre sem óleo e muda de tamanho.",
        "ref": "EN 1561:2023 (cinzento); EN 1563:2018 (nodular); ASTM B209 (alumínio); fichas Kipp, Delrin e Ertalon",
        "alturas": [
            406,
            269,
            331,
            319
        ]
    },
    {
        "num": "054",
        "titulo": "Diagramas de Ashby",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "O diagrama põe todos os materiais na mesma folha. A inclinação da reta depende da peça, não do material.",
        "ref": "Ashby, Materials Selection in Mechanical Design; Callister, Ciência e Engenharia de Materiais",
        "alturas": [
            390,
            294,
            345,
            327
        ]
    },
    {
        "num": "055",
        "titulo": "Tratamentos térmicos e superficiais",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "Trate só onde precisa: superfície dura para gastar pouco, núcleo tenaz para não quebrar.",
        "ref": "ISO 18203:2026 (medida da camada); ISO 1461 (zincagem); Callister, Ciência e Engenharia de Materiais",
        "alturas": [
            436,
            318,
            364,
            344
        ]
    },
    {
        "num": "056",
        "titulo": "Projeto de componentes usinados",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "A ferramenta é redonda, comprida e precisa entrar. Desenhe a peça pensando em quem vai segurar e cortar.",
        "ref": "Groover, Fundamentos da Moderna Manufatura; Boothroyd, Dewhurst e Knight; ISO 22081 (tolerâncias gerais)",
        "alturas": [
            381,
            318,
            335,
            319
        ]
    },
    {
        "num": "057",
        "titulo": "Projeto de chapas metálicas",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "Dobrar dá rigidez sem dar peso. O preço é respeitar raio, aba mínima e distância dos furos.",
        "ref": "DIN 6935:2011 (dobra); Groover, Fundamentos da Moderna Manufatura; Boothroyd, Dewhurst e Knight",
        "alturas": [
            396,
            294,
            335,
            344
        ]
    },
    {
        "num": "058",
        "titulo": "Projeto de fundidos e forjados",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "No fundido, o metal precisa chegar e esfriar em ordem. No forjado, a fibra precisa acompanhar a peça.",
        "ref": "ISO 8062-3:2023 (tolerâncias e sobremetal); Campbell, Complete Casting Handbook; Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            381,
            269,
            335,
            319
        ]
    },
    {
        "num": "059",
        "titulo": "Projeto de conjuntos soldados",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "Projetar soldado é projetar calor. Cada grama de solda a mais aquece, puxa e custa.",
        "ref": "EN 1011-2 (calor e pré-aquecimento); ISO 13920:2023; ISO 2553 (símbolos); Blodgett, Design of Welded Structures",
        "alturas": [
            396,
            269,
            360,
            319
        ]
    },
    {
        "num": "060",
        "titulo": "DFM e DFA",
        "tema": "6. Materiais e Fabricação",
        "cor": "#55610f",
        "resumo": "A peça mais barata é a que não existe. Primeiro tire peças; depois escolha o processo pelo tamanho do lote.",
        "ref": "Boothroyd, Dewhurst e Knight, Product Design for Manufacture and Assembly; Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            390,
            318,
            356,
            368
        ]
    },
    {
        "num": "061",
        "titulo": "Perfis estruturais comerciais",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "O perfil certo põe o aço longe do centro no sentido em que a carga empurra. Para torção, só seção fechada serve.",
        "ref": "Tabela de perfis U (Unisanta); ABNT NBR 8261 (tubos); catálogos Gerdau e ArcelorMittal; Hibbeler, Resistência dos Materiais",
        "alturas": [
            406,
            269,
            333,
            319
        ]
    },
    {
        "num": "062",
        "titulo": "Vigas para equipamentos",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Em viga de máquina, a tensão quase nunca manda. Quem manda é a flecha e o giro que tiram o eixo do lugar.",
        "ref": "Hibbeler, Resistência dos Materiais; ABNT NBR 8800:2024 (alcança suporte de equipamento, não a máquina)",
        "alturas": [
            406,
            294,
            338,
            319
        ]
    },
    {
        "num": "063",
        "titulo": "Colunas e montantes",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Coluna de bancada raramente quebra: ela balança. Travar os lados vale mais que engrossar a parede.",
        "ref": "ABNT NBR 8800:2024 (curva de flambagem); Hibbeler, Resistência dos Materiais; Pfeil, Estruturas de Aço",
        "alturas": [
            396,
            269,
            347,
            344
        ]
    },
    {
        "num": "064",
        "titulo": "Treliças mecânicas",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Treliça troca flexão por tração e compressão. Funciona se a carga cai no nó e os eixos se cruzam.",
        "ref": "Hibbeler, Estática; Hibbeler, Resistência dos Materiais; Pfeil, Estruturas de Aço",
        "alturas": [
            421,
            245,
            335,
            344
        ]
    },
    {
        "num": "065",
        "titulo": "Bases metálicas para máquinas",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "A base existe para manter o alinhamento. Se um pé fica no ar e você aperta, o eixo sai do lugar.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; API RP 686 (instalação de máquinas); Piotrowski, Shaft Alignment Handbook",
        "alturas": [
            390,
            294,
            333,
            344
        ]
    },
    {
        "num": "066",
        "titulo": "Juntas soldadas",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "A solda se calcula na garganta. Parada, ela sobra. Com carga que varia, a raiz do filete decide a vida.",
        "ref": "AWS D1.1/D1.1M:2025; ISO 2553; ISO 5817; Hobbacher, IIW Recommendations for Fatigue Design",
        "alturas": [
            381,
            318,
            333,
            344
        ]
    },
    {
        "num": "067",
        "titulo": "Ligações parafusadas",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Parafuso de junta deve apertar, não cortar. O atrito leva a carga; o parafuso só mantém a pressão.",
        "ref": "EN 1993-1-8:2024 (distâncias); ISO 898-1:2013; VDI 2230-1:2015; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            381,
            318,
            336,
            319
        ]
    },
    {
        "num": "068",
        "titulo": "Chapas, reforços, nervuras e enrijecedores",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Chapa plana é mole. Uma nervura fina no lugar certo vale mais que o dobro de espessura.",
        "ref": "Timoshenko e Woinowsky-Krieger, Theory of Plates and Shells; Blodgett, Design of Welded Structures; ABNT NBR 8800:2024",
        "alturas": [
            390,
            269,
            352,
            368
        ]
    },
    {
        "num": "069",
        "titulo": "Ancoragem de máquinas",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "O chumbador não prende a máquina: prende o cone de concreto em volta dele. Fundo e distância mandam.",
        "ref": "EN 1992-4:2018 (cone de concreto); ABNT NBR 6118 (concreto); catálogos com aprovação técnica (ETA)",
        "alturas": [
            406,
            318,
            369,
            319
        ]
    },
    {
        "num": "070",
        "titulo": "Verificação estrutural e dinâmica de uma bancada industrial",
        "tema": "7. Estruturas Mecânicas",
        "cor": "#3a4a57",
        "resumo": "Bancada boa é a que não anda, não tomba e não canta. A última conta é a da frequência.",
        "ref": "Rao, Vibrações Mecânicas; ISO 20816-1:2016 (vibração); ISO 21940-11:2016 (balanceamento); ISO 12100:2010",
        "alturas": [
            381,
            294,
            365,
            319
        ]
    },
    {
        "num": "071",
        "titulo": "Mecanismos biela-manivela e quatro barras",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "Duas formas de transformar giro em vaivém. A geometria fixa curso, velocidade e pico de força.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos; Uicker, Pennock e Shigley, Theory of Machines and Mechanisms; NR-12 (Portaria MTE 344/2024)",
        "alturas": [
            367,
            294,
            361,
            344
        ]
    },
    {
        "num": "072",
        "titulo": "Cames e sistemas de acionamento mecânico",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "O came grava o movimento na forma da peça. A lei escolhida decide a aceleração e o choque.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos; Norton, Cam Design and Manufacturing Handbook",
        "alturas": [
            406,
            367,
            404,
            411
        ]
    },
    {
        "num": "073",
        "titulo": "Guias lineares e sistemas de deslizamento",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "A guia conduz o movimento e reage aos momentos. O patim mais carregado decide a vida.",
        "ref": "ISO 14728-1:2017; Budynas e Nisbett, Elementos de Máquinas de Shigley; catálogo do fabricante para C, momentos e fatores",
        "alturas": [
            390,
            367,
            413,
            319
        ]
    },
    {
        "num": "074",
        "titulo": "Fusos trapezoidais e fusos de esferas",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "O trapezoidal desliza e pode travar sozinho. O de esferas rola, rende mais e precisa de freio.",
        "ref": "ISO 2904:2020; ISO 3408-5:2006; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            390,
            343,
            363,
            392
        ]
    },
    {
        "num": "075",
        "titulo": "Seleção de atuadores elétricos",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "O motor certo atende três limites: torque de pico, torque eficaz e rotação, com a inércia sob controle.",
        "ref": "IEC 60034-1, máquinas elétricas girantes; Norton, Projeto de Máquinas; ISO 12100:2010; manual do fabricante do servo",
        "alturas": [
            404,
            367,
            377,
            368
        ]
    },
    {
        "num": "076",
        "titulo": "Seleção de cilindros hidráulicos",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "Pressão vezes área dá força; vazão dividida por área dá velocidade. A haste ainda precisa não flambar.",
        "ref": "ISO 4413:2010; ISO 3320:2013; Fialho, Automação Hidráulica; Budynas e Nisbett; NR-12, item 12.7",
        "alturas": [
            430,
            318,
            399,
            368
        ]
    },
    {
        "num": "077",
        "titulo": "Seleção de cilindros pneumáticos",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "Rápido, simples e limpo. Escolha pela força em movimento e pela energia na parada, não só pelo diâmetro.",
        "ref": "ISO 15552:2018; ISO 4414:2010; Fialho, Automação Pneumática; NR-12, item 12.7.8",
        "alturas": [
            406,
            367,
            383,
            392
        ]
    },
    {
        "num": "078",
        "titulo": "Transportadores de correia",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "A potência vence atrito e altura. O contrapeso precisa evitar patinação e também a flecha entre roletes.",
        "ref": "ISO 5048:1989 (confirmada em 2026); CEMA, Belt Conveyors for Bulk Materials (método próprio, não misture); NR-12, item 12.8",
        "alturas": [
            396,
            322,
            392,
            344
        ]
    },
    {
        "num": "079",
        "titulo": "Transportadores de roletes",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "A carga anda sobre rolos. O passo garante apoio, e a zona motorizada evita empurrar caixa contra caixa.",
        "ref": "ANSI/CEMA 402, transportadores de roletes sem motor; Budynas e Nisbett, Elementos de Máquinas de Shigley; NR-12, itens 12.7.8 e 12.8",
        "alturas": [
            406,
            343,
            379,
            319
        ]
    },
    {
        "num": "080",
        "titulo": "Sistemas de elevação e movimentação de cargas",
        "tema": "8. Movimentação e Automação",
        "cor": "#6b2f9c",
        "resumo": "Carga suspensa não admite falha única. O cálculo abre o projeto; norma, ensaio e inspeção fecham.",
        "ref": "ABNT NBR 8400-1 a -5:2019; NBR 13541-1:2025 e -2:2023; NBR ISO 4309; NR-11; NR-12, item 12.8.9",
        "alturas": [
            421,
            367,
            425,
            344
        ]
    },
    {
        "num": "081",
        "titulo": "Fundamentos da modelagem paramétrica",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Um modelo paramétrico guarda a receita da peça, não só a forma. Muda o número certo e tudo se refaz.",
        "ref": "Shah e Mäntylä, Parametric and Feature-Based CAD/CAM; ISO 16792:2021; documentação do FreeCAD, CadQuery e Open Cascade",
        "alturas": [
            406,
            318,
            331,
            392
        ]
    },
    {
        "num": "082",
        "titulo": "Esboços, restrições e intenção de projeto",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Esboço bom não tem nada solto nem nada repetido. E, quando a medida muda, ele muda do jeito que a peça precisa.",
        "ref": "Hoffmann e Joan-Arinyo, A Brief on Constraint Solving; ISO 129-1 (cotagem); documentação do FreeCAD, CadQuery e Open Cascade",
        "alturas": [
            390,
            294,
            329,
            344
        ]
    },
    {
        "num": "083",
        "titulo": "Extrusão, revolução, varredura e loft",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Quase toda peça sai de quatro movimentos: empurrar um perfil, girar, levar por um caminho ou ligar dois perfis.",
        "ref": "Hibbeler, Estática (Pappus-Guldinus); mapeamento CATIA V5–SolidWorks da Datakit; documentação do FreeCAD, CadQuery e Open Cascade",
        "alturas": [
            389,
            269,
            331,
            319
        ]
    },
    {
        "num": "084",
        "titulo": "Modelagem de peças complexas",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Peça complicada é uma fila de operações simples. A ordem certa deixa mudar qualquer uma sem derrubar as outras.",
        "ref": "Shah e Mäntylä, Parametric and Feature-Based CAD/CAM; ISO 8062-3:2023 (fundidos); Hibbeler, Estática",
        "alturas": [
            373,
            269,
            331,
            344
        ]
    },
    {
        "num": "085",
        "titulo": "Modelagem de chapas metálicas",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "O módulo de chapa pensa como a dobradeira: espessura única, raio e fator K. É ele que dá a peça aberta certa.",
        "ref": "DIN 6935:2011 (dobra a frio); Benson, The Art of Press Brake; documentação do FreeCAD, CadQuery e Open Cascade",
        "alturas": [
            381,
            294,
            331,
            319
        ]
    },
    {
        "num": "086",
        "titulo": "Modelagem de estruturas soldadas",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Quadro soldado se modela pelo eixo das barras. As linhas mandam; tubos, cortes e lista vêm atrás.",
        "ref": "ISO 2553:2019 (solda); ISO 13920:2023; ABNT NBR 8261 (tubos); documentação de estruturas do SolidWorks e do Inventor",
        "alturas": [
            406,
            318,
            330,
            344
        ]
    },
    {
        "num": "087",
        "titulo": "Montagem de conjuntos mecânicos",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "Montar é tirar liberdades até sobrar só o movimento que a máquina precisa. Nem uma a mais, nem uma a menos.",
        "ref": "Norton, Projeto de Máquinas (mobilidade); documentação de montagem dos programas citados; ISO 4017, ISO 4032 e ISO 7089",
        "alturas": [
            404,
            318,
            329,
            319
        ]
    },
    {
        "num": "088",
        "titulo": "Restrições, interferências e folgas",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "O modelo nominal mente em silêncio: ele mostra peça que atravessa peça, mas não mostra a folga que a tolerância dá.",
        "ref": "ISO 286-1 e 286-2:2010 (vigentes); ISO 14405-1; mapa 020 desta coleção; documentação do FreeCAD, CadQuery e Open Cascade",
        "alturas": [
            352,
            318,
            330,
            319
        ]
    },
    {
        "num": "089",
        "titulo": "Vistas explodidas e listas de materiais",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "A vista explodida mostra como montar. A lista mostra o que comprar e fabricar. As duas contam as mesmas peças.",
        "ref": "ISO 7573:2008 (listas de peças) e ISO 6433:2012 (referências), confirmadas e vigentes; mapa 015 desta coleção",
        "alturas": [
            389,
            318,
            329,
            319
        ]
    },
    {
        "num": "090",
        "titulo": "Detalhamento e integração CAD com fabricação",
        "tema": "9. Modelagem CAD 3D",
        "cor": "#0f5f8a",
        "resumo": "O modelo só vira peça quando o desenho, o arquivo de corte e a revisão contam a mesma história.",
        "ref": "ISO 10303-242:2025; ISO 16792:2021 (em revisão); ISO 5456-2; ISO 2768:2026; DIN 6935:2011",
        "alturas": [
            390,
            367,
            334,
            368
        ]
    },
    {
        "num": "091",
        "titulo": "Fundamentos do método dos elementos finitos",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Elementos finitos trocam uma peça contínua por molas ligadas em nós. O programa resolve as molas, não a peça.",
        "ref": "Zienkiewicz e Taylor, The Finite Element Method; Cook, Concepts and Applications of FEA; Bathe, Finite Element Procedures",
        "alturas": [
            390,
            294,
            333,
            368
        ]
    },
    {
        "num": "092",
        "titulo": "Simplificação geométrica",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "O melhor modelo é o mais simples que ainda responde à pergunta. Detalhe a mais custa tempo e esconde o erro.",
        "ref": "Cook, Concepts and Applications of FEA; NAFEMS, How to Undertake Finite Element Analysis; mapas 085 a 090",
        "alturas": [
            390,
            294,
            330,
            344
        ]
    },
    {
        "num": "093",
        "titulo": "Materiais e modelos constitutivos",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "O programa acredita no material que você digita. Se a curva está errada, o resultado sai errado com muitas casas.",
        "ref": "Dowling, Mechanical Behavior of Materials; Norton, Projeto de Máquinas; ASTM A36 (250 MPa)",
        "alturas": [
            406,
            294,
            344,
            344
        ]
    },
    {
        "num": "094",
        "titulo": "Condições de contorno e cargas",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "A malha raramente estraga um modelo. O apoio e a carga estragam quase sempre.",
        "ref": "Cook, Concepts and Applications of FEA; Pilkey, Peterson’s Stress Concentration Factors; Norton, Projeto de Máquinas",
        "alturas": [
            390,
            294,
            331,
            319
        ]
    },
    {
        "num": "095",
        "titulo": "Tipos de elementos e malhas",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "O tipo de elemento pesa mais que a quantidade. Um quadrático grosseiro ganha de muitos lineares.",
        "ref": "Cook, Concepts and Applications of FEA; Zienkiewicz e Taylor, The Finite Element Method; documentação do scikit-fem",
        "alturas": [
            366,
            318,
            333,
            344
        ]
    },
    {
        "num": "096",
        "titulo": "Convergência e qualidade da malha",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Malha boa é a que já não muda a resposta. Sem refinar, ninguém sabe se o número é da peça ou da malha.",
        "ref": "Roache, Verification and Validation in Computational Science; Pilkey, Peterson’s Stress Concentration Factors",
        "alturas": [
            406,
            294,
            333,
            344
        ]
    },
    {
        "num": "097",
        "titulo": "Análise estática linear",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Na análise linear, dobrar a força dobra tudo. Ela é rápida e útil, desde que nada escoe, encoste ou ande muito.",
        "ref": "EN 1993-1-14:2025 (projeto com elementos finitos); Cook, Concepts and Applications of FEA; Hibbeler, Resistência dos Materiais",
        "alturas": [
            406,
            294,
            336,
            344
        ]
    },
    {
        "num": "098",
        "titulo": "Análise modal",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Toda peça tem jeitos próprios de vibrar. A análise modal diz quais são e em que frequência evitar excitá-los.",
        "ref": "Rao, Vibrações Mecânicas; Inman, Engineering Vibration; ISO 20816-1:2016 (medição na máquina)",
        "alturas": [
            406,
            343,
            343,
            319
        ]
    },
    {
        "num": "099",
        "titulo": "Flambagem e análises não lineares",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Peça esbelta comprimida cai antes de esmagar. E cai antes do que a fórmula de Euler promete.",
        "ref": "Timoshenko e Gere, Theory of Elastic Stability; EN 1993-1-1 e EN 1993-1-14:2025; ABNT NBR 8800:2024",
        "alturas": [
            421,
            269,
            336,
            319
        ]
    },
    {
        "num": "100",
        "titulo": "Verificação e validação da simulação",
        "tema": "10. Simulação e Elementos Finitos",
        "cor": "#9c2f1f",
        "resumo": "Simulação só vale quando alguém mostra que a conta está certa e que o modelo se parece com a peça.",
        "ref": "ASME V&V 10-2019 (R2025); NAFEMS ESQMS:01 (2020) e problema LE1; EN 1993-1-14:2025",
        "alturas": [
            390,
            367,
            335,
            368
        ]
    },
    {
        "num": "101",
        "titulo": "Apreciação e redução de riscos",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Apreciar risco é procurar o perigo antes do acidente. Reduzir é mudar a máquina, não só avisar.",
        "ref": "ISO 12100:2010 (vigente; em revisão); ISO/TR 14121-2; NR-12 (Portaria MTE 344/2024)",
        "alturas": [
            390,
            318,
            331,
            344
        ]
    },
    {
        "num": "102",
        "titulo": "Conformidade com a NR-12",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "A NR-12 obriga quem usa e quem fabrica. Ela diz o que obter; o como vem das normas técnicas.",
        "ref": "NR-12 (Portaria MTE 344/2024), itens 12.5, 12.6, 12.8 e Anexo I; ISO 13857:2019; ISO 13855:2024",
        "alturas": [
            381,
            294,
            331,
            368
        ]
    },
    {
        "num": "103",
        "titulo": "FMEA",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "FMEA é perguntar, peça por peça: como falha, o que causa, quem percebe? E agir antes de fabricar.",
        "ref": "IEC 60812:2018 (vigente); AIAG e VDA, FMEA Handbook, 2019; Stamatis, Failure Mode and Effect Analysis",
        "alturas": [
            390,
            318,
            331,
            344
        ]
    },
    {
        "num": "104",
        "titulo": "Projeto para confiabilidade",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Confiabilidade é a chance de funcionar pelo tempo combinado. Em série, um elo fraco puxa todos.",
        "ref": "O’Connor e Kleyner, Practical Reliability Engineering; ISO 281 (rolamentos); IEC 61649 (Weibull)",
        "alturas": [
            390,
            294,
            357,
            368
        ]
    },
    {
        "num": "105",
        "titulo": "Projeto para manutenção e acessibilidade",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Quem projeta decide quanto tempo a máquina fica parada. O mecânico só descobre depois.",
        "ref": "NR-12 (Portaria MTE 344/2024), item 12.11; Jardine e Tsang, Maintenance, Replacement and Reliability; ISO 14224",
        "alturas": [
            421,
            318,
            333,
            344
        ]
    },
    {
        "num": "106",
        "titulo": "Memoriais de cálculo",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Memorial é a conta que outra pessoa consegue refazer. Se só o autor entende, não serve.",
        "ref": "Budynas e Nisbett, Shigley; Lei 6.496/1977 (ART); ISO 9001:2026; mapas 058 e 097",
        "alturas": [
            406,
            294,
            361,
            368
        ]
    },
    {
        "num": "107",
        "titulo": "Listas de materiais e especificações de compra",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "A lista diz o quê e quantos. A especificação diz como saber se veio certo.",
        "ref": "ISO 7573:2008; ISO 4017:2022; ISO 3269:2019 (recebimento); ISO 16228:2017 (documentos de inspeção)",
        "alturas": [
            421,
            343,
            335,
            344
        ]
    },
    {
        "num": "108",
        "titulo": "Custos e orçamento de fabricação",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "O custo se decide no desenho. A oficina só cobra o que o projeto pediu.",
        "ref": "Boothroyd, Dewhurst e Knight, Product Design for Manufacture and Assembly; Martins, Contabilidade de Custos",
        "alturas": [
            390,
            294,
            359,
            319
        ]
    },
    {
        "num": "109",
        "titulo": "Gestão de revisões e alterações",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Revisão não é trocar o arquivo. É garantir que ninguém mais fabrique, compre ou monte pela antiga.",
        "ref": "ISO 10007:2017 (vigente; nova edição em rascunho); ISO 9001:2026; ISO 7200 (legenda)",
        "alturas": [
            406,
            343,
            350,
            319
        ]
    },
    {
        "num": "110",
        "titulo": "Inspeção, testes, comissionamento e documentação final",
        "tema": "11. Segurança, Confiabilidade e Documentação",
        "cor": "#6f5a00",
        "resumo": "Entregar é provar que a máquina faz o combinado, com segurança, e deixar escrito como mantê-la assim.",
        "ref": "ISO 14253-1:2017; ISO 22514-2 (capacidade); IEC 62381:2024 (testes FAT e SAT); NR-12 (Portaria MTE 344/2024)",
        "alturas": [
            352,
            367,
            332,
            319
        ]
    },
    {
        "num": "111",
        "titulo": "Bancada mecânica",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Bancada boa não é a que não quebra. É a que não desce, não balança e não tomba.",
        "ref": "Hibbeler, Resistência dos Materiais; Budynas e Nisbett, Elementos de Máquinas de Shigley; NBR 8800:2024 (consulta); mapas 062 e 070",
        "alturas": [
            430,
            318,
            321,
            368
        ]
    },
    {
        "num": "112",
        "titulo": "Eixo de transmissão",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "O eixo tem de vencer a fadiga, mas quase sempre quem escolhe o diâmetro é o rolamento.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; ISO 281:2007; ISO 606:2015; catálogo SKF; mapas 031, 032 e 036",
        "alturas": [
            415,
            294,
            355,
            344
        ]
    },
    {
        "num": "113",
        "titulo": "Redutor de velocidade",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Um redutor é quatro projetos em um: dentes, eixos, caixa e calor.",
        "ref": "ISO 6336-2 e -3:2019; ISO 6336-5:2016; ISO 1328-1; ISO 281:2007; catálogo SKF (6206 e 6308); mapas 043 e 050",
        "alturas": [
            390,
            318,
            311,
            319
        ]
    },
    {
        "num": "114",
        "titulo": "Transportador de correia",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Na correia curta, metade do segredo é a subida; a outra metade é esticar o bastante.",
        "ref": "ISO 5048:1989 (confirmada em 2026); CEMA, Belt Conveyors for Bulk Materials; NR-12 (Portaria MTE 344/2024), itens 12.5 e 12.8; mapa 078",
        "alturas": [
            415,
            269,
            335,
            344
        ]
    },
    {
        "num": "115",
        "titulo": "Rosca transportadora",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "A rosca empurra pouco e trava muito. Calcule para trabalhar e confira para travar.",
        "ref": "ISO 7119:1981 (confirmada em 2026); NR-12 (Portaria MTE 344/2024), item 12.5; CEMA 350 (método próprio, não misture)",
        "alturas": [
            415,
            318,
            333,
            344
        ]
    },
    {
        "num": "116",
        "titulo": "Dispositivo de fixação para usinagem",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "O dispositivo faz três coisas, nesta ordem: posiciona, apoia e só então aperta.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; Sandvik Coromant, força específica de corte; ISO 898-1:2013; mapa 056",
        "alturas": [
            415,
            269,
            369,
            319
        ]
    },
    {
        "num": "117",
        "titulo": "Sistema de movimentação linear",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Num eixo rápido, o fuso chicoteia antes de quebrar e o motor desregula antes de queimar.",
        "ref": "ISO 3408-5:2006; ISO 14728-1:2017; IEC 60034-1; Norton, Projeto de Máquinas; mapas 073 a 075",
        "alturas": [
            415,
            294,
            335,
            368
        ]
    },
    {
        "num": "118",
        "titulo": "Projeto conceitual de prensa hidráulica",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Prensa se projeta de fora para dentro: primeiro onde a mão não entra, depois a força.",
        "ref": "NR-12 (Portaria MTE 344/2024), Anexos I e VIII; ISO 16092-3:2017; ISO 4413:2010; ISO 3320:2013; mapa 076",
        "alturas": [
            415,
            294,
            335,
            344
        ]
    },
    {
        "num": "119",
        "titulo": "Base para conjunto motobomba",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "A bomba quebra em cima; a causa mora embaixo: base torta, bloco errado, tubo forçando.",
        "ref": "API RP 686; Rao, Vibrações Mecânicas; ISO 21940-11:2016; ISO 20816-3:2026; mapas 065 e 069",
        "alturas": [
            415,
            343,
            352,
            319
        ]
    },
    {
        "num": "120",
        "titulo": "Máquina industrial automatizada",
        "tema": "12. Projetos Completos",
        "cor": "#23296b",
        "resumo": "Automatizar é projetar o ciclo, a parada e a falta de energia. O braço vem depois.",
        "ref": "ISO 12100:2010; ISO 13849-1:2023; ISO 13855:2024; ISO 11161:2007 (em revisão); ISO 4414:2010; NR-12; Schmalz, ventosas",
        "alturas": [
            415,
            318,
            344,
            319
        ]
    }
];
