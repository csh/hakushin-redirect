const REDIRECT_RULES = [
    {
        // /char/1502  →  /characters/1502
        match: /^\/char\/(.+)$/,
        replace: "/characters/$1"
    },
    {
        // /lightcone/23054  →  /lightcones/23054
        match: /^\/lightcone\/(.+)$/,
        replace: "/lightcones/$1"
    }
];

const OLD_HOST_PATTERN = /^hsr\d*\.hakush\.in$/;
const NEW_BASE = "https://hsr.gachabase.net";

browser.webRequest.onBeforeRequest.addListener(
    function (details) {
        const url = new URL(details.url);

        if (!OLD_HOST_PATTERN.test(url.hostname)) return {};

        for (const rule of REDIRECT_RULES) {
            const match = url.pathname.match(rule.match);
            if (match) {
                const newPath = url.pathname.replace(rule.match, rule.replace);
                const redirectUrl = NEW_BASE + newPath + url.search + url.hash;
                return { redirectUrl };
            }
        }

        return {};
    },
    {
        urls: ["*://*.hakush.in/*"]
    },
    ["blocking"]
);