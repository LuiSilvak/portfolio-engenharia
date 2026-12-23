// Um registro por mapa. Imagens em assets/img/mapas/, PDF em assets/pdf/mapas/. alturas: Variáveis, Como resolver, Exemplo, Erros comuns.
export const MAPAS = [
    {
        "num": "010",
        "titulo": "Treliças pelo método dos nós",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Cada nó é um ponto em equilíbrio; andando de nó em nó, com duas incógnitas por vez, a treliça inteira se resolve.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            231,
            254,
            189
        ]
    },
    {
        "num": "042",
        "titulo": "Centro instantâneo de rotação",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Em cada instante há um ponto parado; o corpo inteiro parece girar em volta dele.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            170,
            231,
            246,
            143
        ]
    },
    {
        "num": "073",
        "titulo": "Círculo de Mohr para tensões",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Cada ponto do círculo é um corte possível; o centro é a média e o raio é o maior cisalhamento.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            266,
            207,
            226,
            193
        ]
    },
    {
        "num": "101",
        "titulo": "Diagrama ferro-carbono",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "O teor de carbono e a temperatura dizem quais fases existem; a regra da alavanca diz quanto há de cada uma.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            291,
            330,
            274,
            213
        ]
    },
    {
        "num": "111",
        "titulo": "Curvas TTT",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Congele o aço em uma temperatura e espere: o gráfico diz quando a austenita começa e termina de virar outra coisa.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            273,
            206,
            250,
            189
        ]
    },
    {
        "num": "144",
        "titulo": "Ciclo de Carnot",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "O melhor ciclo possível entre duas temperaturas; não se constrói, mas serve de régua para todos os outros.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            231,
            187,
            165
        ]
    },
    {
        "num": "156",
        "titulo": "Ciclo Rankine ideal",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "A água ferve sob alta pressão, expande na turbina e volta a líquido no condensador; a área do ciclo é o trabalho líquido.",
        "ref": "Çengel e Boles, Termodinâmica. Propriedades calculadas com CoolProp",
        "alturas": [
            295,
            280,
            329,
            217
        ]
    },
    {
        "num": "189",
        "titulo": "Diagrama de Moody",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Junta em um só gráfico o fator de atrito, o Reynolds e a rugosidade relativa do tubo.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            249,
            207,
            206,
            213
        ]
    },
    {
        "num": "210",
        "titulo": "Curva do sistema e ponto de operação",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "A bomba não escolhe a vazão sozinha: ela trabalha onde a sua curva cruza a curva da tubulação.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            295,
            253,
            260,
            217
        ]
    },
    {
        "num": "229",
        "titulo": "Resistência térmica em série",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Calor atravessa camadas como corrente em resistores: a mesma taxa em todas, e a maior resistência segura a maior queda.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            207,
            249,
            193
        ]
    },
    {
        "num": "256",
        "titulo": "Ciclo de compressão de vapor",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "O fluido ferve frio dentro da geladeira e condensa quente do lado de fora: carrega calor de um lugar para o outro.",
        "ref": "Dossat, Princípios de Refrigeração; propriedades: CoolProp",
        "alturas": [
            251,
            207,
            258,
            165
        ]
    },
    {
        "num": "288",
        "titulo": "Rolamentos e vida L10",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Rolamento falha por fadiga da pista; L10 é a vida que 90% de um lote alcança ou passa.",
        "ref": "ISO 281; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            270,
            227,
            230,
            213
        ]
    },
    {
        "num": "307",
        "titulo": "Mecanismo de quatro barras",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "O mais simples dos mecanismos: gire uma barra e a outra balança; um ponto do meio desenha curvas.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            211,
            207,
            232,
            193
        ]
    },
    {
        "num": "327",
        "titulo": "Ressonância",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Quando a força bate no ritmo natural, cada empurrão soma: só o amortecimento limita o estrago.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            254,
            207,
            219,
            193
        ]
    },
    {
        "num": "360",
        "titulo": "Usinagem CNC e código G",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "O programa diz para onde ir, em que velocidade e com qual ferramenta; a máquina só obedece.",
        "ref": "Groover; ISO 6983",
        "alturas": [
            288,
            207,
            233,
            246
        ]
    },
    {
        "num": "378",
        "titulo": "Simbologia de soldagem",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Uma seta e uma linha dizem onde, de que lado, de que tamanho e por qual processo soldar.",
        "ref": "AWS A2.4; ISO 2553; NBR ISO 2553",
        "alturas": [
            251,
            231,
            226,
            169
        ]
    },
    {
        "num": "381",
        "titulo": "Paquímetro",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "A escala móvel tem divisões um pouco menores: o traço que alinha revela os centésimos.",
        "ref": "NBR NM 216; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios e Análise de Dimensões",
        "alturas": [
            211,
            207,
            250,
            166
        ]
    },
    {
        "num": "400",
        "titulo": "Válvulas de bloqueio",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Foram feitas para ficar toda aberta ou toda fechada; o mecanismo define perda de carga, tempo e vedação.",
        "ref": "Telles, Tubulações Industriais",
        "alturas": [
            254,
            253,
            234,
            217
        ]
    },
    {
        "num": "419",
        "titulo": "Distribuição de Weibull",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Dois números descrevem quase qualquer jeito de falhar: um diz a forma, outro diz a idade.",
        "ref": "Abernethy, The New Weibull Handbook; Billinton e Allan, Reliability Evaluation of Engineering Systems",
        "alturas": [
            253,
            207,
            206,
            143
        ]
    },
    {
        "num": "448",
        "titulo": "Propagação de trinca e lei de Paris",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "A cada ciclo a trinca anda um pouquinho; quase toda a vida é gasta enquanto ela ainda é pequena.",
        "ref": "Anderson, Fracture Mechanics; Barsom e Rolfe",
        "alturas": [
            227,
            207,
            238,
            166
        ]
    },
    {
        "num": "460",
        "titulo": "Circuito regenerativo",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "O óleo que sai da haste volta para a entrada: o cilindro avança bem mais rápido, com menos força.",
        "ref": "Fialho, Automação Hidráulica",
        "alturas": [
            250,
            207,
            276,
            193
        ]
    },
    {
        "num": "473",
        "titulo": "Diagrama de Bode",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Balance devagar e depois depressa: anote quanto a saída responde e quanto se atrasa em cada ritmo.",
        "ref": "Ogata, Engenharia de Controle Moderno; Nise, Engenharia de Sistemas de Controle",
        "alturas": [
            166,
            207,
            209,
            143
        ]
    },
    {
        "num": "479",
        "titulo": "Lógica ladder e CLP",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Um computador que lê contatos, resolve degraus e aciona saídas, centenas de vezes por segundo.",
        "ref": "Franchi e Camargo, Controladores Lógicos Programáveis; IEC 61131-3",
        "alturas": [
            212,
            207,
            249,
            213
        ]
    },
    {
        "num": "495",
        "titulo": "Capabilidade Cp e Cpk",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Cabe na garagem? Cp compara a largura do carro com a da porta; Cpk vê se ele está entrando no meio.",
        "ref": "Montgomery, Introdução ao Controle Estatístico da Qualidade; AIAG, SPC",
        "alturas": [
            263,
            207,
            298,
            143
        ]
    }
];
