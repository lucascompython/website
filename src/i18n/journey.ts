export const journey = [
    {
        date: "2026",
        en: [
            "Research and security at UNIPVC",
            "Over the summer, I reviewed the literature on Zero Trust in industrial networks. I co-wrote a paper based on that review. It’s been submitted and is now under peer review.",
            "To help screen the papers, I built a Rust tool on my own initiative. It uses language models to extract keywords, group papers by theme and build a synthesis matrix. When I added more papers, it only needed to process the new ones.",
            "In September, I started a second research project on IoT sensors powered by plant microbial fuel cells (PMFCs) using Salicornia. I’m working on reducing the energy each reading takes so the sensor can collect and transmit as many measurements as possible over Bluetooth Low Energy (BLE).",
            "I audited the security of the MyIPVC system, covering the mobile app, backend and administrative interface. I documented my findings, tightened access controls and reduced the amount of personal data returned by the API. I also upgraded the Node.js backend and added regression tests to check compatibility with the app."
        ],
        pt: [
            "Investigação e segurança na UNIPVC",
            "Durante o verão, fiz uma revisão da literatura sobre Zero Trust em redes industriais. Escrevi em coautoria um artigo científico com base nessa revisão. O artigo já foi submetido e está em revisão por pares.",
            "Por iniciativa própria, desenvolvi uma ferramenta em Rust para facilitar a triagem dos artigos. A ferramenta recorre a modelos de linguagem para extrair palavras-chave, agrupar os artigos por tema e criar uma matriz de síntese. Sempre que acrescentava artigos, só tinha de processar os novos.",
            "Em setembro, comecei uma segunda bolsa, desta vez dedicada a sensores IoT alimentados por células de combustível microbianas de plantas (PMFC) com salicórnia. Estou a otimizar o consumo de energia do sensor para conseguir fazer o maior número possível de medições e enviá-las por Bluetooth Low Energy (BLE).",
            "Fiz uma auditoria de segurança a todo o sistema MyIPVC, desde a aplicação móvel até ao servidor e à área de administração. Documentei os problemas que encontrei, reforcei o controlo de acessos e limitei os dados pessoais devolvidos pela API. Atualizei ainda o backend em Node.js e acrescentei testes de regressão para verificar a compatibilidade com a aplicação."
        ],
        fr: [
            "Recherche et sécurité à l’UNIPVC",
            "Pendant l’été, j’ai réalisé une revue de la littérature sur le modèle Zero Trust dans les réseaux industriels. J’ai cosigné un article scientifique issu de ces travaux. Nous l’avons soumis à une revue et il est en cours d’évaluation par les pairs.",
            "Pour faciliter la sélection des articles, j’ai pris l’initiative de développer un outil en Rust. Il utilise des modèles de langage pour extraire les mots-clés, regrouper les articles par thème et produire une matrice de synthèse. Quand j’ajoutais des articles, seuls les nouveaux devaient être analysés.",
            "En septembre, j’ai obtenu une deuxième bourse de recherche. Je travaille sur des capteurs IoT alimentés par des piles à combustible microbiennes végétales (PMFC) à base de salicorne. Je cherche à réduire la consommation du capteur pour qu’il puisse effectuer un maximum de mesures et les transmettre par Bluetooth Low Energy (BLE).",
            "J’ai réalisé un audit de sécurité de l’ensemble du système MyIPVC, de l’application mobile au serveur en passant par l’interface d’administration. J’ai documenté les problèmes, renforcé les contrôles d’accès et limité les données personnelles renvoyées par l’API. J’ai aussi mis à jour le backend Node.js et ajouté des tests de non-régression pour vérifier sa compatibilité avec l’application."
        ]
    },
    {
        date: "2025",
        en: [
            "How a document manager became JCC’s company portal",
            "My internship at JCC – Diagnostic Imaging started with a request to store a handful of predefined document types. I built a platform in Rust and Svelte where administrators could define any document type themselves. With role-based access control (RBAC), they could decide who could access each document, what they could do with it and how many times they could access it.",
            "I was building the platform in-house, so I could talk regularly with the people who would use it. I worked with staff across departments to clarify requirements, show them changes and put their feedback into practice.",
            "That flexibility let me extend the platform into a company portal. I added internal messaging and email and started building leave management for the whole company. It had to track requests, calculate how many days employees could carry over and check for conflicting holidays within and across departments.",
            "The internship completed my higher technical course in programming. In September, I started my engineering degree at UNIPVC."
        ],
        pt: [
            "Da gestão documental ao Portal da Empresa da JCC",
            "Quando comecei o estágio na JCC – Diagnostic Imaging, o pedido era guardar um pequeno conjunto de documentos com formatos predefinidos. Desenvolvi uma plataforma em Rust e Svelte que permitia aos administradores criar qualquer tipo de documento. Com o sistema de controlo de acesso por funções (RBAC) que implementei, podiam definir quem tinha acesso a cada documento, o que podia fazer e quantas vezes lhe podia aceder.",
            "Como desenvolvia a plataforma dentro da empresa, mantive contacto regular com os colaboradores de vários departamentos que a iam utilizar. Falava com eles para esclarecer os requisitos de cada equipa, mostrava-lhes as alterações e incorporava as suas sugestões nas versões seguintes.",
            "Essa flexibilidade permitiu transformar a plataforma no Portal da Empresa. Implementei funcionalidades de comunicação interna e envio de emails e comecei a desenvolver a gestão de férias de toda a empresa. Além de gerir pedidos, era preciso calcular os dias transitados de anos anteriores segundo as regras da empresa e verificar incompatibilidades de férias entre colegas do mesmo departamento ou de departamentos diferentes.",
            "Com o estágio, terminei o CTeSP em Tecnologias e Programação de Sistemas de Informação. Em setembro, comecei a licenciatura na UNIPVC."
        ],
        fr: [
            "De la gestion documentaire au portail interne de JCC",
            "Au début de mon stage chez JCC – Diagnostic Imaging, la demande portait sur le stockage de quelques types de documents aux formats prédéfinis. J’ai développé en Rust et Svelte une plateforme qui permet aux administrateurs de créer leurs propres types de documents. Grâce au contrôle d’accès par rôles (RBAC), ils peuvent définir qui peut consulter chaque document, quelles actions sont autorisées et combien de fois chacun peut y accéder.",
            "Comme je travaillais sur place, j’échangeais régulièrement avec les utilisateurs de plusieurs services. Je précisais avec eux les besoins de chaque équipe, leur présentais les évolutions et intégrais leurs retours aux versions suivantes.",
            "La plateforme est ainsi devenue le portail interne de l’entreprise. J’y ai ajouté une messagerie interne et l’envoi de courriels, puis j’ai commencé à développer la gestion des congés pour l’ensemble du personnel. Il fallait gérer les demandes, calculer les jours reportés selon les règles de l’entreprise et tenir compte des absences incompatibles au sein d’un service ou entre plusieurs services.",
            "Ce stage a conclu ma formation supérieure technique en programmation. En septembre, j’ai commencé ma licence à l’UNIPVC."
        ]
    },
    {
        date: "2022–23",
        en: [
            "Electronics and industrial automation",
            "While studying electronics, I completed two internships at Ctrl + Alt DEV, working on factory software and predictive maintenance.",
            "For my final school project, a classmate and I built an automatic cocktail machine from scratch. I programmed the Raspberry Pi to communicate with a PLC and coordinate the machine’s movements and the pumps that dispensed each ingredient."
        ],
        pt: [
            "Eletrónica e automação industrial",
            "Durante o curso de Eletrónica, Automação e Comando, fiz dois estágios na Ctrl + Alt DEV, onde trabalhei em software industrial e manutenção preditiva.",
            "Na minha Prova de Aptidão Profissional (PAP), desenvolvi de raiz, em conjunto com um colega, uma máquina automática de cocktails. Programei a comunicação entre o Raspberry Pi e o autómato para coordenar os movimentos da máquina e acionar as bombas que doseavam cada ingrediente."
        ],
        fr: [
            "Électronique et automatisation industrielle",
            "Pendant ma formation en électronique et en automatisme, j’ai effectué deux stages chez Ctrl + Alt DEV. J’y ai travaillé sur des logiciels industriels et sur la maintenance prédictive.",
            "Pour mon projet de fin d’études secondaires, un camarade de classe et moi avons conçu et construit de A à Z une machine à cocktails automatique. J’ai programmé la communication entre le Raspberry Pi et l’automate pour coordonner les mouvements de la machine et actionner les pompes qui dosaient chaque ingrédient."
        ]
    },
    {
        date: "2020",
        en: [
            "My first lines of C",
            "I was 14 when my Automation and Control teacher introduced me to C. We were going to use it to program Arduinos, and those classes made me fall in love with programming.",
            "That year, I started building CritBot and an online store for event photography. I still maintain both, and the store now handles thousands of transactions a month."
        ],
        pt: [
            "As minhas primeiras linhas de código em C",
            "Aos 14 anos, escrevi as minhas primeiras linhas de código. O meu professor de Automação e Comando ensinou-me a programar em C para, mais tarde, usarmos o Arduino. Foi com ele que ganhei o gosto pela programação.",
            "Nesse ano, comecei a desenvolver o CritBot e uma loja online de fotografia de eventos. Continuo a manter os dois e a loja já processa milhares de transações por mês."
        ],
        fr: [
            "Mes premières lignes de C",
            "À 14 ans, mon professeur d’automatique et de commande m’a fait découvrir le C, que nous allions ensuite utiliser pour programmer des cartes Arduino. C’est grâce à lui que j’ai pris goût à la programmation.",
            "Cette année-là, j’ai commencé à développer CritBot et une boutique en ligne de photos d’événements. Je continue à m’occuper des deux projets. La boutique traite aujourd’hui des milliers de transactions par mois."
        ]
    }
];
