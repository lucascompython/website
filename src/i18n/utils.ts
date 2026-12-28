export const base = import.meta.env.BASE_URL;
export const languages = ["en", "pt", "fr"] as const;
export type Language = (typeof languages)[number];

export function getStaticPaths() {
    return languages.map(lang => ({ params: { lang: lang === "en" ? undefined : lang } }));
}

export function getLangFromUrl(url: URL): Language {
    const segment = url.pathname.slice(base.length).split("/")[1];
    return languages.find(lang => lang === segment) ?? "en";
}

export function home(lang: Language) {
    return base + (lang === "en" ? "/" : "/" + lang + "/");
}
