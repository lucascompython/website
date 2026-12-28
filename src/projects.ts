import { base, type Language } from "./i18n/utils";

export const demos = [
    {
        id: "2d", repo: "particle-simulation-2d", title: "2D Particle Simulation",
        tech: "Zig · SDL3 · WebGPU",
        kind: "live", url: "https://particle-simulation-2d.netlify.app/",
        en: "I rewrote my particle simulation in Zig to compare CPU and GPU performance. Move the cursor to attract particles or click to repel them.",
        pt: "Move o cursor para atrair as partículas e clica para as afastar. Reescrevi a simulação em Zig para comparar o desempenho do CPU e do GPU.",
        fr: "J’ai réécrit ma simulation en Zig pour comparer les performances du processeur et de la carte graphique. Déplacez le curseur pour attirer les particules ou cliquez pour les repousser.",
    },
    {
        id: "mipster", repo: "mipster", title: "Mipster",
        tech: "Zig · MIPS · WebAssembly",
        kind: "live", url: "https://lucascompython.github.io/mipster/",
        en: "A MIPS simulator I wrote in Zig. Edit assembly in the browser, run it and inspect the registers. The same simulator also runs from the command line.",
        pt: "Um simulador de MIPS que escrevi em Zig. Podes editar código assembly no navegador, executar o programa e ver os registos. Também funciona no terminal.",
        fr: "Un simulateur MIPS que j’ai écrit en Zig. Modifiez le code assembleur dans le navigateur, exécutez-le et examinez les registres. Le simulateur fonctionne aussi en ligne de commande.",
    },
    {
        id: "3d", repo: "particle-simulation-3d", title: "3D Particle Simulation",
        tech: "Rust · wgpu · egui",
        kind: "live", url: "https://particles-simulation-3d.netlify.app/",
        en: "Fly through a sphere of particles and change gravity in real time. I used Rust and wgpu to run the same simulation on desktop and in the browser.",
        pt: "Explora uma esfera de partículas e altera a gravidade em tempo real. Usei Rust e wgpu para executar a mesma simulação no computador e no navegador.",
        fr: "Traversez une sphère de particules et modifiez la gravité en temps réel. Grâce à Rust et à wgpu, la même simulation fonctionne en application native et dans le navigateur.",
    },
    {
        id: "terracraft", repo: "terracraft", title: "TerraCraft",
        tech: "Java · C# · gRPC",
        kind: "video", url: base + "/projects/terracraft.mp4",
        en: "A chat bridge between Minecraft and Terraria. I connected two server plugins with a bidirectional gRPC stream so players can talk across games.",
        pt: "Uma ponte entre os canais de conversa do Minecraft e do Terraria. Liguei dois plugins de servidor com um fluxo bidirecional de gRPC para os jogadores conversarem entre jogos.",
        fr: "Une passerelle entre les discussions de Minecraft et de Terraria. J’ai relié deux extensions serveur par un flux gRPC bidirectionnel pour que les joueurs puissent discuter d’un jeu à l’autre.",
    },
] as const;

export const projects = [
    ...demos,
    {
        id: "critlang", repo: "CritLang", title: "CritLang", tech: "C# · ANTLR4",
        en: "An experimental language with a tree-walking interpreter. I gave loops an else block that runs when the loop body never executes.",
        pt: "Uma linguagem experimental com um interpretador que percorre a árvore sintática. Os ciclos aceitam um bloco else que corre se o corpo do ciclo nunca for executado.",
        fr: "Un langage expérimental dont l’interpréteur parcourt l’arbre syntaxique. J’ai ajouté aux boucles un bloc else qui s’exécute si le corps de la boucle n’est jamais exécuté.",
    },
    {
        id: "macro-center", repo: "macro-center", title: "Macro Center", tech: "Rust · Tauri · Svelte",
        en: "A visual editor for keyboard and mouse automation. Connect nodes to create reusable macros, then run them with the Rust engine I also made available to Python, Node.js and Lua.",
        pt: "Um editor visual para automatizar o teclado e o rato. Liga nós para criar macros reutilizáveis e executa-as com o motor em Rust, também disponível em Python, Node.js e Lua.",
        fr: "Un éditeur visuel pour automatiser le clavier et la souris. Reliez des nœuds pour créer des macros réutilisables, puis exécutez-les avec mon moteur Rust, également accessible depuis Python, Node.js et Lua.",
    },
];
export const otherProjects = [
    {
        title: "Numera", repo: "numera",
        en: "A Rust desktop app for sorting event photos by race number and exporting watermarked prints in parallel.",
        pt: "Uma aplicação em Rust que organiza fotografias de eventos por número de dorsal e exporta em paralelo imagens com marca de água, prontas para impressão.",
        fr: "Une application de bureau en Rust qui classe les photos de compétition par numéro de dossard et exporte en parallèle des images avec filigrane prêtes à imprimer.",
    },
    {
        title: "CritBot", repo: "CritBot",
        en: "A bilingual Discord bot with audio filters, text-to-speech and commands stored in PostgreSQL.",
        pt: "Um bot bilingue para Discord com filtros de áudio, síntese de voz e comandos guardados em PostgreSQL.",
        fr: "Un bot Discord bilingue avec filtres audio, synthèse vocale et commandes enregistrées dans PostgreSQL.",
    },
    {
        title: "bsync", repo: "bsync",
        en: "A peer-to-peer clipboard sync tool written in Rust.",
        pt: "Uma ferramenta em Rust para sincronizar a área de transferência entre dispositivos numa rede ponto a ponto.",
        fr: "Un outil écrit en Rust pour synchroniser le presse-papiers entre plusieurs appareils en pair à pair.",
    },
];

export function projectTitle(title: string, lang: Language) {
    if (lang === "en" || !title.endsWith(" Particle Simulation")) return title;
    const dimension = title.slice(0, 2);
    return lang === "fr" ? "Simulation de particules " + dimension : "Simulação de partículas " + dimension;
}
