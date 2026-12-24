// Um registro por mapa. Imagens em assets/img/mapas/, PDF em assets/pdf/mapas/. alturas: Variáveis, Como resolver, Exemplo, Erros comuns.
export const MAPAS = [
    {
        "num": "001",
        "titulo": "Equilíbrio de forças",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Resultante nula quer dizer aceleração nula: o ponto fica parado ou segue em linha reta com velocidade constante.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            231,
            231,
            209,
            296
        ]
    },
    {
        "num": "002",
        "titulo": "Momento de uma força",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "É a tendência de girar: força vezes a distância perpendicular até a linha dela.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            254,
            207,
            198,
            193
        ]
    },
    {
        "num": "003",
        "titulo": "Binários",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Duas forças iguais e contrárias, separadas, só giram: não empurram para lado nenhum.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            210,
            206,
            174,
            193
        ]
    },
    {
        "num": "004",
        "titulo": "Sistemas equivalentes de forças",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Dá para levar uma força a outro ponto, desde que se some o binário correspondente.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            211,
            207,
            250,
            169
        ]
    },
    {
        "num": "005",
        "titulo": "Diagrama de corpo livre",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Desenhe só a peça, solta do mundo, e troque cada contato pela força que ele faz.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            278,
            209,
            193
        ]
    },
    {
        "num": "006",
        "titulo": "Tipos de apoio e reações",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "O que o apoio impede vira reação: impede andar, vira força; impede girar, vira momento.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            170,
            257,
            205,
            193
        ]
    },
    {
        "num": "007",
        "titulo": "Equilíbrio de corpos rígidos no plano",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Três equações: não anda na horizontal, não anda na vertical e não gira.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            170,
            231,
            230,
            189
        ]
    },
    {
        "num": "008",
        "titulo": "Equilíbrio no espaço",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "São seis equações, mas quase sempre um bom eixo de momento resolve uma incógnita por vez.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            169,
            231,
            209,
            217
        ]
    },
    {
        "num": "009",
        "titulo": "Carga distribuída e resultante",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "A resultante vale a área do desenho da carga e passa pelo centroide dessa área.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            251,
            207,
            229,
            190
        ]
    },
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
        "num": "011",
        "titulo": "Treliças pelo método das seções",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Corte a treliça em duas e equilibre um pedaço: vai direto à barra que interessa.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            211,
            231,
            267,
            169
        ]
    },
    {
        "num": "012",
        "titulo": "Barras de força nula",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Algumas barras não levam carga nenhuma naquele caso; achá-las de olho encurta a conta.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            170,
            207,
            236,
            193
        ]
    },
    {
        "num": "013",
        "titulo": "Pórticos e máquinas",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Se alguma peça recebe três ou mais forças, não é treliça: desmonte e equilibre peça por peça.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            211,
            207,
            250,
            189
        ]
    },
    {
        "num": "014",
        "titulo": "Atrito seco",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "O atrito cresce só o necessário para segurar, até um limite; passou dele, a peça escorrega.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            270,
            207,
            234,
            189
        ]
    },
    {
        "num": "015",
        "titulo": "Cunhas",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Um empurrão de lado vira uma força enorme para cima; o atrito cobra caro, mas segura a cunha no lugar.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            254,
            231,
            209,
            189
        ]
    },
    {
        "num": "016",
        "titulo": "Parafusos de potência com atrito",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Desenrole a rosca e ela vira uma rampa: apertar é empurrar a carga morro acima.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            254,
            206,
            234,
            193
        ]
    },
    {
        "num": "017",
        "titulo": "Atrito em correias",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Cada grau de abraço multiplica a força: duas voltas no poste e uma mão segura um navio.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            231,
            258,
            143
        ]
    },
    {
        "num": "018",
        "titulo": "Atrito em mancais",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "O atrito no eixo cria um torque pequeno, mas que gira o tempo todo: vira calor.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            207,
            225,
            143
        ]
    },
    {
        "num": "019",
        "titulo": "Centroide de área",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "É o ponto de equilíbrio da figura: recortada em papelão, ela para na ponta de um lápis ali.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            251,
            207,
            226,
            213
        ]
    },
    {
        "num": "020",
        "titulo": "Centroide por áreas compostas",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Divida a peça em formas conhecidas e tire a média das alturas, pesada pelas áreas; furo entra negativo.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            209,
            206,
            187,
            190
        ]
    },
    {
        "num": "021",
        "titulo": "Momento de inércia de área",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Mede o quanto a área está espalhada para longe do eixo; dobrar a altura multiplica por oito.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            231,
            249,
            193
        ]
    },
    {
        "num": "022",
        "titulo": "Teorema dos eixos paralelos",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Para mudar de eixo, some área vezes distância ao quadrado; saindo do centroide, a inércia só aumenta.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            206,
            207,
            209,
            189
        ]
    },
    {
        "num": "023",
        "titulo": "Produto de inércia",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Mostra se a seção é torta em relação aos eixos; quando dá zero, os eixos são os principais.",
        "ref": "Beer e Johnston, Mecânica Vetorial para Engenheiros: Estática",
        "alturas": [
            230,
            206,
            234,
            189
        ]
    },
    {
        "num": "024",
        "titulo": "Cabos com carga concentrada",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Cabo só puxa: entre duas cargas fica reto e, com cargas verticais, a parte horizontal da tração não muda.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            286,
            227,
            209,
            193
        ]
    },
    {
        "num": "025",
        "titulo": "Trabalho virtual",
        "tema": "Estática",
        "cor": "#1f4e9e",
        "resumo": "Imagine um movimento minúsculo: se o mecanismo está em equilíbrio, o trabalho total dele é zero.",
        "ref": "Hibbeler, Estática",
        "alturas": [
            253,
            230,
            226,
            217
        ]
    },
    {
        "num": "026",
        "titulo": "Cinemática retilínea",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Velocidade é a inclinação da posição e aceleração é a inclinação da velocidade; as áreas fazem o caminho de volta.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            253,
            230,
            209,
            193
        ]
    },
    {
        "num": "027",
        "titulo": "Movimento curvilíneo em x e y",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "No lançamento, dois movimentos ao mesmo tempo: de lado, constante; para cima, freado pela gravidade.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            254,
            207,
            230,
            143
        ]
    },
    {
        "num": "028",
        "titulo": "Componentes normal e tangencial",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Em curva há duas acelerações: uma muda a rapidez, outra muda a direção e aponta para dentro.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            208,
            207,
            232,
            193
        ]
    },
    {
        "num": "029",
        "titulo": "Coordenadas polares",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Quando algo gira e se estica ao mesmo tempo, siga a distância r e o ângulo θ.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            254,
            207,
            273,
            165
        ]
    },
    {
        "num": "030",
        "titulo": "Movimento relativo",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "A velocidade de B vista por A é a de B menos a de A: é o que o motorista de A enxerga.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            207,
            227,
            225,
            143
        ]
    },
    {
        "num": "031",
        "titulo": "Movimento dependente com polias",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "O cabo não estica: o que um lado ganha, o outro perde; conte os trechos que seguram a carga.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            226,
            206,
            266,
            189
        ]
    },
    {
        "num": "032",
        "titulo": "Segunda lei de Newton",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Some as forças de um corpo livre: o que sobrar é massa vezes aceleração.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            254,
            230,
            226,
            169
        ]
    },
    {
        "num": "033",
        "titulo": "Trabalho e energia de partículas",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Força ao longo do caminho muda a energia de movimento; o tempo nem entra na conta.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            254,
            230,
            230,
            169
        ]
    },
    {
        "num": "034",
        "titulo": "Conservação de energia",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Sem atrito, altura, velocidade e mola trocam energia entre si, mas o total não muda.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            249,
            207,
            209,
            140
        ]
    },
    {
        "num": "035",
        "titulo": "Potência e eficiência",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Potência é a pressa do trabalho: a mesma carga mais rápida pede motor maior.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            254,
            206,
            254,
            169
        ]
    },
    {
        "num": "036",
        "titulo": "Impulso e quantidade de movimento",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Força durante um tempo muda a quantidade de movimento; alongar o tempo é o que salva no impacto.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            251,
            207,
            254,
            143
        ]
    },
    {
        "num": "037",
        "titulo": "Impacto central",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "O choque conserva a quantidade de movimento; quanto a energia sobra depende do coeficiente de restituição.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            227,
            206,
            209,
            165
        ]
    },
    {
        "num": "038",
        "titulo": "Impacto oblíquo",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Na linha do choque vale a restituição; de lado, sem atrito, nada muda.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            212,
            207,
            210,
            165
        ]
    },
    {
        "num": "039",
        "titulo": "Momento angular",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "É a quantidade de movimento com braço: sem torque externo, encolher o raio faz girar mais rápido.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            211,
            207,
            254,
            169
        ]
    },
    {
        "num": "040",
        "titulo": "Rotação em torno de eixo fixo",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Todos os pontos giram o mesmo ângulo; quem está mais longe do eixo anda mais.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            249,
            206,
            238,
            169
        ]
    },
    {
        "num": "041",
        "titulo": "Movimento plano geral",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Todo movimento no plano é andar com um ponto e girar em volta dele.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            171,
            207,
            234,
            190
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
        "num": "043",
        "titulo": "Aceleração no movimento plano",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "A aceleração entre dois pontos do mesmo corpo tem duas partes: uma que aponta para dentro e outra de lado.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            210,
            231,
            278,
            193
        ]
    },
    {
        "num": "044",
        "titulo": "Aceleração de Coriolis",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Quem anda sobre algo que gira sente um empurrão de lado, mesmo com tudo constante.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            211,
            207,
            238,
            189
        ]
    },
    {
        "num": "045",
        "titulo": "Momento de inércia de massa",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Mede a teimosia para girar: massa longe do eixo pesa pelo quadrado da distância.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            253,
            207,
            207,
            143
        ]
    },
    {
        "num": "046",
        "titulo": "Equações do movimento plano",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Força empurra o centro de massa; momento gira em volta dele: são três equações por corpo.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            211,
            230,
            232,
            169
        ]
    },
    {
        "num": "047",
        "titulo": "Rolamento sem deslizamento",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Na rampa, ganha quem gasta menos energia girando; massa e tamanho não importam.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            212,
            207,
            250,
            169
        ]
    },
    {
        "num": "048",
        "titulo": "Energia de corpos rígidos",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "A energia se divide entre andar e girar; por isso roda que rola desce mais devagar que bloco que desliza.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            253,
            206,
            222,
            189
        ]
    },
    {
        "num": "049",
        "titulo": "Impulso angular de corpos rígidos",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Torque durante um tempo muda o giro; quando duas peças se acoplam, o giro se reparte.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            211,
            207,
            253,
            169
        ]
    },
    {
        "num": "050",
        "titulo": "Efeito giroscópico",
        "tema": "Dinâmica",
        "cor": "#a8326b",
        "resumo": "Um rotor girando não obedece: empurre-o para um lado e ele vira para o outro, a 90°.",
        "ref": "Hibbeler, Dinâmica",
        "alturas": [
            251,
            207,
            254,
            189
        ]
    },
    {
        "num": "051",
        "titulo": "Tensão normal",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "É a força perpendicular ao corte dividida pela área: a mesma carga maltrata mais uma peça fina.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            231,
            287,
            189
        ]
    },
    {
        "num": "052",
        "titulo": "Tensão de cisalhamento",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Aparece quando duas partes tentam deslizar uma sobre a outra; contar os planos de corte é metade da conta.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            254,
            229,
            259,
            193
        ]
    },
    {
        "num": "053",
        "titulo": "Deformação e lei de Hooke",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Deformação é quanto a peça esticou em relação ao tamanho original; na faixa elástica, tensão e deformação andam juntas.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            250,
            206,
            263,
            189
        ]
    },
    {
        "num": "054",
        "titulo": "Coeficiente de Poisson",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Quem estica afina: a deformação lateral é uma fração da longitudinal, com sinal trocado.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            257,
            247,
            193
        ]
    },
    {
        "num": "055",
        "titulo": "Barras com carga axial",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Cada trecho estica conforme a sua força, comprimento e área; o deslocamento da ponta é a soma.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            230,
            254,
            217
        ]
    },
    {
        "num": "056",
        "titulo": "Barras estaticamente indeterminadas",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Quando há mais apoios que equações, falta uma: ela vem da geometria da deformação.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            207,
            289,
            193
        ]
    },
    {
        "num": "057",
        "titulo": "Tensões térmicas",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Dilatar livre não gera tensão; ser impedido de dilatar, sim, e a força pode ser enorme.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            247,
            231,
            263,
            169
        ]
    },
    {
        "num": "058",
        "titulo": "Concentração de tensões",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Furo, rasgo ou canto vivo desvia as linhas de força e cria um pico de tensão bem ao lado.",
        "ref": "Peterson, Stress Concentration Factors; Hibbeler, Resistência dos Materiais",
        "alturas": [
            269,
            231,
            263,
            189
        ]
    },
    {
        "num": "059",
        "titulo": "Torção em eixos circulares",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "O torque faz cada seção girar um pouco; a tensão é zero no centro e máxima na superfície.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            290,
            227,
            254,
            143
        ]
    },
    {
        "num": "060",
        "titulo": "Ângulo de torção",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Diz quanto uma ponta do eixo gira em relação à outra; muitas vezes limita o projeto antes da resistência.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            294,
            227,
            259,
            193
        ]
    },
    {
        "num": "061",
        "titulo": "Torção em tubos de parede fina",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Em perfil fechado o cisalhamento circula como água em um canal; cortar o tubo ao comprido destrói a rigidez.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            254,
            227,
            286,
            217
        ]
    },
    {
        "num": "062",
        "titulo": "Esforço normal, cortante e momento fletor",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Cortar a peça e exigir equilíbrio revela três esforços internos: puxar, cortar e dobrar.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            207,
            263,
            169
        ]
    },
    {
        "num": "063",
        "titulo": "Relações entre carga, cortante e momento",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Cortante é a inclinação do momento e carga é a inclinação do cortante: dá para desenhar os diagramas sem equações.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            231,
            278,
            193
        ]
    },
    {
        "num": "064",
        "titulo": "Flexão em viga biapoiada",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "A carga no meio do vão curva a viga: em cima comprime, embaixo traciona, e a linha neutra não sente tensão.",
        "ref": "Hibbeler, Resistência dos Materiais; Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            290,
            253,
            330,
            217
        ]
    },
    {
        "num": "065",
        "titulo": "Viga em balanço",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Presa em uma ponta e livre na outra: o maior momento está no engaste e a maior flecha na ponta.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            249,
            231,
            267,
            213
        ]
    },
    {
        "num": "066",
        "titulo": "Viga com carga distribuída",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "O peso espalhado produz cortante em reta e momento em parábola, com máximo no meio do vão.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            249,
            253,
            287,
            189
        ]
    },
    {
        "num": "067",
        "titulo": "Cisalhamento transversal em vigas",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "O cortante tenta fazer as camadas da viga escorregarem; o pico fica na linha neutra, onde a flexão é zero.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            251,
            207,
            239,
            169
        ]
    },
    {
        "num": "068",
        "titulo": "Fluxo de cisalhamento",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "É a força por milímetro que tenta separar peças unidas; define pregos, soldas e parafusos ao longo da viga.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            284,
            207,
            243,
            193
        ]
    },
    {
        "num": "069",
        "titulo": "Flexão assimétrica",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Se a carga não age em um eixo principal, a viga dobra em duas direções e a linha neutra inclina.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            254,
            227,
            247,
            213
        ]
    },
    {
        "num": "070",
        "titulo": "Vigas compostas",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Dois materiais colados deformam juntos; trocando a seção por uma equivalente, a conta volta a ser simples.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            282,
            207,
            267,
            193
        ]
    },
    {
        "num": "071",
        "titulo": "Carregamentos combinados",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Ache cada tensão em separado e some no mesmo ponto: normais com normais, cisalhantes com cisalhantes.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            254,
            207,
            243,
            193
        ]
    },
    {
        "num": "072",
        "titulo": "Transformação de tensões",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Girar o corte muda os números, mas não o estado de tensão: há uma direção em que o cisalhamento some.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            206,
            222,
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
        "num": "074",
        "titulo": "Tensões principais e cisalhamento máximo",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Todo ponto tem três direções sem cisalhamento; o maior τ vem da diferença entre a maior e a menor tensão.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            207,
            240,
            189
        ]
    },
    {
        "num": "075",
        "titulo": "Roseta de extensômetros",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Três sensores colados em ângulos conhecidos bastam para descobrir todas as tensões naquele ponto.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            251,
            207,
            222,
            165
        ]
    },
    {
        "num": "076",
        "titulo": "Vasos de pressão de parede fina",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "A parede fina trabalha como membrana; no cilindro, a tensão que abre o costado é o dobro da que solta a tampa.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            227,
            280,
            143
        ]
    },
    {
        "num": "077",
        "titulo": "Vasos de pressão de parede espessa",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Em parede grossa a tensão não é uniforme: a camada de dentro sofre muito mais que a de fora.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            251,
            207,
            238,
            193
        ]
    },
    {
        "num": "078",
        "titulo": "Deflexão por integração",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "A curvatura é o momento dividido pela rigidez; integrando duas vezes chega-se à flecha.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            254,
            207,
            329,
            169
        ]
    },
    {
        "num": "079",
        "titulo": "Deflexão por superposição",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Se tudo é elástico, o efeito de várias cargas é a soma dos efeitos de cada uma, tirados de tabela.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            230,
            278,
            214
        ]
    },
    {
        "num": "080",
        "titulo": "Flambagem de Euler",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Barra esbelta comprimida não esmaga: de repente ela entorta para o lado, bem antes de escoar.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            250,
            227,
            267,
            169
        ]
    },
    {
        "num": "081",
        "titulo": "Carga excêntrica em colunas",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Se a carga entra fora do centro, a coluna já nasce dobrada: a flecha cresce sem parar conforme chega perto da carga crítica.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            253,
            259,
            193
        ]
    },
    {
        "num": "082",
        "titulo": "Energia de deformação",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "A peça guarda como mola o trabalho que recebeu; por isso uma pancada vale muito mais que o mesmo peso parado.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            253,
            207,
            273,
            193
        ]
    },
    {
        "num": "083",
        "titulo": "Teorema de Castigliano",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Derivar a energia em relação a uma força dá o deslocamento no ponto e na direção dela.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            253,
            231,
            263,
            169
        ]
    },
    {
        "num": "084",
        "titulo": "Módulo de resistência de seções",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Com a mesma quantidade de material, a seção que joga área para longe da linha neutra aguenta muito mais flexão.",
        "ref": "Hibbeler, Resistência dos Materiais",
        "alturas": [
            254,
            257,
            263,
            193
        ]
    },
    {
        "num": "085",
        "titulo": "Critérios de Tresca e von Mises",
        "tema": "Resistência dos Materiais",
        "cor": "#c2273d",
        "resumo": "Tresca olha o maior cisalhamento; von Mises olha a energia que distorce: os dois ignoram pressão igual por todos os lados.",
        "ref": "Beer e Johnston, Mecânica dos Materiais",
        "alturas": [
            254,
            207,
            247,
            169
        ]
    },
    {
        "num": "086",
        "titulo": "Estruturas CCC, CFC e HC",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Metais empilham átomos de três jeitos principais; o arranjo decide se o metal amassa fácil ou não.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            294,
            227,
            246,
            213
        ]
    },
    {
        "num": "087",
        "titulo": "Índices de Miller",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Três números pequenos dizem a orientação de um plano ou de uma direção dentro do cristal.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            270,
            227,
            269,
            213
        ]
    },
    {
        "num": "088",
        "titulo": "Fator de empacotamento",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "É a parte da célula ocupada de verdade por átomos; o resto é vazio, onde cabem átomos pequenos como o carbono.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            269,
            231,
            226,
            213
        ]
    },
    {
        "num": "089",
        "titulo": "Defeitos cristalinos",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Nenhum cristal é perfeito, e ainda bem: os defeitos permitem deformar, endurecer e difundir.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            253,
            257,
            249,
            165
        ]
    },
    {
        "num": "090",
        "titulo": "Discordâncias e escorregamento",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Metal escoa como tapete com uma ruga: a discordância anda e o cristal desliza sem quebrar todas as ligações de uma vez.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            253,
            207,
            267,
            193
        ]
    },
    {
        "num": "091",
        "titulo": "Difusão e leis de Fick",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Átomos andam do lugar cheio para o vazio, e com calor andam muito mais depressa; é a base da cementação.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            294,
            207,
            247,
            169
        ]
    },
    {
        "num": "092",
        "titulo": "Curva tensão-deformação",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "O ensaio de tração conta a vida inteira do material: estica elástico, escoa, encrua, estrangula e rompe.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            253,
            231,
            287,
            189
        ]
    },
    {
        "num": "093",
        "titulo": "Dureza e escalas",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Mede a resistência a ser marcado: rápida, barata e quase não estraga a peça.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; ASTM E10, E18, E92",
        "alturas": [
            251,
            227,
            230,
            193
        ]
    },
    {
        "num": "094",
        "titulo": "Tenacidade e ensaio Charpy",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Um martelo quebra uma barrinha com entalhe; quanto menos ele sobe depois, mais energia a peça engoliu.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; ISO 148-1",
        "alturas": [
            254,
            207,
            247,
            169
        ]
    },
    {
        "num": "095",
        "titulo": "Transição dúctil-frágil",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Alguns aços que dobram no calor quebram como vidro no frio; o que muda é a temperatura.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; EN 10025-2",
        "alturas": [
            254,
            303,
            278,
            274
        ]
    },
    {
        "num": "096",
        "titulo": "Encruamento",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Amassar a frio enche o metal de discordâncias que se travam: fica mais forte e menos dúctil.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            254,
            231,
            202,
            169
        ]
    },
    {
        "num": "097",
        "titulo": "Recuperação e recristalização",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Aquecer metal encruado apaga o encruamento em três fases: alivia, renova os grãos e, se passar do ponto, engrossa.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            250,
            231,
            243,
            189
        ]
    },
    {
        "num": "098",
        "titulo": "Endurecimento por solução sólida",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Átomos estranhos espalhados na rede a deformam e atrapalham as discordâncias.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            251,
            231,
            293,
            189
        ]
    },
    {
        "num": "099",
        "titulo": "Endurecimento por precipitação",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Dissolve, congela e envelhece: partículas minúsculas nascem no grão e barram as discordâncias.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            254,
            207,
            222,
            213
        ]
    },
    {
        "num": "100",
        "titulo": "Regra das fases e da alavanca",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "A regra das fases diz quantas variáveis dá para mexer; a da alavanca diz quanto há de cada fase.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            294,
            207,
            283,
            217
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
        "num": "102",
        "titulo": "Aços hipo e hipereutetoides",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Abaixo de 0,76% de carbono sobra ferrita; acima sobra cementita nos contornos, que endurece e fragiliza.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            250,
            227,
            200,
            169
        ]
    },
    {
        "num": "103",
        "titulo": "Ferros fundidos",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Têm mais de 2,14% de carbono; o formato da grafita manda em tudo.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; ISO 185, ISO 1083",
        "alturas": [
            250,
            227,
            198,
            143
        ]
    },
    {
        "num": "104",
        "titulo": "Aços inoxidáveis",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Com 10,5% de cromo ou mais, nasce uma película invisível que se refaz sozinha quando riscada.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; AWS A5.4",
        "alturas": [
            270,
            257,
            242,
            140
        ]
    },
    {
        "num": "105",
        "titulo": "Ligas de alumínio",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Um terço do peso do aço; umas endurecem por amassar, outras por tratamento térmico.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            249,
            207,
            292,
            169
        ]
    },
    {
        "num": "106",
        "titulo": "Ligas de cobre",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Conduzem bem e resistem à corrosão; o nome muda conforme o elemento que entra.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            250,
            257,
            285,
            220
        ]
    },
    {
        "num": "107",
        "titulo": "Polímeros",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "São cadeias enormes emaranhadas; se deslizam, o plástico derrete, se estão amarradas, ele degrada sem derreter.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            253,
            230,
            222,
            213
        ]
    },
    {
        "num": "108",
        "titulo": "Cerâmicas",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Duras, leves e resistentes ao calor, mas sem escorregamento: qualquer trinca pequena decide a quebra.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            253,
            206,
            245,
            189
        ]
    },
    {
        "num": "109",
        "titulo": "Compósitos e regra das misturas",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "A fibra carrega, a matriz segura e distribui; a direção da fibra vale mais que a quantidade.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            247,
            227,
            239,
            165
        ]
    },
    {
        "num": "110",
        "titulo": "Seleção de materiais e índices de Ashby",
        "tema": "Ciência dos Materiais",
        "cor": "#8a4b08",
        "resumo": "Escolher material é maximizar uma razão de propriedades, que depende da forma da peça e do que se quer.",
        "ref": "Ashby, Seleção de Materiais no Projeto Mecânico",
        "alturas": [
            253,
            207,
            300,
            189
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
        "num": "112",
        "titulo": "Curvas CCT",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "É a TTT da vida real: o aço esfria sem parar, e as curvas descem e andam para a direita.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            227,
            207,
            234,
            165
        ]
    },
    {
        "num": "113",
        "titulo": "Recozimento",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Esquenta e deixa esfriar no forno: o aço fica mole, dúctil e sem tensões, pronto para trabalhar.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            211,
            230,
            222,
            189
        ]
    },
    {
        "num": "114",
        "titulo": "Normalização",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Aquece um pouco mais e esfria ao ar: grão fino e estrutura igual em toda a peça.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            207,
            207,
            258,
            140
        ]
    },
    {
        "num": "115",
        "titulo": "Têmpera",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Resfriar rápido prende o carbono dentro do ferro: nasce a martensita, dura e quebradiça.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            249,
            257,
            247,
            165
        ]
    },
    {
        "num": "116",
        "titulo": "Revenimento",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Reaquecer a martensita troca um pouco de dureza por muita tenacidade; quem manda é a temperatura.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; Shigley, Projeto de Engenharia Mecânica",
        "alturas": [
            249,
            207,
            263,
            193
        ]
    },
    {
        "num": "117",
        "titulo": "Austêmpera e martêmpera",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Um banho quente no meio do caminho evita trinca: em uma vira bainita, na outra só iguala a temperatura.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            212,
            206,
            220,
            189
        ]
    },
    {
        "num": "118",
        "titulo": "Temperabilidade e ensaio Jominy",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Dureza máxima vem do carbono; até que profundidade ela chega vem dos elementos de liga.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; ASTM A255",
        "alturas": [
            227,
            227,
            247,
            165
        ]
    },
    {
        "num": "119",
        "titulo": "Cementação",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Carbono entra pela superfície de um aço mole: fora fica duro contra desgaste, dentro continua tenaz.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            208,
            231,
            253,
            190
        ]
    },
    {
        "num": "120",
        "titulo": "Nitretação",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Nitrogênio a 520 °C endurece a superfície sem têmpera: a peça pronta quase não empena.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            266,
            231,
            298,
            193
        ]
    },
    {
        "num": "121",
        "titulo": "Têmpera por indução",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Uma bobina esquenta só a casca em segundos; quanto maior a frequência, mais fina a camada.",
        "ref": "Chiaverini, Aços e Ferros Fundidos",
        "alturas": [
            254,
            230,
            207,
            169
        ]
    },
    {
        "num": "122",
        "titulo": "Preparação metalográfica",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Metalografia é polir até virar espelho e atacar para o contraste aparecer; pressa cria defeitos falsos.",
        "ref": "Colpaert, Metalografia dos Produtos Siderúrgicos Comuns; ASTM E3",
        "alturas": [
            253,
            207,
            285,
            169
        ]
    },
    {
        "num": "123",
        "titulo": "Tamanho de grão",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Conte quantos contornos uma linha cruza: grão pequeno significa mais resistência e mais tenacidade.",
        "ref": "ASTM E112; Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            251,
            207,
            263,
            143
        ]
    },
    {
        "num": "124",
        "titulo": "Microestruturas dos aços",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "O mesmo aço muda de cara conforme o resfriamento, e a cara diz a dureza.",
        "ref": "Colpaert, Metalografia dos Produtos Siderúrgicos Comuns; Callister e Rethwisch, Ciência e Engenharia de Materiais",
        "alturas": [
            208,
            207,
            222,
            217
        ]
    },
    {
        "num": "125",
        "titulo": "Sensitização de inoxidáveis",
        "tema": "Tratamentos Térmicos e Metalografia",
        "cor": "#b3400f",
        "resumo": "Entre 450 e 850 °C o cromo vai para os contornos formar carboneto; ao lado deles o inox deixa de ser inox.",
        "ref": "Callister e Rethwisch, Ciência e Engenharia de Materiais; ASTM A262",
        "alturas": [
            170,
            207,
            205,
            189
        ]
    },
    {
        "num": "126",
        "titulo": "Sistema, volume de controle e propriedades",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Antes de qualquer conta, desenhe a fronteira: o que está dentro é o sistema, o que cruza é massa, calor ou trabalho.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            257,
            247,
            193
        ]
    },
    {
        "num": "127",
        "titulo": "Lei zero e temperatura",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Se dois corpos estão em equilíbrio com um terceiro, estão entre si; por isso um termômetro funciona.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            211,
            230,
            243,
            169
        ]
    },
    {
        "num": "128",
        "titulo": "Pressão absoluta e manométrica",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Absoluta conta a partir do vácuo perfeito; manométrica conta a partir da atmosfera do lugar.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            250,
            257,
            206,
            189
        ]
    },
    {
        "num": "129",
        "titulo": "Mudança de fase da água",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Aquecida a pressão constante, a água esquenta, ferve com temperatura parada e só depois superaquece.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            227,
            231,
            247,
            217
        ]
    },
    {
        "num": "130",
        "titulo": "Tabelas de vapor e título",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "O título diz quanto da mistura já é vapor; com ele, qualquer propriedade sai de uma média entre líquido e vapor.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            254,
            257,
            222,
            193
        ]
    },
    {
        "num": "131",
        "titulo": "Gás ideal",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Quando as moléculas estão longe umas das outras, pressão, volume e temperatura se ligam por uma equação simples.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            293,
            231,
            267,
            143
        ]
    },
    {
        "num": "132",
        "titulo": "Fator de compressibilidade",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Z mede quanto um gás foge do ideal; reduzido pelo ponto crítico, quase todo gás segue a mesma carta.",
        "ref": "Çengel e Boles, Termodinâmica. Curvas: CoolProp",
        "alturas": [
            254,
            206,
            278,
            217
        ]
    },
    {
        "num": "133",
        "titulo": "Trabalho de fronteira",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "O gás empurra o pistão; o trabalho é a área sob a curva no diagrama p-V, e muda com o caminho.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            227,
            247,
            169
        ]
    },
    {
        "num": "134",
        "titulo": "Processos politrópicos",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Uma só equação cobre vários processos: basta mudar o expoente n.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            207,
            246,
            193
        ]
    },
    {
        "num": "135",
        "titulo": "Primeira lei em sistema fechado",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Energia não some: o que entra como calor ou trabalho fica guardado como energia interna.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            227,
            247,
            169
        ]
    },
    {
        "num": "136",
        "titulo": "Calores específicos",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Dizem quanta energia 1 kg precisa para subir 1 grau; a pressão constante gasta mais, porque o gás também empurra.",
        "ref": "Çengel e Boles, Termodinâmica; Van Wylen",
        "alturas": [
            254,
            207,
            222,
            190
        ]
    },
    {
        "num": "137",
        "titulo": "Primeira lei em volume de controle",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Massa que entra traz energia; em regime permanente, tudo o que entra por segundo sai por segundo.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            251,
            207,
            218,
            169
        ]
    },
    {
        "num": "138",
        "titulo": "Bocais e difusores",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "O bocal troca entalpia por velocidade; o difusor faz o contrário e recupera pressão.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            207,
            182,
            165
        ]
    },
    {
        "num": "139",
        "titulo": "Turbinas e compressores",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "A turbina tira trabalho da queda de entalpia; o compressor gasta trabalho para elevar a pressão.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            254,
            207,
            246,
            193
        ]
    },
    {
        "num": "140",
        "titulo": "Válvulas de expansão",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Derrubam a pressão sem fazer trabalho; a entalpia fica igual e parte do líquido vira vapor frio.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            212,
            207,
            247,
            193
        ]
    },
    {
        "num": "141",
        "titulo": "Trocadores de calor na primeira lei",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Dois fluidos trocam calor sem se misturar; o que um perde o outro ganha.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            251,
            227,
            265,
            213
        ]
    },
    {
        "num": "142",
        "titulo": "Câmaras de mistura",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Correntes se juntam na mesma pressão; a saída tem a média das entalpias, pesada pelas vazões.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            231,
            259,
            189
        ]
    },
    {
        "num": "143",
        "titulo": "Segunda lei",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "A primeira lei conta a energia; a segunda diz o sentido: calor desce sozinho e nenhuma máquina converte todo o calor em trabalho.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            207,
            247,
            169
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
        "num": "145",
        "titulo": "Entropia",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Mede o quanto a energia ficou espalhada; em qualquer processo real, a do universo aumenta.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            272,
            257,
            222,
            189
        ]
    },
    {
        "num": "146",
        "titulo": "Diagrama T-s",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "A área sob a curva é o calor trocado em processo reversível; processos ideais viram linhas verticais.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            253,
            207,
            206,
            166
        ]
    },
    {
        "num": "147",
        "titulo": "Processos isentrópicos",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Sem troca de calor e sem atrito, a entropia não muda; é o ideal de turbinas, compressores, bocais e bombas.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            207,
            222,
            193
        ]
    },
    {
        "num": "148",
        "titulo": "Eficiência isentrópica",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Compara a máquina real com a mesma máquina sem perdas, entre as mesmas pressões.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            250,
            207,
            247,
            189
        ]
    },
    {
        "num": "149",
        "titulo": "Exergia",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "É a parte da energia que ainda pode virar trabalho até o sistema empatar com o ambiente.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            207,
            232,
            166
        ]
    },
    {
        "num": "150",
        "titulo": "Destruição de exergia",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Atrito, mistura e calor com grande diferença de temperatura gastam oportunidade de trabalho para sempre.",
        "ref": "Moran e Shapiro, Princípios de Termodinâmica para Engenharia",
        "alturas": [
            254,
            253,
            222,
            217
        ]
    },
    {
        "num": "151",
        "titulo": "Misturas de gases",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Cada gás se comporta como se ocupasse o volume sozinho; as pressões parciais se somam.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            231,
            247,
            169
        ]
    },
    {
        "num": "152",
        "titulo": "Psicrometria",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "O ar sempre leva um pouco de vapor de água; umidade relativa diz quão perto esse vapor está da saturação.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            272,
            207,
            243,
            217
        ]
    },
    {
        "num": "153",
        "titulo": "Carta psicrométrica",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Um só gráfico reúne temperatura, umidade e entalpia do ar; cada processo de climatização vira uma direção.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            252,
            207,
            243,
            213
        ]
    },
    {
        "num": "154",
        "titulo": "Combustão e relação ar-combustível",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "Queimar é balancear átomos; ar de menos deixa CO e fuligem, ar demais esfria a chama.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            286,
            207,
            243,
            169
        ]
    },
    {
        "num": "155",
        "titulo": "Temperatura adiabática de chama",
        "tema": "Termodinâmica",
        "cor": "#a63a1e",
        "resumo": "É a temperatura mais alta que a queima alcança se nenhum calor escapar: toda a energia fica nos gases.",
        "ref": "Turns, Introdução à Combustão; Çengel e Boles, Termodinâmica. Entalpias: NIST",
        "alturas": [
            269,
            207,
            267,
            217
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
        "num": "157",
        "titulo": "Rankine com reaquecimento",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O vapor expande um pouco, volta à caldeira para esquentar de novo e expande até o fim: sai mais seco e produz mais.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            252,
            256,
            289,
            189
        ]
    },
    {
        "num": "158",
        "titulo": "Rankine regenerativo",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Um pouco de vapor é desviado da turbina para esquentar a água de alimentação; a caldeira gasta menos.",
        "ref": "Çengel e Boles, Termodinâmica. Dados: CoolProp",
        "alturas": [
            253,
            230,
            267,
            193
        ]
    },
    {
        "num": "159",
        "titulo": "Cogeração",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "A mesma queima gera eletricidade e vapor para o processo; o calor que iria para a torre vira produto.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            231,
            285,
            193
        ]
    },
    {
        "num": "160",
        "titulo": "Ciclo Brayton",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Comprime ar, queima combustível a pressão constante e expande na turbina; boa parte do trabalho volta para o compressor.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            288,
            227,
            289,
            217
        ]
    },
    {
        "num": "161",
        "titulo": "Brayton com regeneração",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O escape ainda quente aquece o ar que sai do compressor; a câmara queima menos para chegar à mesma temperatura.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            207,
            247,
            189
        ]
    },
    {
        "num": "162",
        "titulo": "Ciclo combinado",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O escape da turbina a gás ainda ferve água: o ciclo a vapor aproveita o que o Brayton jogaria fora.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            252,
            231,
            260,
            165
        ]
    },
    {
        "num": "163",
        "titulo": "Ciclo Otto",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Modelo do motor de centelha: comprime a mistura, solta o calor de uma vez com volume quase parado e expande.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            207,
            285,
            217
        ]
    },
    {
        "num": "164",
        "titulo": "Ciclo Diesel",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Só o ar é comprimido; ele fica tão quente que o combustível injetado queima sozinho, com pressão quase constante.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            206,
            263,
            189
        ]
    },
    {
        "num": "165",
        "titulo": "Ciclo dual",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Divide a queima em duas partes, uma a volume constante e outra a pressão constante: é o que mais lembra o motor real.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            253,
            206,
            263,
            193
        ]
    },
    {
        "num": "166",
        "titulo": "Motores de quatro tempos",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Admite, comprime, expande e exaure: um ciclo de trabalho a cada duas voltas do virabrequim.",
        "ref": "Heywood, Internal Combustion Engine Fundamentals",
        "alturas": [
            290,
            231,
            242,
            193
        ]
    },
    {
        "num": "167",
        "titulo": "Motores de dois tempos",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Faz tudo em uma volta: enquanto os gases saem pela janela de escape, a mistura nova entra e os empurra.",
        "ref": "Heywood, Internal Combustion Engine Fundamentals",
        "alturas": [
            253,
            257,
            226,
            217
        ]
    },
    {
        "num": "168",
        "titulo": "Parâmetros de desempenho de motores",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Torque, potência, pressão média e consumo específico permitem comparar motores de qualquer tamanho.",
        "ref": "Heywood, Internal Combustion Engine Fundamentals",
        "alturas": [
            271,
            206,
            309,
            189
        ]
    },
    {
        "num": "169",
        "titulo": "Turboalimentação",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Os gases de escape movem uma turbina que empurra mais ar para o cilindro: mais ar, mais combustível, mais potência.",
        "ref": "Heywood, Internal Combustion Engine Fundamentals",
        "alturas": [
            269,
            231,
            266,
            213
        ]
    },
    {
        "num": "170",
        "titulo": "Caldeiras flamotubulares",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O fogo passa por dentro dos tubos e a água fica em volta; simples e robusta, para pressão e vazão moderadas.",
        "ref": "Bazzo, Geração de Vapor; NR-13",
        "alturas": [
            250,
            227,
            266,
            238
        ]
    },
    {
        "num": "171",
        "titulo": "Caldeiras aquatubulares",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "A água passa por dentro dos tubos e o fogo por fora; aguenta alta pressão, grande vazão e superaquecimento.",
        "ref": "Bazzo, Geração de Vapor",
        "alturas": [
            271,
            282,
            206,
            213
        ]
    },
    {
        "num": "172",
        "titulo": "Rendimento de caldeiras",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Pode-se medir o que entra e sai, ou somar as perdas; o método das perdas mostra onde economizar.",
        "ref": "EN 12952 e 12953; Bazzo, Geração de Vapor",
        "alturas": [
            270,
            207,
            232,
            190
        ]
    },
    {
        "num": "173",
        "titulo": "Turbinas a vapor",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O vapor acelera em bocais e empurra palhetas; na de ação a pressão cai só no bocal, na de reação cai também no rotor.",
        "ref": "Dixon e Hall, Fluid Mechanics and Thermodynamics of Turbomachinery; Çengel e Boles, Termodinâmica",
        "alturas": [
            254,
            231,
            265,
            193
        ]
    },
    {
        "num": "174",
        "titulo": "Turbinas a gás",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "Compressor axial, câmaras de combustão e turbina no mesmo eixo; a potência cai em dia quente porque o ar fica rarefeito.",
        "ref": "Boyce, Gas Turbine Engineering Handbook. Correção típica; use a do fabricante",
        "alturas": [
            285,
            207,
            245,
            217
        ]
    },
    {
        "num": "175",
        "titulo": "Condensadores e torres de resfriamento",
        "tema": "Máquinas Térmicas",
        "cor": "#c94a00",
        "resumo": "O condensador cria o vácuo que dá força à turbina; a torre joga o calor no ar evaporando um pouco da água.",
        "ref": "Çengel e Boles, Termodinâmica; Bazzo, Geração de Vapor",
        "alturas": [
            295,
            207,
            309,
            217
        ]
    },
    {
        "num": "176",
        "titulo": "Viscosidade e lei de Newton",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Viscosidade é a resistência do fluido a deslizar em camadas; a tensão cresce com a taxa de deformação.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            290,
            253,
            269,
            213
        ]
    },
    {
        "num": "177",
        "titulo": "Pressão hidrostática",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Em fluido parado, a pressão só depende da profundidade, nunca do formato do recipiente.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            253,
            227,
            247,
            217
        ]
    },
    {
        "num": "178",
        "titulo": "Manometria",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Um líquido em repouso dentro do tubo pesa a diferença de pressão: basta seguir o caminho somando e subtraindo colunas.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            291,
            257,
            242,
            193
        ]
    },
    {
        "num": "179",
        "titulo": "Forças em superfícies submersas",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "A força vale a pressão no centroide vezes a área, mas age abaixo dele, porque embaixo a pressão é maior.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            294,
            231,
            263,
            169
        ]
    },
    {
        "num": "180",
        "titulo": "Empuxo e flutuação",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O líquido empurra para cima com o peso do volume deslocado; se isso empata com o peso do corpo, ele flutua.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            273,
            207,
            262,
            213
        ]
    },
    {
        "num": "181",
        "titulo": "Linhas de corrente",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "São tangentes à velocidade em cada ponto; onde se apertam, o fluido acelera.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            210,
            207,
            265,
            213
        ]
    },
    {
        "num": "182",
        "titulo": "Conservação de massa",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O que entra menos o que sai é o que acumula; em regime permanente, tudo o que entra sai.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            252,
            207,
            256,
            213
        ]
    },
    {
        "num": "183",
        "titulo": "Quantidade de movimento",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Para desviar ou acelerar um jato é preciso força; o jato devolve a mesma força na peça.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            251,
            282,
            249,
            213
        ]
    },
    {
        "num": "184",
        "titulo": "Equação de Bernoulli",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Sem atrito, a soma de pressão, velocidade e altura fica igual ao longo de uma linha de corrente.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            253,
            282,
            247,
            193
        ]
    },
    {
        "num": "185",
        "titulo": "Equação da energia",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "É Bernoulli com a conta completa: bomba acrescenta, turbina retira e o atrito consome.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            250,
            278,
            267,
            193
        ]
    },
    {
        "num": "186",
        "titulo": "Número de Reynolds",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Compara inércia com viscosidade; decide se o escoamento segue em camadas ou se agita em turbilhões.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            294,
            253,
            227,
            166
        ]
    },
    {
        "num": "187",
        "titulo": "Escoamento laminar em tubos",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O perfil é uma parábola exata; a perda de pressão é proporcional à vazão e muito sensível ao diâmetro.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            296,
            231,
            267,
            193
        ]
    },
    {
        "num": "188",
        "titulo": "Escoamento turbulento em tubos",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Turbilhões misturam o fluido e achatam o perfil; junto da parede sobra uma subcamada fina onde manda a viscosidade.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            291,
            207,
            272,
            169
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
        "num": "190",
        "titulo": "Perda de carga distribuída",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O atrito com a parede consome energia a cada metro; a pressão cai em linha reta ao longo do tubo.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            294,
            206,
            247,
            193
        ]
    },
    {
        "num": "191",
        "titulo": "Perda de carga localizada",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Cada curva, válvula ou mudança de seção desprende o fluxo da parede e gasta energia em turbilhões.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            254,
            207,
            272,
            217
        ]
    },
    {
        "num": "192",
        "titulo": "Tubulações em série e paralelo",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Em série a vazão é a mesma e as perdas somam; em paralelo a perda é a mesma e as vazões somam.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            254,
            206,
            298,
            165
        ]
    },
    {
        "num": "193",
        "titulo": "Medidores de vazão",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Estrangular o tubo acelera o fluido e derruba a pressão; a queda medida revela a vazão.",
        "ref": "ISO 5167; Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            294,
            231,
            273,
            189
        ]
    },
    {
        "num": "194",
        "titulo": "Tubo de Pitot",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Parar o fluido de frente converte velocidade em pressão; a diferença para a pressão lateral dá a velocidade.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            294,
            231,
            207,
            193
        ]
    },
    {
        "num": "195",
        "titulo": "Análise dimensional e teorema Pi",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Agrupar variáveis em números sem unidade reduz ensaios: muitas curvas viram uma só.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            269,
            253,
            240,
            189
        ]
    },
    {
        "num": "196",
        "titulo": "Semelhança e modelos",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Um modelo pequeno representa o real se for proporcional na forma e repetir os números adimensionais que mandam.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            254,
            207,
            247,
            217
        ]
    },
    {
        "num": "197",
        "titulo": "Camada-limite",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Perto da parede o fluido vai de zero à velocidade livre em uma faixa fina; é ali que nasce o atrito.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            293,
            206,
            326,
            189
        ]
    },
    {
        "num": "198",
        "titulo": "Arrasto e sustentação",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O fluido empurra o corpo de frente (arrasto) e de lado (sustentação); a forma decide qual domina.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            291,
            253,
            247,
            193
        ]
    },
    {
        "num": "199",
        "titulo": "Equações de Navier-Stokes",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "São a segunda lei de Newton para um pedacinho de fluido: massa vezes aceleração igual a pressão, viscosidade e peso.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            254,
            231,
            298,
            217
        ]
    },
    {
        "num": "200",
        "titulo": "Número de Mach e velocidade do som",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "O som é a rapidez com que a pressão avisa o fluido à frente; mais rápido que isso, o aviso vira onda de choque.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            294,
            231,
            222,
            165
        ]
    },
    {
        "num": "201",
        "titulo": "Escoamento em bocais convergentes-divergentes",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Para passar do som, o canal precisa estreitar e depois alargar; na garganta o Mach chega a 1.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            251,
            257,
            272,
            217
        ]
    },
    {
        "num": "202",
        "titulo": "Onda de choque normal",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Uma frente finíssima onde o escoamento cai de supersônico para subsônico; pressão salta e energia útil se perde.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            288,
            257,
            253,
            193
        ]
    },
    {
        "num": "203",
        "titulo": "Escoamento em canais abertos",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "A gravidade empurra, a parede segura; a superfície livre se ajusta à vazão e à declividade.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            295,
            207,
            249,
            193
        ]
    },
    {
        "num": "204",
        "titulo": "Golpe de aríete",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Fechar a válvula depressa para a coluna de líquido; a energia do movimento vira uma onda de pressão que vai e volta.",
        "ref": "White, Mecânica dos Fluidos",
        "alturas": [
            294,
            227,
            239,
            213
        ]
    },
    {
        "num": "205",
        "titulo": "Fluidos não newtonianos",
        "tema": "Mecânica dos Fluidos",
        "cor": "#0077a3",
        "resumo": "Neles a viscosidade muda com o ritmo da deformação; alguns só escoam depois de uma tensão mínima.",
        "ref": "Chhabra e Richardson, Non-Newtonian Flow; White, Mecânica dos Fluidos",
        "alturas": [
            254,
            206,
            222,
            217
        ]
    },
    {
        "num": "206",
        "titulo": "Classificação das bombas",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Turbobombas dão velocidade ao líquido e depois a trocam por pressão; bombas volumétricas prendem um volume e o empurram.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            314,
            256,
            240,
            217
        ]
    },
    {
        "num": "207",
        "titulo": "Triângulos de velocidade",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "No rotor, a velocidade absoluta é a soma da velocidade do metal com a velocidade do líquido em relação à pá.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            294,
            278,
            305,
            189
        ]
    },
    {
        "num": "208",
        "titulo": "Equação de Euler das turbomáquinas",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "O torque no eixo é a variação da quantidade de movimento angular do líquido entre a entrada e a saída do rotor.",
        "ref": "Fox e McDonald, Introdução à Mecânica dos Fluidos",
        "alturas": [
            293,
            253,
            267,
            213
        ]
    },
    {
        "num": "209",
        "titulo": "Curvas de bombas centrífugas",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "A curva do fabricante mostra tudo que a bomba faz em cada vazão: altura, rendimento, potência e NPSH requerido.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            294,
            257,
            267,
            193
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
        "num": "211",
        "titulo": "NPSH e cavitação",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Se a pressão na entrada do rotor cai até a pressão de vapor, o líquido ferve e as bolhas implodem no metal.",
        "ref": "White, Mecânica dos Fluidos; Macintyre, Bombas e Instalações de Bombeamento; ANSI/HI 9.6.1",
        "alturas": [
            294,
            327,
            306,
            278
        ]
    },
    {
        "num": "212",
        "titulo": "Bombas em série e paralelo",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Em série somam-se as alturas na mesma vazão; em paralelo somam-se as vazões na mesma altura.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            212,
            253,
            247,
            217
        ]
    },
    {
        "num": "213",
        "titulo": "Leis de afinidade",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Mudou a rotação? A vazão muda na mesma proporção, a altura ao quadrado e a potência ao cubo.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            253,
            230,
            247,
            217
        ]
    },
    {
        "num": "214",
        "titulo": "Rotação específica",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Um número só, feito com n, Q e H do melhor rendimento, indica o formato de rotor que rende mais.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            254,
            257,
            265,
            217
        ]
    },
    {
        "num": "215",
        "titulo": "Potência e rendimento de bombas",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Da tomada ao líquido, a energia passa por motor e bomba; cada etapa cobra a sua perda.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            294,
            282,
            247,
            189
        ]
    },
    {
        "num": "216",
        "titulo": "Bombas de deslocamento positivo",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "A cada volta sai o mesmo volume; a pressão é a que a linha exigir, até algo ceder.",
        "ref": "Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            294,
            231,
            272,
            193
        ]
    },
    {
        "num": "217",
        "titulo": "Ventiladores",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Movem gás com pequeno aumento de pressão; o ponto de trabalho é o cruzamento da curva do ventilador com a do duto.",
        "ref": "Macintyre, Ventilação Industrial e Controle da Poluição",
        "alturas": [
            295,
            282,
            202,
            217
        ]
    },
    {
        "num": "218",
        "titulo": "Compressores alternativos",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "O pistão aspira, comprime e descarrega; o gás preso no espaço morto se expande e rouba parte da aspiração.",
        "ref": "Rodrigues, Compressores Industriais",
        "alturas": [
            295,
            231,
            222,
            217
        ]
    },
    {
        "num": "219",
        "titulo": "Compressores centrífugos",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "O impelidor acelera o gás e o difusor freia o fluxo, trocando velocidade por pressão.",
        "ref": "Rodrigues, Compressores Industriais",
        "alturas": [
            293,
            231,
            309,
            193
        ]
    },
    {
        "num": "220",
        "titulo": "Surge em compressores",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Com vazão baixa demais, o gás volta pelo compressor e o fluxo oscila com violência; é preciso manter vazão mínima.",
        "ref": "Rodrigues, Compressores Industriais",
        "alturas": [
            253,
            257,
            302,
            217
        ]
    },
    {
        "num": "221",
        "titulo": "Compressão em estágios",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Comprimir em etapas e resfriar no caminho aproxima o processo da isoterma e poupa trabalho.",
        "ref": "Çengel e Boles, Termodinâmica",
        "alturas": [
            294,
            231,
            262,
            189
        ]
    },
    {
        "num": "222",
        "titulo": "Turbina Pelton",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Um jato livre bate em conchas e volta quase para trás; serve para queda alta e vazão pequena.",
        "ref": "Macintyre, Máquinas Motrizes Hidráulicas",
        "alturas": [
            295,
            282,
            305,
            193
        ]
    },
    {
        "num": "223",
        "titulo": "Turbina Francis",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "A água entra radial pelas palhetas diretrizes, gira o rotor e sai axial pelo tubo de sucção; usa pressão e velocidade.",
        "ref": "Macintyre, Máquinas Motrizes Hidráulicas",
        "alturas": [
            294,
            253,
            182,
            217
        ]
    },
    {
        "num": "224",
        "titulo": "Turbina Kaplan",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Uma hélice com pás que giram no cubo; serve para queda baixa, vazão grande e carga variável.",
        "ref": "Macintyre, Máquinas Motrizes Hidráulicas",
        "alturas": [
            294,
            207,
            267,
            213
        ]
    },
    {
        "num": "225",
        "titulo": "Selos mecânicos e gaxetas",
        "tema": "Máquinas de Fluxo",
        "cor": "#0a63a8",
        "resumo": "Os dois vedam o eixo girante: a gaxeta aperta anéis e precisa gotejar; o selo desliza duas faces planas sobre um filme fino.",
        "ref": "API 682; Macintyre, Bombas e Instalações de Bombeamento",
        "alturas": [
            293,
            282,
            247,
            213
        ]
    },
    {
        "num": "226",
        "titulo": "Modos de transferência de calor",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Calor passa de três jeitos: pela matéria parada, carregado por um fluido e por luz invisível.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            251,
            207,
            247,
            193
        ]
    },
    {
        "num": "227",
        "titulo": "Lei de Fourier",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "O calor desce a ladeira da temperatura; quanto mais íngreme a ladeira e melhor o condutor, mais calor passa.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            254,
            207,
            267,
            213
        ]
    },
    {
        "num": "228",
        "titulo": "Condução em parede plana",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Em regime permanente e sem geração, a temperatura cai em linha reta dentro da parede.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            251,
            227,
            307,
            165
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
        "num": "230",
        "titulo": "Condução em cilindros",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "No tubo a área cresce para fora, então a temperatura cai em curva de logaritmo, mais íngreme por dentro.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            270,
            207,
            270,
            193
        ]
    },
    {
        "num": "231",
        "titulo": "Raio crítico de isolamento",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Em fio fino, isolar um pouco aumenta a perda: a área cresce mais rápido do que a resistência.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            227,
            262,
            189
        ]
    },
    {
        "num": "232",
        "titulo": "Geração interna de calor",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Se o calor nasce dentro da peça, o centro é o ponto mais quente e o perfil vira uma parábola.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            251,
            207,
            287,
            213
        ]
    },
    {
        "num": "233",
        "titulo": "Aletas",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Quando o ar é ruim de troca, aumenta-se a área; mas a ponta da aleta esfria e rende menos.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            295,
            207,
            273,
            193
        ]
    },
    {
        "num": "234",
        "titulo": "Condução transiente e Biot",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Se a peça conduz bem por dentro, ela esfria toda junta e a conta vira uma exponencial.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            207,
            298,
            143
        ]
    },
    {
        "num": "235",
        "titulo": "Cartas de Heisler",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Para peça grossa, a carta dá a temperatura do centro em função do tempo, sem resolver equação.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            250,
            207,
            313,
            165
        ]
    },
    {
        "num": "236",
        "titulo": "Condução bidimensional",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Em cantos e tubos enterrados o calor faz curva; um fator de forma resume o desenho inteiro.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            269,
            207,
            270,
            189
        ]
    },
    {
        "num": "237",
        "titulo": "Lei do resfriamento de Newton",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "A fórmula é simples; o trabalho todo está em descobrir o h.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            251,
            257,
            206,
            193
        ]
    },
    {
        "num": "238",
        "titulo": "Números adimensionais da convecção",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Cada um compara dois efeitos; com eles, um ensaio em miniatura vale para a peça grande.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            254,
            230,
            243,
            193
        ]
    },
    {
        "num": "239",
        "titulo": "Convecção externa em placa plana",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Na borda de ataque a troca é ótima; depois cai, e dá um salto quando o escoamento vira turbulento.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            250,
            206,
            246,
            189
        ]
    },
    {
        "num": "240",
        "titulo": "Convecção em cilindros",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "O fluido bate na frente, contorna e se solta atrás; em feixes, a turbulência de um tubo ajuda o seguinte.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            207,
            286,
            143
        ]
    },
    {
        "num": "241",
        "titulo": "Convecção interna em tubos",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Dentro do tubo o fluido não tem para onde fugir: depois da entrada, h fica constante e a temperatura média sobe.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            252,
            231,
            270,
            169
        ]
    },
    {
        "num": "242",
        "titulo": "Convecção natural",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Sem ventilador: o fluido quente fica leve, sobe sozinho e puxa fluido novo.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            269,
            231,
            245,
            189
        ]
    },
    {
        "num": "243",
        "titulo": "Ebulição",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Bolhas trocam calor como nada mais; mas se o vapor formar um tapete, a parede perde a água e queima.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            207,
            256,
            169
        ]
    },
    {
        "num": "244",
        "titulo": "Condensação",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "O vapor vira água na parede fria e solta muito calor; a própria película que se forma atrapalha.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            206,
            285,
            143
        ]
    },
    {
        "num": "245",
        "titulo": "Radiação de corpo negro",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Todo corpo brilha; quanto mais quente, muito mais energia e mais curta a onda.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            270,
            207,
            239,
            169
        ]
    },
    {
        "num": "246",
        "titulo": "Emissividade e superfícies cinzentas",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Superfície real emite só uma parte do que o corpo negro emitiria; o acabamento conta mais que o metal.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            253,
            207,
            250,
            169
        ]
    },
    {
        "num": "247",
        "titulo": "Fator de forma",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "É a parte da radiação que sai de uma superfície e acerta a outra; só depende da geometria.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            249,
            231,
            272,
            143
        ]
    },
    {
        "num": "248",
        "titulo": "Troca radiativa entre superfícies",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Radiação também vira circuito: cada superfície cinzenta e cada espaço oferecem uma resistência.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            266,
            207,
            287,
            169
        ]
    },
    {
        "num": "249",
        "titulo": "Trocadores e coeficiente global",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Entre os dois fluidos há filme, parede e filme; quem manda é o lado de pior troca.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            288,
            206,
            225,
            169
        ]
    },
    {
        "num": "250",
        "titulo": "Método LMTD",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "A diferença de temperatura muda ao longo do trocador; a média certa é a logarítmica.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            286,
            231,
            290,
            190
        ]
    },
    {
        "num": "251",
        "titulo": "Método efetividade-NTU",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Compara o calor trocado com o máximo possível; dá as saídas sem tentativa e erro.",
        "ref": "Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            272,
            206,
            309,
            143
        ]
    },
    {
        "num": "252",
        "titulo": "Trocador casco e tubo",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "O cavalo de batalha da indústria: aguenta pressão, temperatura e sujeira.",
        "ref": "Kern, Processos de Transmissão de Calor; TEMA",
        "alturas": [
            254,
            207,
            202,
            193
        ]
    },
    {
        "num": "253",
        "titulo": "Trocador de placas",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Chapas finas onduladas apertadas em pilha: pouco espaço, muita turbulência e fácil de abrir.",
        "ref": "Kakaç, Heat Exchangers; Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            294,
            207,
            285,
            190
        ]
    },
    {
        "num": "254",
        "titulo": "Incrustação em trocadores",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Uma casca fina de sujeira vale como parede grossa de isolante; projeta-se já contando com ela.",
        "ref": "Kern, Processos de Transmissão de Calor; TEMA",
        "alturas": [
            253,
            207,
            263,
            169
        ]
    },
    {
        "num": "255",
        "titulo": "Isolamento térmico industrial",
        "tema": "Transferência de Calor",
        "cor": "#bf2f1f",
        "resumo": "Mais espessura economiza cada vez menos energia e custa cada vez mais: há um ponto ótimo.",
        "ref": "ASTM C680; ISO 13732-1; Incropera e DeWitt, Fundamentos de Transferência de Calor e de Massa",
        "alturas": [
            254,
            257,
            229,
            189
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
        "num": "257",
        "titulo": "Coeficiente de desempenho",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Quantos quilowatts de frio saem para cada quilowatt pago; passa de 1 porque o calor é só transportado.",
        "ref": "Stoecker e Saiz Jabardo, Refrigeração Industrial; propriedades: CoolProp",
        "alturas": [
            210,
            207,
            307,
            189
        ]
    },
    {
        "num": "258",
        "titulo": "Diagrama P-h",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "O mapa do ciclo: calor é distância na horizontal, por isso basta medir com régua.",
        "ref": "Dossat, Princípios de Refrigeração; propriedades: CoolProp",
        "alturas": [
            211,
            231,
            289,
            169
        ]
    },
    {
        "num": "259",
        "titulo": "Superaquecimento e sub-resfriamento",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Alguns graus de folga em cada ponta: garantem só vapor no compressor e só líquido na válvula.",
        "ref": "Dossat, Princípios de Refrigeração; propriedades: CoolProp",
        "alturas": [
            246,
            207,
            247,
            193
        ]
    },
    {
        "num": "260",
        "titulo": "Ciclo em cascata",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Para chegar a −40 °C ou menos, um ciclo passa o calor para outro: cada compressor trabalha com folga.",
        "ref": "Stoecker e Saiz Jabardo, Refrigeração Industrial; propriedades: CoolProp",
        "alturas": [
            228,
            207,
            289,
            189
        ]
    },
    {
        "num": "261",
        "titulo": "Refrigeração por absorção",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "No lugar do compressor, uma solução que bebe o vapor; quem a faz soltar é calor, até de sobra.",
        "ref": "Stoecker e Saiz Jabardo, Refrigeração Industrial; Çengel e Boles",
        "alturas": [
            270,
            206,
            266,
            193
        ]
    },
    {
        "num": "262",
        "titulo": "Bombas de calor",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "É uma geladeira usada pelo lado quente: o calor de graça do ar entra junto com a energia paga.",
        "ref": "Stoecker e Saiz Jabardo, Refrigeração Industrial",
        "alturas": [
            227,
            207,
            238,
            169
        ]
    },
    {
        "num": "263",
        "titulo": "Fluidos refrigerantes",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Não existe fluido perfeito: escolhe-se entre pressão, eficiência, segurança e efeito no clima.",
        "ref": "ASHRAE 34; ISO 817; propriedades: CoolProp",
        "alturas": [
            295,
            206,
            242,
            169
        ]
    },
    {
        "num": "264",
        "titulo": "Compressores de refrigeração",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Todos fazem a mesma coisa, sugar vapor e entregar mais apertado; o que muda é o tamanho e o jeito.",
        "ref": "Dossat, Princípios de Refrigeração; Stoecker e Saiz Jabardo, Refrigeração Industrial",
        "alturas": [
            266,
            207,
            243,
            193
        ]
    },
    {
        "num": "265",
        "titulo": "Dispositivos de expansão",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Um estreitamento: a pressão cai, parte do líquido ferve na hora e o resto esfria.",
        "ref": "Dossat, Princípios de Refrigeração; propriedades: CoolProp",
        "alturas": [
            270,
            207,
            246,
            169
        ]
    },
    {
        "num": "266",
        "titulo": "Carga térmica",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Tudo que esquenta a sala precisa ser retirado na mesma velocidade: sol, parede, gente, máquina e ar de fora.",
        "ref": "Creder, Instalações de Ar Condicionado; NBR 16401-1; propriedades: CoolProp",
        "alturas": [
            254,
            207,
            243,
            193
        ]
    },
    {
        "num": "267",
        "titulo": "Processos psicrométricos em climatização",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "O ar mistura, esfria e seca na serpentina e volta para a sala: cada etapa é um risco na carta.",
        "ref": "Creder, Instalações de Ar Condicionado; propriedades: CoolProp",
        "alturas": [
            254,
            231,
            219,
            143
        ]
    },
    {
        "num": "268",
        "titulo": "Dimensionamento de dutos",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Ar rápido faz duto pequeno, barulho e conta de luz; devagar faz duto enorme: escolhe-se o meio.",
        "ref": "Creder, Instalações de Ar Condicionado; SMACNA; NBR 16401-1",
        "alturas": [
            254,
            253,
            269,
            165
        ]
    },
    {
        "num": "269",
        "titulo": "Água gelada e chillers",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Uma central esfria água e a água leva o frio: bombas movem a água gelada e a de condensação; o compressor move o fluido refrigerante.",
        "ref": "Creder, Instalações de Ar Condicionado; ASHRAE Handbook; propriedades: CoolProp",
        "alturas": [
            275,
            233,
            278,
            214
        ]
    },
    {
        "num": "270",
        "titulo": "Ventilação industrial",
        "tema": "Refrigeração e Climatização",
        "cor": "#1779b8",
        "resumo": "Pegue a poeira onde ela nasce: captar perto gasta muito menos ar do que renovar o galpão.",
        "ref": "Macintyre, Ventilação Industrial; ACGIH, Industrial Ventilation",
        "alturas": [
            295,
            207,
            273,
            169
        ]
    },
    {
        "num": "271",
        "titulo": "Fator de segurança",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "É a distância entre o que a peça aguenta e o que ela sofre; essa folga cobre o que não se sabe.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            254,
            278,
            267,
            193
        ]
    },
    {
        "num": "272",
        "titulo": "Critérios de falha estática",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Transformam um estado de tensão qualquer em um número comparável com o ensaio de tração.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            253,
            231,
            289,
            166
        ]
    },
    {
        "num": "273",
        "titulo": "Fadiga e curva S-N",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Carga repetida quebra a peça com tensão bem menor que a de um ensaio estático; a curva diz quantos ciclos ela aguenta.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            290,
            207,
            283,
            189
        ]
    },
    {
        "num": "274",
        "titulo": "Limite de fadiga corrigido",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O corpo de prova é polido, pequeno e perfeito; cada diferença da peça real reduz o limite.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            307,
            278,
            247,
            193
        ]
    },
    {
        "num": "275",
        "titulo": "Critério de Goodman",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Tensão média de tração rouba capacidade de fadiga; a reta de Goodman divide a região segura da insegura.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            207,
            278,
            213
        ]
    },
    {
        "num": "276",
        "titulo": "Regra de Miner",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Cada nível de carga gasta uma parte da vida; quando as partes somam 1, a peça chega ao fim.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            207,
            227,
            272,
            189
        ]
    },
    {
        "num": "277",
        "titulo": "Projeto de eixos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O eixo gira sob flexão constante: cada fibra alterna tração e compressão, enquanto o torque fica quase parado.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            253,
            232,
            213
        ]
    },
    {
        "num": "278",
        "titulo": "Rotação crítica de eixos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Quando a rotação coincide com a frequência natural de flexão, qualquer desbalanceamento vira grande vibração.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            290,
            227,
            247,
            213
        ]
    },
    {
        "num": "279",
        "titulo": "Chavetas e estrias",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Prendem o cubo ao eixo no giro; a chaveta é a peça barata que deve falhar primeiro.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            293,
            227,
            278,
            189
        ]
    },
    {
        "num": "280",
        "titulo": "Ajustes por interferência",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O eixo é um pouco maior que o furo; montado, a pressão de contato transmite torque só por atrito.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            295,
            282,
            289,
            189
        ]
    },
    {
        "num": "281",
        "titulo": "Parafusos de fixação",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O parafuso trabalha como mola esticada; o que importa é a força de aperto, e não só o torque na chave.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; ISO 898-1",
        "alturas": [
            294,
            231,
            222,
            169
        ]
    },
    {
        "num": "282",
        "titulo": "Pré-carga em juntas",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Bem apertado, o parafuso quase não sente a carga externa: quem alivia são as peças comprimidas.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            253,
            231,
            222,
            193
        ]
    },
    {
        "num": "283",
        "titulo": "Juntas parafusadas em cisalhamento",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Carga no plano da chapa: o parafuso pode cortar, a chapa pode esmagar ou rasgar; excentricidade soma torção.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            231,
            263,
            214
        ]
    },
    {
        "num": "284",
        "titulo": "Parafusos de potência",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Uma rampa enrolada em um cilindro: o giro vira avanço com muita força, e o atrito decide se ele volta sozinho.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            291,
            227,
            247,
            193
        ]
    },
    {
        "num": "285",
        "titulo": "Soldas em filete",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O filete é calculado pela garganta, a menor seção; supõe-se que ali só exista cisalhamento.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley; AWS D1.1",
        "alturas": [
            294,
            253,
            247,
            169
        ]
    },
    {
        "num": "286",
        "titulo": "Molas helicoidais",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Comprimir a mola torce o arame; por isso ela é calculada por cisalhamento, com correção pela curvatura.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            295,
            207,
            247,
            193
        ]
    },
    {
        "num": "287",
        "titulo": "Molas em fadiga",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Mola de válvula vai e volta milhões de vezes sem nunca aliviar toda a carga: há amplitude e média ao mesmo tempo.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            253,
            207,
            269,
            213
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
        "num": "289",
        "titulo": "Seleção de rolamentos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Direção da carga, rotação e desalinhamento escolhem o tipo; vida desejada escolhe o tamanho.",
        "ref": "Catálogo do fabricante; ISO 281. Barras: comparação qualitativa",
        "alturas": [
            294,
            231,
            247,
            217
        ]
    },
    {
        "num": "290",
        "titulo": "Mancais de deslizamento",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Girando, o eixo arrasta óleo para uma folga em cunha e sobe nele: não há contato metal com metal.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            295,
            257,
            263,
            217
        ]
    },
    {
        "num": "291",
        "titulo": "Engrenagens cilíndricas de dentes retos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Os dentes rolam como dois cilindros que se tocam no círculo primitivo; o módulo define o tamanho de tudo.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            257,
            263,
            217
        ]
    },
    {
        "num": "292",
        "titulo": "Engrenagens helicoidais",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O dente inclinado entra aos poucos no contato: roda mais silenciosa, mas empurra o eixo de lado.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            253,
            222,
            213
        ]
    },
    {
        "num": "293",
        "titulo": "Engrenagens cônicas",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Dois cones que rolam um no outro sem escorregar; transmitem entre eixos que se cruzam, quase sempre a 90°.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            207,
            262,
            217
        ]
    },
    {
        "num": "294",
        "titulo": "Parafuso sem-fim",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Um parafuso move uma coroa: grande redução em pouco espaço, com muito escorregamento e calor.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            291,
            231,
            247,
            217
        ]
    },
    {
        "num": "295",
        "titulo": "Resistência de dentes por Lewis",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "O dente é tratado como uma viga engastada com a força na ponta; a raiz é o ponto mais solicitado.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            293,
            207,
            222,
            189
        ]
    },
    {
        "num": "296",
        "titulo": "Critérios AGMA",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Duas falhas para vigiar no mesmo dente: quebra na raiz por flexão e crateras na superfície por contato.",
        "ref": "AGMA 2101; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            207,
            267,
            217
        ]
    },
    {
        "num": "297",
        "titulo": "Trens de engrenagens planetários",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Os planetas giram em torno de si e em torno do sol; prender um elemento define a relação.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            293,
            231,
            278,
            189
        ]
    },
    {
        "num": "298",
        "titulo": "Correias em V",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "A correia se encunha no canal; a força lateral multiplica o atrito e permite transmitir mais com menos tensão.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            291,
            282,
            247,
            189
        ]
    },
    {
        "num": "299",
        "titulo": "Correias planas e sincronizadas",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "A plana transmite por atrito e escorrega um pouco; a sincronizada tem dentes e mantém a relação exata.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            231,
            263,
            193
        ]
    },
    {
        "num": "300",
        "titulo": "Correntes de rolos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Não escorrega e aguenta ambiente sujo; o preço é a lubrificação e uma leve pulsação de velocidade.",
        "ref": "ANSI B29.1; Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            291,
            207,
            269,
            217
        ]
    },
    {
        "num": "301",
        "titulo": "Embreagens",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Aproximam duas superfícies para igualar rotações aos poucos; o torque vem de atrito, força e raio médio.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            231,
            286,
            193
        ]
    },
    {
        "num": "302",
        "titulo": "Freios a tambor",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "A sapata encosta no tambor; dependendo do sentido, o próprio atrito ajuda a apertar o freio.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            295,
            227,
            266,
            217
        ]
    },
    {
        "num": "303",
        "titulo": "Freios a disco",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Duas pastilhas apertam o disco com a mesma força; esfria bem e não se aperta sozinho, por isso é estável.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            296,
            231,
            247,
            143
        ]
    },
    {
        "num": "304",
        "titulo": "Acoplamentos",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Ligam dois eixos e aceitam pequenos erros de alinhamento; o rígido não perdoa, o flexível absorve.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            296,
            231,
            260,
            217
        ]
    },
    {
        "num": "305",
        "titulo": "Volantes de inércia",
        "tema": "Elementos de Máquinas",
        "cor": "#0b6e5c",
        "resumo": "Guarda energia quando sobra torque e devolve quando falta; com isso a rotação quase não oscila.",
        "ref": "Budynas e Nisbett, Elementos de Máquinas de Shigley",
        "alturas": [
            294,
            231,
            267,
            193
        ]
    },
    {
        "num": "306",
        "titulo": "Graus de liberdade e critério de Gruebler",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Conte as peças e as juntas: o resultado diz quantos motores o mecanismo precisa.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            212,
            207,
            182,
            165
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
        "num": "308",
        "titulo": "Condição de Grashof",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Some a menor e a maior barra: se não passar da soma das outras duas, alguém dá a volta inteira.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            171,
            207,
            220,
            217
        ]
    },
    {
        "num": "309",
        "titulo": "Biela-manivela",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Transforma giro em vai e vem, ou o contrário: está em todo motor e compressor de pistão.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            251,
            207,
            223,
            169
        ]
    },
    {
        "num": "310",
        "titulo": "Retorno rápido",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Avança devagar cortando e volta depressa vazio: a máquina rende mais com o mesmo motor.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            294,
            207,
            266,
            193
        ]
    },
    {
        "num": "311",
        "titulo": "Análise de posição",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Trate cada barra como um vetor: a soma dá uma volta e fecha; duas equações, dois ângulos.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            253,
            206,
            222,
            189
        ]
    },
    {
        "num": "312",
        "titulo": "Análise de velocidade",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Derive a malha uma vez: com a posição conhecida, as velocidades saem de duas equações simples.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            228,
            207,
            263,
            169
        ]
    },
    {
        "num": "313",
        "titulo": "Análise de aceleração",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Aceleração vira força e vibração: é ela que quebra pino e limita a rotação da máquina.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            227,
            207,
            226,
            190
        ]
    },
    {
        "num": "314",
        "titulo": "Ângulo de transmissão",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "É o ângulo entre a acopladora e a barra de saída: perto de 90° empurra bem; perto de zero, trava.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            211,
            207,
            253,
            193
        ]
    },
    {
        "num": "315",
        "titulo": "Cames e seguidores",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Uma roda torta de propósito: o contorno manda no movimento do seguidor, sem eletrônica.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            295,
            207,
            289,
            189
        ]
    },
    {
        "num": "316",
        "titulo": "Diagramas de cames",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Desenhe primeiro o movimento e suas derivadas; degrau na aceleração é martelada na máquina.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            253,
            206,
            249,
            193
        ]
    },
    {
        "num": "317",
        "titulo": "Trens de engrenagens simples e compostos",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Multiplique as motoras em cima e as movidas embaixo; engrenagem do meio só muda o sentido.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            228,
            231,
            200,
            169
        ]
    },
    {
        "num": "318",
        "titulo": "Síntese de mecanismos",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "É a análise de trás para a frente: diga o movimento que quer e ache as barras.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            246,
            207,
            247,
            213
        ]
    },
    {
        "num": "319",
        "titulo": "Forças de inércia em mecanismos",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Peça que acelera empurra a máquina ao contrário; em alta rotação, isso passa da força útil.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            252,
            231,
            247,
            165
        ]
    },
    {
        "num": "320",
        "titulo": "Balanceamento de motores",
        "tema": "Mecanismos",
        "cor": "#4f6b12",
        "resumo": "Cilindros em posições certas anulam as forças uns dos outros; o que sobra decide se o motor treme.",
        "ref": "Norton, Cinemática e Dinâmica dos Mecanismos",
        "alturas": [
            253,
            231,
            222,
            189
        ]
    },
    {
        "num": "321",
        "titulo": "Movimento harmônico",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "O vai e vem mais simples: a sombra de um ponto que gira; velocidade e aceleração vêm adiantadas.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            230,
            225,
            169
        ]
    },
    {
        "num": "322",
        "titulo": "Rigidez equivalente",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Troque o conjunto de molas, vigas e eixos por uma mola só que ceda igual.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            231,
            206,
            267,
            193
        ]
    },
    {
        "num": "323",
        "titulo": "Vibração livre não amortecida",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Puxou, soltou: o sistema escolhe sozinho a frequência, e ela só depende da rigidez e da massa.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            211,
            207,
            207,
            190
        ]
    },
    {
        "num": "324",
        "titulo": "Vibração livre amortecida",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Solto fora do equilíbrio, o sistema oscila e perde energia no amortecedor; medir dois picos já revela o amortecimento.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            294,
            282,
            286,
            242
        ]
    },
    {
        "num": "325",
        "titulo": "Regimes de amortecimento",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Pouco amortecimento oscila, demais arrasta; no meio está o retorno mais rápido sem passar do ponto.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            207,
            225,
            169
        ]
    },
    {
        "num": "326",
        "titulo": "Vibração forçada harmônica",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Força que repete manda no ritmo: depois do começo, tudo vibra na frequência dela, com atraso.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            231,
            245,
            217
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
        "num": "328",
        "titulo": "Transmissibilidade e isolamento",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Apoio macio deixa a vibração na máquina e longe do piso, mas só acima de 1,41 vez a frequência natural.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            249,
            207,
            222,
            193
        ]
    },
    {
        "num": "329",
        "titulo": "Desbalanceamento rotativo",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Massa fora do centro puxa para fora a cada volta; a força cresce com o quadrado da rotação.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            231,
            285,
            165
        ]
    },
    {
        "num": "330",
        "titulo": "Excitação pela base",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Quem treme é o chão; a suspensão decide quanto desse tremor chega em cima.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            250,
            207,
            263,
            169
        ]
    },
    {
        "num": "331",
        "titulo": "Resposta ao impulso",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Uma pancada curta dá velocidade à massa na hora; o resto é vibração livre.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            231,
            285,
            169
        ]
    },
    {
        "num": "332",
        "titulo": "Dois graus de liberdade",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Duas massas ligadas têm duas frequências naturais, e cada uma com o seu jeito de balançar.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            228,
            206,
            222,
            217
        ]
    },
    {
        "num": "333",
        "titulo": "Modos de vibrar",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Cada frequência natural tem um desenho próprio, com pontos que não se mexem: os nós.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            211,
            207,
            222,
            166
        ]
    },
    {
        "num": "334",
        "titulo": "Absorvedor dinâmico",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Pendure um pequeno sistema afinado na frequência do problema: ele treme no lugar da máquina.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            270,
            206,
            266,
            169
        ]
    },
    {
        "num": "335",
        "titulo": "Vibração torcional",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "O eixo também é mola: volantes em cada ponta torcem um contra o outro sem que nada trema por fora.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            249,
            207,
            273,
            193
        ]
    },
    {
        "num": "336",
        "titulo": "Vibração de vigas",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "A viga é mola e massa ao mesmo tempo; o apoio muda a frequência tanto quanto o material.",
        "ref": "Rao, Vibrações Mecânicas",
        "alturas": [
            253,
            206,
            273,
            193
        ]
    },
    {
        "num": "337",
        "titulo": "Análise de espectro FFT",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Separa a bagunça do sinal em frequências: cada peça da máquina assina na sua.",
        "ref": "Rao, Vibrações Mecânicas; ISO 13373",
        "alturas": [
            227,
            227,
            327,
            250
        ]
    },
    {
        "num": "338",
        "titulo": "Balanceamento de rotores",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "Achar o ponto pesado e compensar do lado oposto, até sobrar menos do que a norma aceita.",
        "ref": "ISO 21940-11; Rao, Vibrações Mecânicas",
        "alturas": [
            294,
            206,
            262,
            143
        ]
    },
    {
        "num": "339",
        "titulo": "Severidade de vibração",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "A norma compara a velocidade RMS medida no mancal com quatro zonas, conforme o porte e o apoio.",
        "ref": "ISO 20816-3:2026 (limites da ed. 2022 a conferir); ISO 10816-7",
        "alturas": [
            211,
            207,
            270,
            165
        ]
    },
    {
        "num": "340",
        "titulo": "Diagnóstico de falhas por vibração",
        "tema": "Vibrações",
        "cor": "#6a2c91",
        "resumo": "A frequência diz o defeito, a direção confirma e a fase separa os parecidos.",
        "ref": "ISO 13373; Rao, Vibrações Mecânicas",
        "alturas": [
            249,
            227,
            246,
            143
        ]
    },
    {
        "num": "341",
        "titulo": "Fundição em areia",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Um modelo deixa o buraco na areia, o metal enche o buraco, e o molde é quebrado para tirar a peça.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            253,
            206,
            272,
            165
        ]
    },
    {
        "num": "342",
        "titulo": "Fundição sob pressão",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Metal líquido é injetado em um molde de aço em milésimos de segundo: peça fina, lisa e em série.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            270,
            207,
            243,
            169
        ]
    },
    {
        "num": "343",
        "titulo": "Solidificação e massalotes",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "O metal encolhe quando endurece; o massalote é um reservatório que endurece por último e completa o que falta.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            266,
            206,
            239,
            193
        ]
    },
    {
        "num": "344",
        "titulo": "Laminação",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Dois rolos espremem a chapa: ela fica mais fina, mais comprida e, a frio, mais forte.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            293,
            207,
            247,
            143
        ]
    },
    {
        "num": "345",
        "titulo": "Forjamento",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Martelar ou prensar metal quente em matriz: as fibras acompanham a forma e a peça fica muito resistente.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            272,
            206,
            263,
            169
        ]
    },
    {
        "num": "346",
        "titulo": "Extrusão",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Empurrar metal por um furo com a forma desejada, como pasta de dente: sai um perfil contínuo.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            207,
            207,
            247,
            193
        ]
    },
    {
        "num": "347",
        "titulo": "Trefilação",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Puxar o arame por um furo menor: afina e fica forte; mas se puxar demais, ele arrebenta na saída.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            269,
            207,
            247,
            193
        ]
    },
    {
        "num": "348",
        "titulo": "Estampagem e corte",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "O punção rasga a chapa contra a matriz; a folga entre os dois decide a borda e a vida da ferramenta.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            253,
            207,
            247,
            217
        ]
    },
    {
        "num": "349",
        "titulo": "Dobramento",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Fora estica, dentro comprime; ao soltar, a chapa volta um pouco: por isso se dobra além do ângulo.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            249,
            207,
            263,
            189
        ]
    },
    {
        "num": "350",
        "titulo": "Embutimento",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Um disco vira copo: a aba encolhe e quer enrugar, a parede estica e quer rasgar.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            269,
            207,
            247,
            193
        ]
    },
    {
        "num": "351",
        "titulo": "Mecânica da formação do cavaco",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "A ferramenta não corta como faca: ela empurra até o metal escorregar em um plano fino e virar cavaco.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            254,
            227,
            269,
            193
        ]
    },
    {
        "num": "352",
        "titulo": "Forças e potência de corte",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Pressão específica do material vezes a área do cavaco dá a força; com a velocidade, dá a potência do motor.",
        "ref": "Groover, Fundamentos da Moderna Manufatura; Diniz et al., Tecnologia da Usinagem dos Materiais",
        "alturas": [
            328,
            227,
            270,
            193
        ]
    },
    {
        "num": "353",
        "titulo": "Vida da ferramenta e Taylor",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Pequeno aumento de velocidade derruba muito a vida: é a velocidade, não o avanço, que mais gasta a aresta.",
        "ref": "Groover, Fundamentos da Moderna Manufatura; ISO 3685",
        "alturas": [
            270,
            206,
            245,
            169
        ]
    },
    {
        "num": "354",
        "titulo": "Materiais de ferramenta",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Toda ferramenta é um acordo entre dureza a quente e tenacidade: quem corta mais rápido quebra mais fácil.",
        "ref": "Diniz et al., Tecnologia da Usinagem dos Materiais; ISO 513",
        "alturas": [
            249,
            207,
            266,
            165
        ]
    },
    {
        "num": "355",
        "titulo": "Torneamento",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "A peça gira e a ferramenta anda: avanço e raio da ponta decidem o acabamento.",
        "ref": "Diniz et al., Tecnologia da Usinagem dos Materiais",
        "alturas": [
            253,
            231,
            311,
            190
        ]
    },
    {
        "num": "356",
        "titulo": "Fresamento",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "A ferramenta gira com vários dentes e a peça anda: cada dente tira uma vírgula de metal.",
        "ref": "Diniz et al., Tecnologia da Usinagem dos Materiais",
        "alturas": [
            294,
            231,
            263,
            166
        ]
    },
    {
        "num": "357",
        "titulo": "Furação",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Dois gumes tiram cavaco lá no fundo; o difícil é fazer o cavaco subir e o óleo descer.",
        "ref": "Diniz et al., Tecnologia da Usinagem dos Materiais",
        "alturas": [
            253,
            207,
            263,
            169
        ]
    },
    {
        "num": "358",
        "titulo": "Retificação",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Milhares de grãos duros raspam micrômetros de cada vez: dá medida fina e brilho, mas esquenta muito.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            313,
            231,
            247,
            189
        ]
    },
    {
        "num": "359",
        "titulo": "Eletroerosão",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Faíscas derretem pontinhos do metal dentro de um líquido: corta aço temperado sem encostar.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            253,
            257,
            285,
            190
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
        "num": "361",
        "titulo": "Metalurgia do pó",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Pó metálico é prensado e aquecido sem derreter: sai peça quase pronta, com poros que guardam óleo.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            211,
            230,
            267,
            143
        ]
    },
    {
        "num": "362",
        "titulo": "Injeção de plásticos",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Plástico derretido enche um molde frio; a maior parte da espera é esfriar.",
        "ref": "Groover, Fundamentos da Moderna Manufatura",
        "alturas": [
            286,
            207,
            266,
            166
        ]
    },
    {
        "num": "363",
        "titulo": "Manufatura aditiva",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "A peça nasce em fatias, sem molde nem ferramenta: a forma pode ser qualquer uma, mas a velocidade é baixa.",
        "ref": "Groover, Fundamentos da Moderna Manufatura; ISO/ASTM 52900",
        "alturas": [
            253,
            229,
            267,
            193
        ]
    },
    {
        "num": "364",
        "titulo": "Tempos e custos de usinagem",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Rápido demais gasta ferramenta, devagar demais gasta máquina: existe uma velocidade mais barata.",
        "ref": "Groover, Fundamentos da Moderna Manufatura; Diniz et al., Tecnologia da Usinagem dos Materiais",
        "alturas": [
            270,
            206,
            263,
            213
        ]
    },
    {
        "num": "365",
        "titulo": "Dispositivos de fixação",
        "tema": "Processos de Fabricação",
        "cor": "#7a5200",
        "resumo": "Seis pontos bem colocados tiram todos os movimentos; depois é só apertar contra eles.",
        "ref": "Groover; Black e Kohser, DeGarmo Materials and Processes in Manufacturing",
        "alturas": [
            270,
            253,
            227,
            193
        ]
    },
    {
        "num": "366",
        "titulo": "Classificação dos processos de soldagem",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Ou se derrete e solidifica junto, ou se aperta até os átomos se encontrarem.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; Groover",
        "alturas": [
            253,
            207,
            267,
            193
        ]
    },
    {
        "num": "367",
        "titulo": "Eletrodo revestido",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O revestimento queima, faz gás, protege e vira escória; simples, barato e vai a qualquer lugar.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS A5.1",
        "alturas": [
            254,
            207,
            266,
            143
        ]
    },
    {
        "num": "368",
        "titulo": "TIG",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O tungstênio só faz o arco, não derrete; o soldador põe o metal com a outra mão: solda limpa e lenta.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS C5.5",
        "alturas": [
            253,
            231,
            298,
            143
        ]
    },
    {
        "num": "369",
        "titulo": "MIG/MAG",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Um arame contínuo é eletrodo e metal ao mesmo tempo: produz muito e a máquina controla o arco sozinha.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS D1.1",
        "alturas": [
            254,
            207,
            260,
            169
        ]
    },
    {
        "num": "370",
        "titulo": "Arco submerso",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O arco fica escondido debaixo de um pó: sem luz, sem respingo, muito metal por hora, só na posição plana ou horizontal.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS A5.17",
        "alturas": [
            253,
            207,
            198,
            169
        ]
    },
    {
        "num": "371",
        "titulo": "Arame tubular",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O fluxo vai dentro do arame: junta a proteção do eletrodo com a produção do MIG.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS A5.20",
        "alturas": [
            253,
            231,
            267,
            213
        ]
    },
    {
        "num": "372",
        "titulo": "Soldagem por resistência",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Aperta, passa corrente alta por um instante e o contato entre as chapas derrete: é a solda da carroceria.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; Groover",
        "alturas": [
            253,
            230,
            272,
            166
        ]
    },
    {
        "num": "373",
        "titulo": "Aporte térmico",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Energia por milímetro de solda: pouca deixa a zona dura, muita deixa mole e com grão grosso.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; EN 1011-1 e EN 1011-2",
        "alturas": [
            253,
            207,
            263,
            193
        ]
    },
    {
        "num": "374",
        "titulo": "Zona termicamente afetada",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O metal ao lado da solda não derreteu, mas foi tratado termicamente sem querer: quase sempre é ali que quebra.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia",
        "alturas": [
            250,
            207,
            260,
            193
        ]
    },
    {
        "num": "375",
        "titulo": "Carbono equivalente e pré-aquecimento",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Resume a liga em um número: quanto maior, mais fácil a zona ao lado da solda endurecer e trincar.",
        "ref": "EN 1011-2; AWS D1.1",
        "alturas": [
            228,
            207,
            222,
            169
        ]
    },
    {
        "num": "376",
        "titulo": "Trincas a frio e a quente",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "A quente nasce na hora, no meio do cordão; a frio aparece horas depois, ao lado dele.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; EN 1011-2",
        "alturas": [
            167,
            227,
            242,
            166
        ]
    },
    {
        "num": "377",
        "titulo": "Descontinuidades em soldas",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Nem toda imperfeição reprova: o que decide é tipo, tamanho e lugar; trinca e falta de fusão quase sempre reprovam.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; AWS D1.1; ASME Seção",
        "alturas": [
            330,
            330,
            330,
            330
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
        "num": "379",
        "titulo": "EPS, RQPS e qualificação",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "Primeiro se prova que a receita funciona, depois que o soldador sabe seguir a receita.",
        "ref": "ASME Seção IX; ISO 15614-1; ISO 9606-1",
        "alturas": [
            250,
            227,
            263,
            169
        ]
    },
    {
        "num": "380",
        "titulo": "Tensões residuais e distorção",
        "tema": "Soldagem",
        "cor": "#b5371c",
        "resumo": "O cordão quer encolher e a chapa não deixa: ou sobra tensão presa, ou a peça entorta.",
        "ref": "Marques, Modenesi e Bracarense, Soldagem: Fundamentos e Tecnologia; Blodgett",
        "alturas": [
            296,
            207,
            239,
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
        "num": "382",
        "titulo": "Micrômetro",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Uma volta do parafuso anda meio milímetro; dividindo a volta em 50, cada traço vale um centésimo.",
        "ref": "NBR NM ISO 3611; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios e Análise de Dimensões",
        "alturas": [
            211,
            207,
            247,
            143
        ]
    },
    {
        "num": "383",
        "titulo": "Relógio comparador",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Não diz o tamanho, diz a diferença: um centésimo na haste vira um grande giro no ponteiro.",
        "ref": "NBR NM ISO 463; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios e Análise de Dimensões",
        "alturas": [
            251,
            206,
            246,
            169
        ]
    },
    {
        "num": "384",
        "titulo": "Incerteza de medição",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Toda medida tem uma faixa de dúvida; sem dizer a faixa, o número está incompleto.",
        "ref": "INMETRO, GUM; Albertazzi e Sousa, Fundamentos de Metrologia",
        "alturas": [
            249,
            206,
            269,
            166
        ]
    },
    {
        "num": "385",
        "titulo": "Tolerâncias dimensionais ISO",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "A letra diz onde fica a faixa, o número diz a largura dela: 50 H7 já contém os dois limites.",
        "ref": "NBR ISO 286-1; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios e Análise de Dimensões",
        "alturas": [
            270,
            207,
            220,
            189
        ]
    },
    {
        "num": "386",
        "titulo": "Sistema de ajustes furo-base e eixo-base",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Escolha um lado fixo e mexa só no outro: quase sempre o furo H fica fixo, porque eixo é mais fácil de ajustar.",
        "ref": "NBR ISO 286-2; Agostinho, Rodrigues e Lirani, Tolerâncias, Ajustes, Desvios e Análise de",
        "alturas": [
            330,
            330,
            330,
            330
        ]
    },
    {
        "num": "387",
        "titulo": "Tolerâncias geométricas",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "A medida pode estar certa e a peça torta: aqui se controla forma, direção e lugar.",
        "ref": "NBR ISO 1101; ASME Y14.5",
        "alturas": [
            227,
            230,
            269,
            169
        ]
    },
    {
        "num": "388",
        "titulo": "Referências e datums",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Antes de medir, decide-se onde a peça encosta: a ordem das referências muda o resultado.",
        "ref": "NBR ISO 5459; ASME Y14.5",
        "alturas": [
            249,
            207,
            247,
            169
        ]
    },
    {
        "num": "389",
        "titulo": "Rugosidade superficial",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Toda superfície é uma serra vista de perto: Ra é a altura média, Rz mostra os extremos.",
        "ref": "ISO 21920-1 e 21920-2 (substituem ISO 1302 e ISO 4287)",
        "alturas": [
            211,
            231,
            182,
            165
        ]
    },
    {
        "num": "390",
        "titulo": "Projeções ortogonais",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Olha-se a peça de frente, de cima e de lado, sempre em ângulo reto; as vistas se alinham.",
        "ref": "NBR 17006; NBR 16861; ISO 128; ISO 5456-2",
        "alturas": [
            83,
            206,
            259,
            143
        ]
    },
    {
        "num": "391",
        "titulo": "Cortes e seções",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Finge-se serrar a peça para mostrar o interior sem um emaranhado de linhas tracejadas.",
        "ref": "NBR 17067; ISO 128",
        "alturas": [
            252,
            207,
            222,
            169
        ]
    },
    {
        "num": "392",
        "titulo": "Cotagem",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Cota é instrução de fabricação: cada medida uma vez, a partir de onde se apoia, sem fazer conta na oficina.",
        "ref": "NBR 17068; ISO 2768:2026",
        "alturas": [
            212,
            207,
            222,
            143
        ]
    },
    {
        "num": "393",
        "titulo": "Representação de roscas",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Ninguém desenha os filetes: linha grossa para o que se toca, fina para o fundo do filete.",
        "ref": "NBR ISO 6410-1; NBR ISO 261",
        "alturas": [
            253,
            227,
            222,
            169
        ]
    },
    {
        "num": "394",
        "titulo": "Desenho de conjunto",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Mostra as peças montadas e numeradas: serve para montar e entender, não para fabricar cada uma.",
        "ref": "NBR 16752; ISO 128",
        "alturas": [
            207,
            231,
            222,
            143
        ]
    },
    {
        "num": "395",
        "titulo": "Vistas isométricas",
        "tema": "Metrologia e Desenho Técnico",
        "cor": "#2f5570",
        "resumo": "Três eixos a 120° mostram a peça de uma vez; mede-se só ao longo deles.",
        "ref": "NBR ISO 5456-3; Telles, Tubulações Industriais",
        "alturas": [
            212,
            207,
            245,
            165
        ]
    },
    {
        "num": "396",
        "titulo": "Materiais de tubulação",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Temperatura, fluido e custo decidem o material; o aço-carbono é o padrão até que algo o impeça.",
        "ref": "Telles, Tubulações Industriais. Limites usuais; confirme na ASME B31.3",
        "alturas": [
            294,
            257,
            272,
            217
        ]
    },
    {
        "num": "397",
        "titulo": "Espessura de parede de tubos",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "A parede precisa resistir à pressão e ainda sobrar metal para a corrosão e para a tolerância de fabricação.",
        "ref": "ASME B31.3; Telles, Tubulações Industriais",
        "alturas": [
            308,
            257,
            289,
            189
        ]
    },
    {
        "num": "398",
        "titulo": "Schedule e diâmetro nominal",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "O número nominal não é a medida real; o diâmetro externo é fixo e o Schedule muda só a parede.",
        "ref": "ASME B36.10M; Telles, Tubulações Industriais",
        "alturas": [
            294,
            253,
            222,
            193
        ]
    },
    {
        "num": "399",
        "titulo": "Flanges e classes de pressão",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "A classe não é a pressão: é uma família cuja pressão admissível cai quando a temperatura sobe.",
        "ref": "ASME B16.5; Telles, Tubulações Industriais",
        "alturas": [
            294,
            231,
            214,
            193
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
        "num": "401",
        "titulo": "Válvulas de controle",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "É a restrição variável da linha: o controlador manda, o atuador move o obturador e a vazão muda.",
        "ref": "IEC 60534; Telles, Tubulações Industriais",
        "alturas": [
            290,
            253,
            207,
            189
        ]
    },
    {
        "num": "402",
        "titulo": "Válvulas de segurança",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Última barreira contra sobrepressão: abre sozinha na pressão de ajuste e fecha quando a pressão cai.",
        "ref": "API 520 e 526; ASME VIII Div. 1; NR-13",
        "alturas": [
            294,
            257,
            269,
            189
        ]
    },
    {
        "num": "403",
        "titulo": "Flexibilidade e dilatação térmica",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Tubo quente cresce; se estiver preso, a força é enorme. Curvas e liras deixam a linha se deformar.",
        "ref": "ASME B31.3; Telles, Tubulações Industriais",
        "alturas": [
            312,
            253,
            289,
            217
        ]
    },
    {
        "num": "404",
        "titulo": "Suportes de tubulação",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Seguram o peso sem impedir a dilatação onde ela é necessária; o vão é limitado por tensão e flecha.",
        "ref": "Telles, Tubulações Industriais",
        "alturas": [
            312,
            282,
            273,
            213
        ]
    },
    {
        "num": "405",
        "titulo": "Isométrico de tubulação",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Uma linha em três direções, sem escala, com todas as cotas e peças: é o desenho que a oficina usa para fabricar.",
        "ref": "Telles, Tubulações Industriais",
        "alturas": [
            267,
            231,
            247,
            193
        ]
    },
    {
        "num": "406",
        "titulo": "Fluxograma P&ID",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Mostra tudo que existe no processo: equipamentos, linhas, válvulas e malhas de controle, cada um com seu código.",
        "ref": "ISA 5.1",
        "alturas": [
            285,
            257,
            214,
            213
        ]
    },
    {
        "num": "407",
        "titulo": "Partes de um vaso de pressão",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Casco e tampos seguram a pressão; bocais ligam as linhas; o suporte leva o peso ao chão.",
        "ref": "Telles, Vasos de Pressão",
        "alturas": [
            253,
            227,
            230,
            189
        ]
    },
    {
        "num": "408",
        "titulo": "Espessura de casco cilíndrico",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "A pressão tenta abrir o cilindro ao longo do comprimento; por isso a solda longitudinal comanda a espessura.",
        "ref": "ASME VIII Div. 1, UG-27; Telles, Vasos de Pressão",
        "alturas": [
            294,
            231,
            265,
            189
        ]
    },
    {
        "num": "409",
        "titulo": "Tampos e bocais",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Quanto mais perto da esfera, mais fino o tampo pode ser; e todo furo precisa devolver o metal que tirou.",
        "ref": "ASME VIII Div. 1, UG-32 e UG-37; Telles, Vasos de Pressão",
        "alturas": [
            294,
            253,
            240,
            213
        ]
    },
    {
        "num": "410",
        "titulo": "Teste hidrostático",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Enche-se de água e pressuriza-se acima do projeto para provar a resistência; com água, a energia guardada é pequena.",
        "ref": "ASME VIII Div. 1, UG-99; ASME B31.3",
        "alturas": [
            286,
            207,
            222,
            213
        ]
    },
    {
        "num": "411",
        "titulo": "NR-13",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Norma brasileira obrigatória para caldeiras, vasos, tubulações e tanques: classifica o risco e fixa prazos de inspeção.",
        "ref": "NR-13 (Portarias MTP 1.846/2022 e 4.219/2022); confira o texto vigente",
        "alturas": [
            317,
            253,
            214,
            217
        ]
    },
    {
        "num": "412",
        "titulo": "Tanques de armazenamento",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "O líquido empurra mais no fundo, por isso os anéis de baixo são mais grossos; o teto depende do quanto o produto evapora.",
        "ref": "API 650",
        "alturas": [
            294,
            207,
            246,
            169
        ]
    },
    {
        "num": "413",
        "titulo": "Purgadores",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Deixam sair condensado e ar, mas seguram o vapor vivo; cada tipo usa um princípio diferente.",
        "ref": "Telles, Tubulações Industriais",
        "alturas": [
            310,
            231,
            267,
            193
        ]
    },
    {
        "num": "414",
        "titulo": "Trocadores e norma TEMA",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Três letras descrevem o trocador casco e tubo: cabeçote de entrada, casco e cabeçote de retorno.",
        "ref": "TEMA; Kern, Processos de Transmissão de Calor",
        "alturas": [
            326,
            256,
            202,
            213
        ]
    },
    {
        "num": "415",
        "titulo": "Integridade de equipamentos",
        "tema": "Tubulações e Vasos de Pressão",
        "cor": "#3a4c94",
        "resumo": "Medir a espessura ao longo do tempo dá a taxa de corrosão; com ela se prevê a vida e se marca a próxima inspeção.",
        "ref": "API 510, 570 e 579; NR-13",
        "alturas": [
            294,
            207,
            283,
            193
        ]
    },
    {
        "num": "416",
        "titulo": "Tipos de manutenção",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Consertar, trocar no prazo, vigiar ou eliminar a causa: cada máquina merece uma, não todas.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; NBR 5462",
        "alturas": [
            295,
            207,
            247,
            189
        ]
    },
    {
        "num": "417",
        "titulo": "MTBF, MTTR e disponibilidade",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Quanto tempo ela anda até falhar e quanto demora para voltar: os dois juntos dizem quanto se pode contar com ela.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; NBR 5462",
        "alturas": [
            208,
            207,
            273,
            169
        ]
    },
    {
        "num": "418",
        "titulo": "Curva da banheira",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "No começo falha por defeito de fábrica, no meio por acaso, no fim por velhice: cada fase pede um remédio.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; Nowlan e Heap, Reliability-Centered Maintenance",
        "alturas": [
            254,
            207,
            247,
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
        "num": "420",
        "titulo": "Confiabilidade em série e paralelo",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Em série, todos precisam funcionar; em paralelo, basta um: a corrente e o cinto de reserva.",
        "ref": "Billinton e Allan, Reliability Evaluation of Engineering Systems",
        "alturas": [
            169,
            230,
            222,
            193
        ]
    },
    {
        "num": "421",
        "titulo": "FMEA",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Antes de quebrar, pergunte de que jeito pode quebrar, o que acontece e o que se faz já: em uma tabela.",
        "ref": "AIAG-VDA FMEA Handbook; NBR IEC 60812; Palady",
        "alturas": [
            294,
            207,
            260,
            169
        ]
    },
    {
        "num": "422",
        "titulo": "Árvore de falhas",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Começa no desastre e desce perguntando “como?”: portas E e OU ligam as causas até as peças.",
        "ref": "Billinton e Allan, Reliability Evaluation of Engineering Systems; NUREG-0492; NBR IEC 61025",
        "alturas": [
            170,
            207,
            247,
            193
        ]
    },
    {
        "num": "423",
        "titulo": "Manutenção centrada em confiabilidade",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Não se cuida da máquina, cuida-se da função: sete perguntas decidem se a tarefa vale a pena.",
        "ref": "Moubray, RCM II; SAE JA1011; Kardec e Nascif, Manutenção: Função Estratégica",
        "alturas": [
            207,
            207,
            206,
            222
        ]
    },
    {
        "num": "424",
        "titulo": "TPM e OEE",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Um número mostra quanto da máquina vira peça boa; o TPM é o operador e a manutenção cuidando dela juntos.",
        "ref": "Nakajima, Introdução ao TPM; Kardec e Nascif, Manutenção: Função Estratégica",
        "alturas": [
            211,
            207,
            278,
            143
        ]
    },
    {
        "num": "425",
        "titulo": "Análise de causa raiz",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "A peça quebrou, mas por quê? Pare só quando a causa for algo que você consegue mudar no sistema.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; Affonso, Equipamentos Mecânicos: Análise de Falhas",
        "alturas": [
            172,
            207,
            238,
            140
        ]
    },
    {
        "num": "426",
        "titulo": "Líquido penetrante",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Um líquido colorido entra na trinca, a superfície é limpa e um pó branco o puxa de volta: a trinca aparece.",
        "ref": "Andreucci, apostilas ABENDI; ASME Seção V, Art. 6; NBR NM 334",
        "alturas": [
            212,
            207,
            198,
            166
        ]
    },
    {
        "num": "427",
        "titulo": "Partículas magnéticas",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "O campo magnético vaza onde há trinca e o pó de ferro corre para lá; só vale para o que ímã gruda.",
        "ref": "Andreucci, apostilas ABENDI; ASME Seção V, Art. 7; ASTM E709",
        "alturas": [
            211,
            207,
            216,
            189
        ]
    },
    {
        "num": "428",
        "titulo": "Ultrassom",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Como o eco de um grito: o som bate no fundo ou na falha e volta; o tempo diz a distância.",
        "ref": "Andreucci, apostilas ABENDI; ASME Seção V, Art. 4 e 5; NBR 15824",
        "alturas": [
            254,
            207,
            283,
            169
        ]
    },
    {
        "num": "429",
        "titulo": "Radiografia industrial",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "A falha deixa passar mais radiação e queima o filme: aparece escura; o risco é invisível e exige isolar a área.",
        "ref": "Andreucci, apostilas ABENDI; ASME Seção V, Art. 2; CNEN NN 6.04 e ANSN 3.01 (confira a edição",
        "alturas": [
            330,
            330,
            330,
            330
        ]
    },
    {
        "num": "430",
        "titulo": "Termografia",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "A câmera vê calor, não temperatura: metal brilhante engana, e é a comparação que revela o defeito.",
        "ref": "NBR 15572; NBR 15866; Kardec e Nascif, Manutenção: Função Estratégica",
        "alturas": [
            227,
            207,
            246,
            189
        ]
    },
    {
        "num": "431",
        "titulo": "Análise de óleo",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "O óleo passa por tudo e carrega a notícia: metal de desgaste, sujeira, água e a própria saúde.",
        "ref": "Carreteiro e Belmiro, Lubrificantes e Lubrificação Industrial; ISO 4406",
        "alturas": [
            227,
            207,
            259,
            143
        ]
    },
    {
        "num": "432",
        "titulo": "Lubrificação e curva de Stribeck",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Parado, metal encosta em metal; girando, o óleo se enfia por baixo e levanta o eixo.",
        "ref": "Carreteiro e Belmiro; Stachowiak e Batchelor, Engineering Tribology",
        "alturas": [
            314,
            207,
            273,
            169
        ]
    },
    {
        "num": "433",
        "titulo": "Mecanismos de desgaste",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Riscar, soldar e arrancar, cansar ou enferrujar esfregando: a marca na peça diz qual foi.",
        "ref": "Hutchings, Tribology; Stachowiak e Batchelor",
        "alturas": [
            254,
            207,
            202,
            143
        ]
    },
    {
        "num": "434",
        "titulo": "Alinhamento de eixos",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "Dois eixos precisam formar uma linha só, com a máquina quente; a luva flexível não conserta, só esconde.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; API RP 686",
        "alturas": [
            253,
            207,
            247,
            169
        ]
    },
    {
        "num": "435",
        "titulo": "Planejamento e curva PF",
        "tema": "Manutenção e Confiabilidade",
        "cor": "#1c6b45",
        "resumo": "A falha avisa: entre o primeiro sinal e a quebra há um prazo, e o plano tem de caber dentro dele.",
        "ref": "Kardec e Nascif, Manutenção: Função Estratégica; Moubray, RCM II",
        "alturas": [
            249,
            207,
            282,
            190
        ]
    },
    {
        "num": "436",
        "titulo": "Pilha de corrosão",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Corroer é uma pilha: um ponto do metal perde elétrons e some, outro os entrega à água e fica inteiro.",
        "ref": "Gentil, Corrosão",
        "alturas": [
            290,
            207,
            226,
            140
        ]
    },
    {
        "num": "437",
        "titulo": "Potencial e série galvânica",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Cada metal tem uma vontade de se dissolver; ligados na mesma água, o mais ativo se sacrifica pelo outro.",
        "ref": "Gentil, Corrosão; Callister, Ciência e Engenharia de Materiais",
        "alturas": [
            227,
            207,
            262,
            213
        ]
    },
    {
        "num": "438",
        "titulo": "Diagrama de Pourbaix",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Um mapa de potencial e pH: mostra onde o ferro fica inteiro, onde some e onde se cobre de óxido.",
        "ref": "Gentil, Corrosão; Pourbaix, Atlas of Electrochemical Equilibria",
        "alturas": [
            128,
            231,
            240,
            193
        ]
    },
    {
        "num": "439",
        "titulo": "Corrosão galvânica",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Dois metais juntos na água: o mais ativo paga a conta, e paga mais caro se for o menor dos dois.",
        "ref": "Gentil, Corrosão (relação válida com oxigênio limitando)",
        "alturas": [
            210,
            207,
            206,
            217
        ]
    },
    {
        "num": "440",
        "titulo": "Corrosão por pites e frestas",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "O cloreto rompe a película em um ponto; lá dentro fica ácido e o furo cresce sozinho, quase sem perder massa.",
        "ref": "Gentil, Corrosão; ASTM G48",
        "alturas": [
            227,
            207,
            240,
            193
        ]
    },
    {
        "num": "441",
        "titulo": "Corrosão sob tensão",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Metal certo, meio errado e tração ao mesmo tempo: trinca ramificada, sem aviso e sem desgaste visível.",
        "ref": "Gentil, Corrosão; Anderson, Fracture Mechanics",
        "alturas": [
            210,
            206,
            212,
            189
        ]
    },
    {
        "num": "442",
        "titulo": "Dano por hidrogênio",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "O hidrogênio é tão pequeno que entra no aço; lá dentro, junta-se, faz pressão ou deixa o metal frágil.",
        "ref": "Gentil, Corrosão; NACE MR0175/ISO 15156; API RP 941",
        "alturas": [
            251,
            207,
            302,
            217
        ]
    },
    {
        "num": "443",
        "titulo": "Proteção catódica",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Obriga a peça inteira a ser cátodo: ou se dá um metal para corroer no lugar, ou se injeta corrente.",
        "ref": "Gentil, Corrosão; Dutra e Nunes, Proteção Catódica; NBR ISO 15589-1",
        "alturas": [
            294,
            207,
            267,
            213
        ]
    },
    {
        "num": "444",
        "titulo": "Taxa de corrosão",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Quantos milímetros por ano o metal perde: é o número que vira sobre-espessura e prazo de troca.",
        "ref": "Gentil, Corrosão; ASTM G1; API 570",
        "alturas": [
            294,
            207,
            227,
            166
        ]
    },
    {
        "num": "445",
        "titulo": "Revestimentos anticorrosivos",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Tinta e zinco separam o aço da água; a maior parte das falhas começa na limpeza malfeita.",
        "ref": "Gentil, Corrosão; NBR ISO 12944; NBR 6323",
        "alturas": [
            253,
            207,
            302,
            169
        ]
    },
    {
        "num": "446",
        "titulo": "Fator de intensidade de tensão",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Na ponta da trinca a tensão tende ao infinito; K diz com que força, juntando carga, tamanho e forma.",
        "ref": "Anderson, Fracture Mechanics; Tada, Paris e Irwin",
        "alturas": [
            270,
            231,
            278,
            189
        ]
    },
    {
        "num": "447",
        "titulo": "Tenacidade à fratura",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Mede quanto uma trinca aguenta antes de correr; aço mais forte costuma aguentar trinca menor.",
        "ref": "Callister, Ciência e Engenharia de Materiais; ASTM E399",
        "alturas": [
            253,
            253,
            307,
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
        "num": "449",
        "titulo": "Modos de falha e fractografia",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "A superfície quebrada conta a história: não junte as metades, não limpe antes de fotografar.",
        "ref": "ASM Handbook v. 12, Fractography; Callister, Ciência e Engenharia de Materiais",
        "alturas": [
            211,
            206,
            294,
            193
        ]
    },
    {
        "num": "450",
        "titulo": "Fluência e Larson-Miller",
        "tema": "Corrosão e Mecânica da Fratura",
        "cor": "#96411b",
        "resumo": "Quente e carregado, o metal estica devagar para sempre; vinte graus a mais podem levar três quartos da vida.",
        "ref": "Callister, Ciência e Engenharia de Materiais; API 579-1/ASME FFS-1",
        "alturas": [
            254,
            231,
            263,
            169
        ]
    },
    {
        "num": "451",
        "titulo": "Princípio de Pascal",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "A pressão empurra igual em todo lugar do líquido; área maior recebe força maior, mas anda menos.",
        "ref": "Fialho, Automação Hidráulica; von Linsingen, Fundamentos de Sistemas Hidráulicos",
        "alturas": [
            254,
            206,
            269,
            217
        ]
    },
    {
        "num": "452",
        "titulo": "Simbologia ISO 1219",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "O símbolo mostra o que a peça faz, não como ela é por dentro; e sempre desenhado em repouso.",
        "ref": "NBR ISO 1219-1; ISO 1219-2; ISO 5599",
        "alturas": [
            210,
            207,
            240,
            167
        ]
    },
    {
        "num": "453",
        "titulo": "Bombas hidráulicas",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "A de deslocamento fixo empurra o mesmo volume por volta; na variável ele é ajustável. A pressão só aparece se algo segurar o óleo.",
        "ref": "Fialho, Automação Hidráulica; von Linsingen, Fundamentos de Sistemas Hidráulicos",
        "alturas": [
            312,
            206,
            302,
            193
        ]
    },
    {
        "num": "454",
        "titulo": "Cilindros e força de avanço",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Avança com a área cheia, forte e lento; recua com a área da haste descontada, fraco e rápido.",
        "ref": "Fialho, Automação Hidráulica; NBR ISO 3320",
        "alturas": [
            270,
            207,
            267,
            169
        ]
    },
    {
        "num": "455",
        "titulo": "Motores hidráulicos",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Bomba ao contrário: entra óleo, sai giro; pequeno, forte e parte com carga. Se travar, o alívio limita a pressão, mas o óleo aquece.",
        "ref": "Fialho, Automação Hidráulica; von Linsingen, Fundamentos de Sistemas Hidráulicos",
        "alturas": [
            294,
            207,
            302,
            224
        ]
    },
    {
        "num": "456",
        "titulo": "Válvulas direcionais",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Um carretel desliza e troca os caminhos do óleo: avança, recua ou para; o centro diz como fica parado.",
        "ref": "Fialho, Automação Hidráulica; NBR ISO 1219-1",
        "alturas": [
            266,
            206,
            293,
            193
        ]
    },
    {
        "num": "457",
        "titulo": "Válvulas de pressão",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Todas são uma mola contra o óleo: uma limita, outra reduz, outra espera a vez, outra segura a carga.",
        "ref": "Fialho, Automação Hidráulica",
        "alturas": [
            254,
            256,
            227,
            189
        ]
    },
    {
        "num": "458",
        "titulo": "Válvulas de vazão",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Apertar a passagem controla a velocidade; se a carga mudar, só a válvula compensada mantém o ritmo.",
        "ref": "Fialho, Automação Hidráulica; von Linsingen, Fundamentos de Sistemas Hidráulicos",
        "alturas": [
            253,
            207,
            243,
            213
        ]
    },
    {
        "num": "459",
        "titulo": "Acumuladores",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Gás preso guarda energia como mola: entrega óleo rápido, engole pancada e segura pressão com a bomba parada.",
        "ref": "Fialho, Automação Hidráulica; von Linsingen, Fundamentos de Sistemas Hidráulicos",
        "alturas": [
            227,
            206,
            273,
            189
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
        "num": "461",
        "titulo": "Produção de ar comprimido",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Ar é de graça, comprimir não: só um décimo da energia chega à ponta, e vazamento é dinheiro indo embora.",
        "ref": "Fialho, Automação Pneumática; NR-13",
        "alturas": [
            269,
            207,
            272,
            169
        ]
    },
    {
        "num": "462",
        "titulo": "Tratamento do ar e FRL",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Tirar água, tirar pó, acertar a pressão e pôr óleo só se a peça pedir: nesta ordem.",
        "ref": "Fialho, Automação Pneumática; ISO 8573-1",
        "alturas": [
            211,
            207,
            245,
            189
        ]
    },
    {
        "num": "463",
        "titulo": "Circuitos pneumáticos sequenciais",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Escreva a ordem dos movimentos, desenhe no gráfico e só então ligue as válvulas.",
        "ref": "Fialho, Automação Pneumática; Bonacorso e Noll, Automação Eletropneumática",
        "alturas": [
            282,
            207,
            247,
            250
        ]
    },
    {
        "num": "464",
        "titulo": "Eletropneumática",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "A lógica anda nos fios, a força anda no ar: um relé guarda a ordem e o solenoide troca a válvula.",
        "ref": "Bonacorso e Noll, Automação Eletropneumática; NR-12",
        "alturas": [
            254,
            207,
            263,
            193
        ]
    },
    {
        "num": "465",
        "titulo": "Perdas e rendimento em circuitos",
        "tema": "Sistemas Hidráulicos e Pneumáticos",
        "cor": "#94222f",
        "resumo": "Tudo que não vira movimento vira calor no óleo: tubo certo e bomba certa valem mais que trocador grande.",
        "ref": "von Linsingen, Fundamentos de Sistemas Hidráulicos; Fialho, Automação Hidráulica",
        "alturas": [
            294,
            207,
            259,
            193
        ]
    },
    {
        "num": "466",
        "titulo": "Malha aberta e malha fechada",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Aberta: faz e torce para dar certo. Fechada: mede o resultado e corrige até acertar.",
        "ref": "Ogata, Engenharia de Controle Moderno; Nise, Engenharia de Sistemas de Controle",
        "alturas": [
            253,
            206,
            283,
            200
        ]
    },
    {
        "num": "467",
        "titulo": "Função de transferência",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Resume a máquina em uma fração: entra um sinal, sai outro; as raízes de baixo dizem como ela se comporta.",
        "ref": "Ogata, Engenharia de Controle Moderno",
        "alturas": [
            210,
            207,
            285,
            169
        ]
    },
    {
        "num": "468",
        "titulo": "Diagrama de blocos",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Cada caixa multiplica, cada bolinha soma; três regras bastam para reduzir tudo a uma caixa só.",
        "ref": "Nise, Engenharia de Sistemas de Controle; Ogata, Engenharia de Controle Moderno",
        "alturas": [
            210,
            206,
            303,
            165
        ]
    },
    {
        "num": "469",
        "titulo": "Sistemas de primeira ordem",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Correm depressa no começo e chegam devagar: em uma constante de tempo fazem 63% do caminho.",
        "ref": "Ogata, Engenharia de Controle Moderno",
        "alturas": [
            228,
            231,
            247,
            169
        ]
    },
    {
        "num": "470",
        "titulo": "Sistemas de segunda ordem",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Têm massa e mola: podem passar do ponto e balançar; o amortecimento decide quanto.",
        "ref": "Ogata, Engenharia de Controle Moderno; Nise, Engenharia de Sistemas de Controle",
        "alturas": [
            214,
            207,
            256,
            217
        ]
    },
    {
        "num": "471",
        "titulo": "Critério de Routh-Hurwitz",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Diz se o sistema é estável sem achar raiz nenhuma: monte a tabela e conte trocas de sinal.",
        "ref": "Ogata, Engenharia de Controle Moderno; Nise, Engenharia de Sistemas de Controle",
        "alturas": [
            186,
            207,
            239,
            169
        ]
    },
    {
        "num": "472",
        "titulo": "Lugar das raízes",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "O mapa de por onde os polos andam quando se aumenta o ganho: mostra até onde dá para girar o botão.",
        "ref": "Ogata, Engenharia de Controle Moderno; Nise, Engenharia de Sistemas de Controle",
        "alturas": [
            211,
            207,
            239,
            169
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
        "num": "474",
        "titulo": "Controlador PID",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Olha o erro de agora, o que se acumulou e para onde ele vai; soma os três e mexe na válvula.",
        "ref": "Ogata, Engenharia de Controle Moderno; Campos e Teixeira, Controles Típicos",
        "alturas": [
            253,
            207,
            263,
            193
        ]
    },
    {
        "num": "475",
        "titulo": "Sintonia de Ziegler-Nichols",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Receita para começar: observe a reação do processo, ponha na tabela e depois acerte à mão.",
        "ref": "Ogata, Engenharia de Controle Moderno; Ziegler e Nichols, 1942",
        "alturas": [
            254,
            207,
            243,
            189
        ]
    },
    {
        "num": "476",
        "titulo": "Sensores de temperatura",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Um muda de resistência, outro gera milivolts, outro enxerga o calor: cada um erra de um jeito.",
        "ref": "Bega (org.), Instrumentação Industrial; NBR 13774; IEC 60584",
        "alturas": [
            211,
            207,
            267,
            169
        ]
    },
    {
        "num": "477",
        "titulo": "Sensores de pressão e vazão",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Pressão entorta uma membrana, vazão deixa rastro: queda, redemoinho, atraso do som ou tensão.",
        "ref": "Bega (org.), Instrumentação Industrial; ISO 5167",
        "alturas": [
            269,
            206,
            285,
            143
        ]
    },
    {
        "num": "478",
        "titulo": "Extensômetros e ponte de Wheatstone",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Um fio colado estica junto com a peça e muda de resistência; a ponte transforma milésimos em sinal.",
        "ref": "Beckwith, Marangoni e Lienhard, Mechanical Measurements; Andolfato, Camacho e Brito",
        "alturas": [
            253,
            206,
            243,
            193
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
        "num": "480",
        "titulo": "Circuitos trifásicos",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Três ondas atrasadas de um terço de volta: potência constante, menos cobre e campo que gira sozinho.",
        "ref": "Creder, Instalações Elétricas; WEG, Guia de Especificação de Motores Elétricos",
        "alturas": [
            212,
            207,
            286,
            189
        ]
    },
    {
        "num": "481",
        "titulo": "Fator de potência",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "A corrente que só vai e volta não faz trabalho, mas ocupa cabo e paga multa; o capacitor a fornece no local.",
        "ref": "Creder, Instalações Elétricas; ANEEL REN 1000/2021",
        "alturas": [
            212,
            207,
            245,
            193
        ]
    },
    {
        "num": "482",
        "titulo": "Motor de indução",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "O campo gira e arrasta o rotor, que nunca o alcança: essa diferença, o escorregamento, é o que faz força.",
        "ref": "WEG, Guia de Especificação de Motores Elétricos; NBR 17094-1",
        "alturas": [
            254,
            207,
            285,
            193
        ]
    },
    {
        "num": "483",
        "titulo": "Partida de motores",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Sair do zero puxa sete vezes a corrente; o jeito de partir troca corrente por torque.",
        "ref": "WEG, Guia de Especificação de Motores Elétricos; Creder",
        "alturas": [
            254,
            207,
            282,
            217
        ]
    },
    {
        "num": "484",
        "titulo": "Inversor de frequência",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Muda a frequência e a tensão juntas: o motor gira na velocidade que a carga precisa, partindo macio.",
        "ref": "WEG, Guia de Especificação de Motores Elétricos; Franchi, Inversores de Frequência",
        "alturas": [
            254,
            207,
            253,
            217
        ]
    },
    {
        "num": "485",
        "titulo": "Seleção de motor para uma carga",
        "tema": "Controle, Instrumentação e Eletricidade",
        "cor": "#4a3a9c",
        "resumo": "Comece pela carga, não pelo catálogo: força, velocidade, partida e regime; só depois se escolhe o motor.",
        "ref": "WEG, Guia de Especificação de Motores Elétricos; NBR 17094-1",
        "alturas": [
            254,
            207,
            327,
            169
        ]
    },
    {
        "num": "486",
        "titulo": "Metodologia de projeto",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Entenda antes de desenhar: mudar no papel custa um, no protótipo dez, na fábrica cem.",
        "ref": "Pahl, Beitz, Feldhusen e Grote, Projeto na Engenharia; Back et al., Projeto Integrado de Produtos",
        "alturas": [
            227,
            207,
            278,
            165
        ]
    },
    {
        "num": "487",
        "titulo": "Método dos elementos finitos",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Corta a peça em pedacinhos simples, monta um sistema de equações e soma as respostas.",
        "ref": "Alves Filho, Elementos Finitos: A Base da Tecnologia CAE; Logan",
        "alturas": [
            212,
            206,
            282,
            143
        ]
    },
    {
        "num": "488",
        "titulo": "Malha e convergência",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Refine e refaça: se a resposta quase não muda, a malha basta; se não para de subir, há um canto falso.",
        "ref": "Roache, Verification and Validation in Computational Science; Alves Filho",
        "alturas": [
            182,
            207,
            254,
            165
        ]
    },
    {
        "num": "489",
        "titulo": "Dinâmica dos fluidos computacional",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Enche o espaço de caixinhas e faz a conta de quanto entra e sai de cada uma, até fechar.",
        "ref": "Versteeg e Malalasekera, An Introduction to CFD; Maliska",
        "alturas": [
            254,
            207,
            252,
            165
        ]
    },
    {
        "num": "490",
        "titulo": "Raízes de equações",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Não dá para isolar o x? Chute, corrija e repita até parar de mudar.",
        "ref": "Chapra e Canale, Métodos Numéricos para Engenharia",
        "alturas": [
            208,
            207,
            259,
            190
        ]
    },
    {
        "num": "491",
        "titulo": "Integração numérica",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Área debaixo de pontos medidos: some trapézios ou, melhor ainda, arcos de parábola.",
        "ref": "Chapra e Canale, Métodos Numéricos para Engenharia",
        "alturas": [
            166,
            230,
            245,
            169
        ]
    },
    {
        "num": "492",
        "titulo": "Regressão e ajuste de curvas",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "A melhor reta é a que deixa a menor soma de erros ao quadrado; e o gráfico manda mais que o R².",
        "ref": "Chapra e Canale, Métodos Numéricos para Engenharia",
        "alturas": [
            210,
            207,
            259,
            169
        ]
    },
    {
        "num": "493",
        "titulo": "Estatística básica para engenharia",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "A média diz onde está, o desvio diz o quanto se espalha; sem os dois, o número não serve para decidir.",
        "ref": "Montgomery e Runger, Estatística Aplicada e Probabilidade para Engenheiros",
        "alturas": [
            250,
            206,
            243,
            143
        ]
    },
    {
        "num": "494",
        "titulo": "Controle estatístico do processo",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Todo processo varia; a carta separa o normal do anormal e avisa antes da peça sair fora.",
        "ref": "Montgomery, Introdução ao Controle Estatístico da Qualidade",
        "alturas": [
            182,
            207,
            246,
            140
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
    },
    {
        "num": "496",
        "titulo": "Projeto de experimentos",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Mudar uma coisa de cada vez esconde as combinações; mude várias juntas, com plano, e gaste menos ensaio.",
        "ref": "Montgomery, Design and Analysis of Experiments; Barros Neto, Scarminio e Bruns",
        "alturas": [
            227,
            227,
            303,
            169
        ]
    },
    {
        "num": "497",
        "titulo": "Produção enxuta",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Faça só o que o cliente pede, no ritmo dele, e tire do caminho tudo que não agrega.",
        "ref": "Womack e Jones, A Mentalidade Enxuta; Rother e Shook, Aprendendo a Enxergar",
        "alturas": [
            250,
            207,
            298,
            193
        ]
    },
    {
        "num": "498",
        "titulo": "Payback, VPL e TIR",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Dinheiro de amanhã vale menos que o de hoje: traga tudo para o presente e veja se sobra.",
        "ref": "Casarotto e Kopittke, Análise de Investimentos; Blank e Tarquin",
        "alturas": [
            207,
            207,
            247,
            189
        ]
    },
    {
        "num": "499",
        "titulo": "Segurança em máquinas e NR-12",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "Primeiro elimine o perigo, depois cubra, por último avise: luva e placa são o fim da fila.",
        "ref": "NR-12 e Anexo I; NBR ISO 12100; NBR ISO 13849-1; NBR 14153; ISO 13855",
        "alturas": [
            302,
            207,
            247,
            270
        ]
    },
    {
        "num": "500",
        "titulo": "Gestão de projetos e caminho crítico",
        "tema": "Projeto, Cálculo Numérico e Gestão",
        "cor": "#3f4a57",
        "resumo": "A corrente mais longa de tarefas manda no prazo: atrasar uma delas atrasa tudo; nas outras, há folga.",
        "ref": "PMI, Guia PMBOK; Vargas, Gerenciamento de Projetos",
        "alturas": [
            243,
            207,
            246,
            165
        ]
    }
];
