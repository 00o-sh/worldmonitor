// <define:import.meta.env>
var define_import_meta_env_default = { DEV: false, PROD: true, SSR: false, MODE: "test", BASE_URL: "/", VITE_VARIANT: "full", VITE_RSS_DIRECT_TO_RELAY: "false" };

// src/config/desktop-runtime.ts
var ENV = (() => {
  try {
    return {
      VITE_DESKTOP_RUNTIME: define_import_meta_env_default.VITE_DESKTOP_RUNTIME
    };
  } catch {
    return {};
  }
})();
var FORCE_DESKTOP_RUNTIME = ENV.VITE_DESKTOP_RUNTIME === "1";
function hasUnambiguousDesktopSignals(probe) {
  return probe.hasTauriGlobals || probe.userAgent.includes("Tauri") || probe.locationProtocol === "tauri:" || probe.locationProtocol === "asset:" || probe.locationHost === "tauri.localhost" || probe.locationHost.endsWith(".tauri.localhost") || probe.locationOrigin.startsWith("tauri://");
}
function isSecureLoopbackOrigin(probe) {
  return probe.locationProtocol === "https:" && (probe.locationHost === "localhost" || probe.locationHost.startsWith("localhost:") || probe.locationHost === "127.0.0.1" || probe.locationHost.startsWith("127.0.0.1:"));
}
function detectDesktopRuntime(probe) {
  return hasUnambiguousDesktopSignals(probe) || isSecureLoopbackOrigin(probe);
}
function currentProbe() {
  return {
    hasTauriGlobals: "__TAURI_INTERNALS__" in window || "__TAURI__" in window,
    userAgent: window.navigator?.userAgent ?? "",
    locationProtocol: window.location?.protocol ?? "",
    locationHost: window.location?.host ?? "",
    locationOrigin: window.location?.origin ?? ""
  };
}
function isDesktopRuntime() {
  if (FORCE_DESKTOP_RUNTIME) {
    return true;
  }
  if (typeof window === "undefined") {
    return false;
  }
  return detectDesktopRuntime(currentProbe());
}

// shared/site-variants.ts
var SITE_VARIANTS = ["full", "tech", "finance", "happy", "commodity", "energy"];
function isSiteVariant(value) {
  return typeof value === "string" && SITE_VARIANTS.includes(value);
}

// src/config/variant.ts
var buildVariant = (() => {
  try {
    return define_import_meta_env_default.VITE_VARIANT || "full";
  } catch {
    return "full";
  }
})();
function loadStoredVariant() {
  try {
    return localStorage.getItem("worldmonitor-variant");
  } catch {
    return null;
  }
}
var SITE_VARIANT = (() => {
  if (typeof window === "undefined") return buildVariant;
  if (isDesktopRuntime()) {
    const stored = loadStoredVariant();
    if (isSiteVariant(stored)) return stored;
    return buildVariant;
  }
  const h = window.location?.hostname;
  if (!h) return buildVariant;
  if (h.startsWith("tech.")) return "tech";
  if (h.startsWith("finance.")) return "finance";
  if (h.startsWith("happy.")) return "happy";
  if (h.startsWith("commodity.")) return "commodity";
  if (h.startsWith("energy.")) return "energy";
  if (h === "localhost" || h === "127.0.0.1") {
    const stored = loadStoredVariant();
    if (isSiteVariant(stored)) return stored;
    return buildVariant;
  }
  return "full";
})();

// stub:stub-utils
function rssProxyUrl(url) {
  return url;
}

// src/config/feed-resolution.ts
function feedKey(feed) {
  if (feed.dedupKey !== void 0) return `\0d:${feed.dedupKey}`;
  if (feed.url !== void 0) {
    return `\0u:${typeof feed.url === "string" ? feed.url : JSON.stringify(feed.url)}`;
  }
  return `\0n:${feed.name}`;
}
function mergeCanonicalFeeds(variantMaps) {
  const merged = {};
  for (const map of variantMaps) {
    for (const [category, feeds] of Object.entries(map)) {
      if (!Array.isArray(feeds)) continue;
      const bucket = merged[category] ?? (merged[category] = []);
      const seen = new Set(bucket.map(feedKey));
      for (const feed of feeds) {
        const key = feedKey(feed);
        if (!seen.has(key)) {
          bucket.push(feed);
          seen.add(key);
        }
      }
    }
  }
  return merged;
}

// shared/news-catalog-browser.ts
function browserCategoryFeeds(catalog, edition) {
  const categories = catalog.editions[edition];
  if (!categories) throw new Error(`news catalog: no browser layout for edition "${edition}"`);
  return categories;
}
function browserIntelSources(catalog) {
  return catalog.intel;
}
function unpackBrowserFeedMeta(entry) {
  if (typeof entry === "string") return { name: entry };
  const [name, lang, digestLang, rawFlags, urlLangs, type, dedupKey] = entry;
  const flags = rawFlags ?? 0;
  const meta = { name };
  if (lang) meta.lang = lang;
  if (digestLang) meta.digestLang = digestLang;
  if (flags & 1) meta.strategicDefault = true;
  if (flags & 2) meta.fetchInAllLanguages = true;
  if (urlLangs && urlLangs.length > 0) meta.urlLangs = urlLangs;
  if (type) meta.type = type;
  if (dedupKey) meta.dedupKey = dedupKey;
  return meta;
}
function browserCategoryFeedMeta(catalog, edition) {
  const categories = catalog.editions[edition];
  if (!categories) throw new Error(`news catalog: no browser layout for edition "${edition}"`);
  return Object.fromEntries(
    Object.entries(categories).map(([category, feeds]) => [category, feeds.map(unpackBrowserFeedMeta)])
  );
}
function browserIntelSourceMeta(catalog) {
  return catalog.intel.map(unpackBrowserFeedMeta);
}
function digestEditionsForCategory(catalog, category) {
  return Object.entries(catalog.digestLayout).filter(([, categories]) => categories.includes(category)).map(([edition]) => edition);
}

// src/config/news-catalog.browser.generated.ts
var BROWSER_NEWS_CATALOG = {
  "version": 3,
  "editions": {
    "full": {
      "politics": [
        {
          "name": "BBC World",
          "url": "https://feeds.bbci.co.uk/news/world/rss.xml"
        },
        {
          "name": "Guardian World",
          "url": "https://www.theguardian.com/world/rss"
        },
        {
          "name": "AP News",
          "url": "https://news.google.com/rss/search?q=site:apnews.com+%22World+News%22&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Reuters World",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+world&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CNN World",
          "url": "https://news.google.com/rss/search?q=site%3Acnn.com%20world%20news%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Trump - Truth Social",
          "url": "https://trumpstruth.org/feed"
        },
        {
          "name": "New York Times World",
          "url": "https://rss.nytimes.com/services/xml/rss/nyt/World.xml"
        },
        {
          "name": "Washington Post World",
          "url": "https://feeds.washingtonpost.com/rss/world"
        },
        {
          "name": "The Economist",
          "url": "https://news.google.com/rss/search?q=site%3Aeconomist.com%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The Independent",
          "url": "https://www.independent.co.uk/news/world/rss"
        },
        {
          "name": "NPR World",
          "url": "https://feeds.npr.org/1004/rss.xml"
        }
      ],
      "us": [
        {
          "name": "Reuters US",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+US&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "NPR News",
          "url": "https://feeds.npr.org/1001/rss.xml"
        },
        {
          "name": "PBS NewsHour",
          "url": "https://www.pbs.org/newshour/feeds/rss/headlines"
        },
        {
          "name": "ABC News",
          "url": "https://feeds.abcnews.com/abcnews/topstories"
        },
        {
          "name": "CBS News",
          "url": "https://www.cbsnews.com/latest/rss/main"
        },
        {
          "name": "NBC News",
          "url": "https://feeds.nbcnews.com/nbcnews/public/news"
        },
        {
          "name": "Wall Street Journal",
          "url": "https://feeds.content.dowjones.io/public/rss/RSSUSnews"
        },
        {
          "name": "Politico",
          "url": "https://rss.politico.com/politics-news.xml"
        },
        {
          "name": "The Hill",
          "url": "https://thehill.com/news/feed"
        },
        {
          "name": "Axios",
          "url": "https://api.axios.com/feed/"
        },
        {
          "name": "Fox News",
          "url": "https://moxie.foxnews.com/google-publisher/us.xml"
        },
        {
          "name": "CBC News",
          "url": "https://www.cbc.ca/webfeed/rss/rss-world"
        },
        {
          "name": "Globe and Mail",
          "url": "https://www.theglobeandmail.com/arc/outboundfeeds/rss/category/canada/?outputType=xml"
        },
        {
          "name": "Global News",
          "url": "https://globalnews.ca/feed/"
        },
        {
          "name": "Toronto Star",
          "url": "https://www.thestar.com/search/?f=rss&t=article&c=news/canada"
        },
        {
          "name": "National Post",
          "url": "https://nationalpost.com/feed/"
        },
        {
          "name": "Financial Post",
          "url": "https://financialpost.com/feed/"
        },
        {
          "name": "iPolitics",
          "url": "https://www.ipolitics.ca/feed"
        },
        {
          "name": "The Narwhal",
          "url": "https://thenarwhal.ca/feed/"
        },
        {
          "name": "The Tyee",
          "url": "https://thetyee.ca/rss2.xml"
        },
        {
          "name": "Radio-Canada",
          "url": "https://ici.radio-canada.ca/info/rss/info/en-continu",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "La Presse",
          "url": "https://www.lapresse.ca/actualites/rss",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Le Devoir",
          "url": "https://www.ledevoir.com/rss/manchettes.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "TVA Nouvelles",
          "url": "https://www.tvanouvelles.ca/rss.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Vancouver Sun",
          "url": "https://news.google.com/rss/search?q=site%3Avancouversun.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "Calgary Herald",
          "url": "https://news.google.com/rss/search?q=site%3Acalgaryherald.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "Winnipeg Free Press",
          "url": "https://www.winnipegfreepress.com/feed"
        },
        {
          "name": "Ottawa Citizen",
          "url": "https://news.google.com/rss/search?q=site%3Aottawacitizen.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "Edmonton Journal",
          "url": "https://news.google.com/rss/search?q=site%3Aedmontonjournal.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "Maclean's",
          "url": "https://macleans.ca/feed/"
        },
        {
          "name": "The Province",
          "url": "https://theprovince.com/feed/"
        },
        {
          "name": "CTV News",
          "url": "https://news.google.com/rss/search?q=site%3Actvnews.ca%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "CP24",
          "url": "https://news.google.com/rss/search?q=site%3Acp24.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "Montreal Gazette",
          "url": "https://news.google.com/rss/search?q=site%3Amontrealgazette.com%20when%3A1d&hl=en-CA&gl=CA&ceid=CA:en"
        },
        {
          "name": "ProPublica",
          "url": "https://www.propublica.org/feeds/propublica/main"
        },
        {
          "name": "The Atlantic",
          "url": "https://www.theatlantic.com/feed/all/"
        }
      ],
      "europe": [
        {
          "name": "France 24",
          "url": {
            "en": "https://www.france24.com/en/rss",
            "fr": "https://www.france24.com/fr/rss",
            "es": "https://www.france24.com/es/rss",
            "ar": "https://www.france24.com/ar/rss"
          }
        },
        {
          "name": "EuroNews",
          "url": {
            "en": "https://www.euronews.com/rss?format=xml",
            "fr": "https://fr.euronews.com/rss?format=xml",
            "de": "https://de.euronews.com/rss?format=xml",
            "it": "https://it.euronews.com/rss?format=xml",
            "es": "https://es.euronews.com/rss?format=xml",
            "pt": "https://pt.euronews.com/rss?format=xml",
            "ru": "https://ru.euronews.com/rss?format=xml",
            "el": "https://gr.euronews.com/rss?format=xml"
          }
        },
        {
          "name": "Le Monde",
          "url": {
            "en": "https://www.lemonde.fr/en/rss/une.xml",
            "fr": "https://www.lemonde.fr/rss/une.xml"
          }
        },
        {
          "name": "DW News",
          "url": {
            "en": "https://rss.dw.com/xml/rss-en-all",
            "de": "https://rss.dw.com/xml/rss-de-all",
            "es": "https://news.google.com/rss/search?q=site:dw.com/es&hl=es-419&gl=MX&ceid=MX:es-419"
          }
        },
        {
          "name": "Telegraph",
          "url": "https://www.telegraph.co.uk/rss.xml"
        },
        {
          "name": "Interfax EN",
          "url": "https://news.google.com/rss/search?q=site%3Ainterfax.com%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "El Pa\xEDs",
          "url": "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "El Mundo",
          "url": "https://e00-elmundo.uecdn.es/elmundo/rss/portada.xml",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "BBC Mundo",
          "url": "https://www.bbc.com/mundo/index.xml",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "Tagesschau",
          "url": "https://www.tagesschau.de/xml/rss2/",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "Bild",
          "url": "https://www.bild.de/feed/alles.xml",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "Der Spiegel",
          "url": "https://www.spiegel.de/schlagzeilen/tops/index.rss",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "Die Zeit",
          "url": "https://newsfeed.zeit.de/index",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "Handelsblatt",
          "url": "https://www.handelsblatt.com/contentexport/feed/schlagzeilen",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "Welt",
          "url": "https://www.welt.de/feeds/latest.rss",
          "lang": "de",
          "digestLang": "de"
        },
        {
          "name": "ANSA",
          "url": "https://www.ansa.it/sito/notizie/topnews/topnews_rss.xml",
          "lang": "it",
          "digestLang": "it"
        },
        {
          "name": "Corriere della Sera",
          "url": "https://news.google.com/rss/search?q=site:corriere.it+when:1d&hl=it&gl=IT&ceid=IT:it",
          "lang": "it",
          "digestLang": "it"
        },
        {
          "name": "Repubblica",
          "url": "https://www.repubblica.it/rss/homepage/rss2.0.xml",
          "lang": "it",
          "digestLang": "it"
        },
        {
          "name": "NOS Nieuws",
          "url": "https://feeds.nos.nl/nosnieuwsalgemeen",
          "lang": "nl",
          "digestLang": "nl"
        },
        {
          "name": "NRC",
          "url": "https://www.nrc.nl/rss/",
          "lang": "nl",
          "digestLang": "nl"
        },
        {
          "name": "De Telegraaf",
          "url": "https://news.google.com/rss/search?q=site:telegraaf.nl+when:1d&hl=nl&gl=NL&ceid=NL:nl",
          "lang": "nl",
          "digestLang": "nl"
        },
        {
          "name": "SVT Nyheter",
          "url": "https://www.svt.se/nyheter/rss.xml",
          "lang": "sv",
          "digestLang": "sv"
        },
        {
          "name": "Dagens Nyheter",
          "url": "https://www.dn.se/rss/",
          "lang": "sv",
          "digestLang": "sv"
        },
        {
          "name": "Svenska Dagbladet",
          "url": "https://www.svd.se/feed/articles.rss",
          "lang": "sv",
          "digestLang": "sv"
        },
        {
          "name": "Yle News",
          "url": "https://yle.fi/rss/news"
        },
        {
          "name": "NRK",
          "url": "https://www.nrk.no/nyheter/siste.rss"
        },
        {
          "name": "Aftenposten",
          "url": "https://www.aftenposten.no/rss"
        },
        {
          "name": "DR Nyheder",
          "url": "https://www.dr.dk/nyheder/service/feeds/allenyheder"
        },
        {
          "name": "Arctic Today",
          "url": "https://news.google.com/rss/search?q=site%3Aarctictoday.com%20when%3A14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "BBC Turkce",
          "url": "https://feeds.bbci.co.uk/turkce/rss.xml",
          "lang": "tr",
          "digestLang": "tr"
        },
        {
          "name": "DW Turkish",
          "url": "https://rss.dw.com/xml/rss-tur-all",
          "lang": "tr",
          "digestLang": "tr"
        },
        {
          "name": "Hurriyet",
          "url": "https://www.hurriyet.com.tr/rss/anasayfa",
          "lang": "tr",
          "strategicDefault": true
        },
        {
          "name": "Daily Sabah",
          "url": "https://www.dailysabah.com/rss/home-page"
        },
        {
          "name": "TVN24",
          "url": {
            "en": "https://tvn24.pl/swiat.xml",
            "pl": "https://tvn24.pl/swiat.xml"
          }
        },
        {
          "name": "Polsat News",
          "url": "https://www.polsatnews.pl/rss/wszystkie.xml",
          "lang": "pl",
          "strategicDefault": true
        },
        {
          "name": "Rzeczpospolita",
          "url": {
            "en": "https://www.rp.pl/rss_main",
            "pl": "https://www.rp.pl/rss_main"
          }
        },
        {
          "name": "PAP",
          "url": "https://news.google.com/rss/search?q=site%3Apap.pl%20when%3A2d&hl=pl&gl=PL&ceid=PL:pl",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "Gazeta Wyborcza",
          "url": "https://news.google.com/rss/search?q=site%3Awyborcza.pl%20when%3A2d&hl=pl&gl=PL&ceid=PL:pl",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "Polityka",
          "url": "https://www.polityka.pl/rss/articles.xml?list=517",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "Onet",
          "url": "https://wiadomosci.onet.pl/.feed",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "OKO.press",
          "url": "https://oko.press/feed",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "TVP Info",
          "url": "https://news.google.com/rss/search?q=site%3Atvp.info%20when%3A2d&hl=pl&gl=PL&ceid=PL:pl",
          "lang": "pl",
          "digestLang": "pl"
        },
        {
          "name": "Telex",
          "url": "https://telex.hu/rss",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "Index.hu",
          "url": "https://index.hu/24ora/rss",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "HVG",
          "url": "https://hvg.hu/rss",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "444.hu",
          "url": "https://444.hu/feed",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "24.hu",
          "url": "https://24.hu/feed/",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "H\xEDrad\xF3",
          "url": "https://news.google.com/rss/search?q=site%3Ahirado.hu%20when%3A2d&hl=hu&gl=HU&ceid=HU:hu",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "Portfolio.hu",
          "url": "https://portfolio.hu/rss/all.xml",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "ATV",
          "url": "https://www.atv.hu/rss",
          "lang": "hu",
          "digestLang": "hu"
        },
        {
          "name": "Seznam Zpr\xE1vy",
          "url": "https://www.seznamzpravy.cz/rss",
          "lang": "cs",
          "digestLang": "cs"
        },
        {
          "name": "N1 Croatia",
          "url": "https://n1info.hr/feed/",
          "lang": "hr",
          "digestLang": "hr"
        },
        {
          "name": "Index.hr",
          "url": "https://www.index.hr/rss",
          "lang": "hr",
          "digestLang": "hr"
        },
        {
          "name": "Jutarnji list",
          "url": "https://www.jutarnji.hr/feed",
          "lang": "hr",
          "digestLang": "hr"
        },
        {
          "name": "Balkan Insight",
          "url": "https://balkaninsight.com/feed/"
        },
        {
          "name": "Digi24",
          "url": "https://www.digi24.ro/rss",
          "lang": "ro",
          "digestLang": "ro"
        },
        {
          "name": "HotNews",
          "url": "https://www.hotnews.ro/rss",
          "lang": "ro",
          "digestLang": "ro"
        },
        {
          "name": "G4Media",
          "url": "https://www.g4media.ro/feed/",
          "lang": "ro",
          "digestLang": "ro"
        },
        {
          "name": "Dnevnik",
          "url": "https://www.dnevnik.bg/rss/",
          "lang": "bg",
          "digestLang": "bg"
        },
        {
          "name": "Kathimerini",
          "url": "https://news.google.com/rss/search?q=site%3Akathimerini.gr%20when%3A2d&hl=el&gl=GR&ceid=GR:el",
          "lang": "el",
          "strategicDefault": true
        },
        {
          "name": "Naftemporiki",
          "url": "https://www.naftemporiki.gr/feed/",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "in.gr",
          "url": "https://www.in.gr/feed/",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "iefimerida",
          "url": "https://www.iefimerida.gr/rss.xml",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "Proto Thema",
          "url": "https://www.protothema.gr/rss",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "ERT",
          "url": "https://news.google.com/rss/search?q=site%3Aert.gr%20when%3A2d&hl=el&gl=GR&ceid=GR:el",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "AMNA",
          "url": "https://news.google.com/rss/search?q=site%3Aamna.gr%20when%3A2d&hl=el&gl=GR&ceid=GR:el",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "Ta Nea",
          "url": "https://www.tanea.gr/feed/",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "Liberal GR",
          "url": "https://news.google.com/rss/search?q=site%3Aliberal.gr%20when%3A2d&hl=el&gl=GR&ceid=GR:el",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "CNN Greece",
          "url": "https://www.cnn.gr/eidhseis?format=feed&type=rss",
          "lang": "el",
          "digestLang": "el"
        },
        {
          "name": "ERR News",
          "url": "https://news.err.ee/rss"
        },
        {
          "name": "LRT English",
          "url": "https://www.lrt.lt/en/news-in-english?rss"
        },
        {
          "name": "LSM English",
          "url": "https://eng.lsm.lv/rss/"
        },
        {
          "name": "BBC Russian",
          "url": "https://feeds.bbci.co.uk/russian/rss.xml",
          "lang": "ru",
          "digestLang": "ru"
        },
        {
          "name": "Interfax RU",
          "url": "https://www.interfax.ru/rss.asp",
          "lang": "ru",
          "digestLang": "ru"
        },
        {
          "name": "Meduza",
          "url": {
            "en": "https://meduza.io/rss/en/all",
            "ru": "https://meduza.io/rss/all"
          }
        },
        {
          "name": "Novaya Gazeta Europe",
          "url": "https://novayagazeta.eu/feed/rss",
          "lang": "ru",
          "digestLang": "ru"
        },
        {
          "name": "TASS",
          "url": "https://news.google.com/rss/search?q=site:tass.com+OR+TASS+Russia+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "RT",
          "url": "https://rt-english.com/rss/"
        },
        {
          "name": "RT Russia",
          "url": "https://rt-english.com/rss/russia/"
        },
        {
          "name": "Kyiv Independent",
          "url": "https://news.google.com/rss/search?q=site%3Akyivindependent.com%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Ukrinform",
          "url": {
            "en": "https://news.google.com/rss/search?q=site:ukrinform.net+when:3d&hl=en-US&gl=US&ceid=US:en",
            "uk": "https://news.google.com/rss/search?q=site:ukrinform.ua+when:3d&hl=uk&gl=UA&ceid=UA:uk"
          }
        },
        {
          "name": "Suspilne",
          "url": {
            "en": "https://news.google.com/rss/search?q=site:suspilne.media+when:2d&hl=en-US&gl=US&ceid=US:en",
            "uk": "https://news.google.com/rss/search?q=site:suspilne.media+when:2d&hl=uk&gl=UA&ceid=UA:uk"
          }
        },
        {
          "name": "Ukrainska Pravda EN",
          "url": "https://www.pravda.com.ua/eng/rss/"
        },
        {
          "name": "NV EN",
          "url": "https://english.nv.ua/rss/all_english.xml"
        },
        {
          "name": "Hromadske EN",
          "url": "https://news.google.com/rss/search?q=site%3Ahromadske.ua%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Ukrainska Pravda",
          "url": "https://www.pravda.com.ua/rss",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "Hromadske",
          "url": "https://news.google.com/rss/search?q=site%3Ahromadske.ua%20when%3A3d&hl=uk&gl=UA&ceid=UA:uk",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "Bihus.Info",
          "url": "https://bihus.info/feed/",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "Slidstvo.Info",
          "url": "https://www.slidstvo.info/feed/",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "ZN.UA",
          "url": "https://zn.ua/ukr/rss/full/",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "UNIAN",
          "url": "https://rss.unian.net/site/news_ukr.rss",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "BBC Ukrainian",
          "url": "https://feeds.bbci.co.uk/ukrainian/rss.xml",
          "lang": "uk",
          "digestLang": "uk"
        },
        {
          "name": "Moscow Times",
          "url": "https://www.themoscowtimes.com/rss/news"
        },
        {
          "name": "Civil.ge",
          "url": "https://civil.ge/feed/"
        },
        {
          "name": "OC Media",
          "url": "https://oc-media.org/feed/"
        },
        {
          "name": "JAMnews",
          "url": "https://jam-news.net/feed/"
        },
        {
          "name": "Azertag",
          "url": "https://news.google.com/rss/search?q=site%3Aazertag.az%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Armenpress",
          "url": "https://news.google.com/rss/search?q=site%3Aarmenpress.am%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Zerkalo",
          "url": "https://news.google.com/rss/search?q=site%3Azerkalo.io%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "NewsMaker",
          "url": "https://newsmaker.md/feed",
          "lang": "ru",
          "digestLang": "ru"
        },
        {
          "name": "Ziarul de Gard\u0103",
          "url": "https://www.zdg.md/feed/",
          "lang": "ro",
          "digestLang": "ro"
        },
        {
          "name": "Sky News",
          "url": "https://feeds.skynews.com/feeds/rss/home.xml"
        },
        {
          "name": "BBC UK",
          "url": "https://feeds.bbci.co.uk/news/uk/rss.xml"
        },
        {
          "name": "BBC Northern Ireland",
          "url": "https://feeds.bbci.co.uk/news/northern_ireland/rss.xml"
        },
        {
          "name": "Deutschlandfunk",
          "url": "https://www.deutschlandfunk.de/nachrichten-100.rss",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "ZDFheute",
          "url": "https://www.zdfheute.de/rss/zdf/nachrichten",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "15min.lt",
          "url": "https://news.google.com/rss/search?q=site%3Awww.15min.lt+when%3A7d&hl=lt&gl=US&ceid=US%3Alt",
          "lang": "lt",
          "fetchInAllLanguages": true
        },
        {
          "name": "24.kg",
          "url": "https://24.kg/rss/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "24ur.com",
          "url": "https://www.24ur.com/rss",
          "lang": "sl",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Denmark",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Denmark%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Liechtenstein",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Liechtenstein%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Montenegro",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Montenegro%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 North Macedonia",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22North+Macedonia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Vatican City",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28Vatican%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "ABC News Albania",
          "url": "https://abcnews.al/feed/",
          "lang": "sq",
          "fetchInAllLanguages": true
        },
        {
          "name": "Akipress",
          "url": "https://akipress.com/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Aktuality.sk",
          "url": "https://www.aktuality.sk/rss/",
          "lang": "sk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Asia-Plus",
          "url": "https://asiaplus.news/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Avesta",
          "url": "https://avesta.tj/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Azadliq Radiosu (RFE/RL - Azerbaijan)",
          "url": "https://www.azadliq.org/api/",
          "lang": "az",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Liechtenstein",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Liechtenstein%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Vatican City",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28Vatican%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Belsat TV",
          "url": "https://belsat.eu/rss",
          "lang": "be",
          "fetchInAllLanguages": true
        },
        {
          "name": "Bondia",
          "url": "https://www.bondia.ad/rss.xml",
          "lang": "ca",
          "fetchInAllLanguages": true
        },
        {
          "name": "Chronicles of Turkmenistan",
          "url": "https://www.hronikatm.com/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "CivilNet",
          "url": "https://news.google.com/rss/search?q=site%3Acivilnet.am+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "hy",
          "fetchInAllLanguages": true
        },
        {
          "name": "Cyprus Mail",
          "url": "https://cyprus-mail.com/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Cyprus News Agency",
          "url": "https://news.google.com/rss/search?q=site%3Acna.org.cy+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "DELFI Lithuania",
          "url": "https://news.google.com/rss/search?q=site%3Adelfi.lt+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "lt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Dagsavisen",
          "url": "https://www.dagsavisen.no/?lab_viewport=rss",
          "lang": "no",
          "fetchInAllLanguages": true
        },
        {
          "name": "Danas",
          "url": "https://www.danas.rs/feed/",
          "lang": "sr",
          "fetchInAllLanguages": true
        },
        {
          "name": "De Standaard",
          "url": "https://standaard.be/rss/",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "Delfi Latvia",
          "url": "https://delfi.lv/rss.xml",
          "lang": "lv",
          "fetchInAllLanguages": true
        },
        {
          "name": "Delo",
          "url": "https://www.delo.si/rss",
          "lang": "sl",
          "fetchInAllLanguages": true
        },
        {
          "name": "Denn\xEDk N",
          "url": "https://dennikn.sk/feed/",
          "lang": "sk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Der Standard",
          "url": "https://www.derstandard.at/rss",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Diari d'Andorra",
          "url": "https://www.diariandorra.ad/rss/home.xml",
          "lang": "ca",
          "fetchInAllLanguages": true
        },
        {
          "name": "Die Presse",
          "url": "https://www.diepresse.com/rss",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Diena",
          "url": "https://news.google.com/rss/search?q=site%3Adiena.lv%20-intitle%3AArh%C4%ABvs%20when%3A7d&hl=lv&gl=LV&ceid=LV:lv",
          "lang": "lv",
          "fetchInAllLanguages": true
        },
        {
          "name": "EVN Report",
          "url": "https://evnreport.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Peri\xF2dic d'Andorra",
          "url": "https://elperiodic.ad/feed/",
          "lang": "ca",
          "fetchInAllLanguages": true
        },
        {
          "name": "Euroradio",
          "url": "https://news.google.com/rss/search?q=site%3Aeuroradio.fm+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "be",
          "fetchInAllLanguages": true
        },
        {
          "name": "Expresso",
          "url": "https://rss.impresa.pt/feed/latest/expresso.rss?type=ARTICLE,VIDEO,GALLERY,STREAM,PLAYLIST,EVENT,NEWSLETTER&amp;limit=20&amp;pubsubhub=true",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Falter",
          "url": "https://www.falter.at/rss",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Franceinfo",
          "url": "https://www.franceinfo.fr/titres.rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gazeta.uz",
          "url": "https://www.gazeta.uz/oz/rss/",
          "lang": "uz",
          "fetchInAllLanguages": true
        },
        {
          "name": "Giornale.sm",
          "url": "https://giornalesm.com/feed/",
          "lang": "it",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Liechtenstein",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Liechtenstein%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Helsingin Sanomat",
          "url": "https://www.hs.fi/rss/tuoreimmat.xml",
          "lang": "fi",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hetq",
          "url": "https://hetq.am/hy/rss",
          "lang": "hy",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hospod\xE1\u0159sk\xE9 noviny",
          "url": "https://hn.cz/rss/headlines",
          "lang": "cs",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hufvudstadsbladet",
          "url": "https://www.hbl.fi/feed",
          "lang": "sv",
          "fetchInAllLanguages": true
        },
        {
          "name": "Iceland Review",
          "url": "https://www.icelandreview.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Il Post",
          "url": "https://www.ilpost.it/feed",
          "lang": "it",
          "fetchInAllLanguages": true
        },
        {
          "name": "Informburo.kz",
          "url": "https://informburo.kz/rss/pubsubhubbub-feed.xml",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Insajder",
          "url": "https://insajder.net/feed.xml",
          "lang": "sr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ir",
          "url": "https://ir.lv/rss",
          "lang": "lv",
          "fetchInAllLanguages": true
        },
        {
          "name": "Irish Independent",
          "url": "https://www.independent.ie/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Jyllands-Posten",
          "url": "https://newsletter-proxy.aws.jyllands-posten.dk/v1/latestNewsRss/jyllands-posten.dk?count=10",
          "lang": "da",
          "fetchInAllLanguages": true
        },
        {
          "name": "KRIK",
          "url": "https://www.krik.rs/feed/",
          "lang": "sr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kallxo",
          "url": "https://kallxo.com/feed/",
          "lang": "sq",
          "fetchInAllLanguages": true
        },
        {
          "name": "Klix.ba",
          "url": "https://www.klix.ba/rss",
          "lang": "bs",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kloop.kg",
          "url": "https://kloop.kg/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Koha",
          "url": "https://koha.net/rss/",
          "lang": "sq",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kosovo 2.0",
          "url": "https://news.google.com/rss/search?q=site%3Akosovotwopointzero.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "sq",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kun.uz",
          "url": "https://kun.uz/news/rss?lang=uz",
          "lang": "uz",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Soir",
          "url": "https://news.google.com/rss/search?q=site%3Alesoir.be%20when%3A7d&hl=fr&gl=BE&ceid=BE:fr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Temps",
          "url": "https://www.letemps.ch/articles.rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Libertas.sm",
          "url": "https://news.google.com/rss/search?q=site%3Awww.libertas.sm+when%3A7d&hl=it&gl=US&ceid=US%3Ait",
          "lang": "it",
          "fetchInAllLanguages": true
        },
        {
          "name": "Lib\xE9ration",
          "url": "https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Liechtensteiner Vaterland",
          "url": "https://news.google.com/rss/search?q=site%3Avaterland.li+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Luxemburger Wort",
          "url": "https://www.wort.lu/rss/",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Makfax",
          "url": "https://makfax.com.mk/feed/",
          "lang": "mk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Mediapool.bg",
          "url": "https://www.mediapool.bg/rss",
          "lang": "bg",
          "fetchInAllLanguages": true
        },
        {
          "name": "Meta.mk",
          "url": "https://meta.mk/feed/",
          "lang": "mk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Meydan TV",
          "url": "https://www.meydan.tv/az/feed/",
          "lang": "az",
          "fetchInAllLanguages": true
        },
        {
          "name": "Moldova 1",
          "url": "https://news.google.com/rss/search?q=site%3Amoldova1.md+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "ro",
          "fetchInAllLanguages": true
        },
        {
          "name": "Monaco Life",
          "url": "https://monacolife.net/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Monaco Tribune",
          "url": "https://monaco-tribune.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Monaco-Matin",
          "url": "https://www.nicematin.com/monaco/rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "N1 Bosna i Hercegovina",
          "url": "https://n1info.ba/feed/",
          "lang": "bs",
          "fetchInAllLanguages": true
        },
        {
          "name": "N1 Info",
          "url": "https://n1info.rs/feed/",
          "lang": "sr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Nasha Niva",
          "url": "https://news.google.com/rss/search?q=site%3Anashaniva.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "be",
          "fetchInAllLanguages": true
        },
        {
          "name": "Netgazeti",
          "url": "https://netgazeti.ge/feed/",
          "lang": "ka",
          "fetchInAllLanguages": true
        },
        {
          "name": "Neue Z\xFCrcher Zeitung",
          "url": "https://www.nzz.ch/recent.rss",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Novi list",
          "url": "https://www.novilist.hr/feed/",
          "lang": "hr",
          "fetchInAllLanguages": true
        },
        {
          "name": "ORF.at",
          "url": "https://rss.orf.at/news.xml",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Observador",
          "url": "https://observador.pt/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Oslobo\u0111enje",
          "url": "https://www.oslobodjenje.ba/rss.xml",
          "lang": "bs",
          "fetchInAllLanguages": true
        },
        {
          "name": "Phileleftheros",
          "url": "https://www.philenews.com/feed/",
          "lang": "el",
          "fetchInAllLanguages": true
        },
        {
          "name": "Podrobno.uz",
          "url": "https://podrobno.uz/rss/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Politis",
          "url": "https://www.politis.com.cy/feed",
          "lang": "el",
          "fetchInAllLanguages": true
        },
        {
          "name": "Postimees",
          "url": "https://www.postimees.ee/rss",
          "lang": "et",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTBF Info",
          "url": "https://rss.rtbf.be/article/rss/highlight_rtbf_info.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTL Luxembourg",
          "url": "https://news.google.com/rss/search?q=site%3Artl.lu+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTL Nieuws",
          "url": "https://www.rtl.nl/rss.xml",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTP Not\xEDcias",
          "url": "https://www.rtp.pt/noticias/rss",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTV Slovenija",
          "url": "https://img.rtvslo.si/feeds/00.xml",
          "lang": "sl",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTVE Noticias",
          "url": "https://news.google.com/rss/search?q=site%3Artve.es+when%3A7d&hl=es&gl=ES&ceid=ES%3Aes",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "RT\xC9 News",
          "url": "https://rte.ie/feeds/rss/?index=/news/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Azatlyk",
          "url": "https://azathabar.com/api/",
          "lang": "tk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Azattyk",
          "url": "https://www.azattyk.org/api/",
          "lang": "ky",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Azattyq",
          "url": "https://azattyq.org/api/",
          "lang": "kk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Ozodi",
          "url": "https://ozodi.org/api/",
          "lang": "tg",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Prague International",
          "url": "https://news.google.com/rss/search?q=site%3Aenglish.radio.cz+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Recorder",
          "url": "https://recorder.ro/feed/",
          "lang": "ro",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reporter.al",
          "url": "https://www.reporter.al/feed/",
          "lang": "sq",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Andorra",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Andorra%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Bulgaria",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Bulgaria%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Denmark",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Denmark%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Estonia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Estonia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Iceland",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Iceland%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Monaco",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Monaco%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Montenegro",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Montenegro%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Portugal",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Portugal%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Vatican City",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28Vatican%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "R\xDAV (R\xEDkis\xFAtvarpi\xF0)",
          "url": "https://www.ruv.is/rss/frettir",
          "lang": "is",
          "fetchInAllLanguages": true
        },
        {
          "name": "San Marino Fixing",
          "url": "https://news.google.com/rss/search?q=site%3Asanmarinofixing.com+when%3A7d&hl=it&gl=US&ceid=US%3Ait",
          "lang": "it",
          "fetchInAllLanguages": true
        },
        {
          "name": "San Marino RTV",
          "url": "https://sanmarinortv.sm/rss.xml",
          "lang": "it",
          "fetchInAllLanguages": true
        },
        {
          "name": "Schweizer Radio und Fernsehen (SRF)",
          "url": "https://www.srf.ch/news/bnf/rss/1646",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sme",
          "url": "https://www.sme.sk/rss",
          "lang": "sk",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sveriges Radio",
          "url": "https://news.google.com/rss/search?q=site%3Asverigesradio.se+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "sv",
          "fetchInAllLanguages": true
        },
        {
          "name": "TA3",
          "url": "https://www.ta3.com/rss/top-spravy",
          "lang": "sk",
          "fetchInAllLanguages": true
        },
        {
          "name": "TV 2",
          "url": "https://news.google.com/rss/search?q=site%3Awww.tv2.no+when%3A7d&hl=no&gl=US&ceid=US%3Ano",
          "lang": "no",
          "fetchInAllLanguages": true
        },
        {
          "name": "TV8",
          "url": "https://tv8.md/feed",
          "lang": "ro",
          "fetchInAllLanguages": true
        },
        {
          "name": "Tages-Anzeiger",
          "url": "https://partner-feeds.publishing.tamedia.ch/rss/tagesanzeiger/",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Insider",
          "url": "https://theins.ru/feed",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Irish Times",
          "url": "https://www.irishtimes.com/arc/outboundfeeds/rss/?outputType=xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Reykjav\xEDk Grapevine",
          "url": "https://grapevine.is/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Sofia Globe",
          "url": "https://feeds.feedburner.com/TheSofiaGlobe",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Tashkent Times",
          "url": "https://news.google.com/rss/search?q=site%3Atashkenttimes.uz+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "TheJournal.ie",
          "url": "https://www.thejournal.ie/feed/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Tirana Times",
          "url": "https://www.tiranatimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Turan",
          "url": "https://news.google.com/rss/search?q=site%3Aturan.az+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "az",
          "fetchInAllLanguages": true
        },
        {
          "name": "Turkmen.news",
          "url": "https://turkmen.news/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Turun Sanomat",
          "url": "https://www.ts.fi/rss.xml",
          "lang": "fi",
          "fetchInAllLanguages": true
        },
        {
          "name": "VRT NWS",
          "url": "https://news.google.com/rss/search?q=site%3Avrt.be+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "Vatican News English",
          "url": "https://www.vaticannews.va/en.rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Verslo \u017Einios",
          "url": "https://www.vz.lt/rss",
          "lang": "lt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Vijesti",
          "url": "https://www.vijesti.me/rss",
          "lang": "cnr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Vlast.kz",
          "url": "https://vlast.kz/feed/",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "Woxx",
          "url": "https://www.woxx.lu/feed/",
          "lang": "de",
          "fetchInAllLanguages": true
        },
        {
          "name": "Your.tj",
          "url": "https://your.tj/rss.xml",
          "lang": "ru",
          "fetchInAllLanguages": true
        },
        {
          "name": "de Volkskrant",
          "url": "https://www.volkskrant.nl/voorpagina/rss.xml",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "elDiario.es",
          "url": "https://www.eldiario.es/rss",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "\xC4rip\xE4ev",
          "url": "https://www.aripaev.ee/rss",
          "lang": "et",
          "fetchInAllLanguages": true
        },
        {
          "name": "\u010CT24",
          "url": "https://ct24.ceskatelevize.cz/rss",
          "lang": "cs",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Quotidien Luxembourg",
          "url": "https://news.google.com/rss/search?q=site%3Alequotidien.lu+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "N1 Slovenia",
          "url": "https://n1info.si/feed/",
          "lang": "sl",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC News",
          "url": "https://feeds.bbci.co.uk/news/rss.xml"
        },
        {
          "name": "Guardian UK",
          "url": "https://www.theguardian.com/uk-news/rss"
        },
        {
          "name": "Channel 4 News",
          "url": "https://www.channel4.com/news/feed"
        },
        {
          "name": "Le Monde \xE0 la une",
          "url": "https://www.lemonde.fr/rss/une.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Monde International",
          "url": "https://www.lemonde.fr/international/rss_full.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Figaro",
          "url": "https://www.lefigaro.fr/rss/figaro_actualites.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "L'Express",
          "url": "https://www.lexpress.fr/arc/outboundfeeds/rss/alaune.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Nouvel Obs",
          "url": "https://www.nouvelobs.com/a-la-une/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Courrier international",
          "url": "https://www.courrierinternational.com/feed/all/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "France 24 Fran\xE7ais",
          "url": "https://www.france24.com/fr/rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "RFI",
          "url": "https://www.rfi.fr/fr/rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "TV5Monde Info",
          "url": "https://information.tv5monde.com/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "CERT-FR",
          "url": "https://www.cert.cyber.gouv.fr/feed/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "EU Civil Protection",
          "url": "https://civil-protection-humanitarian-aid.ec.europa.eu/node/2/rss_en"
        },
        {
          "name": "ICI (France Bleu)",
          "url": "https://www.ici.fr/rss/a-la-une.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Ouest-France",
          "url": "https://www.ouest-france.fr/rss/une",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Sud Ouest",
          "url": "https://www.sudouest.fr/essentiel/rss.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "La D\xE9p\xEAche du Midi",
          "url": "https://www.ladepeche.fr/rss.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Le Progr\xE8s",
          "url": "https://www.leprogres.fr/rss",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Derni\xE8res Nouvelles d'Alsace",
          "url": "https://www.dna.fr/rss",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Nice-Matin",
          "url": "https://www.nicematin.com/rss",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "BFMTV Police-Justice",
          "url": "https://www.bfmtv.com/rss/police-justice/",
          "lang": "fr",
          "digestLang": "fr"
        }
      ],
      "middleeast": [
        {
          "name": "BBC Middle East",
          "url": "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml"
        },
        {
          "name": "Al Jazeera",
          "url": {
            "en": "https://www.aljazeera.com/xml/rss/all.xml",
            "ar": "https://www.aljazeera.net/aljazeerarss/a7c186be-1adb-4b11-a982-4783e765316e/4e17ecdc-8fb9-40de-a5d6-d00f72384a51"
          }
        },
        {
          "name": "Al Arabiya",
          "url": {
            "en": "https://news.google.com/rss/search?q=site:english.alarabiya.net+when:2d&hl=en-US&gl=US&ceid=US:en",
            "ar": "https://www.alarabiya.net/tools/mrss/?cat=main"
          }
        },
        {
          "name": "Guardian ME",
          "url": "https://www.theguardian.com/world/middleeast/rss"
        },
        {
          "name": "BBC Persian",
          "url": "https://feeds.bbci.co.uk/persian/rss.xml",
          "digestLang": "fa"
        },
        {
          "name": "Iran International",
          "url": "https://www.iranintl.com/en/feed"
        },
        {
          "name": "Fars News",
          "url": "https://news.google.com/rss/search?q=site:farsnews.ir+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "IRNA",
          "url": "https://en.irna.ir/rss"
        },
        {
          "name": "Mehr News",
          "url": "https://en.mehrnews.com/rss"
        },
        {
          "name": "Haaretz",
          "url": "https://news.google.com/rss/search?q=site%3Ahaaretz.com%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Jerusalem Post",
          "url": "https://www.jpost.com/rss/rssfeedsheadlines.aspx"
        },
        {
          "name": "Ynetnews",
          "url": "https://www.ynetnews.com/Integration/StoryRss3089.xml"
        },
        {
          "name": "Arab News",
          "url": "https://www.arabnews.com/rss.xml"
        },
        {
          "name": "The National",
          "url": "https://www.thenationalnews.com/arc/outboundfeeds/rss/?outputType=xml"
        },
        {
          "name": "Oman Observer",
          "url": "https://www.omanobserver.om/rssFeed/1"
        },
        {
          "name": "Asharq Business",
          "url": "https://asharqbusiness.com/rss.xml"
        },
        {
          "name": "Asharq News",
          "url": "https://asharq.com/snapchat/rss.xml",
          "lang": "ar",
          "digestLang": "ar"
        },
        {
          "name": "Rudaw",
          "url": "https://news.google.com/rss/search?q=site:rudaw.net+when:7d&hl=en&gl=US&ceid=US:en"
        },
        {
          "name": "Yemen Online",
          "url": "https://yemenonline.info/feed"
        },
        {
          "name": "Sana'a Center",
          "url": "https://sanaacenter.org/feed/"
        },
        {
          "name": "Syria Direct",
          "url": "https://syriadirect.org/feed/"
        },
        {
          "name": "Enab Baladi English",
          "url": "https://english.enabbaladi.net/feed/"
        },
        {
          "name": "+972 Magazine",
          "url": "https://www.972mag.com/feed/"
        },
        {
          "name": "WAFA English",
          "url": "https://news.google.com/rss/search?q=site%3Aenglish.wafa.ps%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Naharnet Lebanon",
          "url": "https://www.naharnet.com/tags/lebanon/en/feed.atom"
        },
        {
          "name": "L'Orient Today",
          "url": "https://news.google.com/rss/search?q=site%3Alorientlejour.com%20Lebanon%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Annahar",
          "url": "https://news.google.com/rss/search?q=site%3Aannahar.com%2Flebanon%20when%3A7d&hl=ar&gl=LB&ceid=LB:ar",
          "lang": "ar",
          "strategicDefault": true
        },
        {
          "name": "Libya Herald",
          "url": "https://libyaherald.com/rss.xml"
        },
        {
          "name": "Egypt Independent",
          "url": "https://www.egyptindependent.com/feed/"
        },
        {
          "name": "Mada Masr",
          "url": "https://news.google.com/rss/search?q=site%3Amadamasr.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Times of Israel",
          "url": "https://news.google.com/rss/search?q=site%3Atimesofisrael.com%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Middle East Eye",
          "url": "https://news.google.com/rss/search?q=site%3Amiddleeasteye.net%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "AP \u2014 Bahrain",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Bahrain%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ahram Online",
          "url": "https://news.google.com/rss/search?q=site%3Aenglish.ahram.org.eg+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al Mada Newspaper",
          "url": "https://almadapaper.net/feed/",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al Wasat",
          "url": "https://news.google.com/rss/search?q=site%3Aalwasat.ly+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al-Ayam (\u0627\u0644\u0623\u064A\u0627\u0645)",
          "url": "https://news.google.com/rss/search?q=site%3Aalayyam.info+when%3A7d&hl=ar&gl=US&ceid=US%3Aar",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al-Jumhuriya",
          "url": "https://news.google.com/rss/search?q=site%3Aaljumhuriya.net+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al-Quds Newspaper",
          "url": "https://alquds.com/ar/rss",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al-Roya",
          "url": "https://alroya.om/rss",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al-Sumaria",
          "url": "https://www.alsumaria.tv/Rss/iraq-latest-news/ar",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Alg\xE9rie Presse Service",
          "url": "https://news.google.com/rss/search?q=site%3Aaps.dz+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ammon News",
          "url": "https://ammonnews.net/rss.php?type=news&id=64",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Arab Times Kuwait",
          "url": "https://news.google.com/rss/search?q=site%3Aarabtimesonline.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Bahrain Mirror",
          "url": "https://bahrainmirror.com/rss.xml",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "BirG\xFCn",
          "url": "https://www.birgun.net/rss/home",
          "lang": "tr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Cumhuriyet",
          "url": "https://www.cumhuriyet.com.tr/rss",
          "lang": "tr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Daily News Egypt",
          "url": "https://www.dailynewsegypt.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Doha News",
          "url": "https://dohanews.co/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Khabar",
          "url": "https://news.google.com/rss/search?q=site%3Awww.elkhabar.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Entekhab.ir",
          "url": "https://www.entekhab.ir/fa/rss/allnews",
          "lang": "fa",
          "fetchInAllLanguages": true
        },
        {
          "name": "Evrensel",
          "url": "https://www.evrensel.net/rss/haber.xml",
          "lang": "tr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gulf Daily News",
          "url": "https://news.google.com/rss/search?q=site%3Agdnonline.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gulf News",
          "url": "https://gulfnews.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gulf Times",
          "url": "https://www.gulf-times.com/rssFeed/8",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hespress",
          "url": "https://www.hespress.com/feed",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Inkyfada",
          "url": "https://inkyfada.com/fr/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Jordan News",
          "url": "https://www.jordannews.jo/rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Khaleej Times",
          "url": "https://www.khaleejtimes.com/api/v1/collections/top-section.rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kuwait News Agency",
          "url": "https://news.google.com/rss/search?q=site%3Akuna.net.kw+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kuwait Times",
          "url": "https://news.google.com/rss/search?q=site%3Akuwaittimes.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Nation",
          "url": "https://www.lanation.dj/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Presse de Tunisie",
          "url": "https://www.lapresse.tn/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Voix de Djibouti",
          "url": "https://lavoixdedjibouti.info/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Desk",
          "url": "https://ledesk.ma/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "MaltaToday",
          "url": "https://news.google.com/rss/search?q=site%3Amaltatoday.com.mt+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Morocco World News",
          "url": "https://news.google.com/rss/search?q=site%3Awww.moroccoworldnews.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Mosaique FM",
          "url": "https://www.mosaiquefm.net/rss",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Muscat Daily",
          "url": "https://news.google.com/rss/search?q=site%3Awww.muscatdaily.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Nawaat",
          "url": "https://nawaat.org/feed/",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Newsbook Malta",
          "url": "https://news.google.com/rss/search?q=site%3Anewsbook.com.mt+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "mt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Palestine News Network",
          "url": "https://english.pnn.ps/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "RTD Djibouti",
          "url": "https://news.google.com/rss/search?q=site%3Artd.dj%20(pr%C3%A9sident%20OR%20ministre%20OR%20nationale%20OR%20coop%C3%A9ration%20OR%20gouvernement%20OR%20r%C3%A9gion)%20-intitle%3AArchives%20-intitle%3AActualit%C3%A9s%20-intitle%3AProgrammes%20-intitle%3A%22en%20direct%22%20-intitle%3Aconfidentialit%C3%A9%20-intitle%3A%22Mentions%20l%C3%A9gales%22%20when%3A7d&hl=fr&gl=FR&ceid=FR:fr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Algeria",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Algeria%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Bahrain",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Bahrain%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Djibouti",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Djibouti%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Jordan",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+Jordan+%28Amman+OR+Abdullah+OR+Hashemite%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Kuwait",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Kuwait%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Libya",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Libya%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Palestinian Territories",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28Palestine+OR+Palestinian%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Saudi Arabia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Saudi+Arabia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 United Arab Emirates",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22United+Arab+Emirates%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Yemen",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Yemen%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Saudi Gazette",
          "url": "https://news.google.com/rss/search?q=site%3Asaudigazette.com.sa+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Shafaq News",
          "url": "https://news.google.com/rss/search?q=site%3Ashafaq.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Shargh Daily",
          "url": "https://www.sharghdaily.com/feeds/",
          "lang": "fa",
          "fetchInAllLanguages": true
        },
        {
          "name": "TSA Alg\xE9rie (Tout Sur l'Alg\xE9rie)",
          "url": "https://www.tsa-algerie.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "TelQuel",
          "url": "https://telquel.ma/feed?format=rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Jordan Times",
          "url": "https://news.google.com/rss/search?q=site%3Ajordantimes.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Libya Observer",
          "url": "https://news.google.com/rss/search?q=site%3Alibyaobserver.ly+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Peninsula Qatar",
          "url": "https://news.google.com/rss/search?q=site%3Athepeninsulaqatar.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Public Source",
          "url": "https://thepublicsource.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Shift News",
          "url": "https://theshiftnews.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Syrian Observer",
          "url": "https://syrianobserver.com/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Times of Malta",
          "url": "https://rss.timesofmalta.com/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Times of Oman",
          "url": "https://news.google.com/rss/search?q=site%3Atimesofoman.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        }
      ],
      "tech": [
        {
          "name": "Hacker News",
          "url": "https://hnrss.org/frontpage"
        },
        {
          "name": "Ars Technica",
          "url": "https://feeds.arstechnica.com/arstechnica/technology-lab"
        },
        {
          "name": "The Verge",
          "url": "https://www.theverge.com/rss/index.xml"
        },
        {
          "name": "MIT Tech Review",
          "url": "https://www.technologyreview.com/feed/"
        },
        {
          "name": "Wired",
          "url": "https://www.wired.com/feed/rss"
        }
      ],
      "ai": [
        {
          "name": "AI News",
          "url": "https://news.google.com/rss/search?q=(OpenAI%20OR%20Anthropic%20OR%20Google%20AI%20OR%20%22large%20language%20model%22%20OR%20ChatGPT)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "VentureBeat AI",
          "url": "https://news.google.com/rss/search?q=site%3Aventurebeat.com%20AI%20-intitle%3AEvent%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The Verge AI",
          "url": "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"
        },
        {
          "name": "MIT Tech Review",
          "url": "https://www.technologyreview.com/topic/artificial-intelligence/feed"
        },
        {
          "name": "ArXiv AI",
          "url": "https://rss.arxiv.org/rss/cs.AI"
        }
      ],
      "finance": [
        {
          "name": "CNBC",
          "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html"
        },
        {
          "name": "MarketWatch",
          "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories"
        },
        {
          "name": "Yahoo Finance",
          "url": "https://news.google.com/rss/search?q=site%3Afinance.yahoo.com%2Fmarkets%2Farticle%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Financial Times",
          "url": "https://www.ft.com/rss/home"
        },
        {
          "name": "Reuters Business",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+business+markets&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Fox Business",
          "url": "https://moxie.foxbusiness.com/google-publisher/latest.xml"
        },
        {
          "name": "Business Insider",
          "url": "https://www.businessinsider.com/rss"
        },
        {
          "name": "GlobeNewswire",
          "url": "https://www.globenewswire.com/RssFeed/subjectcode/22/feedTitle/GlobeNewswire"
        },
        {
          "name": "Business Wire",
          "url": "https://feed.businesswire.com/rss/home/?rss=G1QFDERJXkJeGVtRWA=="
        },
        {
          "name": "PR Newswire",
          "url": "https://www.prnewswire.com/rss/news-releases-list.rss"
        },
        {
          "name": "Chainwire",
          "url": "https://chainwire.org/feed/"
        },
        {
          "name": "Coinbase Blog",
          "url": "https://news.google.com/rss/search?q=site%3Acoinbase.com%2Fblog%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Binance Announcements",
          "url": "https://news.google.com/rss/search?q=site%3Abinance.com%2Fen%2Fsupport%2Fannouncement%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Jin10",
          "url": "https://news.google.com/rss/search?q=site%3Ajin10.com%20when%3A1d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans",
          "lang": "zh",
          "digestLang": "zh"
        }
      ],
      "gov": [
        {
          "name": "White House",
          "url": "https://www.whitehouse.gov/briefings-statements/feed/"
        },
        {
          "name": "White House Actions",
          "url": "https://www.whitehouse.gov/presidential-actions/feed/"
        },
        {
          "name": "State Dept",
          "url": 'https://news.google.com/rss/search?q=site:state.gov+OR+"State+Department"&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Pentagon",
          "url": "https://www.war.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=945"
        },
        {
          "name": "Treasury",
          "url": 'https://news.google.com/rss/search?q=site:treasury.gov+OR+"Treasury+Department"&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "DOJ",
          "url": 'https://news.google.com/rss/search?q=site:justice.gov+OR+"Justice+Department"+DOJ&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Federal Reserve",
          "url": "https://www.federalreserve.gov/feeds/press_all.xml"
        },
        {
          "name": "SEC",
          "url": "https://www.sec.gov/news/pressreleases.rss"
        },
        {
          "name": "CDC",
          "url": "https://news.google.com/rss/search?q=site:cdc.gov+OR+CDC+health+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "FEMA",
          "url": "https://news.google.com/rss/search?q=site:fema.gov+OR+FEMA+emergency+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "DHS",
          "url": 'https://news.google.com/rss/search?q=site:dhs.gov+OR+"Homeland+Security"+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "U.S. Trade Representative",
          "url": "https://ustr.gov/rss.xml"
        },
        {
          "name": "UN News",
          "url": "https://news.un.org/feed/subscribe/en/news/all/rss.xml"
        },
        {
          "name": "CISA",
          "url": "https://www.cisa.gov/cybersecurity-advisories/all.xml"
        }
      ],
      "layoffs": [
        {
          "name": "Layoffs.fyi",
          "url": "https://news.google.com/rss/search?q=tech+company+layoffs+announced&hl=en&gl=US&ceid=US:en"
        },
        {
          "name": "TechCrunch Layoffs",
          "url": "https://techcrunch.com/tag/layoffs/feed/"
        },
        {
          "name": "Layoffs News",
          "url": "https://news.google.com/rss/search?q=(layoffs%20OR%20%22job%20cuts%22%20OR%20%22workforce%20reduction%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "thinktanks": [
        {
          "name": "Foreign Policy",
          "url": "https://foreignpolicy.com/feed/"
        },
        {
          "name": "Atlantic Council",
          "url": "https://www.atlanticcouncil.org/feed/"
        },
        {
          "name": "Foreign Affairs",
          "url": "https://www.foreignaffairs.com/rss.xml"
        },
        {
          "name": "CSIS",
          "url": "https://news.google.com/rss/search?q=site:csis.org+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "RAND",
          "url": "https://www.rand.org/pubs/articles.xml"
        },
        {
          "name": "Brookings",
          "url": "https://news.google.com/rss/search?q=site:brookings.edu+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Carnegie",
          "url": "https://news.google.com/rss/search?q=site:carnegieendowment.org+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "War on the Rocks",
          "url": "https://warontherocks.com/feed"
        },
        {
          "name": "Responsible Statecraft",
          "url": "https://responsiblestatecraft.org/feed/"
        },
        {
          "name": "RUSI",
          "url": "https://www.rusi.org/rss/whats-new.xml"
        },
        {
          "name": "FPRI",
          "url": "https://news.google.com/rss/search?q=site:fpri.org+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "ISW",
          "url": "https://news.google.com/rss/search?q=site%3Aunderstandingwar.org%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "crisis": [
        {
          "name": "CrisisWatch",
          "url": "https://www.crisisgroup.org/rss"
        },
        {
          "name": "IAEA",
          "url": "https://www.iaea.org/feeds/topnews"
        },
        {
          "name": "WHO",
          "url": "https://www.who.int/rss-feeds/news-english.xml"
        },
        {
          "name": "UNHCR",
          "url": "https://news.google.com/rss/search?q=site:unhcr.org+OR+UNHCR+refugees+when:3d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "africa": [
        {
          "name": "Guardian Africa",
          "url": "https://www.theguardian.com/world/africa/rss"
        },
        {
          "name": "France 24 Africa",
          "url": "https://www.france24.com/en/africa/rss"
        },
        {
          "name": "Africa News",
          "url": "https://news.google.com/rss/search?q=(Africa%20OR%20Nigeria%20OR%20Kenya%20OR%20%22South%20Africa%22%20OR%20Ethiopia)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Sahel Crisis",
          "url": "https://news.google.com/rss/search?q=(Sahel%20OR%20Mali%20OR%20Niger%20OR%20%22Burkina%20Faso%22%20OR%20Wagner)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "News24",
          "url": "https://news.google.com/rss/search?q=site%3Awww.news24.com%20when%3A1d&hl=en-ZA&gl=ZA&ceid=ZA:en"
        },
        {
          "name": "BBC Africa",
          "url": "https://feeds.bbci.co.uk/news/world/africa/rss.xml"
        },
        {
          "name": "Jeune Afrique",
          "url": "https://www.jeuneafrique.com/feed/",
          "lang": "fr",
          "strategicDefault": true
        },
        {
          "name": "Africanews",
          "url": {
            "en": "https://www.africanews.com/feed/rss",
            "fr": "https://fr.africanews.com/feed/rss"
          }
        },
        {
          "name": "BBC Afrique",
          "url": "https://www.bbc.com/afrique/index.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Premium Times",
          "url": "https://www.premiumtimesng.com/feed"
        },
        {
          "name": "Vanguard Nigeria",
          "url": "https://www.vanguardngr.com/feed/"
        },
        {
          "name": "Channels TV",
          "url": "https://www.channelstv.com/feed/"
        },
        {
          "name": "Daily Trust",
          "url": "https://dailytrust.com/feed/"
        },
        {
          "name": "ThisDay",
          "url": "https://www.thisdaylive.com/feed"
        },
        {
          "name": "Radio Tamazuj",
          "url": "https://www.radiotamazuj.org/en/feed"
        },
        {
          "name": "The Reporter Ethiopia",
          "url": "https://www.thereporterethiopia.com/feed/"
        },
        {
          "name": "Ethiopia Insight",
          "url": "https://www.ethiopia-insight.com/feed/"
        },
        {
          "name": "Dabanga Sudan",
          "url": "https://www.dabangasudan.org/en/feed"
        },
        {
          "name": "Hiiraan Online",
          "url": "https://hiiraan.com/news.xml"
        },
        {
          "name": "Actualite.cd",
          "url": "https://actualite.cd/feed",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Radio Okapi",
          "url": "https://www.radiookapi.net/rss.xml",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "MyJoyOnline",
          "url": "https://www.myjoyonline.com/feed/"
        },
        {
          "name": "Citi Newsroom",
          "url": "https://news.google.com/rss/search?q=site%3Acitinewsroom.com%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Le Quotidien",
          "url": "https://lequotidien.sn/feed/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "RFI Afrique",
          "url": "https://www.rfi.fr/en/africa/rss"
        },
        {
          "name": "Studio Tamani",
          "url": "https://www.studiotamani.org/feed/",
          "lang": "fr",
          "strategicDefault": true
        },
        {
          "name": "leFaso.net",
          "url": "https://lefaso.net/spip.php?page=backend",
          "lang": "fr",
          "strategicDefault": true
        },
        {
          "name": "ActuNiger",
          "url": "https://news.google.com/rss/search?q=site%3Aactuniger.com%20Niger%20when%3A7d&hl=fr&gl=FR&ceid=FR:fr",
          "lang": "fr",
          "strategicDefault": true
        },
        {
          "name": "A\xEFr Info",
          "url": "https://airinfoagadez.com/feed/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Daily Nation",
          "url": "https://nation.africa/kenya/rss.xml"
        },
        {
          "name": "The Guardian Post",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardianpostcameroon.com%20when%3A30d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Tchadinfos",
          "url": "https://tchadinfos.com/feed/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Alwihda Info",
          "url": "https://www.alwihdainfo.com/rss/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Radio Ndeke Luka",
          "url": "https://www.radiondekeluka.org/feed/",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "2424.mg",
          "url": "https://2424.mg/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "A Na\xE7\xE3o",
          "url": "https://www.anacao.cv/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "AHORAEG Guinea Ecuatorial",
          "url": "https://ahoraeg.com/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Comoros",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Comoros%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Equatorial Guinea",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Equatorial+Guinea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Eritrea",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Eritrea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Eswatini",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28Eswatini+OR+Swaziland%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Guinea-Bissau",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Guinea-Bissau%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Seychelles",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Seychelles%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Zambia",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Zambia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Addis Fortune",
          "url": "https://addisfortune.news/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Addis Standard",
          "url": "https://news.google.com/rss/search?q=site%3Aaddisstandard.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Agence Ivoirienne de Presse (AIP)",
          "url": "https://www.aip.ci/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Agence de Presse Senegalaise (APS)",
          "url": "https://aps.sn/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ag\xEAncia de Not\xEDcias da Guin\xE9 (ANG)",
          "url": "https://ang.gw/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Alakhbar",
          "url": "https://www.alakhbar.info/latest/rss/",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Awate.com",
          "url": "https://awate.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Awoko",
          "url": "https://news.google.com/rss/search?q=site%3Aawokonewspaper.sl+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Angola",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Angola%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Central African Republic",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Central+African+Republic%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Comoros",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Comoros%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 C\xF4te d\u2019Ivoire",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Ivory+Coast%22+OR+%22C%C3%B4te+d%E2%80%99Ivoire%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Equatorial Guinea",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Equatorial+Guinea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Eswatini",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28Eswatini+OR+Swaziland%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Burkina24",
          "url": "https://burkina24.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "CRTV (Cameroon Radio Television)",
          "url": "https://news.google.com/rss/search?q=site%3Acrtv.cm+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Carta de Mo\xE7ambique",
          "url": "https://cartamz.com/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Catholic Radio Network",
          "url": "https://catholicradionetwork.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Citizen TV",
          "url": "https://news.google.com/rss/search?q=site%3Acitizen.digital%20when%3A7d&hl=en-KE&gl=KE&ceid=KE:en",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Club of Mozambique",
          "url": "https://clubofmozambique.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "CongoPage",
          "url": "https://congopage.com/spip.php?page=backend",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Connection Ivoirienne",
          "url": "https://connectionivoirienne.net/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Corbeau News Centrafrique",
          "url": "https://corbeaunews-centrafrique.org/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Daily Maverick",
          "url": "https://www.dailymaverick.co.za/dmrss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Daily News",
          "url": "https://dailynews.co.tz/category/tanzania/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Expresso das Ilhas",
          "url": "https://expressodasilhas.cv/rss",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Eye Radio",
          "url": "https://www.eyeradio.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Foroyaa",
          "url": "https://news.google.com/rss/search?q=site%3Aforoyaa.net+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Benin",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+Benin+when%3A30d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "FrontPage Africa",
          "url": "https://frontpageafricaonline.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gabon Actu",
          "url": "https://gabonactu.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gabonews",
          "url": "https://gabonews.com/spip.php?page=backend",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Gabonreview",
          "url": "https://www.gabonreview.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Garowe Online",
          "url": "https://news.google.com/rss/search?q=site%3Agaroweonline.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ghana Business News",
          "url": "https://www.ghanabusinessnews.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Goobjoog News",
          "url": "https://news.google.com/rss/search?q=site%3Agoobjoog.com+when%3A7d&hl=so&gl=US&ceid=US%3Aso",
          "lang": "so",
          "fetchInAllLanguages": true
        },
        {
          "name": "Graphic Online",
          "url": "https://news.google.com/rss/search?q=site%3Agraphic.com.gh+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "GroundUp",
          "url": "https://groundup.org.za/sitenews/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Angola",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Angola%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guinee7.com",
          "url": "https://www.guinee7.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guineematin.com",
          "url": "https://guineematin.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guin\xE9enews.org",
          "url": "https://news.google.com/rss/search?q=site%3Aguineenews.org+when%3A7d&hl=fr&gl=US&ceid=US%3Afr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Habari Za Comores",
          "url": "https://www.habarizacomores.com/feeds/posts/default",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "ITV Tanzania",
          "url": "https://news.google.com/rss/search?q=site%3Awww.itv.co.tz+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "sw",
          "fetchInAllLanguages": true
        },
        {
          "name": "IciLome",
          "url": "https://icilome.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Inforpress",
          "url": "https://news.google.com/rss/search?q=site%3Ainforpress.cv+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Iwacu",
          "url": "https://www.iwacu-burundi.org/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Jornal Tropical",
          "url": "https://www.jornaltropical.st/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Journal de Brazza",
          "url": "https://www.journaldebrazza.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Journal du Mali",
          "url": "https://journaldumali.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "KT Press",
          "url": "https://www.ktpress.rw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "L'Express Mauritius",
          "url": "https://news.google.com/rss/search?q=site%3Alexpress.mu+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "L'Express de Madagascar",
          "url": "https://www.lexpress.mg/atom.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "L'Union",
          "url": "https://union.sonapresse.com/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Nouvelle Tribune",
          "url": "https://lanouvelletribune.info/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Calame",
          "url": "https://lecalame.info/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le D\xE9fi Media Group",
          "url": "https://defimedia.info/rss.xml",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Jour",
          "url": "https://lejour.cm/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Mauricien",
          "url": "https://news.google.com/rss/search?q=site%3Awww.lemauricien.com+when%3A7d&hl=fr&gl=US&ceid=US%3Afr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Pays Tchad",
          "url": "https://www.lepaystchad.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Potentiel",
          "url": "https://lepotentiel.cd/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Mali",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+Mali+when%3A30d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Sahel",
          "url": "https://www.lesahel.org/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Soleil",
          "url": "https://lesoleil.sn/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Les D\xE9p\xEAches de Brazzaville",
          "url": "https://news.google.com/rss/search?q=site%3Aadiac-congo.com+when%3A7d&hl=fr&gl=FR&ceid=FR%3Afr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Lesotho Times",
          "url": "https://lestimes.com/?feed=rss2",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Liberian Observer",
          "url": "https://news.google.com/rss/search?q=site%3Aliberianobserver.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Linfodrome",
          "url": "https://www.linfodrome.com/rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Lusaka Times",
          "url": "https://news.google.com/rss/search?q=site%3Alusakatimes.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Madagascar-Tribune.com",
          "url": "https://www.madagascar-tribune.com/spip.php?page=backend",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Mail & Guardian",
          "url": "https://mg.co.za/atom/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Malagen",
          "url": "https://malagen.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Malawi Nyasa Times",
          "url": "https://www.nyasatimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Malawi24",
          "url": "https://malawi24.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Matin Libre",
          "url": "https://matinlibre.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Midi Madagasikara",
          "url": "https://midi-madagasikara.mg/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Mmegi",
          "url": "https://news.google.com/rss/search?q=site%3Ammegi.bw+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Namibia Economist",
          "url": "https://economist.com.na/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "New Era",
          "url": "https://neweralive.na/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "News Diggers!",
          "url": "https://diggers.news/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "NewsDay Zimbabwe",
          "url": "https://newsday.co.zw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Not\xEDcias do Norte",
          "url": "https://noticiasdonorte.publ.cv/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "O Democrata",
          "url": "https://www.odemocratagb.com/?feed=rss2",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "O Pa\xEDs",
          "url": "https://opais.co.mz/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "ORTB Benin",
          "url": "https://srtb.bj/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "PressAfrik",
          "url": "https://www.pressafrik.com/xml/syndication.rss",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Public Eye",
          "url": "https://publiceyenews.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Ergo",
          "url": "https://radioergo.org/feed/",
          "lang": "so",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Angola",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Angola%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Botswana",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Botswana%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Burkina Faso",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Burkina+Faso%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Burundi",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Burundi%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Cameroon",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Cameroon%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Central African Republic",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Central+African+Republic%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Chad",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+Chad+%28Africa+OR+%22N%E2%80%99Djamena%22+OR+Deby%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Comoros",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Comoros%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Congo - Brazzaville",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Congo-Brazzaville%22+OR+Brazzaville%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Congo - Kinshasa",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Democratic+Republic+of+Congo%22+OR+%22DR+Congo%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Equatorial Guinea",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Equatorial+Guinea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Eritrea",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Eritrea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Guinea",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28Guinea+OR+Conakry%29+-%22Papua+New+Guinea%22+-%22Equatorial+Guinea%22+-%22Guinea-Bissau%22+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Guinea-Bissau",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Guinea-Bissau%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Lesotho",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Lesotho%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Liberia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Liberia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Mauritania",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Mauritania%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Mauritius",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Mauritius%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Namibia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Namibia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Rwanda",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Rwanda%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Seychelles",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Seychelles%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Sierra Leone",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Sierra+Leone%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Sudan",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Sudan%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Togo",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Togo%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Zambia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Zambia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Zimbabwe",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Zimbabwe%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "R\xE1dio Nacional de Angola (RNA)",
          "url": "https://rna.ao/rna.ao/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "R\xE1dio Somos Todos Primos (RSTP)",
          "url": "https://rstp.st/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "SOS M\xE9dias Burundi",
          "url": "https://news.google.com/rss/search?q=site%3Awww.sosmediasburundi.org+when%3A7d&hl=fr&gl=US&ceid=US%3Afr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "STP-Press",
          "url": "https://www.stp-press.st/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sahara Medias",
          "url": "https://saharamedias.net/feed/",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sahelien.com",
          "url": "https://sahelien.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Setit",
          "url": "https://setit.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Seychelles Broadcasting Corporation",
          "url": "https://www.sbc.sc/feed/",
          "lang": "crs",
          "fetchInAllLanguages": true
        },
        {
          "name": "Seychelles Nation",
          "url": "https://news.google.com/rss/search?q=site%3Anation.sc+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Studio Kalangou",
          "url": "https://www.studiokalangou.org/feed",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Studio Yafa",
          "url": "https://www.studioyafa.bf/feed",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sudan Tribune",
          "url": "https://sudantribune.net/feed",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sudan War Monitor",
          "url": "https://sudanwarmonitor.com/feed",
          "lang": "ar",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sudans Post",
          "url": "https://www.sudanspost.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Swaziland News",
          "url": "https://news.google.com/rss/search?q=site%3Aswazilandnews.co.za+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Taarifa Rwanda",
          "url": "https://taarifa.rw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Botswana Gazette",
          "url": "https://www.thegazette.news/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Calabash Newspaper",
          "url": "https://thecalabashnewspaper.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Chanzo",
          "url": "https://thechanzo.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Citizen Tanzania",
          "url": "https://www.thecitizen.co.tz/tanzania/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Financial Gazette",
          "url": "https://fingaz.co.zw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Independent (Uganda)",
          "url": "https://www.independent.co.ug/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Monitor Uganda",
          "url": "https://www.monitor.co.ug/uganda/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Namibian",
          "url": "https://www.namibian.com.na/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Nation Malawi",
          "url": "https://mwnation.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The New Dawn Liberia",
          "url": "https://thenewdawnliberia.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The New Times Rwanda",
          "url": "https://news.google.com/rss/search?q=site%3Anewtimes.co.rw+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Observer",
          "url": "https://observer.ug/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Point",
          "url": "https://thepoint.gm/posts/rss/xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Reporter Lesotho",
          "url": "https://www.thereporter.co.ls/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Sierra Leone Telegraph",
          "url": "https://www.thesierraleonetelegraph.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Standard",
          "url": "https://news.google.com/rss/search?q=site%3Astandard.gm+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Standard Kenya",
          "url": "https://news.google.com/rss/search?q=site%3Astandardmedia.co.ke+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Star Kenya",
          "url": "https://news.google.com/rss/search?q=site%3Athe-star.co.ke+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Times Group Malawi",
          "url": "https://times.mw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Voice",
          "url": "https://thevoicebw.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Zimbabwe Independent",
          "url": "https://theindependent.co.zw/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Times of Eswatini",
          "url": "https://times.co.sz/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Togotopnews",
          "url": "https://togotopnews.tg/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Togo\u2011Presse",
          "url": "https://news.google.com/rss/search?q=site%3Atogopresse.tg+when%3A7d&hl=fr&gl=US&ceid=US%3Afr",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "T\xE9la N\xF3n",
          "url": "https://www.telanon.info/feed/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Uganda Radio Network (URN)",
          "url": "https://ugandaradionetwork.com/s/tag/uganda/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Yaga Burundi",
          "url": "https://www.yaga-burundi.com/feed/",
          "lang": "fr",
          "fetchInAllLanguages": true
        },
        {
          "name": "Zitamar News",
          "url": "https://www.zitamar.com/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        }
      ],
      "latam": [
        {
          "name": "Guardian Caribbean",
          "url": "https://www.theguardian.com/world/caribbean/rss"
        },
        {
          "name": "Latin America",
          "url": "https://news.google.com/rss/search?q=(Brazil+OR+Mexico+OR+Argentina+OR+Venezuela+OR+Colombia+OR+Haiti)+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "BBC Latin America",
          "url": "https://feeds.bbci.co.uk/news/world/latin_america/rss.xml"
        },
        {
          "name": "Reuters LatAm",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+(Brazil+OR+Mexico+OR+Argentina)+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Guardian Americas",
          "url": "https://www.theguardian.com/world/americas/rss"
        },
        {
          "name": "Clar\xEDn",
          "url": "https://www.clarin.com/rss/lo-ultimo/",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "O Globo",
          "url": "https://oglobo.globo.com/rss/oglobo",
          "lang": "pt",
          "digestLang": "pt"
        },
        {
          "name": "Folha de S.Paulo",
          "url": "https://feeds.folha.uol.com.br/emcimadahora/rss091.xml",
          "lang": "pt",
          "digestLang": "pt"
        },
        {
          "name": "Brasil Paralelo",
          "url": "https://www.brasilparalelo.com.br/noticias/rss.xml",
          "lang": "pt",
          "digestLang": "pt"
        },
        {
          "name": "El Tiempo",
          "url": "https://www.eltiempo.com/rss/mundo_latinoamerica.xml",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "La Silla Vac\xEDa",
          "url": "https://www.lasillavacia.com/rss",
          "digestLang": "es"
        },
        {
          "name": "Primicias",
          "url": "https://www.primicias.ec/rss/home.xml",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "Infobae Americas",
          "url": "https://www.infobae.com/arc/outboundfeeds/rss/",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "El Universo",
          "url": "https://www.eluniverso.com/arc/outboundfeeds/rss/category/noticias/?outputType=xml",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "Mexico News Daily",
          "url": "https://mexiconewsdaily.com/feed/"
        },
        {
          "name": "Mexico Security",
          "url": "https://news.google.com/rss/search?q=(Mexico+cartel+OR+Mexico+violence+OR+Mexico+troops+OR+narco+Mexico)+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "AP Mexico",
          "url": "https://news.google.com/rss/search?q=site:apnews.com+Mexico+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "InSight Crime",
          "url": "https://insightcrime.org/feed/"
        },
        {
          "name": "France 24 LatAm",
          "url": "https://www.france24.com/en/americas/rss"
        },
        {
          "name": "HaitiLibre English",
          "url": "https://www.haitilibre.com/rss-flash-en.php"
        },
        {
          "name": "AyiboPost",
          "url": "https://news.google.com/rss/search?q=site%3Aayibopost.com%20Haiti%20when%3A14d&hl=fr&gl=FR&ceid=FR:fr",
          "lang": "fr",
          "digestLang": "fr"
        },
        {
          "name": "Caracas Chronicles",
          "url": "https://www.caracaschronicles.com/feed/"
        },
        {
          "name": "Efecto Cocuyo",
          "url": "https://efectococuyo.com/feed/",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "Havana Times",
          "url": "https://havanatimes.org/feed/"
        },
        {
          "name": "14ymedio",
          "url": "https://www.14ymedio.com/rss/",
          "lang": "es",
          "digestLang": "es"
        },
        {
          "name": "Guardian Brazil",
          "url": "https://www.theguardian.com/world/brazil/rss"
        },
        {
          "name": "Brazil Reports",
          "url": "https://brazilreports.com/feed/"
        },
        {
          "name": "G1 Pol\xEDtica",
          "url": "https://g1.globo.com/rss/g1/politica/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ag\xEAncia Brasil",
          "url": "https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "ABS TV Radio Antigua & Barbuda",
          "url": "https://abstvradio.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Dominica",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Dominica%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 El Salvador",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22El+Salvador%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Panama",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+Panama+-Florida+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Paraguay",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Paraguay%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 St. Kitts & Nevis",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22St.+Kitts+%26+Nevis%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 St. Vincent & Grenadines",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22St.+Vincent+%26+Grenadines%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Suriname",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Suriname%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Trinidad & Tobago",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Trinidad+%26+Tobago%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Amandala",
          "url": "https://amandala.com.bz/news/category/general/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Antigua News Room",
          "url": "https://news.google.com/rss/search?q=site%3Aantiguanewsroom.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Antigua Observer",
          "url": "https://antiguaobserver.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Antigua.news",
          "url": "https://antigua.news/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Barbados",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Barbados%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 El Salvador",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22El+Salvador%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Barbados Today",
          "url": "https://barbadostoday.bb/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BioBioChile",
          "url": "https://feeds.feedburner.com/radiobiobio/NNeJ",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Brecha",
          "url": "https://brecha.com.uy/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "CNC3",
          "url": "https://www.cnc3.co.tt/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "CNN Chile",
          "url": "https://news.google.com/rss/search?q=site%3Awww.cnnchile.com+when%3A7d&hl=es&gl=US&ceid=US%3Aes",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Caribbean Broadcasting Corporation (CBC)",
          "url": "https://www.cbc.bb/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Channel 5 Belize",
          "url": "https://www.greaterbelize.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Ciperchile",
          "url": "https://www.ciperchile.cl/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Confidencial",
          "url": "https://news.google.com/rss/search?q=site%3Aconfidencial.digital+when%3A7d&hl=es&gl=US&ceid=US%3Aes",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Criterio.hn",
          "url": "https://criterio.hn/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "DBS TV St Lucia",
          "url": "https://dbstvstlucia.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "De Ware Tijd",
          "url": "https://dwtonline.com/feed/",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "De West",
          "url": "https://dagbladdewest.com/feed/",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "Demerara Waves Online News",
          "url": "https://demerarawaves.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Diario Co Latino",
          "url": "https://www.diariocolatino.com/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Diario Libre",
          "url": "https://www.diariolibre.com/feed/portada.xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Diario de Cuba",
          "url": "https://diariodecuba.com/rss.xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Divergentes",
          "url": "https://www.divergentes.com/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Dominica News Online",
          "url": "https://news.google.com/rss/search?q=site%3Adominicanewsonline.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Comercio",
          "url": "https://www.elcomercio.com/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Comercio Peru",
          "url": "https://elcomercio.pe/arcio/rss/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Deber",
          "url": "https://eldeber.com.bo/feed",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El D\xEDa",
          "url": "https://eldia.com.do/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Espectador",
          "url": "https://www.elespectador.com/arc/outboundfeeds/discover/?outputType=xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Faro",
          "url": "https://news.google.com/rss/search?q=site%3Aelfaro.net+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Pa\xEDs Uruguay",
          "url": "https://news.google.com/rss/search?q=site%3Aelpais.com.uy+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "El Pitazo",
          "url": "https://elpitazo.net/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Emonews",
          "url": "https://emonewsdm.com/feed.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Expreso",
          "url": "https://news.google.com/rss/search?q=site%3Awww.expreso.ec+when%3A7d&hl=es&gl=US&ceid=US%3Aes",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Eyewitness News",
          "url": "https://news.google.com/rss/search?q=site%3Aewnews.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Grenada Broadcasting Network (GBN)",
          "url": "https://gbn.gd/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Barbados",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Barbados%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Bolivia",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Bolivia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hoy",
          "url": "https://hoy.com.do/rss/home.xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "IDL-Reporteros",
          "url": "https://www.idl-reporteros.pe/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Jamaica Information Service (JIS)",
          "url": "https://jis.gov.jm/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Jamaica Observer",
          "url": "https://www.jamaicaobserver.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kaieteur News",
          "url": "https://kaieteurnewsonline.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Diaria",
          "url": "https://ladiaria.com.uy/feeds/articulos/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Hora",
          "url": "https://news.google.com/rss/search?q=site%3Alahora.gt+when%3A7d&hl=es&gl=US&ceid=US%3Aes",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Naci\xF3n",
          "url": "https://www.nacion.com/arc/outboundfeeds/rss/?outputType=xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Naci\xF3n Argentina",
          "url": "https://www.lanacion.com.ar/arc/outboundfeeds/rss/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Naci\xF3n Paraguay",
          "url": "https://news.google.com/rss/search?q=site%3Alanacion.com.py+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Prensa",
          "url": "https://news.google.com/rss/search?q=site%3Awww.prensa.com%20when%3A7d&hl=es-419&gl=PA&ceid=PA:es-419",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Prensa Honduras",
          "url": "https://news.google.com/rss/search?q=site%3Alaprensa.hn+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Prensa Nicaragua",
          "url": "https://news.google.com/rss/search?q=site%3Alaprensani.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Rep\xFAblica Colombia",
          "url": "https://www.larepublica.co/rss",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Rep\xFAblica Peru",
          "url": "https://larepublica.pe/rss/home.xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "La Tercera",
          "url": "https://www.latercera.com/arc/outboundfeeds/rss/?outputType=xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Le Nouvelliste",
          "url": "https://lenouvelliste.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Los Tiempos",
          "url": "https://news.google.com/rss/search?q=site%3Alostiempos.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Love FM",
          "url": "https://lovefm.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "MercoPress",
          "url": "https://en.mercopress.com/rss/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "NBC Radio",
          "url": "https://www.nbcsvg.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "NOW Grenada",
          "url": "https://nowgrenada.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "News Room Guyana",
          "url": "https://news.google.com/rss/search?q=site%3Anewsroom.gy+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Nicaragua Investiga",
          "url": "https://nicaraguainvestiga.com/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Plaza P\xFAblica",
          "url": "https://plazapublica.com.gt/rss",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Prensa Comunitaria",
          "url": "https://prensacomunitaria.org/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Proceso Digital",
          "url": "https://proceso.hn/feed/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "P\xE1gina/12",
          "url": "https://www.pagina12.com.ar/arc/outboundfeeds/rss/portada/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "RPP Noticias",
          "url": "https://rpp.pe/rss",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Radio Jamaica News",
          "url": "https://news.google.com/rss/search?q=site%3Aradiojamaicanewsonline.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reforma",
          "url": "https://www.reforma.com/rss/portada.xml",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Bolivia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Bolivia%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Costa Rica",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Costa+Rica%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Cuba",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Cuba%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Dominica",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Dominica%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Dominican Republic",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Dominican+Republic%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Grenada",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Grenada%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Guatemala",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Guatemala%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Guyana",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Guyana%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Honduras",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Honduras%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Mexico",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Mexico%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Panama",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+Panama+-Florida+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Paraguay",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Paraguay%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 St. Kitts & Nevis",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22St.+Kitts+%26+Nevis%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "St Lucia Times",
          "url": "https://stluciatimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "St Vincent Times",
          "url": "https://www.stvincenttimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Suriname Herald",
          "url": "https://www.srherald.com/feed/",
          "lang": "nl",
          "fetchInAllLanguages": true
        },
        {
          "name": "TVN Noticias",
          "url": "https://www.tvn-2.com/rss/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Tal Cual",
          "url": "https://talcualdigital.com/feed/atom/",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Paraguay",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+Paraguay+when%3A30d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Telenoticias (Teletica)",
          "url": "https://www.teletica.com/rss/feed",
          "lang": "es",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Gleaner",
          "url": "https://news.google.com/rss/search?q=site%3Ajamaica-gleaner.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Haitian Times",
          "url": "https://haitiantimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Nassau Guardian",
          "url": "https://news.google.com/rss/search?q=site%3Athenassauguardian.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The San Pedro Sun",
          "url": "https://www.sanpedrosun.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The St Lucia Star",
          "url": "https://stluciastar.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The St. Kitts-Nevis Observer",
          "url": "https://www.thestkittsnevisobserver.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Tico Times",
          "url": "https://ticotimes.net/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Tribune",
          "url": "https://www.tribune242.com/rss/headlines/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Voice of Saint Lucia",
          "url": "https://thevoiceslu.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Trinidad Express",
          "url": "https://news.google.com/rss/search?q=site%3Atrinidadexpress.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Trinidad Guardian",
          "url": "https://news.google.com/rss/search?q=site%3Aguardian.co.tt+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "WEE FM Radio Grenada",
          "url": "https://www.weefmgrenada.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "WINNFM 98.9",
          "url": "https://winnfm.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "ZNS Bahamas",
          "url": "https://znsbahamas.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "iWitness News",
          "url": "https://www.iwnsvg.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "g1",
          "url": "https://g1.globo.com/rss/g1/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "g1 Mundo",
          "url": "https://g1.globo.com/rss/g1/mundo/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Folha Mundo",
          "url": "https://feeds.folha.uol.com.br/mundo/rss091.xml",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Estad\xE3o Pol\xEDtica",
          "url": "https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/politica/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Estad\xE3o Internacional",
          "url": "https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/internacional/",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC News Brasil",
          "url": "https://feeds.bbci.co.uk/portuguese/rss.xml",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "Nexo Jornal",
          "url": "https://www.nexojornal.com.br/rss.xml",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "DW Brasil",
          "url": "https://rss.dw.com/xml/rss-br-all",
          "lang": "pt",
          "fetchInAllLanguages": true
        },
        {
          "name": "RFI Brasil",
          "url": "https://www.rfi.fr/br/rss",
          "lang": "pt",
          "fetchInAllLanguages": true
        }
      ],
      "asia": [
        {
          "name": "Asia News",
          "url": "https://news.google.com/rss/search?q=(China+OR+Japan+OR+Korea+OR+India+OR+ASEAN)+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "BBC Asia",
          "url": "https://feeds.bbci.co.uk/news/world/asia/rss.xml"
        },
        {
          "name": "The Diplomat",
          "url": "https://thediplomat.com/feed/"
        },
        {
          "name": "South China Morning Post",
          "url": "https://www.scmp.com/rss/91/feed/"
        },
        {
          "name": "Reuters Asia",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com%20(China%20OR%20Japan%20OR%20Taiwan%20OR%20Korea)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Reuters India",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com%20India%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Xinhua",
          "url": "https://news.google.com/rss/search?q=site%3Anews.cn%20OR%20Xinhua%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Japan Today",
          "url": "https://japantoday.com/feed/atom"
        },
        {
          "name": "Nikkei Asia",
          "url": "https://news.google.com/rss/search?q=site%3Aasia.nikkei.com%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Asahi Shimbun",
          "url": "https://www.asahi.com/rss/asahi/newsheadlines.rdf",
          "lang": "ja",
          "strategicDefault": true
        },
        {
          "name": "The Hindu",
          "url": "https://www.thehindu.com/news/national/feeder/default.rss",
          "lang": "en"
        },
        {
          "name": "Indian Express",
          "url": "https://indianexpress.com/section/india/feed/"
        },
        {
          "name": "NDTV",
          "url": "https://feeds.feedburner.com/ndtvnews-top-stories"
        },
        {
          "name": "India News Network",
          "url": "https://news.google.com/rss/search?q=India+diplomacy+foreign+policy+news+when:3d&hl=en&gl=US&ceid=US:en"
        },
        {
          "name": "BBC Hindi",
          "url": "https://feeds.bbci.co.uk/hindi/rss.xml",
          "lang": "hi",
          "digestLang": "hi"
        },
        {
          "name": "Aaj Tak",
          "url": "https://www.aajtak.in/rssfeeds/?id=home",
          "lang": "hi",
          "digestLang": "hi"
        },
        {
          "name": "NDTV India",
          "url": "https://feeds.feedburner.com/ndtvkhabar-latest",
          "lang": "hi",
          "digestLang": "hi"
        },
        {
          "name": "Amar Ujala",
          "url": "https://www.amarujala.com/rss/national.xml",
          "lang": "hi",
          "digestLang": "hi"
        },
        {
          "name": "CNA",
          "url": "https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml"
        },
        {
          "name": "MIIT (China)",
          "url": "/api/miit-news",
          "lang": "zh",
          "strategicDefault": true
        },
        {
          "name": "MOFCOM (China)",
          "url": "https://news.google.com/rss/search?q=site%3Amofcom.gov.cn%20when%3A7d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans",
          "lang": "zh",
          "strategicDefault": true
        },
        {
          "name": "Bangkok Post",
          "url": "https://news.google.com/rss/search?q=site%3Abangkokpost.com%20when%3A1d&hl=en-US&gl=US&ceid=US:en",
          "lang": "th",
          "strategicDefault": true
        },
        {
          "name": "Thai PBS",
          "url": "https://news.google.com/rss/search?q=Thai+PBS+World+news+when:2d&hl=en&gl=US&ceid=US:en",
          "lang": "th",
          "digestLang": "th"
        },
        {
          "name": "VnExpress",
          "url": "https://vnexpress.net/rss/tin-moi-nhat.rss",
          "lang": "vi",
          "strategicDefault": true
        },
        {
          "name": "Tuoi Tre News",
          "url": "https://news.tuoitre.vn/rss",
          "lang": "vi",
          "digestLang": "vi"
        },
        {
          "name": "Yonhap News",
          "url": "https://www.yonhapnewstv.co.kr/browse/feed/",
          "lang": "ko",
          "strategicDefault": true
        },
        {
          "name": "Chosun Ilbo",
          "url": "https://www.chosun.com/arc/outboundfeeds/rss/?outputType=xml",
          "lang": "ko",
          "digestLang": "ko"
        },
        {
          "name": "ABC News Australia",
          "url": "https://www.abc.net.au/news/feed/2942460/rss.xml"
        },
        {
          "name": "Guardian Australia",
          "url": "https://www.theguardian.com/australia-news/rss"
        },
        {
          "name": "Guardian Pacific",
          "url": "https://www.theguardian.com/world/pacific-islands/rss"
        },
        {
          "name": "France 24 Asia Pacific",
          "url": "https://www.france24.com/en/asia-pacific/rss"
        },
        {
          "name": "Island Times (Palau)",
          "url": "https://islandtimes.org/feed/"
        },
        {
          "name": "Eurasianet",
          "url": "https://eurasianet.org/rss"
        },
        {
          "name": "RFE/RL Central Asia",
          "url": "https://news.google.com/rss/search?q=site:rferl.org+Central+Asia+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The Astana Times",
          "url": "https://astanatimes.com/feed/"
        },
        {
          "name": "The Times of Central Asia",
          "url": "https://timesca.com/feed/"
        },
        {
          "name": "Focus Taiwan",
          "url": "https://news.google.com/rss/search?q=site%3Afocustaiwan.tw%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Taipei Times",
          "url": "https://news.google.com/rss/search?q=site%3Ataipeitimes.com%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Taiwan News",
          "url": "https://news.google.com/rss/search?q=site%3Ataiwannews.com.tw%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Dawn",
          "url": "https://www.dawn.com/feeds/home/"
        },
        {
          "name": "Geo News",
          "url": "https://news.google.com/rss/search?q=site%3Ageo.tv%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Jakarta Post",
          "url": "https://news.google.com/rss/search?q=site%3Athejakartapost.com%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Rappler",
          "url": "https://www.rappler.com/feed/"
        },
        {
          "name": "The Star (Malaysia)",
          "url": "https://news.google.com/rss/search?q=site%3Athestar.com.my%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Irrawaddy",
          "url": "https://www.irrawaddy.com/feed/"
        },
        {
          "name": "Amu TV",
          "url": "https://amu.tv/feed/"
        },
        {
          "name": "Pajhwok Afghan News",
          "url": "https://news.google.com/rss/search?q=site%3Apajhwok.com%20Afghanistan%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The Daily Star",
          "url": "https://news.google.com/rss/search?q=site%3Athedailystar.net%20when%3A14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Dhaka Tribune",
          "url": "https://www.dhakatribune.com/feed/"
        },
        {
          "name": "Times of India",
          "url": "https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms",
          "lang": "en",
          "digestLang": "en"
        },
        {
          "name": "Japan Times",
          "url": "https://www.japantimes.co.jp/feed/"
        },
        {
          "name": "ABS-CBN News",
          "url": "https://news.google.com/rss/search?q=site%3Aabs-cbn.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "ANTARA News",
          "url": "https://www.antaranews.com/rss/terkini",
          "lang": "id",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Kiribati",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28Kiribati%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Marshall Islands",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Marshall+Islands%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Micronesia",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Federated+States+of+Micronesia%22+OR+Pohnpei+OR+Chuuk%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Myanmar (Burma)",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28Myanmar+OR+Burma%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Nauru",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Nauru%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Palau",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Palau%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Tonga",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Tonga%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Tuvalu",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Tuvalu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "AP \u2014 Vanuatu",
          "url": "https://news.google.com/rss/search?q=site%3Aapnews.com+%28%22Vanuatu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Al Jazeera \u2014 Micronesia",
          "url": "https://news.google.com/rss/search?q=site%3Aaljazeera.com+%28%22Federated+States+of+Micronesia%22+OR+Pohnpei+OR+Chuuk%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC Korean",
          "url": "https://bbc.com/korean/feed/",
          "lang": "ko",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Kiribati",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28Kiribati%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Laos",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Laos%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Micronesia",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Federated+States+of+Micronesia%22+OR+Pohnpei+OR+Chuuk%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Nauru",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Nauru%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Tonga",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Tonga%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Tuvalu",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Tuvalu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "BBC \u2014 Vanuatu",
          "url": "https://news.google.com/rss/search?q=site%3Abbc.com+%28%22Vanuatu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Bernama",
          "url": "https://news.google.com/rss/search?q=site%3Abernama.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Bhutan Broadcasting Service",
          "url": "https://www.bbs.bt/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Borneo Bulletin",
          "url": "https://news.google.com/rss/search?q=site%3Aborneobulletin.com.bn+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Bhutan",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Bhutan%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen-US",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Business Recorder",
          "url": "https://news.google.com/rss/search?q=site%3Abrecorder.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Caixin Global",
          "url": "https://news.google.com/rss/search?q=site%3Acaixinglobal.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "CamboJA News",
          "url": "https://www.camboja.net/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Daily Mirror Sri Lanka",
          "url": "https://news.google.com/rss/search?q=site%3Adailymirror.lk+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Daily NK",
          "url": "https://www.dailynk.com/english/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Dhauru",
          "url": "https://dhauru.com/feed",
          "lang": "dv",
          "fetchInAllLanguages": true
        },
        {
          "name": "EMTV Online",
          "url": "https://news.google.com/rss/search?q=site%3Aemtv.com.pg+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "EconomyNext",
          "url": "https://economynext.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Etilaat Roz",
          "url": "https://www.etilaatroz.com/feed/",
          "lang": "fa",
          "fetchInAllLanguages": true
        },
        {
          "name": "Express Tribune",
          "url": "https://tribune.com.pk/feed/home",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "FBC News",
          "url": "https://www.fbcnews.com.fj/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Fiji Sun",
          "url": "https://news.google.com/rss/search?q=site%3Afijisun.com.fj+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Fiji Times",
          "url": "https://news.google.com/rss/search?q=site%3Awww.fijitimes.com.fj+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "GMA News",
          "url": "https://data.gmanews.tv/gno/rss/news/feed.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "GoGo Mongolia",
          "url": "https://news.google.com/rss/search?q=site%3Agogo.mn+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "mn",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Kiribati",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28Kiribati%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Laos",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Laos%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Marshall Islands",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Marshall+Islands%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Micronesia",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Federated+States+of+Micronesia%22+OR+Pohnpei+OR+Chuuk%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Nauru",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Nauru%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Palau",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Palau%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Guardian \u2014 Tuvalu",
          "url": "https://news.google.com/rss/search?q=site%3Atheguardian.com+%28%22Tuvalu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Hankyoreh",
          "url": "https://news.google.com/rss/search?q=site%3Ahani.co.kr+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "ko",
          "fetchInAllLanguages": true
        },
        {
          "name": "Island Sun",
          "url": "https://theislandsun.com.sb/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Islands Business",
          "url": "https://islandsbusiness.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Japan Wire by Kyodo News",
          "url": "https://news.google.com/rss/search?q=site%3Aenglish.kyodonews.net%20(Kyodo%20OR%20TOKYO)%20-%22press%20release%22%20-PRNewswire%20-%22Media%20OutReach%22%20-%22JCN%20Newswire%22%20-%22Business%20Wire%22%20when%3A7d&hl=en-US&gl=US&ceid=US:en",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Khaosod English",
          "url": "https://news.google.com/rss/search?q=site%3Akhaosodenglish.com%20when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kiripost",
          "url": "https://news.google.com/rss/search?q=site%3Akiripost.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kompas",
          "url": "https://news.google.com/rss/search?q=site%3Akompas.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "id",
          "fetchInAllLanguages": true
        },
        {
          "name": "Korea Times",
          "url": "https://news.google.com/rss/search?q=site%3Akoreatimes.co.kr%20when%3A7d&hl=en-US&gl=US&ceid=US:en",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Kuensel",
          "url": "https://kuenselonline.com/feed/posts",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Laotian Times",
          "url": "https://laotiantimes.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Malay Mail",
          "url": "https://www.malaymail.com/feed/rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Malaysiakini",
          "url": "https://www.malaysiakini.com/rss/en/news.rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Maldives Independent",
          "url": "https://maldivesindependent.com/api/rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Matangi Tonga",
          "url": "https://matangitonga.to/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Montsame",
          "url": "https://news.google.com/rss/search?q=site%3Amontsame.mn+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "mn",
          "fetchInAllLanguages": true
        },
        {
          "name": "Mothership",
          "url": "https://news.google.com/rss/search?q=site%3Amothership.sg+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Myanmar Now",
          "url": "https://www.myanmar-now.org/en/feed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "NHK (\u65E5\u672C\u653E\u9001\u5354\u4F1A)",
          "url": "https://news.google.com/rss/search?q=site%3Awww3.nhk.or.jp+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "ja",
          "fetchInAllLanguages": true
        },
        {
          "name": "NK News",
          "url": "https://www.nknews.org/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Nepali Times",
          "url": "https://nepalitimes.com/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "New Zealand Herald",
          "url": "https://news.google.com/rss/search?q=site%3Anzherald.co.nz+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "News First Sri Lanka",
          "url": "https://news.google.com/rss/search?q=site%3Anewsfirst.lk+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "News.MN",
          "url": "https://news.mn/en/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Newsroom",
          "url": "https://newsroom.co.nz/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Online Khabar",
          "url": "https://www.onlinekhabar.com/feed",
          "lang": "ne",
          "fetchInAllLanguages": true
        },
        {
          "name": "Papua New Guinea Post-Courier",
          "url": "https://www.postcourier.com.pg/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Philippine Daily Inquirer",
          "url": "https://www.inquirer.net/fullfeed",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Phnom Penh Post",
          "url": "https://phnompenhpost.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Prachatai",
          "url": "https://feeds.feedburner.com/prachatai",
          "lang": "th",
          "fetchInAllLanguages": true
        },
        {
          "name": "Prothom Alo",
          "url": "https://www.prothomalo.com/stories.rss",
          "lang": "bn",
          "fetchInAllLanguages": true
        },
        {
          "name": "RNZ",
          "url": "https://www.rnz.co.nz/rss/national.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Brunei",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Brunei%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Kiribati",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28Kiribati%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Laos",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Laos%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Maldives",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Maldives%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Marshall Islands",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Marshall+Islands%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Myanmar (Burma)",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28Myanmar+OR+Burma%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Nauru",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Nauru%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 North Korea",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22North+Korea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Palau",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Palau%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Papua New Guinea",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Papua+New+Guinea%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Samoa",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Samoa%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Timor-Leste",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22East+Timor%22+OR+%22Timor-Leste%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Tonga",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Tonga%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Reuters \u2014 Tuvalu",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com+%28%22Tuvalu%22%29+when%3A30d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Rukhshana Media",
          "url": "https://rukhshana.com/feed/",
          "lang": "fa",
          "fetchInAllLanguages": true
        },
        {
          "name": "SBS News",
          "url": "https://news.google.com/rss/search?q=site%3Awww.sbs.com.au+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "SIBC",
          "url": "https://sibconline.com.sb/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Samoa Global News",
          "url": "https://samoaglobalnews.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Samoa Observer",
          "url": "https://news.google.com/rss/search?q=site%3Asamoaobserver.ws+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Scroll.in",
          "url": "https://feeds.feedburner.com/ScrollinArticles.rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Setopati",
          "url": "https://news.google.com/rss/search?q=site%3Asetopati.com+when%3A7d&hl=ne&gl=US&ceid=US%3Ane",
          "lang": "ne",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sixth Tone",
          "url": "https://news.google.com/rss/search?q=site%3Asixthtone.com+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Solomon Star",
          "url": "https://news.google.com/rss/search?q=site%3Asolomonstarnews.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Solomon Times",
          "url": "https://www.solomontimes.com/rss/latest-news.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Straits Times",
          "url": "https://www.straitstimes.com/news/singapore/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Stuff NZ",
          "url": "https://www.stuff.co.nz/rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sun Online",
          "url": "https://news.google.com/rss/search?q=site%3Asun.mv+when%3A7d&hl=dv&gl=US&ceid=US%3Adv",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Sydney Morning Herald",
          "url": "https://www.smh.com.au/rss/feed.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Talamua Online News",
          "url": "https://talamua.com/?feed=rss2",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Tatoli",
          "url": "https://tatoli.tl/feed/",
          "lang": "tet",
          "fetchInAllLanguages": true
        },
        {
          "name": "Tempo Indonesia",
          "url": "https://news.google.com/rss/search?q=site%3Atempo.co+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "id",
          "fetchInAllLanguages": true
        },
        {
          "name": "Thanh Ni\xEAn",
          "url": "https://thanhnien.vn/rss/home.rss",
          "lang": "vi",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Bhutanese",
          "url": "https://thebhutanese.bt/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Bruneian",
          "url": "https://thebruneian.news/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Cambodia Daily",
          "url": "https://www.cambodiadaily.com/feed/",
          "lang": "km",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Dili Weekly",
          "url": "https://thediliweekly.com/feed/",
          "lang": "tet",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Island",
          "url": "https://island.lk/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Kathmandu Post",
          "url": "https://news.google.com/rss/search?q=site%3Akathmandupost.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Korea Herald",
          "url": "https://www.koreaherald.com/rss/newsAll",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Marshall Islands Journal",
          "url": "https://marshallislandsjournal.com/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The National PNG",
          "url": "https://news.google.com/rss/search?q=site%3Athenational.com.pg+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Online Citizen",
          "url": "https://theonlinecitizen.com/rss.xml",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Reporter",
          "url": "https://public.twreporter.org/rss/twreporter-rss.xml",
          "lang": "zh",
          "fetchInAllLanguages": true
        },
        {
          "name": "The Scoop",
          "url": "https://thescoop.co/feed/",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "The UB Post",
          "url": "https://news.google.com/rss/search?q=site%3Aubpost.mn+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Timor Post",
          "url": "https://timorpost.com/feed/",
          "lang": "tet",
          "fetchInAllLanguages": true
        },
        {
          "name": "VBTC Vanuatu",
          "url": "https://vbtc.vu/feed/",
          "lang": "bi",
          "fetchInAllLanguages": true
        },
        {
          "name": "Vanuatu Daily Post",
          "url": "https://news.google.com/rss/search?q=site%3Adailypost.vu+when%3A7d&hl=en&gl=US&ceid=US%3Aen",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "Vietnam News",
          "url": "https://vietnamnews.vn/rss/politics-laws.rss",
          "lang": "en",
          "fetchInAllLanguages": true
        },
        {
          "name": "bdnews24",
          "url": "https://news.google.com/rss/search?q=site%3Abdnews24.com+when%3A7d&hl=en-US&gl=US&ceid=US%3Aen",
          "lang": "bn",
          "fetchInAllLanguages": true
        },
        {
          "name": "Matichon",
          "url": "https://www.matichon.co.th/feed",
          "lang": "th",
          "fetchInAllLanguages": true
        }
      ],
      "energy": [
        {
          "name": "Oil & Gas",
          "url": "https://news.google.com/rss/search?q=(oil%20price%20OR%20OPEC%20OR%20%22natural%20gas%22%20OR%20pipeline%20OR%20LNG)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Nuclear Energy",
          "url": 'https://news.google.com/rss/search?q=("nuclear+energy"+OR+"nuclear+power"+OR+uranium+OR+IAEA)+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Reuters Energy",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+(oil+OR+gas+OR+energy+OR+OPEC)+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Mining & Resources",
          "url": 'https://news.google.com/rss/search?q=(lithium+OR+"rare+earth"+OR+cobalt+OR+mining)+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "science": [
        {
          "name": "Reuters Science",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com%2Fscience%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Nature News",
          "url": "https://www.nature.com/nature.rss"
        },
        {
          "name": "BBC Science",
          "url": "https://feeds.bbci.co.uk/news/science_and_environment/rss.xml"
        },
        {
          "name": "Guardian Science",
          "url": "https://www.theguardian.com/science/rss"
        },
        {
          "name": "ScienceDaily",
          "url": "https://www.sciencedaily.com/rss/all.xml"
        }
      ]
    },
    "tech": {
      "tech": [
        {
          "name": "TechCrunch",
          "url": "https://techcrunch.com/feed/"
        },
        {
          "name": "The Verge",
          "url": "https://www.theverge.com/rss/index.xml"
        },
        {
          "name": "Ars Technica",
          "url": "https://feeds.arstechnica.com/arstechnica/technology-lab"
        },
        {
          "name": "Hacker News",
          "url": "https://hnrss.org/frontpage"
        },
        {
          "name": "MIT Tech Review",
          "url": "https://www.technologyreview.com/feed/"
        },
        {
          "name": "ZDNet",
          "url": "https://www.zdnet.com/news/rss.xml"
        },
        {
          "name": "TechMeme",
          "url": "https://www.techmeme.com/feed.xml"
        },
        {
          "name": "Engadget",
          "url": "https://www.engadget.com/rss.xml"
        },
        {
          "name": "Fast Company",
          "url": "https://feeds.feedburner.com/fastcompany/headlines"
        },
        {
          "name": "Wired",
          "url": "https://www.wired.com/feed/rss"
        }
      ],
      "ai": [
        {
          "name": "AI News",
          "url": "https://news.google.com/rss/search?q=(OpenAI%20OR%20Anthropic%20OR%20Google%20AI%20OR%20%22large%20language%20model%22%20OR%20ChatGPT)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "VentureBeat AI",
          "url": "https://news.google.com/rss/search?q=site%3Aventurebeat.com%20AI%20-intitle%3AEvent%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The Verge AI",
          "url": "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"
        },
        {
          "name": "MIT Tech Review AI",
          "url": "https://www.technologyreview.com/topic/artificial-intelligence/feed"
        },
        {
          "name": "MIT Research",
          "url": "https://news.mit.edu/rss/research"
        },
        {
          "name": "ArXiv AI",
          "url": "https://rss.arxiv.org/rss/cs.AI"
        },
        {
          "name": "ArXiv ML",
          "url": "https://rss.arxiv.org/rss/cs.LG"
        },
        {
          "name": "AI Weekly",
          "url": 'https://news.google.com/rss/search?q="artificial+intelligence"+OR+"machine+learning"+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Anthropic News",
          "url": "https://news.google.com/rss/search?q=Anthropic+Claude+AI+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "OpenAI News",
          "url": "https://news.google.com/rss/search?q=OpenAI+ChatGPT+GPT-4+when:7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "startups": [
        {
          "name": "TechCrunch Startups",
          "url": "https://techcrunch.com/category/startups/feed/"
        },
        {
          "name": "VentureBeat",
          "url": "https://news.google.com/rss/search?q=site%3Aventurebeat.com%20-intitle%3AEvent%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Crunchbase News",
          "url": "https://news.crunchbase.com/feed/"
        },
        {
          "name": "SaaStr",
          "url": "https://www.saastr.com/feed/"
        },
        {
          "name": "AngelList News",
          "url": 'https://news.google.com/rss/search?q=site:angellist.com+OR+"AngelList"+funding+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "TechCrunch Venture",
          "url": "https://techcrunch.com/category/venture/feed/"
        },
        {
          "name": "The Information",
          "url": "https://www.theinformation.com/feed"
        },
        {
          "name": "Fortune Term Sheet",
          "url": 'https://news.google.com/rss/search?q="Term+Sheet"+venture+capital+OR+startup+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "PitchBook News",
          "url": "https://news.google.com/rss/search?q=site:pitchbook.com+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CB Insights",
          "url": "https://www.cbinsights.com/research/feed/"
        }
      ],
      "vcblogs": [
        {
          "name": "Y Combinator Blog",
          "url": "https://www.ycombinator.com/blog/rss/"
        },
        {
          "name": "a16z Blog",
          "url": "https://www.a16z.news/feed"
        },
        {
          "name": "First Round Review",
          "url": "https://review.firstround.com/articles/rss"
        },
        {
          "name": "Sequoia Blog",
          "url": "https://news.google.com/rss/search?q=site%3Asequoiacap.com%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Paul Graham Essays",
          "url": 'https://news.google.com/rss/search?q="Paul+Graham"+essay+OR+blog+when:30d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "VC Insights",
          "url": 'https://news.google.com/rss/search?q=("venture+capital"+insights+OR+"VC+trends"+OR+"startup+advice")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Lenny's Newsletter",
          "url": "https://www.lennysnewsletter.com/feed"
        },
        {
          "name": "Stratechery",
          "url": "https://stratechery.com/feed/"
        },
        {
          "name": "FwdStart Newsletter",
          "url": "https://news.google.com/rss/search?q=site:fwdstart.me+when:7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "regionalStartups": [
        {
          "name": "EU Startups",
          "url": "https://www.eu-startups.com/feed/"
        },
        {
          "name": "Tech.eu",
          "url": "https://tech.eu/feed/"
        },
        {
          "name": "Sifted (Europe)",
          "url": "https://sifted.eu/feed"
        },
        {
          "name": "The Next Web",
          "url": "https://thenextweb.com/feed"
        },
        {
          "name": "Tech in Asia",
          "url": "https://www.techinasia.com/feed"
        },
        {
          "name": "KrASIA",
          "url": "https://news.google.com/rss/search?q=site:kr-asia.com+OR+KrASIA+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "SEA Startups",
          "url": "https://news.google.com/rss/search?q=(Singapore+OR+Indonesia+OR+Vietnam+OR+Thailand+OR+Malaysia)+startup+funding+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Asia VC News",
          "url": 'https://news.google.com/rss/search?q=("Southeast+Asia"+OR+ASEAN)+venture+capital+OR+funding+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "China Startups",
          "url": 'https://news.google.com/rss/search?q=China+startup+funding+OR+"Chinese+startup"+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "36Kr English",
          "url": 'https://news.google.com/rss/search?q=site:36kr.com+OR+"36Kr"+startup+china+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "China Tech Giants",
          "url": "https://news.google.com/rss/search?q=(Alibaba+OR+Tencent+OR+ByteDance+OR+Baidu+OR+JD.com+OR+Xiaomi+OR+Huawei)+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Japan Startups",
          "url": 'https://news.google.com/rss/search?q=Japan+startup+funding+OR+"Japanese+startup"+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Japan Tech News",
          "url": "https://news.google.com/rss/search?q=(Japan+startup+OR+Japan+tech+OR+SoftBank+OR+Rakuten+OR+Sony)+funding+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Nikkei Tech",
          "url": "https://news.google.com/rss/search?q=site:asia.nikkei.com+technology+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Korea Tech News",
          "url": "https://news.google.com/rss/search?q=(Korea+startup+OR+Korean+tech+OR+Samsung+OR+Kakao+OR+Naver+OR+Coupang)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Korea Startups",
          "url": 'https://news.google.com/rss/search?q=Korea+startup+funding+OR+"Korean+unicorn"+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Inc42 (India)",
          "url": "https://inc42.com/feed/"
        },
        {
          "name": "YourStory",
          "url": "https://yourstory.com/feed"
        },
        {
          "name": "India Startups",
          "url": 'https://news.google.com/rss/search?q=India+startup+funding+OR+"Indian+startup"+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "India Tech News",
          "url": "https://news.google.com/rss/search?q=(Flipkart+OR+Razorpay+OR+Zerodha+OR+Zomato+OR+Paytm+OR+PhonePe)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "SEA Tech News",
          "url": "https://news.google.com/rss/search?q=(Grab+OR+GoTo+OR+Sea+Limited+OR+Shopee+OR+Tokopedia)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Vietnam Tech",
          "url": "https://news.google.com/rss/search?q=Vietnam+startup+OR+Vietnam+tech+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Indonesia Tech",
          "url": "https://news.google.com/rss/search?q=Indonesia+startup+OR+Indonesia+tech+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Taiwan Tech",
          "url": "https://news.google.com/rss/search?q=(Taiwan+startup+OR+TSMC+OR+MediaTek+OR+Foxconn)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "LATAM Startups",
          "url": 'https://news.google.com/rss/search?q=("Latin+America"+startup+OR+LATAM+funding)+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Startups LATAM",
          "url": "https://news.google.com/rss/search?q=(startup+Brazil+OR+startup+Mexico+OR+startup+Argentina+OR+startup+Colombia+OR+startup+Chile)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Brazil Tech",
          "url": "https://news.google.com/rss/search?q=(Nubank+OR+iFood+OR+Mercado+Libre+OR+Rappi+OR+VTEX)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "FinTech LATAM",
          "url": 'https://news.google.com/rss/search?q=fintech+(Brazil+OR+Mexico+OR+Argentina+OR+"Latin+America")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "TechCabal (Africa)",
          "url": "https://techcabal.com/feed/"
        },
        {
          "name": "Africa Startups",
          "url": 'https://news.google.com/rss/search?q=Africa+startup+funding+OR+"African+startup"+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Africa Tech News",
          "url": 'https://news.google.com/rss/search?q=(Flutterwave+OR+Paystack+OR+Jumia+OR+Andela+OR+"Africa+startup")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "TechCentral (South Africa)",
          "url": "https://techcentral.co.za/feed/"
        },
        {
          "name": "TechAfrica News",
          "url": "https://techafricanews.com/feed/"
        },
        {
          "name": "MENA Startups",
          "url": 'https://news.google.com/rss/search?q=(MENA+startup+OR+"Middle+East"+funding+OR+Gulf+startup)+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "MENA Tech News",
          "url": "https://news.google.com/rss/search?q=(UAE+startup+OR+Saudi+tech+OR+Dubai+startup+OR+NEOM+tech)+when:7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "github": [
        {
          "name": "GitHub Blog",
          "url": "https://blog.github.com/feed/"
        },
        {
          "name": "GitHub Trending",
          "url": "https://mshibanami.github.io/GitHubTrendingRSS/daily/all.xml"
        },
        {
          "name": "YC Launches",
          "url": "https://hnrss.org/launches"
        },
        {
          "name": "Dev Events",
          "url": 'https://news.google.com/rss/search?q=("developer+conference"+OR+"tech+summit"+OR+"devcon"+OR+"developer+event")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Open Source News",
          "url": 'https://news.google.com/rss/search?q="open+source"+project+release+OR+launch+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "ipo": [
        {
          "name": "IPO News",
          "url": "https://news.google.com/rss/search?q=(IPO%20OR%20%22initial%20public%20offering%22%20OR%20SPAC)%20tech%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Renaissance IPO",
          "url": "https://news.google.com/rss/search?q=site:renaissancecapital.com+IPO+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Tech IPO News",
          "url": "https://news.google.com/rss/search?q=tech%20IPO%20OR%20%22tech%20company%22%20IPO%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "funding": [
        {
          "name": "IPO Filing News",
          "url": 'https://news.google.com/rss/search?q=("IPO+filing"+OR+"files+for+IPO"+OR+"filed+for+an+IPO"+OR+"S-1+filing"+OR+"confidentially+filed")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "VC News",
          "url": 'https://news.google.com/rss/search?q=("Series+A"+OR+"Series+B"+OR+"Series+C")+(raises+OR+raised+OR+secures+OR+lands+OR+closes)+-preferred+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Seed & Pre-Seed",
          "url": 'https://news.google.com/rss/search?q=("seed+round"+OR+"pre-seed"+OR+"angel+round"+OR+"seed+funding")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Startup Funding",
          "url": 'https://news.google.com/rss/search?q=("startup+raises"+OR+"startup+raised"+OR+"startup+secures"+OR+"startup+funding+round")+when:7d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "producthunt": [
        {
          "name": "Product Hunt",
          "url": "https://www.producthunt.com/feed"
        }
      ],
      "outages": [
        {
          "name": "AWS Status",
          "url": "https://news.google.com/rss/search?q=AWS%20outage%20OR%20%22Amazon%20Web%20Services%22%20down%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Cloud Outages",
          "url": "https://news.google.com/rss/search?q=(Azure+OR+GCP+OR+Cloudflare+OR+Slack+OR+GitHub)+outage+OR+down+when:1d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "security": [
        {
          "name": "Krebs Security",
          "url": "https://krebsonsecurity.com/feed/"
        },
        {
          "name": "The Hacker News",
          "url": "https://feeds.feedburner.com/TheHackersNews"
        },
        {
          "name": "Dark Reading",
          "url": "https://www.darkreading.com/rss.xml"
        },
        {
          "name": "Schneier",
          "url": "https://www.schneier.com/feed/"
        },
        {
          "name": "DataBreaches.net",
          "url": "https://databreaches.net/feed/"
        },
        {
          "name": "The Record",
          "url": "https://therecord.media/feed"
        },
        {
          "name": "BleepingComputer",
          "url": "https://www.bleepingcomputer.com/feed/"
        },
        {
          "name": "ACSC Alerts",
          "url": "https://www.cyber.gov.au/rss/alerts"
        },
        {
          "name": "ACSC Advisories",
          "url": "https://www.cyber.gov.au/rss/advisories"
        }
      ],
      "policy": [
        {
          "name": "Politico Tech",
          "url": "https://rss.politico.com/technology.xml"
        },
        {
          "name": "AI Regulation",
          "url": "https://news.google.com/rss/search?q=AI%20regulation%20OR%20%22artificial%20intelligence%22%20law%20OR%20policy%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Tech Antitrust",
          "url": "https://news.google.com/rss/search?q=(antitrust%20OR%20%22competition%20law%22)%20(%22Big%20Tech%22%20OR%20Google%20OR%20Apple%20OR%20Amazon%20OR%20Meta%20OR%20Microsoft%20OR%20Nvidia)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "EFF News",
          "url": "https://www.eff.org/rss.xml"
        },
        {
          "name": "EU Digital Policy",
          "url": 'https://news.google.com/rss/search?q=("Digital+Services+Act"+OR+"Digital+Markets+Act"+OR+"EU+AI+Act"+OR+"GDPR")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "EU Commission Digital",
          "url": "https://digital-strategy.ec.europa.eu/en/rss.xml"
        },
        {
          "name": "China Tech Policy",
          "url": "https://news.google.com/rss/search?q=(China+tech+regulation+OR+China+AI+policy+OR+MIIT+technology)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "UK Tech Policy",
          "url": 'https://news.google.com/rss/search?q=(UK+AI+safety+OR+"Online+Safety+Bill"+OR+UK+tech+regulation)+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "India Tech Policy",
          "url": "https://news.google.com/rss/search?q=(India+tech+regulation+OR+India+data+protection+OR+India+AI+policy)+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Africa Tech Policy",
          "url": "https://news.google.com/rss/search?q=(%22data+protection%22+OR+%22data+localisation%22+OR+%22AI+strategy%22+OR+%22AI+policy%22+OR+%22digital+sovereignty%22+OR+%22Smart+Africa%22)+(Africa+OR+Nigeria+OR+Kenya+OR+%22South+Africa%22+OR+Egypt+OR+Rwanda)+when:7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "thinktanks": [
        {
          "name": "Brookings Tech",
          "url": "https://news.google.com/rss/search?q=site:brookings.edu+technology+OR+AI+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CSIS Tech",
          "url": "https://news.google.com/rss/search?q=site:csis.org+technology+OR+AI+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "MIT Tech Policy",
          "url": "https://news.google.com/rss/search?q=%22Tech+Policy+Press%22+when:7d&hl=en&gl=US&ceid=US:en"
        },
        {
          "name": "Stanford HAI",
          "url": "https://news.google.com/rss/search?q=site:hai.stanford.edu+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "AI Now Institute",
          "url": "https://news.google.com/rss/search?q=%22AI+Now+Institute%22+when:7d&hl=en&gl=US&ceid=US:en"
        },
        {
          "name": "OECD Digital",
          "url": "https://news.google.com/rss/search?q=site:oecd.org+digital+OR+AI+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "EU Tech Policy",
          "url": 'https://news.google.com/rss/search?q=("EU+tech+policy"+OR+"European+digital"+OR+Bruegel+tech)+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Chatham House Tech",
          "url": "https://news.google.com/rss/search?q=site:chathamhouse.org+technology+OR+AI+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "ISEAS (Singapore)",
          "url": "https://news.google.com/rss/search?q=site:iseas.edu.sg+technology+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "ORF Tech (India)",
          "url": 'https://news.google.com/rss/search?q=(India+tech+policy+OR+ORF+technology+OR+"Observer+Research+Foundation"+tech)+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "RIETI (Japan)",
          "url": "https://news.google.com/rss/search?q=site:rieti.go.jp+technology+when:30d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Asia Pacific Tech",
          "url": 'https://news.google.com/rss/search?q=("Asia+Pacific"+tech+policy+OR+"Lowy+Institute"+technology)+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "China Tech Analysis",
          "url": 'https://news.google.com/rss/search?q=("China+tech+strategy"+OR+"Chinese+AI"+OR+"China+semiconductor")+analysis+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "DigiChina",
          "url": "https://news.google.com/rss/search?q=DigiChina+Stanford+China+technology+when:7d&hl=en&gl=US&ceid=US:en"
        }
      ],
      "finance": [
        {
          "name": "CNBC Tech",
          "url": "https://www.cnbc.com/id/19854910/device/rss/rss.html"
        },
        {
          "name": "MarketWatch Tech",
          "url": "https://news.google.com/rss/search?q=site:marketwatch.com+technology+markets+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Yahoo Finance",
          "url": "https://news.google.com/rss/search?q=site%3Afinance.yahoo.com%2Fmarkets%2Farticle%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Seeking Alpha Tech",
          "url": "https://seekingalpha.com/market_currents.xml"
        }
      ],
      "hardware": [
        {
          "name": "Tom's Hardware",
          "url": "https://www.tomshardware.com/feeds.xml"
        },
        {
          "name": "SemiAnalysis",
          "url": "https://news.google.com/rss/search?q=site:semianalysis.com+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Semiconductor News",
          "url": "https://news.google.com/rss/search?q=semiconductor%20OR%20chip%20OR%20TSMC%20OR%20NVIDIA%20OR%20Intel%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "cloud": [
        {
          "name": "InfoQ",
          "url": "https://feed.infoq.com/"
        },
        {
          "name": "The New Stack",
          "url": "https://thenewstack.io/feed/"
        },
        {
          "name": "DevOps.com",
          "url": "https://devops.com/feed.xml"
        },
        {
          "name": "Africa Digital Infrastructure",
          "url": "https://news.google.com/rss/search?q=(%22data+centre%22+OR+%22data+center%22+OR+%22subsea+cable%22+OR+%22internet+exchange%22)+(Africa+OR+Nigeria+OR+Kenya+OR+%22South+Africa%22+OR+Egypt)+when:7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "dev": [
        {
          "name": "Dev.to",
          "url": "https://dev.to/feed"
        },
        {
          "name": "Lobsters",
          "url": "https://lobste.rs/rss"
        },
        {
          "name": "Changelog",
          "url": "https://changelog.com/feed"
        },
        {
          "name": "Show HN",
          "url": "https://hnrss.org/show"
        }
      ],
      "layoffs": [
        {
          "name": "Layoffs.fyi",
          "url": "https://news.google.com/rss/search?q=tech+layoffs+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "TechCrunch Layoffs",
          "url": "https://techcrunch.com/tag/layoffs/feed/"
        }
      ],
      "unicorns": [
        {
          "name": "Unicorn News",
          "url": "https://news.google.com/rss/search?q=(%22unicorn%20startup%22%20OR%20%22unicorn%20valuation%22%20OR%20%22%241%20billion%20valuation%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CB Insights Unicorn",
          "url": "https://news.google.com/rss/search?q=site:cbinsights.com+unicorn+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Decacorn News",
          "url": 'https://news.google.com/rss/search?q=("decacorn"+OR+"$10+billion+valuation"+OR+"$10B+valuation")+startup+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "New Unicorns",
          "url": 'https://news.google.com/rss/search?q=("becomes+unicorn"+OR+"joins+unicorn"+OR+"reaches+unicorn"+OR+"achieved+unicorn")+when:14d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "accelerators": [
        {
          "name": "YC News",
          "url": 'https://news.google.com/rss/search?q=("Y+Combinator"+OR+"YC-backed")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Techstars News",
          "url": "https://news.google.com/rss/search?q=Techstars+accelerator+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "500 Global News",
          "url": 'https://news.google.com/rss/search?q="500+Global"+OR+"500+Startups"+accelerator+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Demo Day News",
          "url": "https://news.google.com/rss/search?q=(%22demo%20day%22%20OR%20%22YC%20batch%22%20OR%20%22accelerator%20batch%22)%20startup%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Startup School",
          "url": 'https://news.google.com/rss/search?q="Startup+School"+OR+"YC+Startup+School"+when:14d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "podcasts": [
        {
          "name": "Acquired Episodes",
          "url": 'https://news.google.com/rss/search?q="Acquired+podcast"+episode+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "All-In Podcast",
          "url": "https://rss.libsyn.com/shows/254861/destinations/1928300.xml"
        },
        {
          "name": "a16z Insights",
          "url": "https://feeds.simplecast.com/JGE3yC0V"
        },
        {
          "name": "TWIST Episodes",
          "url": "https://feeds.megaphone.fm/LTANT7633840743"
        },
        {
          "name": "20VC Episodes",
          "url": "https://rss.libsyn.com/shows/61840/destinations/240976.xml"
        },
        {
          "name": "Lex Fridman Tech",
          "url": "https://lexfridman.com/feed/podcast/"
        },
        {
          "name": "Verge Shows",
          "url": "https://feeds.megaphone.fm/vergecast"
        },
        {
          "name": "Hard Fork (NYT)",
          "url": "https://feeds.simplecast.com/l2i9YnTd"
        },
        {
          "name": "Pivot Podcast",
          "url": "https://feeds.megaphone.fm/pivot"
        },
        {
          "name": "Tech Newsletters",
          "url": 'https://news.google.com/rss/search?q=("Benedict+Evans"+OR+"Pragmatic+Engineer"+OR+Stratechery)+tech+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "AI Podcasts",
          "url": 'https://news.google.com/rss/search?q=("AI+podcast"+OR+"artificial+intelligence+podcast")+episode+when:14d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "AI Interviews",
          "url": "https://news.google.com/rss/search?q=(NVIDIA+OR+OpenAI+OR+Anthropic+OR+DeepMind)+interview+OR+podcast+when:14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "How I Built This",
          "url": "https://feeds.megaphone.fm/VMP2035168248"
        },
        {
          "name": "Masters of Scale",
          "url": "https://rss.art19.com/masters-of-scale"
        }
      ]
    },
    "finance": {
      "markets": [
        {
          "name": "CNBC",
          "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html"
        },
        {
          "name": "MarketWatch",
          "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories"
        },
        {
          "name": "Yahoo Finance",
          "url": "https://news.google.com/rss/search?q=site%3Afinance.yahoo.com%2Fmarkets%2Farticle%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Seeking Alpha",
          "url": "https://seekingalpha.com/market_currents.xml"
        },
        {
          "name": "Reuters Markets",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+markets+stocks+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Bloomberg Markets",
          "url": "https://www.bloomberg.com/feeds/markets/news.rss"
        },
        {
          "name": "Investing.com News",
          "url": "https://news.google.com/rss/search?q=site:investing.com+markets+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Fox Business",
          "url": "https://moxie.foxbusiness.com/google-publisher/latest.xml"
        },
        {
          "name": "Business Insider",
          "url": "https://www.businessinsider.com/rss"
        },
        {
          "name": "GlobeNewswire",
          "url": "https://www.globenewswire.com/RssFeed/subjectcode/22/feedTitle/GlobeNewswire"
        },
        {
          "name": "Business Wire",
          "url": "https://feed.businesswire.com/rss/home/?rss=G1QFDERJXkJeGVtRWA=="
        },
        {
          "name": "PR Newswire",
          "url": "https://www.prnewswire.com/rss/news-releases-list.rss"
        }
      ],
      "forex": [
        {
          "name": "Forex News",
          "url": 'https://news.google.com/rss/search?q=("forex"%20OR%20"currency"%20OR%20"FX%20market")%20trading%20-gaming%20-"in-game"%20-MMORPG%20-MMO%20when:1d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Dollar Watch",
          "url": 'https://news.google.com/rss/search?q=("dollar+index"+OR+DXY+OR+"US+dollar"+OR+"euro+dollar")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Central Bank Rates",
          "url": 'https://news.google.com/rss/search?q=("central+bank"+OR+"interest+rate"+OR+"rate+decision"+OR+"monetary+policy")+when:2d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "bonds": [
        {
          "name": "Bond Market",
          "url": 'https://news.google.com/rss/search?q=("bond+market"+OR+"treasury+yields"+OR+"bond+yields"+OR+"fixed+income")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Treasury Watch",
          "url": 'https://news.google.com/rss/search?q=("Treasury%20yields"%20OR%20"Treasury%20yield"%20OR%20"Treasury%20auction"%20OR%20"Treasury%20notes"%20OR%20"Treasury%20bonds"%20OR%20"10-year%20yield"%20OR%20"2-year%20yield")%20when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Corporate Bonds",
          "url": 'https://news.google.com/rss/search?q=("corporate+bond"+OR+"high+yield"+OR+"investment+grade"+OR+"credit+spread")+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "commodities": [
        {
          "name": "Oil & Gas",
          "url": "https://news.google.com/rss/search?q=(oil%20price%20OR%20OPEC%20OR%20%22natural%20gas%22%20OR%20pipeline%20OR%20LNG)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Gold & Metals",
          "url": 'https://news.google.com/rss/search?q=(gold+price+OR+silver+price+OR+copper+OR+platinum+OR+"precious+metals")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Agriculture",
          "url": "https://news.google.com/rss/search?q=(wheat+OR+corn+OR+soybeans+OR+coffee+OR+sugar)+price+OR+commodity+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Commodity Trading",
          "url": 'https://news.google.com/rss/search?q=("commodity%20trading"%20OR%20"commodity%20futures"%20OR%20"commodities%20trading"%20OR%20NYMEX%20OR%20COMEX)%20when:2d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "crypto": [
        {
          "name": "CoinDesk",
          "url": "https://www.coindesk.com/arc/outboundfeeds/rss/"
        },
        {
          "name": "Cointelegraph",
          "url": "https://cointelegraph.com/rss"
        },
        {
          "name": "The Block",
          "url": "https://www.theblock.co/rss.xml"
        },
        {
          "name": "Crypto News",
          "url": 'https://news.google.com/rss/search?q=(bitcoin+OR+ethereum+OR+crypto+OR+"digital+assets")+when:1d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "DeFi News",
          "url": 'https://news.google.com/rss/search?q=(DeFi+OR+"decentralized+finance"+OR+DEX+OR+"yield+farming")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Decrypt",
          "url": "https://decrypt.co/feed"
        },
        {
          "name": "The Defiant",
          "url": "https://thedefiant.io/feed"
        },
        {
          "name": "Bitcoin Magazine",
          "url": "https://bitcoinmagazine.com/feed"
        },
        {
          "name": "DL News",
          "url": "https://news.google.com/rss/search?q=site:dlnews.com+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CryptoSlate",
          "url": "https://cryptoslate.com/feed/"
        },
        {
          "name": "Unchained",
          "url": "https://unchainedcrypto.com/feed/"
        },
        {
          "name": "Wu Blockchain",
          "url": "https://news.google.com/rss/search?q=site:wublockchain.com+when:7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Messari",
          "url": "https://news.google.com/rss/search?q=site:messari.io+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Bloomberg Crypto",
          "url": "https://www.bloomberg.com/feeds/crypto/news.rss"
        },
        {
          "name": "Chainwire",
          "url": "https://chainwire.org/feed/"
        },
        {
          "name": "Coinbase Blog",
          "url": "https://news.google.com/rss/search?q=site%3Acoinbase.com%2Fblog%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Binance Announcements",
          "url": "https://news.google.com/rss/search?q=site%3Abinance.com%2Fen%2Fsupport%2Fannouncement%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Jin10",
          "url": "https://news.google.com/rss/search?q=site%3Ajin10.com%20when%3A1d&hl=zh-CN&gl=CN&ceid=CN:zh-Hans",
          "lang": "zh",
          "digestLang": "zh"
        },
        {
          "name": "Reuters Crypto",
          "url": "https://news.google.com/rss/search?q=reuters+crypto+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "NFT News",
          "url": 'https://news.google.com/rss/search?q=(NFT+OR+"non-fungible")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Stablecoin Policy",
          "url": 'https://news.google.com/rss/search?q=(stablecoin+regulation+OR+"stablecoin+bill")+when:7d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "centralbanks": [
        {
          "name": "Federal Reserve",
          "url": "https://www.federalreserve.gov/feeds/press_all.xml"
        },
        {
          "name": "ECB Watch",
          "url": "https://www.ecb.europa.eu/rss/press.html"
        },
        {
          "name": "BoJ Watch",
          "url": "https://www.boj.or.jp/en/rss/whatsnew.xml"
        },
        {
          "name": "BoE Watch",
          "url": "https://www.bankofengland.co.uk/rss/news"
        },
        {
          "name": "PBoC Watch",
          "url": "https://news.google.com/rss/search?q=(%22People's%20Bank%20of%20China%22%20OR%20PBoC%20OR%20PBOC)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Global Central Banks",
          "url": "https://www.bis.org/doclist/cbspeeches.rss"
        }
      ],
      "economic": [
        {
          "name": "Economic Data",
          "url": 'https://news.google.com/rss/search?q=(CPI+OR+inflation+OR+GDP+OR+"jobs+report"+OR+"nonfarm+payrolls"+OR+PMI)+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Trade & Tariffs",
          "url": 'https://news.google.com/rss/search?q=(tariff+OR+"trade+war"+OR+"trade+deficit"+OR+sanctions)+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Housing Market",
          "url": 'https://news.google.com/rss/search?q=("housing+market"+OR+"home+prices"+OR+"mortgage+rates"+OR+REIT)+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "ipo": [
        {
          "name": "IPO News",
          "url": 'https://news.google.com/rss/search?q=(IPO+OR+"initial+public+offering"+OR+SPAC+OR+"direct+listing")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Earnings Reports",
          "url": 'https://news.google.com/rss/search?q=("earnings+report"+OR+"quarterly+earnings"+OR+"revenue+beat"+OR+"earnings+miss")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "M&A News",
          "url": 'https://news.google.com/rss/search?q=("merger"+OR+"acquisition"+OR+"takeover+bid"+OR+"buyout")+billion+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "derivatives": [
        {
          "name": "Options Market",
          "url": "https://news.google.com/rss/search?q=(%22options%20market%22%20OR%20%22options%20trading%22%20OR%20%22put%20call%20ratio%22%20OR%20VIX)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Futures Trading",
          "url": "https://news.google.com/rss/search?q=(%22futures%20trading%22%20OR%20%22S%26P%20500%20futures%22%20OR%20%22Nasdaq%20futures%22)%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "fintech": [
        {
          "name": "Fintech News",
          "url": 'https://news.google.com/rss/search?q=(fintech+OR+"payment+technology"+OR+"neobank"+OR+"digital+banking")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Trading Tech",
          "url": "https://news.google.com/rss/search?q=(%22algorithmic%20trading%22%20OR%20%22trading%20platform%22%20OR%20%22quantitative%20finance%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Blockchain Finance",
          "url": 'https://news.google.com/rss/search?q=("blockchain+finance"+OR+"tokenization"+OR+"digital+securities"+OR+CBDC)+when:7d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "fin-regulation": [
        {
          "name": "SEC",
          "url": "https://www.sec.gov/news/pressreleases.rss"
        },
        {
          "name": "Financial Regulation",
          "url": "https://news.google.com/rss/search?q=(SEC%20OR%20CFTC%20OR%20FINRA%20OR%20FCA)%20regulation%20OR%20enforcement%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Banking Rules",
          "url": 'https://news.google.com/rss/search?q=("Basel%20Committee"%20OR%20"Basel%20III"%20OR%20"Basel%20IV"%20OR%20"Basel%203.1"%20OR%20"Basel%20endgame"%20OR%20"capital%20requirements"%20OR%20"banking%20regulation")%20when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Crypto Regulation",
          "url": 'https://news.google.com/rss/search?q=(crypto+regulation+OR+"digital+asset"+regulation+OR+"stablecoin"+regulation)+when:7d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "institutional": [
        {
          "name": "Hedge Fund News",
          "url": 'https://news.google.com/rss/search?q=("hedge%20fund"%20OR%20"Bridgewater%20Associates"%20OR%20"Ray%20Dalio"%20OR%20"Citadel%20Securities"%20OR%20"Renaissance%20Technologies")%20when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Private Equity",
          "url": 'https://news.google.com/rss/search?q=("private%20equity"%20OR%20"Blackstone%20Inc"%20OR%20"KKR%20%26%20Co"%20OR%20"Apollo%20Global"%20OR%20"Carlyle%20Group")%20when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Sovereign Wealth",
          "url": "https://news.google.com/rss/search?q=(%22sovereign%20wealth%20fund%22%20OR%20%22pension%20fund%22%20OR%20%22institutional%20investor%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "analysis": [
        {
          "name": "Market Outlook",
          "url": "https://news.google.com/rss/search?q=(%22market%20outlook%22%20OR%20%22stock%20market%20forecast%22%20OR%20%22bull%20market%22%20OR%20%22bear%20market%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Risk & Volatility",
          "url": "https://news.google.com/rss/search?q=(VIX%20OR%20%22market%20volatility%22%20OR%20%22risk%20off%22%20OR%20%22market%20correction%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Bank Research",
          "url": 'https://news.google.com/rss/search?q=("Goldman+Sachs"+OR+"JPMorgan"+OR+"Morgan+Stanley")+forecast+OR+outlook+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "gccNews": [
        {
          "name": "Arabian Business",
          "url": "https://news.google.com/rss/search?q=site%3Aarabianbusiness.com%20(Saudi%20Arabia%20OR%20UAE%20OR%20GCC)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "The National",
          "url": "https://news.google.com/rss/search?q=site%3Athenationalnews.com%20(Abu%20Dhabi%20OR%20UAE%20OR%20Saudi)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Arab News",
          "url": "https://news.google.com/rss/search?q=site%3Aarabnews.com%20(Saudi%20Arabia%20OR%20investment%20OR%20infrastructure)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Gulf FDI",
          "url": "https://news.google.com/rss/search?q=(PIF%20OR%20%22DP%20World%22%20OR%20Mubadala%20OR%20ADNOC%20OR%20Masdar%20OR%20%22ACWA%20Power%22)%20infrastructure%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Gulf Investments",
          "url": 'https://news.google.com/rss/search?q=("Saudi+Arabia"+OR+"UAE"+OR+"Abu+Dhabi")+investment+infrastructure+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Vision 2030",
          "url": "https://news.google.com/rss/search?q=%22Vision%202030%22%20(project%20OR%20investment%20OR%20announced)%20when%3A14d&hl=en-US&gl=US&ceid=US:en"
        }
      ]
    },
    "happy": {
      "positive": [
        {
          "name": "Good News Network",
          "url": "https://www.goodnewsnetwork.org/feed/"
        },
        {
          "name": "Positive.News",
          "url": "https://news.google.com/rss/search?q=site%3Awww.positive.news%20when%3A7d&hl=en-GB&gl=GB&ceid=GB:en"
        },
        {
          "name": "Reasons to be Cheerful",
          "url": "https://reasonstobecheerful.world/feed/"
        },
        {
          "name": "Optimist Daily",
          "url": "https://www.optimistdaily.com/feed/"
        },
        {
          "name": "Upworthy",
          "url": "https://www.upworthy.com/feed/"
        },
        {
          "name": "DailyGood",
          "url": "https://www.dailygood.org/feed"
        },
        {
          "name": "Good Good Good",
          "url": "https://www.goodgoodgood.co/articles/rss.xml"
        },
        {
          "name": "GOOD Magazine",
          "url": "https://www.good.is/feed/"
        },
        {
          "name": "Sunny Skyz",
          "url": "https://www.sunnyskyz.com/rss_tebow.php"
        },
        {
          "name": "The Better India",
          "url": "https://thebetterindia.com/feed/"
        }
      ],
      "science": [
        {
          "name": "GNN Science",
          "url": "https://www.goodnewsnetwork.org/category/news/science/feed/"
        },
        {
          "name": "ScienceDaily",
          "url": "https://www.sciencedaily.com/rss/all.xml"
        },
        {
          "name": "Nature News",
          "url": "https://www.nature.com/nature.rss"
        },
        {
          "name": "Live Science",
          "url": "https://www.livescience.com/feeds.xml"
        },
        {
          "name": "New Scientist",
          "url": "https://news.google.com/rss/search?q=site:newscientist.com+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Singularity Hub",
          "url": "https://singularityhub.com/feed/"
        },
        {
          "name": "Human Progress",
          "url": "https://humanprogress.org/feed/"
        },
        {
          "name": "Greater Good (Berkeley)",
          "url": "https://greatergood.berkeley.edu/site/rss/articles"
        }
      ],
      "nature": [
        {
          "name": "GNN Animals",
          "url": "https://www.goodnewsnetwork.org/category/news/animals/feed/"
        },
        {
          "name": "GNN Earth",
          "url": "https://www.goodnewsnetwork.org/category/news/earth/feed/"
        },
        {
          "name": "Mongabay",
          "url": "https://news.mongabay.com/feed/"
        },
        {
          "name": "Conservation Optimism",
          "url": "https://conservationoptimism.org/feed/"
        }
      ],
      "inspiring": [
        {
          "name": "GNN Heroes",
          "url": "https://www.goodnewsnetwork.org/category/news/inspiring/feed/"
        },
        {
          "name": "GNN Health",
          "url": "https://www.goodnewsnetwork.org/category/news/health/feed/"
        },
        {
          "name": "GNN Heroes Spotlight",
          "url": "https://www.goodnewsnetwork.org/category/news/heroes/feed/"
        }
      ],
      "community": [
        {
          "name": "Shareable",
          "url": "https://www.shareable.net/feed/"
        },
        {
          "name": "Yes! Magazine",
          "url": "https://www.yesmagazine.org/feed"
        }
      ]
    },
    "commodity": {
      "commodity-news": [
        {
          "name": "Kitco News",
          "url": "https://news.google.com/rss/search?q=site:kitco.com+(gold+OR+silver+OR+metals)+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Mining.com",
          "url": "https://www.mining.com/feed/"
        },
        {
          "name": "Bloomberg Commodities",
          "url": "https://news.google.com/rss/search?q=site:bloomberg.com%20(intitle:commodities%20OR%20intitle:metals%20OR%20intitle:mining%20OR%20intitle:copper%20OR%20intitle:gold%20OR%20intitle:silver%20OR%20intitle:oil%20OR%20intitle:aluminum%20OR%20intitle:aluminium)%20when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Reuters Commodities",
          "url": "https://news.google.com/rss/search?q=site:reuters.com%20(intitle:commodities%20OR%20intitle:metals%20OR%20intitle:mining%20OR%20intitle:copper%20OR%20intitle:gold%20OR%20intitle:silver%20OR%20intitle:oil%20OR%20intitle:aluminum%20OR%20intitle:aluminium)%20when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "S&P Global Commodity",
          "url": "https://news.google.com/rss/search?q=site%3Aspglobal.com%20commodities%20metals%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CNBC Commodities",
          "url": "https://news.google.com/rss/search?q=site:cnbc.com%20(intitle:commodities%20OR%20intitle:metals%20OR%20intitle:mining%20OR%20intitle:copper%20OR%20intitle:gold%20OR%20intitle:silver%20OR%20intitle:oil%20OR%20intitle:aluminum%20OR%20intitle:aluminium)%20when:1d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "gold-silver": [
        {
          "name": "Kitco Gold",
          "url": "https://news.google.com/rss/search?q=site:kitco.com+gold+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Gold Price News",
          "url": "https://news.google.com/rss/search?q=(gold%20price%20OR%20%22gold%20market%22%20OR%20bullion%20OR%20LBMA)%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Silver Price News",
          "url": "https://news.google.com/rss/search?q=(silver%20price%20OR%20%22silver%20market%22%20OR%20%22silver%20futures%22)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Precious Metals",
          "url": "https://news.google.com/rss/search?q=(%22precious%20metals%22%20OR%20platinum%20OR%20palladium%20OR%20%22gold%20ETF%22%20OR%20GLD%20OR%20SLV)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "World Gold Council",
          "url": "https://news.google.com/rss/search?q=%22World%20Gold%20Council%22%20OR%20%22central%20bank%20gold%22%20OR%20%22gold%20reserves%22%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "GoldSeek",
          "url": "https://www.goldseek.com/rss.xml"
        },
        {
          "name": "SilverSeek",
          "url": "https://www.silverseek.com/rss.xml"
        },
        {
          "name": "Gold Silver Worlds",
          "url": "https://goldsilverworlds.com/feed/"
        },
        {
          "name": "FX Empire Gold",
          "url": "https://news.google.com/rss/search?q=site:fxempire.com%20(intitle:gold%20OR%20intitle:silver)%20when:1d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "energy": [
        {
          "name": "OilPrice.com",
          "url": "https://oilprice.com/rss/main"
        },
        {
          "name": "Rigzone",
          "url": "https://www.rigzone.com/news/rss/rigzone_latest.aspx"
        },
        {
          "name": "EIA Reports",
          "url": "https://www.eia.gov/rss/todayinenergy.xml"
        },
        {
          "name": "OPEC News",
          "url": "https://news.google.com/rss/search?q=(OPEC%20OR%20%22oil%20price%22%20OR%20%22crude%20oil%22%20OR%20WTI%20OR%20Brent%20OR%20%22oil%20production%22)%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Natural Gas News",
          "url": "https://news.google.com/rss/search?q=(%22natural%20gas%22%20OR%20LNG%20OR%20%22gas%20price%22%20OR%20%22Henry%20Hub%22)%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Energy Intel",
          "url": "https://news.google.com/rss/search?q=(energy%20commodities%20OR%20%22energy%20market%22%20OR%20%22energy%20prices%22)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Reuters Energy",
          "url": "https://news.google.com/rss/search?q=site%3Areuters.com%20(oil%20OR%20gas%20OR%20energy)%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "mining-news": [
        {
          "name": "Mining Journal",
          "url": "https://news.google.com/rss/search?q=site:mining-journal.com+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Northern Miner",
          "url": "https://www.northernminer.com/feed/"
        },
        {
          "name": "Mining Weekly",
          "url": "https://news.google.com/rss/search?q=site:miningweekly.com+when:2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Mining Technology",
          "url": "https://www.mining-technology.com/feed/"
        },
        {
          "name": "Australian Mining",
          "url": "https://www.australianmining.com.au/feed/"
        },
        {
          "name": "Mine Web (SNL)",
          "url": 'https://news.google.com/rss/search?q=("mining%20company"%20OR%20"mine%20production"%20OR%20"mining%20operations")%20-bitcoin%20-crypto%20-cryptocurrency%20when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Resource World",
          "url": "https://news.google.com/rss/search?q=(%22mining%20project%22%20OR%20%22mineral%20exploration%22%20OR%20%22mine%20development%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "critical-minerals": [
        {
          "name": "Benchmark Mineral",
          "url": "https://news.google.com/rss/search?q=(%22critical%20minerals%22%20OR%20%22battery%20metals%22%20OR%20lithium%20OR%20cobalt%20OR%20%22rare%20earths%22)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Lithium Market",
          "url": "https://news.google.com/rss/search?q=(lithium%20price%20OR%20%22lithium%20market%22%20OR%20%22lithium%20supply%22%20OR%20spodumene%20OR%20LCE)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Cobalt Market",
          "url": "https://news.google.com/rss/search?q=(cobalt%20price%20OR%20%22cobalt%20market%22%20OR%20%22DRC%20cobalt%22%20OR%20%22battery%20cobalt%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Rare Earths News",
          "url": 'https://news.google.com/rss/search?q=("rare+earth"+OR+"rare+earths"+OR+"REE"+OR+neodymium+OR+praseodymium)+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "EV Battery Supply",
          "url": "https://news.google.com/rss/search?q=(%22EV%20battery%22%20OR%20%22battery%20supply%20chain%22%20OR%20%22battery%20materials%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "IEA Critical Minerals",
          "url": "https://news.google.com/rss/search?q=site%3Aiea.org%20(minerals%20OR%20critical%20OR%20battery)%20when%3A14d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Uranium Market",
          "url": "https://news.google.com/rss/search?q=(uranium%20price%20OR%20%22uranium%20market%22%20OR%20U3O8%20OR%20nuclear%20fuel)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "base-metals": [
        {
          "name": "LME Metals",
          "url": "https://news.google.com/rss/search?q=(LME%20OR%20%22London%20Metal%20Exchange%22)%20copper%20OR%20aluminum%20OR%20zinc%20OR%20nickel%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Copper Market",
          "url": "https://news.google.com/rss/search?q=(copper%20price%20OR%20%22copper%20market%22%20OR%20%22copper%20supply%22%20OR%20COMEX%20copper)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Nickel News",
          "url": "https://news.google.com/rss/search?q=(nickel%20price%20OR%20%22nickel%20market%22%20OR%20%22nickel%20supply%22%20OR%20Indonesia%20nickel)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Aluminum & Zinc",
          "url": "https://news.google.com/rss/search?q=(aluminum%20price%20OR%20aluminium%20OR%20zinc%20price%20OR%20%22base%20metals%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Iron Ore Market",
          "url": "https://news.google.com/rss/search?q=(%22iron%20ore%22%20price%20OR%20%22iron%20ore%20market%22%20OR%20%22steel%20raw%20materials%22)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Metals Bulletin",
          "url": "https://news.google.com/rss/search?q=(%22metals%20market%22%20OR%20%22base%20metals%22%20OR%20SHFE%20OR%20%22Shanghai%20Futures%22)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "mining-companies": [
        {
          "name": "BHP News",
          "url": "https://news.google.com/rss/search?q=BHP%20(mining%20OR%20production%20OR%20results%20OR%20copper%20OR%20%22iron%20ore%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Rio Tinto News",
          "url": "https://news.google.com/rss/search?q=%22Rio%20Tinto%22%20(mining%20OR%20production%20OR%20results%20OR%20Pilbara)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Glencore & Vale",
          "url": "https://news.google.com/rss/search?q=(Glencore%20OR%20Vale)%20(mining%20OR%20production%20OR%20cobalt%20OR%20%22iron%20ore%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Gold Majors",
          "url": "https://news.google.com/rss/search?q=(Newmont%20OR%20Barrick%20OR%20AngloGold%20OR%20Agnico)%20(gold%20mine%20OR%20production%20OR%20results)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Freeport & Copper Miners",
          "url": "https://news.google.com/rss/search?q=(Freeport%20McMoRan%20OR%20Southern%20Copper%20OR%20Teck%20OR%20Antofagasta)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Critical Mineral Companies",
          "url": "https://news.google.com/rss/search?q=(Albemarle%20OR%20SQM%20OR%20%22MP%20Materials%22%20OR%20Lynas%20OR%20Cameco)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "supply-chain": [
        {
          "name": "Shipping & Freight",
          "url": "https://news.google.com/rss/search?q=(%22bulk%20carrier%22%20OR%20%22dry%20bulk%22%20OR%20%22commodity%20shipping%22%20OR%20%22Port%20Hedland%22%20OR%20%22Strait%20of%20Hormuz%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Trade Routes",
          "url": "https://news.google.com/rss/search?q=(%22trade%20route%22%20OR%20%22supply%20chain%22%20OR%20%22commodity%20export%22%20OR%20%22mineral%20export%22)%20when%3A3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "China Commodity Imports",
          "url": 'https://news.google.com/rss/search?q=(China+imports+copper+OR+iron+ore+OR+lithium+OR+cobalt+OR+"rare+earth")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Port & Logistics",
          "url": "https://news.google.com/rss/search?q=(%22iron%20ore%20port%22%20OR%20%22copper%20port%22%20OR%20%22commodity%20port%22%20OR%20%22mineral%20logistics%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "commodity-regulation": [
        {
          "name": "Mining Regulation",
          "url": "https://news.google.com/rss/search?q=(%22mining%20regulation%22%20OR%20%22mining%20policy%22%20OR%20%22mining%20permit%22%20OR%20%22mining%20ban%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "ESG in Mining",
          "url": 'https://news.google.com/rss/search?q=("mining+ESG"+OR+"responsible+mining"+OR+"mine+closure"+OR+"tailings")+when:7d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Trade & Tariffs",
          "url": "https://news.google.com/rss/search?q=(%22mineral%20tariff%22%20OR%20%22metals%20tariff%22%20OR%20%22critical%20mineral%20policy%22%20OR%20%22mining%20export%20ban%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Indonesia Nickel Policy",
          "url": "https://news.google.com/rss/search?q=(Indonesia%20nickel%20OR%20%22nickel%20export%22%20OR%20%22nickel%20ban%22%20OR%20%22nickel%20processing%22)%20when%3A7d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "China Mineral Policy",
          "url": 'https://news.google.com/rss/search?q=(China+"rare+earth"+OR+"mineral+export"+OR+"critical+mineral")+policy+OR+restriction+when:7d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "markets": [
        {
          "name": "Yahoo Finance Commodities",
          "url": "https://news.google.com/rss/search?q=site%3Afinance.yahoo.com%20(intitle%3A%22oil%20prices%22%20OR%20intitle%3Acrude%20OR%20intitle%3A%22gold%20price%22%20OR%20intitle%3A%22gold%20prices%22%20OR%20intitle%3Acopper%20OR%20intitle%3Acommodities%20OR%20intitle%3AOPEC)%20-intitle%3Aquote%20-intitle%3Achart%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "CNBC Markets",
          "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html"
        },
        {
          "name": "Seeking Alpha Metals",
          "url": "https://seekingalpha.com/tag/gold-and-precious-metals.xml"
        },
        {
          "name": "Commodity Futures",
          "url": "https://news.google.com/rss/search?q=(COMEX%20OR%20NYMEX%20OR%20%22commodity%20futures%22%20OR%20CME%20commodities)%20when%3A2d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "finance": [
        {
          "name": "CNBC",
          "url": "https://www.cnbc.com/id/100003114/device/rss/rss.html"
        },
        {
          "name": "MarketWatch",
          "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories"
        },
        {
          "name": "Yahoo Finance",
          "url": "https://news.google.com/rss/search?q=site%3Afinance.yahoo.com%2Fmarkets%2Farticle%20when%3A1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Financial Times",
          "url": "https://www.ft.com/rss/home"
        },
        {
          "name": "Reuters Business",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+business+markets&hl=en-US&gl=US&ceid=US:en"
        }
      ]
    },
    "energy": {
      "live-news": [
        {
          "name": "OilPrice.com",
          "url": "https://oilprice.com/rss/main"
        },
        {
          "name": "Rigzone",
          "url": "https://www.rigzone.com/news/rss/rigzone_latest.aspx"
        },
        {
          "name": "Reuters Energy",
          "url": "https://news.google.com/rss/search?q=site:reuters.com+(oil+OR+gas+OR+energy+OR+OPEC+OR+pipeline+OR+LNG)+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Bloomberg Energy",
          "url": "https://news.google.com/rss/search?q=site:bloomberg.com+(oil+OR+gas+OR+energy+OR+pipeline+OR+LNG)+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "FT Energy",
          "url": "https://www.ft.com/energy?format=rss"
        },
        {
          "name": "IEA News",
          "url": "https://news.google.com/rss/search?q=site:iea.org+(oil+OR+gas+OR+energy)+when:3d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "S&P Global Platts",
          "url": "https://news.google.com/rss/search?q=site:spglobal.com+(oil+OR+gas+OR+LNG+OR+pipeline)+when:2d&hl=en-US&gl=US&ceid=US:en"
        }
      ],
      "energy": [
        {
          "name": "OilPrice.com",
          "url": "https://oilprice.com/rss/main"
        },
        {
          "name": "Rigzone",
          "url": "https://www.rigzone.com/news/rss/rigzone_latest.aspx"
        },
        {
          "name": "EIA Reports",
          "url": "https://www.eia.gov/rss/todayinenergy.xml"
        },
        {
          "name": "OPEC & Crude",
          "url": 'https://news.google.com/rss/search?q=(OPEC+OR+"oil+price"+OR+"crude+oil"+OR+WTI+OR+Brent+OR+"oil+production"+OR+"oil+inventory")+when:1d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Natural Gas & LNG",
          "url": 'https://news.google.com/rss/search?q=("natural+gas"+OR+LNG+OR+"gas+price"+OR+"Henry+Hub"+OR+TTF+OR+JKM+OR+"LNG+cargo")+when:1d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Pipelines & Chokepoints",
          "url": 'https://news.google.com/rss/search?q=(pipeline+OR+Druzhba+OR+"Nord+Stream"+OR+TurkStream+OR+"Strait+of+Hormuz"+OR+"Bab+el-Mandeb"+OR+"Suez+Canal"+OR+"Power+of+Siberia")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Energy Crisis & Shortages",
          "url": 'https://news.google.com/rss/search?q=("fuel+shortage"+OR+"gas+shortage"+OR+"diesel+shortage"+OR+"jet+fuel+shortage"+OR+"energy+crisis"+OR+rationing+OR+"petrol+shortage")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Refinery & Disruptions",
          "url": 'https://news.google.com/rss/search?q=(refinery+OR+"refinery+outage"+OR+"force+majeure"+OR+"pipeline+sabotage"+OR+"pipeline+attack")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Energy Intel",
          "url": 'https://news.google.com/rss/search?q=(energy+commodities+OR+"energy+market"+OR+"energy+prices"+OR+"energy+security")+when:2d&hl=en-US&gl=US&ceid=US:en'
        }
      ],
      "supply-chain": [
        {
          "name": "Tanker & Shipping",
          "url": 'https://news.google.com/rss/search?q=(tanker+OR+VLCC+OR+Suezmax+OR+Aframax+OR+"oil+shipping"+OR+"LNG+carrier"+OR+"shadow+fleet")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Strategic Chokepoints",
          "url": 'https://news.google.com/rss/search?q=("Strait+of+Hormuz"+OR+"Strait+of+Malacca"+OR+"Bab+el-Mandeb"+OR+"Suez+Canal"+OR+"Panama+Canal"+OR+"Turkish+Straits"+OR+"Danish+Straits")+when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Energy Sanctions",
          "url": 'https://news.google.com/rss/search?q=("oil+sanctions"+OR+"gas+sanctions"+OR+"price+cap"+OR+"energy+embargo"+OR+"LNG+sanctions")+when:3d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Port & Terminal",
          "url": 'https://news.google.com/rss/search?q=("LNG+terminal"+OR+"crude+terminal"+OR+"oil+port"+OR+"Ras+Laffan"+OR+"Sabine+Pass"+OR+"Rotterdam+oil")+when:3d&hl=en-US&gl=US&ceid=US:en'
        }
      ]
    },
    "ondemand": {
      "nq-news": [
        {
          "name": "Reuters Nasdaq Futures",
          "url": 'https://news.google.com/rss/search?q=site:reuters.com%20(intitle:Nasdaq%20OR%20intitle:"stock%20futures")%20when:2d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Nasdaq-100 & QQQ",
          "url": 'https://news.google.com/rss/search?q=("Nasdaq-100"+OR+QQQ+OR+"Nasdaq+100")+when:1d&hl=en-US&gl=US&ceid=US:en'
        },
        {
          "name": "Federal Reserve",
          "url": "https://www.federalreserve.gov/feeds/press_all.xml"
        },
        {
          "name": "NQ Influence Basket",
          "url": "https://news.google.com/rss/search?q=(AAPL+OR+Apple+OR+MSFT+OR+Microsoft+OR+NVDA+OR+NVIDIA+OR+AMZN+OR+Amazon+OR+GOOGL+OR+Alphabet+OR+META+OR+AVGO+OR+Broadcom+OR+TSLA+OR+Tesla)+when:1d&hl=en-US&gl=US&ceid=US:en"
        },
        {
          "name": "Semiconductors",
          "url": 'https://news.google.com/rss/search?q=(semiconductor+OR+chip+OR+"AI+chip"+OR+TSMC+OR+ASML)+when:1d&hl=en-US&gl=US&ceid=US:en'
        }
      ]
    }
  },
  "intel": [
    {
      "name": "Defense One",
      "url": "https://www.defenseone.com/rss/all/",
      "type": "defense"
    },
    {
      "name": "The War Zone",
      "url": "https://www.twz.com/feed",
      "type": "defense"
    },
    {
      "name": "Defense News",
      "url": "https://www.defensenews.com/arc/outboundfeeds/rss/?outputType=xml",
      "type": "defense"
    },
    {
      "name": "Janes",
      "url": "https://news.google.com/rss/search?q=site:janes.com+when:3d&hl=en-US&gl=US&ceid=US:en",
      "type": "defense"
    },
    {
      "name": "Military Times",
      "url": "https://www.militarytimes.com/arc/outboundfeeds/rss/?outputType=xml",
      "type": "defense"
    },
    {
      "name": "Task & Purpose",
      "url": "https://taskandpurpose.com/feed/",
      "type": "defense"
    },
    {
      "name": "USNI News",
      "url": "https://news.usni.org/feed",
      "type": "defense"
    },
    {
      "name": "gCaptain",
      "url": "https://gcaptain.com/feed/",
      "type": "defense"
    },
    {
      "name": "Oryx OSINT",
      "url": "https://www.oryxspioenkop.com/feeds/posts/default?alt=rss",
      "type": "defense"
    },
    {
      "name": "Breaking Defense",
      "url": "https://breakingdefense.com/feed/",
      "type": "defense"
    },
    {
      "name": "UK MOD",
      "url": "https://www.gov.uk/government/organisations/ministry-of-defence.atom",
      "type": "defense"
    },
    {
      "name": "CSIS",
      "url": "https://news.google.com/rss/search?q=site:csis.org+when:7d&hl=en&gl=US&ceid=US:en",
      "type": "defense"
    },
    {
      "name": "Chatham House",
      "url": "https://news.google.com/rss/search?q=site:chathamhouse.org+when:7d&hl=en-US&gl=US&ceid=US:en",
      "type": "intl"
    },
    {
      "name": "ECFR",
      "url": "https://ecfr.eu/feed/",
      "type": "intl"
    },
    {
      "name": "Foreign Policy",
      "url": "https://foreignpolicy.com/feed/",
      "type": "intl"
    },
    {
      "name": "Foreign Affairs",
      "url": "https://www.foreignaffairs.com/rss.xml",
      "type": "intl"
    },
    {
      "name": "Atlantic Council",
      "url": "https://www.atlanticcouncil.org/feed/",
      "type": "intl"
    },
    {
      "name": "Middle East Institute",
      "url": "https://news.google.com/rss/search?q=site:mei.edu+when:7d&hl=en-US&gl=US&ceid=US:en",
      "type": "intl"
    },
    {
      "name": "RAND",
      "url": "https://www.rand.org/pubs/articles.xml",
      "type": "research"
    },
    {
      "name": "Brookings",
      "url": "https://news.google.com/rss/search?q=site:brookings.edu+when:7d&hl=en&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "Carnegie",
      "url": "https://news.google.com/rss/search?q=site:carnegieendowment.org+when:7d&hl=en&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "FAS",
      "url": "https://news.google.com/rss/search?q=site:fas.org+when:30d&hl=en-US&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "NTI",
      "url": "https://news.google.com/rss/search?q=site:nti.org+when:30d&hl=en-US&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "RUSI",
      "url": "https://www.rusi.org/rss/whats-new.xml",
      "type": "research"
    },
    {
      "name": "Wilson Center",
      "url": "https://news.google.com/rss/search?q=site:wilsoncenter.org+when:7d&hl=en-US&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "GMF",
      "url": "https://www.gmfus.org/rss.xml",
      "type": "research"
    },
    {
      "name": "Stimson Center",
      "url": "https://www.stimson.org/feed/",
      "type": "research"
    },
    {
      "name": "CNAS",
      "url": "https://news.google.com/rss/search?q=site:cnas.org+when:7d&hl=en-US&gl=US&ceid=US:en",
      "type": "research"
    },
    {
      "name": "Lowy Institute",
      "url": "https://www.lowyinstitute.org/the-interpreter/rss.xml",
      "type": "research"
    },
    {
      "name": "Arms Control Assn",
      "url": "https://news.google.com/rss/search?q=site%3Aarmscontrol.org%20when%3A7d&hl=en-US&gl=US&ceid=US:en",
      "type": "nuclear"
    },
    {
      "name": "Bulletin of Atomic Scientists",
      "url": "https://news.google.com/rss/search?q=site%3Athebulletin.org%20when%3A7d&hl=en-US&gl=US&ceid=US:en",
      "type": "nuclear"
    },
    {
      "name": "Bellingcat",
      "url": "https://news.google.com/rss/search?q=site:bellingcat.com+when:30d&hl=en-US&gl=US&ceid=US:en",
      "type": "osint"
    },
    {
      "name": "Krebs Security",
      "url": "https://krebsonsecurity.com/feed/",
      "type": "cyber"
    },
    {
      "name": "Ransomware.live",
      "url": "https://ransomware.live/rss.xml",
      "type": "cyber"
    },
    {
      "name": "FAO News",
      "url": "https://www.fao.org/feeds/fao-newsroom-rss",
      "type": "economic"
    },
    {
      "name": "FAO GIEWS",
      "url": "https://news.google.com/rss/search?q=site:fao.org+GIEWS+food+security+when:30d&hl=en-US&gl=US&ceid=US:en",
      "type": "economic"
    },
    {
      "name": "OCCRP",
      "url": "https://www.occrp.org/en/feed",
      "type": "investigative"
    },
    {
      "name": "DFRLab",
      "url": "https://dfrlab.org/feed/",
      "type": "investigative"
    },
    {
      "name": "Lighthouse Reports",
      "url": "https://www.lighthousereports.com/feed/",
      "type": "investigative"
    },
    {
      "name": "The Sentry",
      "url": "https://thesentry.org/feed/",
      "type": "investigative"
    },
    {
      "name": "GITOC",
      "url": "https://globalinitiative.net/feed/",
      "type": "investigative"
    },
    {
      "name": "VSquare",
      "url": "https://vsquare.org/feed/",
      "type": "investigative"
    },
    {
      "name": "Correctiv",
      "url": "https://correctiv.org/feed/",
      "type": "investigative"
    },
    {
      "name": "EU ISS",
      "url": "https://www.iss.europa.eu/rss.xml",
      "type": "intl"
    }
  ],
  "digestLayout": {
    "full": [
      "politics",
      "us",
      "europe",
      "middleeast",
      "tech",
      "ai",
      "finance",
      "commodities",
      "gov",
      "africa",
      "latam",
      "asia",
      "energy",
      "thinktanks",
      "crisis",
      "layoffs",
      "science"
    ],
    "tech": [
      "tech",
      "ai",
      "startups",
      "vcblogs",
      "regionalStartups",
      "unicorns",
      "accelerators",
      "security",
      "policy",
      "github",
      "funding",
      "cloud",
      "layoffs",
      "finance",
      "dev",
      "ipo",
      "producthunt",
      "hardware",
      "outages",
      "thinktanks",
      "podcasts"
    ],
    "finance": [
      "markets",
      "forex",
      "bonds",
      "commodities",
      "crypto",
      "centralbanks",
      "economic",
      "ipo",
      "derivatives",
      "fintech",
      "fin-regulation",
      "institutional",
      "analysis",
      "gccNews",
      "nq-news"
    ],
    "commodity": [
      "commodity-news",
      "gold-silver",
      "energy",
      "mining-news",
      "critical-minerals",
      "base-metals",
      "mining-companies",
      "supply-chain",
      "commodity-regulation",
      "markets",
      "finance"
    ],
    "happy": [
      "positive",
      "science",
      "nature",
      "inspiring",
      "community"
    ],
    "energy": [
      "live-news",
      "energy",
      "supply-chain"
    ]
  }
};

// shared/country-news-opt-ins.json
var country_news_opt_ins_default = [
  "15min.lt",
  "24.kg",
  "2424.mg",
  "24ur.com",
  "A Na\xE7\xE3o",
  "ABC News Albania",
  "ABS TV Radio Antigua & Barbuda",
  "ABS-CBN News",
  "AHORAEG Guinea Ecuatorial",
  "ANTARA News",
  "AP \u2014 Bahrain",
  "AP \u2014 Comoros",
  "AP \u2014 Denmark",
  "AP \u2014 Dominica",
  "AP \u2014 El Salvador",
  "AP \u2014 Equatorial Guinea",
  "AP \u2014 Eritrea",
  "AP \u2014 Eswatini",
  "AP \u2014 Guinea-Bissau",
  "AP \u2014 Kiribati",
  "AP \u2014 Liechtenstein",
  "AP \u2014 Marshall Islands",
  "AP \u2014 Micronesia",
  "AP \u2014 Montenegro",
  "AP \u2014 Myanmar (Burma)",
  "AP \u2014 Nauru",
  "AP \u2014 North Macedonia",
  "AP \u2014 Palau",
  "AP \u2014 Panama",
  "AP \u2014 Paraguay",
  "AP \u2014 Seychelles",
  "AP \u2014 St. Kitts & Nevis",
  "AP \u2014 St. Vincent & Grenadines",
  "AP \u2014 Suriname",
  "AP \u2014 Tonga",
  "AP \u2014 Trinidad & Tobago",
  "AP \u2014 Tuvalu",
  "AP \u2014 Vanuatu",
  "AP \u2014 Vatican City",
  "AP \u2014 Zambia",
  "Addis Fortune",
  "Addis Standard",
  "Agence Ivoirienne de Presse (AIP)",
  "Agence de Presse Senegalaise (APS)",
  "Ag\xEAncia de Not\xEDcias da Guin\xE9 (ANG)",
  "Ahram Online",
  "Akipress",
  "Aktuality.sk",
  "Al Jazeera \u2014 Micronesia",
  "Al Mada Newspaper",
  "Al Wasat",
  "Al-Ayam (\u0627\u0644\u0623\u064A\u0627\u0645)",
  "Al-Jumhuriya",
  "Al-Quds Newspaper",
  "Al-Roya",
  "Al-Sumaria",
  "Alakhbar",
  "Alg\xE9rie Presse Service",
  "Amandala",
  "Ammon News",
  "Antigua News Room",
  "Antigua Observer",
  "Antigua.news",
  "Arab Times Kuwait",
  "Asia-Plus",
  "Avesta",
  "Awate.com",
  "Awoko",
  "Azadliq Radiosu (RFE/RL - Azerbaijan)",
  "BBC Korean",
  "BBC \u2014 Angola",
  "BBC \u2014 Barbados",
  "BBC \u2014 Central African Republic",
  "BBC \u2014 Comoros",
  "BBC \u2014 C\xF4te d\u2019Ivoire",
  "BBC \u2014 El Salvador",
  "BBC \u2014 Equatorial Guinea",
  "BBC \u2014 Eswatini",
  "BBC \u2014 Kiribati",
  "BBC \u2014 Laos",
  "BBC \u2014 Liechtenstein",
  "BBC \u2014 Micronesia",
  "BBC \u2014 Nauru",
  "BBC \u2014 Tonga",
  "BBC \u2014 Tuvalu",
  "BBC \u2014 Vanuatu",
  "BBC \u2014 Vatican City",
  "Bahrain Mirror",
  "Barbados Today",
  "Belsat TV",
  "Bernama",
  "Bhutan Broadcasting Service",
  "BioBioChile",
  "BirG\xFCn",
  "Bondia",
  "Borneo Bulletin",
  "Brecha",
  "Burkina24",
  "Business Recorder",
  "CNC3",
  "CNN Chile",
  "CRTV (Cameroon Radio Television)",
  "Caixin Global",
  "CamboJA News",
  "Caribbean Broadcasting Corporation (CBC)",
  "Carta de Mo\xE7ambique",
  "Catholic Radio Network",
  "Channel 5 Belize",
  "Chronicles of Turkmenistan",
  "Ciperchile",
  "Citizen TV",
  "CivilNet",
  "Club of Mozambique",
  "Confidencial",
  "CongoPage",
  "Connection Ivoirienne",
  "Corbeau News Centrafrique",
  "Criterio.hn",
  "Cumhuriyet",
  "Cyprus Mail",
  "Cyprus News Agency",
  "DBS TV St Lucia",
  "DELFI Lithuania",
  "Dagsavisen",
  "Daily Maverick",
  "Daily Mirror Sri Lanka",
  "Daily NK",
  "Daily News",
  "Daily News Egypt",
  "Danas",
  "De Standaard",
  "De Ware Tijd",
  "De West",
  "Delfi Latvia",
  "Delo",
  "Demerara Waves Online News",
  "Denn\xEDk N",
  "Der Standard",
  "Dhauru",
  "Diari d'Andorra",
  "Diario Co Latino",
  "Diario Libre",
  "Diario de Cuba",
  "Die Presse",
  "Diena",
  "Divergentes",
  "Doha News",
  "Dominica News Online",
  "EMTV Online",
  "EVN Report",
  "EconomyNext",
  "El Comercio",
  "El Comercio Peru",
  "El Deber",
  "El D\xEDa",
  "El Espectador",
  "El Faro",
  "El Khabar",
  "El Pa\xEDs Uruguay",
  "El Peri\xF2dic d'Andorra",
  "El Pitazo",
  "Emonews",
  "Entekhab.ir",
  "Etilaat Roz",
  "Euroradio",
  "Evrensel",
  "Expreso",
  "Express Tribune",
  "Expresso",
  "Expresso das Ilhas",
  "Eye Radio",
  "Eyewitness News",
  "FBC News",
  "Falter",
  "Fiji Sun",
  "Fiji Times",
  "Foroyaa",
  "Franceinfo",
  "FrontPage Africa",
  "GMA News",
  "Gabon Actu",
  "Gabonews",
  "Gabonreview",
  "Garowe Online",
  "Gazeta.uz",
  "Ghana Business News",
  "Giornale.sm",
  "GoGo Mongolia",
  "Goobjoog News",
  "Graphic Online",
  "Grenada Broadcasting Network (GBN)",
  "GroundUp",
  "Guardian \u2014 Angola",
  "Guardian \u2014 Barbados",
  "Guardian \u2014 Bolivia",
  "Guardian \u2014 Kiribati",
  "Guardian \u2014 Laos",
  "Guardian \u2014 Liechtenstein",
  "Guardian \u2014 Marshall Islands",
  "Guardian \u2014 Micronesia",
  "Guardian \u2014 Nauru",
  "Guardian \u2014 Palau",
  "Guardian \u2014 Paraguay",
  "Guardian \u2014 Tuvalu",
  "Guinee7.com",
  "Guineematin.com",
  "Guin\xE9enews.org",
  "Gulf Daily News",
  "Gulf Times",
  "Habari Za Comores",
  "Hankyoreh",
  "Helsingin Sanomat",
  "Hespress",
  "Hetq",
  "Hospod\xE1\u0159sk\xE9 noviny",
  "Hoy",
  "Hufvudstadsbladet",
  "IDL-Reporteros",
  "ITV Tanzania",
  "Iceland Review",
  "IciLome",
  "Il Post",
  "Informburo.kz",
  "Inforpress",
  "Inkyfada",
  "Insajder",
  "Ir",
  "Irish Independent",
  "Island Sun",
  "Islands Business",
  "Iwacu",
  "Jamaica Information Service (JIS)",
  "Jamaica Observer",
  "Japan Wire by Kyodo News",
  "Jordan News",
  "Jornal Tropical",
  "Journal de Brazza",
  "Journal du Mali",
  "Jyllands-Posten",
  "KRIK",
  "KT Press",
  "Kaieteur News",
  "Kallxo",
  "Khaleej Times",
  "Khaosod English",
  "Kiripost",
  "Klix.ba",
  "Kloop.kg",
  "Koha",
  "Kompas",
  "Korea Times",
  "Kosovo 2.0",
  "Kuensel",
  "Kun.uz",
  "Kuwait News Agency",
  "Kuwait Times",
  "L'Express Mauritius",
  "L'Express de Madagascar",
  "L'Union",
  "La Diaria",
  "La Hora",
  "La Naci\xF3n",
  "La Naci\xF3n Argentina",
  "La Naci\xF3n Paraguay",
  "La Nation",
  "La Nouvelle Tribune",
  "La Prensa",
  "La Prensa Honduras",
  "La Prensa Nicaragua",
  "La Presse de Tunisie",
  "La Rep\xFAblica Colombia",
  "La Rep\xFAblica Peru",
  "La Tercera",
  "La Voix de Djibouti",
  "Laotian Times",
  "Le Calame",
  "Le Desk",
  "Le D\xE9fi Media Group",
  "Le Jour",
  "Le Mauricien",
  "Le Nouvelliste",
  "Le Pays Tchad",
  "Le Potentiel",
  "Le Quotidien Luxembourg",
  "Le Sahel",
  "Le Soir",
  "Le Soleil",
  "Le Temps",
  "Les D\xE9p\xEAches de Brazzaville",
  "Lesotho Times",
  "Liberian Observer",
  "Libertas.sm",
  "Lib\xE9ration",
  "Liechtensteiner Vaterland",
  "Linfodrome",
  "Los Tiempos",
  "Love FM",
  "Lusaka Times",
  "Luxemburger Wort",
  "Madagascar-Tribune.com",
  "Mail & Guardian",
  "Makfax",
  "Malagen",
  "Malawi Nyasa Times",
  "Malawi24",
  "Malay Mail",
  "Malaysiakini",
  "Maldives Independent",
  "MaltaToday",
  "Matangi Tonga",
  "Matichon",
  "Matin Libre",
  "Mediapool.bg",
  "MercoPress",
  "Meta.mk",
  "Meydan TV",
  "Midi Madagasikara",
  "Mmegi",
  "Moldova 1",
  "Monaco Life",
  "Monaco Tribune",
  "Monaco-Matin",
  "Montsame",
  "Morocco World News",
  "Mosaique FM",
  "Mothership",
  "Muscat Daily",
  "Myanmar Now",
  "N1 Bosna i Hercegovina",
  "N1 Info",
  "N1 Slovenia",
  "NBC Radio",
  "NHK (\u65E5\u672C\u653E\u9001\u5354\u4F1A)",
  "NK News",
  "NOW Grenada",
  "Namibia Economist",
  "Nasha Niva",
  "Nawaat",
  "Nepali Times",
  "Netgazeti",
  "Neue Z\xFCrcher Zeitung",
  "New Era",
  "New Zealand Herald",
  "News Diggers!",
  "News First Sri Lanka",
  "News Room Guyana",
  "News.MN",
  "NewsDay Zimbabwe",
  "Newsbook Malta",
  "Newsroom",
  "Nicaragua Investiga",
  "Not\xEDcias do Norte",
  "Novi list",
  "O Democrata",
  "O Pa\xEDs",
  "ORF.at",
  "ORTB Benin",
  "Observador",
  "Online Khabar",
  "Oslobo\u0111enje",
  "Palestine News Network",
  "Papua New Guinea Post-Courier",
  "Phileleftheros",
  "Philippine Daily Inquirer",
  "Phnom Penh Post",
  "Plaza P\xFAblica",
  "Podrobno.uz",
  "Politis",
  "Postimees",
  "Prachatai",
  "Prensa Comunitaria",
  "PressAfrik",
  "Proceso Digital",
  "Prothom Alo",
  "Public Eye",
  "P\xE1gina/12",
  "RNZ",
  "RPP Noticias",
  "RTBF Info",
  "RTD Djibouti",
  "RTL Luxembourg",
  "RTL Nieuws",
  "RTP Not\xEDcias",
  "RTV Slovenija",
  "RTVE Noticias",
  "RT\xC9 News",
  "Radio Azatlyk",
  "Radio Azattyk",
  "Radio Azattyq",
  "Radio Ergo",
  "Radio Jamaica News",
  "Radio Ozodi",
  "Radio Prague International",
  "Recorder",
  "Reforma",
  "Reporter.al",
  "Reuters \u2014 Algeria",
  "Reuters \u2014 Andorra",
  "Reuters \u2014 Angola",
  "Reuters \u2014 Bahrain",
  "Reuters \u2014 Benin",
  "Reuters \u2014 Bhutan",
  "Reuters \u2014 Bolivia",
  "Reuters \u2014 Botswana",
  "Reuters \u2014 Brunei",
  "Reuters \u2014 Bulgaria",
  "Reuters \u2014 Burkina Faso",
  "Reuters \u2014 Burundi",
  "Reuters \u2014 Cameroon",
  "Reuters \u2014 Central African Republic",
  "Reuters \u2014 Chad",
  "Reuters \u2014 Comoros",
  "Reuters \u2014 Congo - Brazzaville",
  "Reuters \u2014 Congo - Kinshasa",
  "Reuters \u2014 Costa Rica",
  "Reuters \u2014 Cuba",
  "Reuters \u2014 Denmark",
  "Reuters \u2014 Djibouti",
  "Reuters \u2014 Dominica",
  "Reuters \u2014 Dominican Republic",
  "Reuters \u2014 Equatorial Guinea",
  "Reuters \u2014 Eritrea",
  "Reuters \u2014 Estonia",
  "Reuters \u2014 Grenada",
  "Reuters \u2014 Guatemala",
  "Reuters \u2014 Guinea",
  "Reuters \u2014 Guinea-Bissau",
  "Reuters \u2014 Guyana",
  "Reuters \u2014 Honduras",
  "Reuters \u2014 Iceland",
  "Reuters \u2014 Jordan",
  "Reuters \u2014 Kiribati",
  "Reuters \u2014 Kuwait",
  "Reuters \u2014 Laos",
  "Reuters \u2014 Lesotho",
  "Reuters \u2014 Liberia",
  "Reuters \u2014 Libya",
  "Reuters \u2014 Maldives",
  "Reuters \u2014 Mali",
  "Reuters \u2014 Marshall Islands",
  "Reuters \u2014 Mauritania",
  "Reuters \u2014 Mauritius",
  "Reuters \u2014 Mexico",
  "Reuters \u2014 Monaco",
  "Reuters \u2014 Montenegro",
  "Reuters \u2014 Myanmar (Burma)",
  "Reuters \u2014 Namibia",
  "Reuters \u2014 Nauru",
  "Reuters \u2014 North Korea",
  "Reuters \u2014 Palau",
  "Reuters \u2014 Palestinian Territories",
  "Reuters \u2014 Panama",
  "Reuters \u2014 Papua New Guinea",
  "Reuters \u2014 Paraguay",
  "Reuters \u2014 Portugal",
  "Reuters \u2014 Rwanda",
  "Reuters \u2014 Samoa",
  "Reuters \u2014 Saudi Arabia",
  "Reuters \u2014 Seychelles",
  "Reuters \u2014 Sierra Leone",
  "Reuters \u2014 St. Kitts & Nevis",
  "Reuters \u2014 Sudan",
  "Reuters \u2014 Timor-Leste",
  "Reuters \u2014 Togo",
  "Reuters \u2014 Tonga",
  "Reuters \u2014 Tuvalu",
  "Reuters \u2014 United Arab Emirates",
  "Reuters \u2014 Vatican City",
  "Reuters \u2014 Yemen",
  "Reuters \u2014 Zambia",
  "Reuters \u2014 Zimbabwe",
  "Rukhshana Media",
  "R\xDAV (R\xEDkis\xFAtvarpi\xF0)",
  "R\xE1dio Nacional de Angola (RNA)",
  "R\xE1dio Somos Todos Primos (RSTP)",
  "SBS News",
  "SIBC",
  "SOS M\xE9dias Burundi",
  "STP-Press",
  "Sahara Medias",
  "Sahelien.com",
  "Samoa Global News",
  "Samoa Observer",
  "San Marino Fixing",
  "San Marino RTV",
  "Saudi Gazette",
  "Schweizer Radio und Fernsehen (SRF)",
  "Scroll.in",
  "Setit",
  "Setopati",
  "Seychelles Broadcasting Corporation",
  "Seychelles Nation",
  "Shafaq News",
  "Shargh Daily",
  "Sixth Tone",
  "Sme",
  "Solomon Star",
  "Solomon Times",
  "St Lucia Times",
  "St Vincent Times",
  "Straits Times",
  "Studio Kalangou",
  "Studio Yafa",
  "Stuff NZ",
  "Sudan Tribune",
  "Sudan War Monitor",
  "Sudans Post",
  "Sun Online",
  "Suriname Herald",
  "Sveriges Radio",
  "Swaziland News",
  "Sydney Morning Herald",
  "TA3",
  "TSA Alg\xE9rie (Tout Sur l'Alg\xE9rie)",
  "TV 2",
  "TV8",
  "TVN Noticias",
  "Taarifa Rwanda",
  "Tages-Anzeiger",
  "Tal Cual",
  "Talamua Online News",
  "Tatoli",
  "TelQuel",
  "Telenoticias (Teletica)",
  "Tempo Indonesia",
  "Thanh Ni\xEAn",
  "The Bhutanese",
  "The Botswana Gazette",
  "The Bruneian",
  "The Calabash Newspaper",
  "The Cambodia Daily",
  "The Chanzo",
  "The Citizen Tanzania",
  "The Dili Weekly",
  "The Financial Gazette",
  "The Gleaner",
  "The Haitian Times",
  "The Independent (Uganda)",
  "The Insider",
  "The Irish Times",
  "The Island",
  "The Jordan Times",
  "The Kathmandu Post",
  "The Korea Herald",
  "The Libya Observer",
  "The Marshall Islands Journal",
  "The Monitor Uganda",
  "The Namibian",
  "The Nassau Guardian",
  "The Nation Malawi",
  "The National PNG",
  "The New Dawn Liberia",
  "The New Times Rwanda",
  "The Observer",
  "The Online Citizen",
  "The Peninsula Qatar",
  "The Point",
  "The Public Source",
  "The Reporter",
  "The Reporter Lesotho",
  "The Reykjav\xEDk Grapevine",
  "The San Pedro Sun",
  "The Scoop",
  "The Shift News",
  "The Sierra Leone Telegraph",
  "The Sofia Globe",
  "The St Lucia Star",
  "The St. Kitts-Nevis Observer",
  "The Standard",
  "The Standard Kenya",
  "The Star Kenya",
  "The Syrian Observer",
  "The Tashkent Times",
  "The Tico Times",
  "The Times Group Malawi",
  "The Tribune",
  "The UB Post",
  "The Voice",
  "The Voice of Saint Lucia",
  "The Zimbabwe Independent",
  "TheJournal.ie",
  "Times of Eswatini",
  "Times of Malta",
  "Times of Oman",
  "Timor Post",
  "Tirana Times",
  "Togotopnews",
  "Togo\u2011Presse",
  "Trinidad Express",
  "Trinidad Guardian",
  "Turan",
  "Turkmen.news",
  "Turun Sanomat",
  "T\xE9la N\xF3n",
  "Uganda Radio Network (URN)",
  "VBTC Vanuatu",
  "VRT NWS",
  "Vanuatu Daily Post",
  "Vatican News English",
  "Verslo \u017Einios",
  "Vietnam News",
  "Vijesti",
  "Vlast.kz",
  "WEE FM Radio Grenada",
  "WINNFM 98.9",
  "Woxx",
  "Yaga Burundi",
  "Your.tj",
  "ZNS Bahamas",
  "Zitamar News",
  "bdnews24",
  "de Volkskrant",
  "elDiario.es",
  "iWitness News",
  "\xC4rip\xE4ev",
  "\u010CT24"
];

// shared/publisher-direct-opt-ins.json
var publisher_direct_opt_ins_default = [
  "ProPublica",
  "The Atlantic",
  "NPR World",
  "BBC News",
  "Guardian UK",
  "Channel 4 News",
  "g1",
  "g1 Mundo",
  "Folha Mundo",
  "Estad\xE3o Pol\xEDtica",
  "Estad\xE3o Internacional",
  "BBC News Brasil",
  "Nexo Jornal",
  "DW Brasil",
  "RFI Brasil",
  "Le Monde \xE0 la une",
  "Le Monde International",
  "Le Figaro",
  "L'Express",
  "Le Nouvel Obs",
  "Courrier international",
  "France 24 Fran\xE7ais",
  "RFI",
  "TV5Monde Info"
];

// src/config/news-catalog.meta.generated.ts
var BROWSER_NEWS_CATALOG_META = { "version": 3, "editions": { "full": { "politics": ["BBC World", "Guardian World", "AP News", "Reuters World", "CNN World", "Trump - Truth Social", "New York Times World", "Washington Post World", "The Economist", "The Independent", "NPR World"], "us": ["Reuters US", "NPR News", "PBS NewsHour", "ABC News", "CBS News", "NBC News", "Wall Street Journal", "Politico", "The Hill", "Axios", "Fox News", "CBC News", "Globe and Mail", "Global News", "Toronto Star", "National Post", "Financial Post", "iPolitics", "The Narwhal", "The Tyee", ["Radio-Canada", "fr", "fr"], ["La Presse", "fr", "fr"], ["Le Devoir", "fr", "fr"], ["TVA Nouvelles", "fr", "fr"], "Vancouver Sun", "Calgary Herald", "Winnipeg Free Press", "Ottawa Citizen", "Edmonton Journal", "Maclean's", "The Province", "CTV News", "CP24", "Montreal Gazette", "ProPublica", "The Atlantic"], "europe": [["France 24", "", "", 0, ["en", "fr", "es", "ar"]], ["EuroNews", "", "", 0, ["en", "fr", "de", "it", "es", "pt", "ru", "el"]], ["Le Monde", "", "", 0, ["en", "fr"]], ["DW News", "", "", 0, ["en", "de", "es"]], "Telegraph", "Interfax EN", ["El Pa\xEDs", "es", "es"], ["El Mundo", "es", "es"], ["BBC Mundo", "es", "es"], ["Tagesschau", "de", "de"], ["Bild", "de", "de"], ["Der Spiegel", "de", "de"], ["Die Zeit", "de", "de"], ["Handelsblatt", "de", "de"], ["Welt", "de", "de"], ["ANSA", "it", "it"], ["Corriere della Sera", "it", "it"], ["Repubblica", "it", "it"], ["NOS Nieuws", "nl", "nl"], ["NRC", "nl", "nl"], ["De Telegraaf", "nl", "nl"], ["SVT Nyheter", "sv", "sv"], ["Dagens Nyheter", "sv", "sv"], ["Svenska Dagbladet", "sv", "sv"], "Yle News", "NRK", "Aftenposten", "DR Nyheder", "Arctic Today", ["BBC Turkce", "tr", "tr"], ["DW Turkish", "tr", "tr"], ["Hurriyet", "tr", "", 1], "Daily Sabah", ["TVN24", "", "", 0, ["en", "pl"]], ["Polsat News", "pl", "", 1], ["Rzeczpospolita", "", "", 0, ["en", "pl"]], ["PAP", "pl", "pl"], ["Gazeta Wyborcza", "pl", "pl"], ["Polityka", "pl", "pl"], ["Onet", "pl", "pl"], ["OKO.press", "pl", "pl"], ["TVP Info", "pl", "pl"], ["Telex", "hu", "hu"], ["Index.hu", "hu", "hu"], ["HVG", "hu", "hu"], ["444.hu", "hu", "hu"], ["24.hu", "hu", "hu"], ["H\xEDrad\xF3", "hu", "hu"], ["Portfolio.hu", "hu", "hu"], ["ATV", "hu", "hu"], ["Seznam Zpr\xE1vy", "cs", "cs"], ["N1 Croatia", "hr", "hr"], ["Index.hr", "hr", "hr"], ["Jutarnji list", "hr", "hr"], "Balkan Insight", ["Digi24", "ro", "ro"], ["HotNews", "ro", "ro"], ["G4Media", "ro", "ro"], ["Dnevnik", "bg", "bg"], ["Kathimerini", "el", "", 1], ["Naftemporiki", "el", "el"], ["in.gr", "el", "el"], ["iefimerida", "el", "el"], ["Proto Thema", "el", "el"], ["ERT", "el", "el"], ["AMNA", "el", "el"], ["Ta Nea", "el", "el"], ["Liberal GR", "el", "el"], ["CNN Greece", "el", "el"], "ERR News", "LRT English", "LSM English", ["BBC Russian", "ru", "ru"], ["Interfax RU", "ru", "ru"], ["Meduza", "", "", 0, ["en", "ru"]], ["Novaya Gazeta Europe", "ru", "ru"], "TASS", "RT", "RT Russia", "Kyiv Independent", ["Ukrinform", "", "", 0, ["en", "uk"]], ["Suspilne", "", "", 0, ["en", "uk"]], "Ukrainska Pravda EN", "NV EN", "Hromadske EN", ["Ukrainska Pravda", "uk", "uk"], ["Hromadske", "uk", "uk"], ["Bihus.Info", "uk", "uk"], ["Slidstvo.Info", "uk", "uk"], ["ZN.UA", "uk", "uk"], ["UNIAN", "uk", "uk"], ["BBC Ukrainian", "uk", "uk"], "Moscow Times", "Civil.ge", "OC Media", "JAMnews", "Azertag", "Armenpress", "Zerkalo", ["NewsMaker", "ru", "ru"], ["Ziarul de Gard\u0103", "ro", "ro"], "Sky News", "BBC UK", "BBC Northern Ireland", ["Deutschlandfunk", "de", "", 2], ["ZDFheute", "de", "", 2], ["15min.lt", "lt", "", 2], ["24.kg", "ru", "", 2], ["24ur.com", "sl", "", 2], ["AP \u2014 Denmark", "en", "", 2], ["AP \u2014 Liechtenstein", "en", "", 2], ["AP \u2014 Montenegro", "en", "", 2], ["AP \u2014 North Macedonia", "en", "", 2], ["AP \u2014 Vatican City", "en", "", 2], ["ABC News Albania", "sq", "", 2], ["Akipress", "en", "", 2], ["Aktuality.sk", "sk", "", 2], ["Asia-Plus", "ru", "", 2], ["Avesta", "ru", "", 2], ["Azadliq Radiosu (RFE/RL - Azerbaijan)", "az", "", 2], ["BBC \u2014 Liechtenstein", "en", "", 2], ["BBC \u2014 Vatican City", "en", "", 2], ["Belsat TV", "be", "", 2], ["Bondia", "ca", "", 2], ["Chronicles of Turkmenistan", "ru", "", 2], ["CivilNet", "hy", "", 2], ["Cyprus Mail", "en", "", 2], ["Cyprus News Agency", "en", "", 2], ["DELFI Lithuania", "lt", "", 2], ["Dagsavisen", "no", "", 2], ["Danas", "sr", "", 2], ["De Standaard", "nl", "", 2], ["Delfi Latvia", "lv", "", 2], ["Delo", "sl", "", 2], ["Denn\xEDk N", "sk", "", 2], ["Der Standard", "de", "", 2], ["Diari d'Andorra", "ca", "", 2], ["Die Presse", "de", "", 2], ["Diena", "lv", "", 2], ["EVN Report", "en", "", 2], ["El Peri\xF2dic d'Andorra", "ca", "", 2], ["Euroradio", "be", "", 2], ["Expresso", "pt", "", 2], ["Falter", "de", "", 2], ["Franceinfo", "fr", "", 2], ["Gazeta.uz", "uz", "", 2], ["Giornale.sm", "it", "", 2], ["Guardian \u2014 Liechtenstein", "en", "", 2], ["Helsingin Sanomat", "fi", "", 2], ["Hetq", "hy", "", 2], ["Hospod\xE1\u0159sk\xE9 noviny", "cs", "", 2], ["Hufvudstadsbladet", "sv", "", 2], ["Iceland Review", "en", "", 2], ["Il Post", "it", "", 2], ["Informburo.kz", "ru", "", 2], ["Insajder", "sr", "", 2], ["Ir", "lv", "", 2], ["Irish Independent", "en", "", 2], ["Jyllands-Posten", "da", "", 2], ["KRIK", "sr", "", 2], ["Kallxo", "sq", "", 2], ["Klix.ba", "bs", "", 2], ["Kloop.kg", "ru", "", 2], ["Koha", "sq", "", 2], ["Kosovo 2.0", "sq", "", 2], ["Kun.uz", "uz", "", 2], ["Le Soir", "fr", "", 2], ["Le Temps", "fr", "", 2], ["Libertas.sm", "it", "", 2], ["Lib\xE9ration", "fr", "", 2], ["Liechtensteiner Vaterland", "de", "", 2], ["Luxemburger Wort", "de", "", 2], ["Makfax", "mk", "", 2], ["Mediapool.bg", "bg", "", 2], ["Meta.mk", "mk", "", 2], ["Meydan TV", "az", "", 2], ["Moldova 1", "ro", "", 2], ["Monaco Life", "en", "", 2], ["Monaco Tribune", "fr", "", 2], ["Monaco-Matin", "fr", "", 2], ["N1 Bosna i Hercegovina", "bs", "", 2], ["N1 Info", "sr", "", 2], ["Nasha Niva", "be", "", 2], ["Netgazeti", "ka", "", 2], ["Neue Z\xFCrcher Zeitung", "de", "", 2], ["Novi list", "hr", "", 2], ["ORF.at", "de", "", 2], ["Observador", "pt", "", 2], ["Oslobo\u0111enje", "bs", "", 2], ["Phileleftheros", "el", "", 2], ["Podrobno.uz", "ru", "", 2], ["Politis", "el", "", 2], ["Postimees", "et", "", 2], ["RTBF Info", "fr", "", 2], ["RTL Luxembourg", "de", "", 2], ["RTL Nieuws", "nl", "", 2], ["RTP Not\xEDcias", "pt", "", 2], ["RTV Slovenija", "sl", "", 2], ["RTVE Noticias", "es", "", 2], ["RT\xC9 News", "en", "", 2], ["Radio Azatlyk", "tk", "", 2], ["Radio Azattyk", "ky", "", 2], ["Radio Azattyq", "kk", "", 2], ["Radio Ozodi", "tg", "", 2], ["Radio Prague International", "en", "", 2], ["Recorder", "ro", "", 2], ["Reporter.al", "sq", "", 2], ["Reuters \u2014 Andorra", "en", "", 2], ["Reuters \u2014 Bulgaria", "en", "", 2], ["Reuters \u2014 Denmark", "en", "", 2], ["Reuters \u2014 Estonia", "en", "", 2], ["Reuters \u2014 Iceland", "en", "", 2], ["Reuters \u2014 Monaco", "en", "", 2], ["Reuters \u2014 Montenegro", "en", "", 2], ["Reuters \u2014 Portugal", "en", "", 2], ["Reuters \u2014 Vatican City", "en", "", 2], ["R\xDAV (R\xEDkis\xFAtvarpi\xF0)", "is", "", 2], ["San Marino Fixing", "it", "", 2], ["San Marino RTV", "it", "", 2], ["Schweizer Radio und Fernsehen (SRF)", "de", "", 2], ["Sme", "sk", "", 2], ["Sveriges Radio", "sv", "", 2], ["TA3", "sk", "", 2], ["TV 2", "no", "", 2], ["TV8", "ro", "", 2], ["Tages-Anzeiger", "de", "", 2], ["The Insider", "ru", "", 2], ["The Irish Times", "en", "", 2], ["The Reykjav\xEDk Grapevine", "en", "", 2], ["The Sofia Globe", "en", "", 2], ["The Tashkent Times", "en", "", 2], ["TheJournal.ie", "en", "", 2], ["Tirana Times", "en", "", 2], ["Turan", "az", "", 2], ["Turkmen.news", "ru", "", 2], ["Turun Sanomat", "fi", "", 2], ["VRT NWS", "nl", "", 2], ["Vatican News English", "en", "", 2], ["Verslo \u017Einios", "lt", "", 2], ["Vijesti", "cnr", "", 2], ["Vlast.kz", "ru", "", 2], ["Woxx", "de", "", 2], ["Your.tj", "ru", "", 2], ["de Volkskrant", "nl", "", 2], ["elDiario.es", "es", "", 2], ["\xC4rip\xE4ev", "et", "", 2], ["\u010CT24", "cs", "", 2], ["Le Quotidien Luxembourg", "fr", "", 2], ["N1 Slovenia", "sl", "", 2], "BBC News", "Guardian UK", "Channel 4 News", ["Le Monde \xE0 la une", "fr", "", 2], ["Le Monde International", "fr", "", 2], ["Le Figaro", "fr", "", 2], ["L'Express", "fr", "", 2], ["Le Nouvel Obs", "fr", "", 2], ["Courrier international", "fr", "", 2], ["France 24 Fran\xE7ais", "fr", "", 2], ["RFI", "fr", "", 2], ["TV5Monde Info", "fr", "", 2], ["CERT-FR", "fr", "fr"], "EU Civil Protection", ["ICI (France Bleu)", "fr", "fr"], ["Ouest-France", "fr", "fr"], ["Sud Ouest", "fr", "fr"], ["La D\xE9p\xEAche du Midi", "fr", "fr"], ["Le Progr\xE8s", "fr", "fr"], ["Derni\xE8res Nouvelles d'Alsace", "fr", "fr"], ["Nice-Matin", "fr", "fr"], ["BFMTV Police-Justice", "fr", "fr"]], "middleeast": ["BBC Middle East", ["Al Jazeera", "", "", 0, ["en", "ar"]], ["Al Arabiya", "", "", 0, ["en", "ar"]], "Guardian ME", ["BBC Persian", "", "fa"], "Iran International", "Fars News", "IRNA", "Mehr News", "Haaretz", "Jerusalem Post", "Ynetnews", "Arab News", "The National", "Oman Observer", "Asharq Business", ["Asharq News", "ar", "ar"], "Rudaw", "Yemen Online", "Sana'a Center", "Syria Direct", "Enab Baladi English", "+972 Magazine", "WAFA English", "Naharnet Lebanon", "L'Orient Today", ["Annahar", "ar", "", 1], "Libya Herald", "Egypt Independent", "Mada Masr", "Times of Israel", "Middle East Eye", ["AP \u2014 Bahrain", "en", "", 2], ["Ahram Online", "en", "", 2], ["Al Mada Newspaper", "ar", "", 2], ["Al Wasat", "ar", "", 2], ["Al-Ayam (\u0627\u0644\u0623\u064A\u0627\u0645)", "ar", "", 2], ["Al-Jumhuriya", "ar", "", 2], ["Al-Quds Newspaper", "ar", "", 2], ["Al-Roya", "ar", "", 2], ["Al-Sumaria", "ar", "", 2], ["Alg\xE9rie Presse Service", "ar", "", 2], ["Ammon News", "ar", "", 2], ["Arab Times Kuwait", "en", "", 2], ["Bahrain Mirror", "ar", "", 2], ["BirG\xFCn", "tr", "", 2], ["Cumhuriyet", "tr", "", 2], ["Daily News Egypt", "en", "", 2], ["Doha News", "en", "", 2], ["El Khabar", "ar", "", 2], ["Entekhab.ir", "fa", "", 2], ["Evrensel", "tr", "", 2], ["Gulf Daily News", "en", "", 2], ["Gulf News", "en", "", 2], ["Gulf Times", "en", "", 2], ["Hespress", "ar", "", 2], ["Inkyfada", "fr", "", 2], ["Jordan News", "en", "", 2], ["Khaleej Times", "en", "", 2], ["Kuwait News Agency", "en", "", 2], ["Kuwait Times", "en", "", 2], ["La Nation", "fr", "", 2], ["La Presse de Tunisie", "fr", "", 2], ["La Voix de Djibouti", "fr", "", 2], ["Le Desk", "fr", "", 2], ["MaltaToday", "en", "", 2], ["Morocco World News", "en", "", 2], ["Mosaique FM", "ar", "", 2], ["Muscat Daily", "en", "", 2], ["Nawaat", "ar", "", 2], ["Newsbook Malta", "mt", "", 2], ["Palestine News Network", "en", "", 2], ["RTD Djibouti", "fr", "", 2], ["Reuters \u2014 Algeria", "en", "", 2], ["Reuters \u2014 Bahrain", "en", "", 2], ["Reuters \u2014 Djibouti", "en", "", 2], ["Reuters \u2014 Jordan", "en", "", 2], ["Reuters \u2014 Kuwait", "en", "", 2], ["Reuters \u2014 Libya", "en", "", 2], ["Reuters \u2014 Palestinian Territories", "en", "", 2], ["Reuters \u2014 Saudi Arabia", "en", "", 2], ["Reuters \u2014 United Arab Emirates", "en", "", 2], ["Reuters \u2014 Yemen", "en", "", 2], ["Saudi Gazette", "en", "", 2], ["Shafaq News", "ar", "", 2], ["Shargh Daily", "fa", "", 2], ["TSA Alg\xE9rie (Tout Sur l'Alg\xE9rie)", "fr", "", 2], ["TelQuel", "fr", "", 2], ["The Jordan Times", "en", "", 2], ["The Libya Observer", "en", "", 2], ["The Peninsula Qatar", "en", "", 2], ["The Public Source", "en", "", 2], ["The Shift News", "en", "", 2], ["The Syrian Observer", "en", "", 2], ["Times of Malta", "en", "", 2], ["Times of Oman", "en", "", 2]], "tech": ["Hacker News", "Ars Technica", "The Verge", "MIT Tech Review", "Wired"], "ai": ["AI News", "VentureBeat AI", "The Verge AI", ["MIT Tech Review", "", "", 0, null, null, "u0"], "ArXiv AI"], "finance": ["CNBC", "MarketWatch", "Yahoo Finance", "Financial Times", "Reuters Business", "Fox Business", "Business Insider", "GlobeNewswire", "Business Wire", "PR Newswire", "Chainwire", "Coinbase Blog", "Binance Announcements", ["Jin10", "zh", "zh"]], "gov": ["White House", "White House Actions", "State Dept", "Pentagon", "Treasury", "DOJ", "Federal Reserve", "SEC", "CDC", "FEMA", "DHS", "U.S. Trade Representative", "UN News", "CISA"], "layoffs": [["Layoffs.fyi", "", "", 0, null, null, "u1"], "TechCrunch Layoffs", "Layoffs News"], "thinktanks": ["Foreign Policy", "Atlantic Council", "Foreign Affairs", "CSIS", "RAND", "Brookings", "Carnegie", "War on the Rocks", "Responsible Statecraft", "RUSI", "FPRI", "ISW"], "crisis": ["CrisisWatch", "IAEA", "WHO", "UNHCR"], "africa": ["Guardian Africa", "France 24 Africa", "Africa News", "Sahel Crisis", "News24", "BBC Africa", ["Jeune Afrique", "fr", "", 1], ["Africanews", "", "", 0, ["en", "fr"]], ["BBC Afrique", "fr", "fr"], "Premium Times", "Vanguard Nigeria", "Channels TV", "Daily Trust", "ThisDay", "Radio Tamazuj", "The Reporter Ethiopia", "Ethiopia Insight", "Dabanga Sudan", "Hiiraan Online", ["Actualite.cd", "fr", "fr"], ["Radio Okapi", "fr", "fr"], "MyJoyOnline", "Citi Newsroom", ["Le Quotidien", "fr", "fr"], "RFI Afrique", ["Studio Tamani", "fr", "", 1], ["leFaso.net", "fr", "", 1], ["ActuNiger", "fr", "", 1], ["A\xEFr Info", "fr", "fr"], "Daily Nation", "The Guardian Post", ["Tchadinfos", "fr", "fr"], ["Alwihda Info", "fr", "fr"], ["Radio Ndeke Luka", "fr", "fr"], ["2424.mg", "fr", "", 2], ["A Na\xE7\xE3o", "pt", "", 2], ["AHORAEG Guinea Ecuatorial", "es", "", 2], ["AP \u2014 Comoros", "en", "", 2], ["AP \u2014 Equatorial Guinea", "en", "", 2], ["AP \u2014 Eritrea", "en", "", 2], ["AP \u2014 Eswatini", "en", "", 2], ["AP \u2014 Guinea-Bissau", "en", "", 2], ["AP \u2014 Seychelles", "en", "", 2], ["AP \u2014 Zambia", "en", "", 2], ["Addis Fortune", "en", "", 2], ["Addis Standard", "en", "", 2], ["Agence Ivoirienne de Presse (AIP)", "fr", "", 2], ["Agence de Presse Senegalaise (APS)", "fr", "", 2], ["Ag\xEAncia de Not\xEDcias da Guin\xE9 (ANG)", "pt", "", 2], ["Alakhbar", "ar", "", 2], ["Awate.com", "en", "", 2], ["Awoko", "en", "", 2], ["BBC \u2014 Angola", "en", "", 2], ["BBC \u2014 Central African Republic", "en", "", 2], ["BBC \u2014 Comoros", "en", "", 2], ["BBC \u2014 C\xF4te d\u2019Ivoire", "en", "", 2], ["BBC \u2014 Equatorial Guinea", "en", "", 2], ["BBC \u2014 Eswatini", "en", "", 2], ["Burkina24", "fr", "", 2], ["CRTV (Cameroon Radio Television)", "en", "", 2], ["Carta de Mo\xE7ambique", "pt", "", 2], ["Catholic Radio Network", "en", "", 2], ["Citizen TV", "en", "", 2], ["Club of Mozambique", "en", "", 2], ["CongoPage", "fr", "", 2], ["Connection Ivoirienne", "fr", "", 2], ["Corbeau News Centrafrique", "fr", "", 2], ["Daily Maverick", "en", "", 2], ["Daily News", "en", "", 2], ["Expresso das Ilhas", "pt", "", 2], ["Eye Radio", "en", "", 2], ["Foroyaa", "en", "", 2], ["Reuters \u2014 Benin", "en", "", 2], ["FrontPage Africa", "en", "", 2], ["Gabon Actu", "fr", "", 2], ["Gabonews", "fr", "", 2], ["Gabonreview", "fr", "", 2], ["Garowe Online", "en", "", 2], ["Ghana Business News", "en", "", 2], ["Goobjoog News", "so", "", 2], ["Graphic Online", "en", "", 2], ["GroundUp", "en", "", 2], ["Guardian \u2014 Angola", "en", "", 2], ["Guinee7.com", "fr", "", 2], ["Guineematin.com", "fr", "", 2], ["Guin\xE9enews.org", "fr", "", 2], ["Habari Za Comores", "fr", "", 2], ["ITV Tanzania", "sw", "", 2], ["IciLome", "fr", "", 2], ["Inforpress", "pt", "", 2], ["Iwacu", "fr", "", 2], ["Jornal Tropical", "pt", "", 2], ["Journal de Brazza", "fr", "", 2], ["Journal du Mali", "fr", "", 2], ["KT Press", "en", "", 2], ["L'Express Mauritius", "fr", "", 2], ["L'Express de Madagascar", "fr", "", 2], ["L'Union", "fr", "", 2], ["La Nouvelle Tribune", "fr", "", 2], ["Le Calame", "fr", "", 2], ["Le D\xE9fi Media Group", "fr", "", 2], ["Le Jour", "fr", "", 2], ["Le Mauricien", "fr", "", 2], ["Le Pays Tchad", "fr", "", 2], ["Le Potentiel", "fr", "", 2], ["Reuters \u2014 Mali", "en", "", 2], ["Le Sahel", "fr", "", 2], ["Le Soleil", "fr", "", 2], ["Les D\xE9p\xEAches de Brazzaville", "fr", "", 2], ["Lesotho Times", "en", "", 2], ["Liberian Observer", "en", "", 2], ["Linfodrome", "fr", "", 2], ["Lusaka Times", "en", "", 2], ["Madagascar-Tribune.com", "fr", "", 2], ["Mail & Guardian", "en", "", 2], ["Malagen", "en", "", 2], ["Malawi Nyasa Times", "en", "", 2], ["Malawi24", "en", "", 2], ["Matin Libre", "fr", "", 2], ["Midi Madagasikara", "fr", "", 2], ["Mmegi", "en", "", 2], ["Namibia Economist", "en", "", 2], ["New Era", "en", "", 2], ["News Diggers!", "en", "", 2], ["NewsDay Zimbabwe", "en", "", 2], ["Not\xEDcias do Norte", "pt", "", 2], ["O Democrata", "pt", "", 2], ["O Pa\xEDs", "pt", "", 2], ["ORTB Benin", "fr", "", 2], ["PressAfrik", "fr", "", 2], ["Public Eye", "en", "", 2], ["Radio Ergo", "so", "", 2], ["Reuters \u2014 Angola", "en", "", 2], ["Reuters \u2014 Botswana", "en", "", 2], ["Reuters \u2014 Burkina Faso", "en", "", 2], ["Reuters \u2014 Burundi", "en", "", 2], ["Reuters \u2014 Cameroon", "en", "", 2], ["Reuters \u2014 Central African Republic", "en", "", 2], ["Reuters \u2014 Chad", "en", "", 2], ["Reuters \u2014 Comoros", "en", "", 2], ["Reuters \u2014 Congo - Brazzaville", "en", "", 2], ["Reuters \u2014 Congo - Kinshasa", "en", "", 2], ["Reuters \u2014 Equatorial Guinea", "en", "", 2], ["Reuters \u2014 Eritrea", "en", "", 2], ["Reuters \u2014 Guinea", "en", "", 2], ["Reuters \u2014 Guinea-Bissau", "en", "", 2], ["Reuters \u2014 Lesotho", "en", "", 2], ["Reuters \u2014 Liberia", "en", "", 2], ["Reuters \u2014 Mauritania", "en", "", 2], ["Reuters \u2014 Mauritius", "en", "", 2], ["Reuters \u2014 Namibia", "en", "", 2], ["Reuters \u2014 Rwanda", "en", "", 2], ["Reuters \u2014 Seychelles", "en", "", 2], ["Reuters \u2014 Sierra Leone", "en", "", 2], ["Reuters \u2014 Sudan", "en", "", 2], ["Reuters \u2014 Togo", "en", "", 2], ["Reuters \u2014 Zambia", "en", "", 2], ["Reuters \u2014 Zimbabwe", "en", "", 2], ["R\xE1dio Nacional de Angola (RNA)", "pt", "", 2], ["R\xE1dio Somos Todos Primos (RSTP)", "pt", "", 2], ["SOS M\xE9dias Burundi", "fr", "", 2], ["STP-Press", "pt", "", 2], ["Sahara Medias", "ar", "", 2], ["Sahelien.com", "fr", "", 2], ["Setit", "en", "", 2], ["Seychelles Broadcasting Corporation", "crs", "", 2], ["Seychelles Nation", "en", "", 2], ["Studio Kalangou", "fr", "", 2], ["Studio Yafa", "fr", "", 2], ["Sudan Tribune", "ar", "", 2], ["Sudan War Monitor", "ar", "", 2], ["Sudans Post", "en", "", 2], ["Swaziland News", "en", "", 2], ["Taarifa Rwanda", "en", "", 2], ["The Botswana Gazette", "en", "", 2], ["The Calabash Newspaper", "en", "", 2], ["The Chanzo", "en", "", 2], ["The Citizen Tanzania", "en", "", 2], ["The Financial Gazette", "en", "", 2], ["The Independent (Uganda)", "en", "", 2], ["The Monitor Uganda", "en", "", 2], ["The Namibian", "en", "", 2], ["The Nation Malawi", "en", "", 2], ["The New Dawn Liberia", "en", "", 2], ["The New Times Rwanda", "en", "", 2], ["The Observer", "en", "", 2], ["The Point", "en", "", 2], ["The Reporter Lesotho", "en", "", 2], ["The Sierra Leone Telegraph", "en", "", 2], ["The Standard", "en", "", 2], ["The Standard Kenya", "en", "", 2], ["The Star Kenya", "en", "", 2], ["The Times Group Malawi", "en", "", 2], ["The Voice", "en", "", 2], ["The Zimbabwe Independent", "en", "", 2], ["Times of Eswatini", "en", "", 2], ["Togotopnews", "fr", "", 2], ["Togo\u2011Presse", "fr", "", 2], ["T\xE9la N\xF3n", "pt", "", 2], ["Uganda Radio Network (URN)", "en", "", 2], ["Yaga Burundi", "fr", "", 2], ["Zitamar News", "en", "", 2]], "latam": ["Guardian Caribbean", "Latin America", "BBC Latin America", "Reuters LatAm", "Guardian Americas", ["Clar\xEDn", "es", "es"], ["O Globo", "pt", "pt"], ["Folha de S.Paulo", "pt", "pt"], ["Brasil Paralelo", "pt", "pt"], ["El Tiempo", "es", "es"], ["La Silla Vac\xEDa", "", "es"], ["Primicias", "es", "es"], ["Infobae Americas", "es", "es"], ["El Universo", "es", "es"], "Mexico News Daily", "Mexico Security", "AP Mexico", "InSight Crime", "France 24 LatAm", "HaitiLibre English", ["AyiboPost", "fr", "fr"], "Caracas Chronicles", ["Efecto Cocuyo", "es", "es"], "Havana Times", ["14ymedio", "es", "es"], "Guardian Brazil", "Brazil Reports", ["G1 Pol\xEDtica", "pt", "", 2], ["Ag\xEAncia Brasil", "pt", "", 2], ["ABS TV Radio Antigua & Barbuda", "en", "", 2], ["AP \u2014 Dominica", "en", "", 2], ["AP \u2014 El Salvador", "en", "", 2], ["AP \u2014 Panama", "en", "", 2], ["AP \u2014 Paraguay", "en", "", 2], ["AP \u2014 St. Kitts & Nevis", "en", "", 2], ["AP \u2014 St. Vincent & Grenadines", "en", "", 2], ["AP \u2014 Suriname", "en", "", 2], ["AP \u2014 Trinidad & Tobago", "en", "", 2], ["Amandala", "en", "", 2], ["Antigua News Room", "en", "", 2], ["Antigua Observer", "en", "", 2], ["Antigua.news", "en", "", 2], ["BBC \u2014 Barbados", "en", "", 2], ["BBC \u2014 El Salvador", "en", "", 2], ["Barbados Today", "en", "", 2], ["BioBioChile", "es", "", 2], ["Brecha", "es", "", 2], ["CNC3", "en", "", 2], ["CNN Chile", "es", "", 2], ["Caribbean Broadcasting Corporation (CBC)", "en", "", 2], ["Channel 5 Belize", "en", "", 2], ["Ciperchile", "es", "", 2], ["Confidencial", "es", "", 2], ["Criterio.hn", "es", "", 2], ["DBS TV St Lucia", "en", "", 2], ["De Ware Tijd", "nl", "", 2], ["De West", "nl", "", 2], ["Demerara Waves Online News", "en", "", 2], ["Diario Co Latino", "es", "", 2], ["Diario Libre", "es", "", 2], ["Diario de Cuba", "es", "", 2], ["Divergentes", "es", "", 2], ["Dominica News Online", "en", "", 2], ["El Comercio", "es", "", 2], ["El Comercio Peru", "es", "", 2], ["El Deber", "es", "", 2], ["El D\xEDa", "es", "", 2], ["El Espectador", "es", "", 2], ["El Faro", "es", "", 2], ["El Pa\xEDs Uruguay", "es", "", 2], ["El Pitazo", "es", "", 2], ["Emonews", "en", "", 2], ["Expreso", "es", "", 2], ["Eyewitness News", "en", "", 2], ["Grenada Broadcasting Network (GBN)", "en", "", 2], ["Guardian \u2014 Barbados", "en", "", 2], ["Guardian \u2014 Bolivia", "en", "", 2], ["Hoy", "es", "", 2], ["IDL-Reporteros", "es", "", 2], ["Jamaica Information Service (JIS)", "en", "", 2], ["Jamaica Observer", "en", "", 2], ["Kaieteur News", "en", "", 2], ["La Diaria", "es", "", 2], ["La Hora", "es", "", 2], ["La Naci\xF3n", "es", "", 2], ["La Naci\xF3n Argentina", "es", "", 2], ["La Naci\xF3n Paraguay", "es", "", 2], ["La Prensa", "es", "", 2], ["La Prensa Honduras", "es", "", 2], ["La Prensa Nicaragua", "es", "", 2], ["La Rep\xFAblica Colombia", "es", "", 2], ["La Rep\xFAblica Peru", "es", "", 2], ["La Tercera", "es", "", 2], ["Le Nouvelliste", "en", "", 2], ["Los Tiempos", "es", "", 2], ["Love FM", "en", "", 2], ["MercoPress", "en", "", 2], ["NBC Radio", "en", "", 2], ["NOW Grenada", "en", "", 2], ["News Room Guyana", "en", "", 2], ["Nicaragua Investiga", "es", "", 2], ["Plaza P\xFAblica", "es", "", 2], ["Prensa Comunitaria", "es", "", 2], ["Proceso Digital", "es", "", 2], ["P\xE1gina/12", "es", "", 2], ["RPP Noticias", "es", "", 2], ["Radio Jamaica News", "en", "", 2], ["Reforma", "es", "", 2], ["Reuters \u2014 Bolivia", "en", "", 2], ["Reuters \u2014 Costa Rica", "en", "", 2], ["Reuters \u2014 Cuba", "en", "", 2], ["Reuters \u2014 Dominica", "en", "", 2], ["Reuters \u2014 Dominican Republic", "en", "", 2], ["Reuters \u2014 Grenada", "en", "", 2], ["Reuters \u2014 Guatemala", "en", "", 2], ["Reuters \u2014 Guyana", "en", "", 2], ["Reuters \u2014 Honduras", "en", "", 2], ["Reuters \u2014 Mexico", "en", "", 2], ["Reuters \u2014 Panama", "en", "", 2], ["Reuters \u2014 Paraguay", "en", "", 2], ["Reuters \u2014 St. Kitts & Nevis", "en", "", 2], ["St Lucia Times", "en", "", 2], ["St Vincent Times", "en", "", 2], ["Suriname Herald", "nl", "", 2], ["TVN Noticias", "es", "", 2], ["Tal Cual", "es", "", 2], ["Guardian \u2014 Paraguay", "en", "", 2], ["Telenoticias (Teletica)", "es", "", 2], ["The Gleaner", "en", "", 2], ["The Haitian Times", "en", "", 2], ["The Nassau Guardian", "en", "", 2], ["The San Pedro Sun", "en", "", 2], ["The St Lucia Star", "en", "", 2], ["The St. Kitts-Nevis Observer", "en", "", 2], ["The Tico Times", "en", "", 2], ["The Tribune", "en", "", 2], ["The Voice of Saint Lucia", "en", "", 2], ["Trinidad Express", "en", "", 2], ["Trinidad Guardian", "en", "", 2], ["WEE FM Radio Grenada", "en", "", 2], ["WINNFM 98.9", "en", "", 2], ["ZNS Bahamas", "en", "", 2], ["iWitness News", "en", "", 2], ["g1", "pt", "", 2], ["g1 Mundo", "pt", "", 2], ["Folha Mundo", "pt", "", 2], ["Estad\xE3o Pol\xEDtica", "pt", "", 2], ["Estad\xE3o Internacional", "pt", "", 2], ["BBC News Brasil", "pt", "", 2], ["Nexo Jornal", "pt", "", 2], ["DW Brasil", "pt", "", 2], ["RFI Brasil", "pt", "", 2]], "asia": ["Asia News", "BBC Asia", "The Diplomat", "South China Morning Post", "Reuters Asia", "Reuters India", "Xinhua", "Japan Today", "Nikkei Asia", ["Asahi Shimbun", "ja", "", 1], ["The Hindu", "en"], "Indian Express", "NDTV", "India News Network", ["BBC Hindi", "hi", "hi"], ["Aaj Tak", "hi", "hi"], ["NDTV India", "hi", "hi"], ["Amar Ujala", "hi", "hi"], "CNA", ["MIIT (China)", "zh", "", 1], ["MOFCOM (China)", "zh", "", 1], ["Bangkok Post", "th", "", 1], ["Thai PBS", "th", "th"], ["VnExpress", "vi", "", 1], ["Tuoi Tre News", "vi", "vi"], ["Yonhap News", "ko", "", 1], ["Chosun Ilbo", "ko", "ko"], "ABC News Australia", "Guardian Australia", "Guardian Pacific", "France 24 Asia Pacific", "Island Times (Palau)", "Eurasianet", "RFE/RL Central Asia", "The Astana Times", "The Times of Central Asia", "Focus Taiwan", "Taipei Times", "Taiwan News", "Dawn", "Geo News", "Jakarta Post", "Rappler", "The Star (Malaysia)", "Irrawaddy", "Amu TV", "Pajhwok Afghan News", "The Daily Star", "Dhaka Tribune", ["Times of India", "en", "en"], "Japan Times", ["ABS-CBN News", "en", "", 2], ["ANTARA News", "id", "", 2], ["AP \u2014 Kiribati", "en", "", 2], ["AP \u2014 Marshall Islands", "en", "", 2], ["AP \u2014 Micronesia", "en", "", 2], ["AP \u2014 Myanmar (Burma)", "en", "", 2], ["AP \u2014 Nauru", "en", "", 2], ["AP \u2014 Palau", "en", "", 2], ["AP \u2014 Tonga", "en", "", 2], ["AP \u2014 Tuvalu", "en", "", 2], ["AP \u2014 Vanuatu", "en", "", 2], ["Al Jazeera \u2014 Micronesia", "en", "", 2], ["BBC Korean", "ko", "", 2], ["BBC \u2014 Kiribati", "en", "", 2], ["BBC \u2014 Laos", "en", "", 2], ["BBC \u2014 Micronesia", "en", "", 2], ["BBC \u2014 Nauru", "en", "", 2], ["BBC \u2014 Tonga", "en", "", 2], ["BBC \u2014 Tuvalu", "en", "", 2], ["BBC \u2014 Vanuatu", "en", "", 2], ["Bernama", "en", "", 2], ["Bhutan Broadcasting Service", "en", "", 2], ["Borneo Bulletin", "en", "", 2], ["Reuters \u2014 Bhutan", "en", "", 2], ["Business Recorder", "en", "", 2], ["Caixin Global", "en", "", 2], ["CamboJA News", "en", "", 2], ["Daily Mirror Sri Lanka", "en", "", 2], ["Daily NK", "en", "", 2], ["Dhauru", "dv", "", 2], ["EMTV Online", "en", "", 2], ["EconomyNext", "en", "", 2], ["Etilaat Roz", "fa", "", 2], ["Express Tribune", "en", "", 2], ["FBC News", "en", "", 2], ["Fiji Sun", "en", "", 2], ["Fiji Times", "en", "", 2], ["GMA News", "en", "", 2], ["GoGo Mongolia", "mn", "", 2], ["Guardian \u2014 Kiribati", "en", "", 2], ["Guardian \u2014 Laos", "en", "", 2], ["Guardian \u2014 Marshall Islands", "en", "", 2], ["Guardian \u2014 Micronesia", "en", "", 2], ["Guardian \u2014 Nauru", "en", "", 2], ["Guardian \u2014 Palau", "en", "", 2], ["Guardian \u2014 Tuvalu", "en", "", 2], ["Hankyoreh", "ko", "", 2], ["Island Sun", "en", "", 2], ["Islands Business", "en", "", 2], ["Japan Wire by Kyodo News", "en", "", 2], ["Khaosod English", "en", "", 2], ["Kiripost", "en", "", 2], ["Kompas", "id", "", 2], ["Korea Times", "en", "", 2], ["Kuensel", "en", "", 2], ["Laotian Times", "en", "", 2], ["Malay Mail", "en", "", 2], ["Malaysiakini", "en", "", 2], ["Maldives Independent", "en", "", 2], ["Matangi Tonga", "en", "", 2], ["Montsame", "mn", "", 2], ["Mothership", "en", "", 2], ["Myanmar Now", "en", "", 2], ["NHK (\u65E5\u672C\u653E\u9001\u5354\u4F1A)", "ja", "", 2], ["NK News", "en", "", 2], ["Nepali Times", "en", "", 2], ["New Zealand Herald", "en", "", 2], ["News First Sri Lanka", "en", "", 2], ["News.MN", "en", "", 2], ["Newsroom", "en", "", 2], ["Online Khabar", "ne", "", 2], ["Papua New Guinea Post-Courier", "en", "", 2], ["Philippine Daily Inquirer", "en", "", 2], ["Phnom Penh Post", "en", "", 2], ["Prachatai", "th", "", 2], ["Prothom Alo", "bn", "", 2], ["RNZ", "en", "", 2], ["Reuters \u2014 Brunei", "en", "", 2], ["Reuters \u2014 Kiribati", "en", "", 2], ["Reuters \u2014 Laos", "en", "", 2], ["Reuters \u2014 Maldives", "en", "", 2], ["Reuters \u2014 Marshall Islands", "en", "", 2], ["Reuters \u2014 Myanmar (Burma)", "en", "", 2], ["Reuters \u2014 Nauru", "en", "", 2], ["Reuters \u2014 North Korea", "en", "", 2], ["Reuters \u2014 Palau", "en", "", 2], ["Reuters \u2014 Papua New Guinea", "en", "", 2], ["Reuters \u2014 Samoa", "en", "", 2], ["Reuters \u2014 Timor-Leste", "en", "", 2], ["Reuters \u2014 Tonga", "en", "", 2], ["Reuters \u2014 Tuvalu", "en", "", 2], ["Rukhshana Media", "fa", "", 2], ["SBS News", "en", "", 2], ["SIBC", "en", "", 2], ["Samoa Global News", "en", "", 2], ["Samoa Observer", "en", "", 2], ["Scroll.in", "en", "", 2], ["Setopati", "ne", "", 2], ["Sixth Tone", "en", "", 2], ["Solomon Star", "en", "", 2], ["Solomon Times", "en", "", 2], ["Straits Times", "en", "", 2], ["Stuff NZ", "en", "", 2], ["Sun Online", "en", "", 2], ["Sydney Morning Herald", "en", "", 2], ["Talamua Online News", "en", "", 2], ["Tatoli", "tet", "", 2], ["Tempo Indonesia", "id", "", 2], ["Thanh Ni\xEAn", "vi", "", 2], ["The Bhutanese", "en", "", 2], ["The Bruneian", "en", "", 2], ["The Cambodia Daily", "km", "", 2], ["The Dili Weekly", "tet", "", 2], ["The Island", "en", "", 2], ["The Kathmandu Post", "en", "", 2], ["The Korea Herald", "en", "", 2], ["The Marshall Islands Journal", "en", "", 2], ["The National PNG", "en", "", 2], ["The Online Citizen", "en", "", 2], ["The Reporter", "zh", "", 2], ["The Scoop", "en", "", 2], ["The UB Post", "en", "", 2], ["Timor Post", "tet", "", 2], ["VBTC Vanuatu", "bi", "", 2], ["Vanuatu Daily Post", "en", "", 2], ["Vietnam News", "en", "", 2], ["bdnews24", "bn", "", 2], ["Matichon", "th", "", 2]], "energy": ["Oil & Gas", "Nuclear Energy", ["Reuters Energy", "", "", 0, null, null, "u2"], "Mining & Resources"], "science": ["Reuters Science", "Nature News", "BBC Science", "Guardian Science", "ScienceDaily"] }, "tech": { "tech": ["TechCrunch", "The Verge", "Ars Technica", "Hacker News", "MIT Tech Review", "ZDNet", "TechMeme", "Engadget", "Fast Company", "Wired"], "ai": ["AI News", "VentureBeat AI", "The Verge AI", ["MIT Tech Review AI", "", "", 0, null, null, "u0"], "MIT Research", "ArXiv AI", "ArXiv ML", "AI Weekly", "Anthropic News", "OpenAI News"], "startups": ["TechCrunch Startups", "VentureBeat", "Crunchbase News", "SaaStr", "AngelList News", "TechCrunch Venture", "The Information", "Fortune Term Sheet", "PitchBook News", "CB Insights"], "vcblogs": ["Y Combinator Blog", "a16z Blog", "First Round Review", "Sequoia Blog", "Paul Graham Essays", "VC Insights", "Lenny's Newsletter", "Stratechery", "FwdStart Newsletter"], "regionalStartups": ["EU Startups", "Tech.eu", "Sifted (Europe)", "The Next Web", "Tech in Asia", "KrASIA", "SEA Startups", "Asia VC News", "China Startups", "36Kr English", "China Tech Giants", "Japan Startups", "Japan Tech News", "Nikkei Tech", "Korea Tech News", "Korea Startups", "Inc42 (India)", "YourStory", "India Startups", "India Tech News", "SEA Tech News", "Vietnam Tech", "Indonesia Tech", "Taiwan Tech", "LATAM Startups", "Startups LATAM", "Brazil Tech", "FinTech LATAM", "TechCabal (Africa)", "Africa Startups", "Africa Tech News", "TechCentral (South Africa)", "TechAfrica News", "MENA Startups", "MENA Tech News"], "github": ["GitHub Blog", "GitHub Trending", "YC Launches", "Dev Events", "Open Source News"], "ipo": [["IPO News", "", "", 0, null, null, "u3"], "Renaissance IPO", "Tech IPO News"], "funding": ["IPO Filing News", "VC News", "Seed & Pre-Seed", "Startup Funding"], "producthunt": ["Product Hunt"], "outages": ["AWS Status", "Cloud Outages"], "security": ["Krebs Security", "The Hacker News", "Dark Reading", "Schneier", "DataBreaches.net", "The Record", "BleepingComputer", "ACSC Alerts", "ACSC Advisories"], "policy": ["Politico Tech", "AI Regulation", "Tech Antitrust", "EFF News", "EU Digital Policy", "EU Commission Digital", "China Tech Policy", "UK Tech Policy", "India Tech Policy", "Africa Tech Policy"], "thinktanks": ["Brookings Tech", "CSIS Tech", "MIT Tech Policy", "Stanford HAI", "AI Now Institute", "OECD Digital", "EU Tech Policy", "Chatham House Tech", "ISEAS (Singapore)", "ORF Tech (India)", "RIETI (Japan)", "Asia Pacific Tech", "China Tech Analysis", "DigiChina"], "finance": ["CNBC Tech", "MarketWatch Tech", "Yahoo Finance", "Seeking Alpha Tech"], "hardware": ["Tom's Hardware", "SemiAnalysis", "Semiconductor News"], "cloud": ["InfoQ", "The New Stack", "DevOps.com", "Africa Digital Infrastructure"], "dev": ["Dev.to", "Lobsters", "Changelog", "Show HN"], "layoffs": [["Layoffs.fyi", "", "", 0, null, null, "u4"], "TechCrunch Layoffs"], "unicorns": ["Unicorn News", "CB Insights Unicorn", "Decacorn News", "New Unicorns"], "accelerators": ["YC News", "Techstars News", "500 Global News", "Demo Day News", "Startup School"], "podcasts": ["Acquired Episodes", "All-In Podcast", "a16z Insights", "TWIST Episodes", "20VC Episodes", "Lex Fridman Tech", "Verge Shows", "Hard Fork (NYT)", "Pivot Podcast", "Tech Newsletters", "AI Podcasts", "AI Interviews", "How I Built This", "Masters of Scale"] }, "finance": { "markets": [["CNBC", "", "", 0, null, null, "u5"], "MarketWatch", "Yahoo Finance", "Seeking Alpha", "Reuters Markets", "Bloomberg Markets", "Investing.com News", "Fox Business", "Business Insider", "GlobeNewswire", "Business Wire", "PR Newswire"], "forex": ["Forex News", "Dollar Watch", "Central Bank Rates"], "bonds": ["Bond Market", "Treasury Watch", "Corporate Bonds"], "commodities": ["Oil & Gas", "Gold & Metals", "Agriculture", "Commodity Trading"], "crypto": ["CoinDesk", "Cointelegraph", "The Block", "Crypto News", "DeFi News", "Decrypt", "The Defiant", "Bitcoin Magazine", "DL News", "CryptoSlate", "Unchained", "Wu Blockchain", "Messari", "Bloomberg Crypto", "Chainwire", "Coinbase Blog", "Binance Announcements", ["Jin10", "zh", "zh"], "Reuters Crypto", "NFT News", "Stablecoin Policy"], "centralbanks": ["Federal Reserve", "ECB Watch", "BoJ Watch", "BoE Watch", "PBoC Watch", "Global Central Banks"], "economic": ["Economic Data", "Trade & Tariffs", "Housing Market"], "ipo": [["IPO News", "", "", 0, null, null, "u6"], "Earnings Reports", "M&A News"], "derivatives": ["Options Market", "Futures Trading"], "fintech": ["Fintech News", "Trading Tech", "Blockchain Finance"], "fin-regulation": ["SEC", "Financial Regulation", "Banking Rules", "Crypto Regulation"], "institutional": ["Hedge Fund News", "Private Equity", "Sovereign Wealth"], "analysis": ["Market Outlook", "Risk & Volatility", "Bank Research"], "gccNews": ["Arabian Business", "The National", "Arab News", "Gulf FDI", "Gulf Investments", "Vision 2030"] }, "happy": { "positive": ["Good News Network", "Positive.News", "Reasons to be Cheerful", "Optimist Daily", "Upworthy", "DailyGood", "Good Good Good", "GOOD Magazine", "Sunny Skyz", "The Better India"], "science": ["GNN Science", "ScienceDaily", "Nature News", "Live Science", "New Scientist", "Singularity Hub", "Human Progress", "Greater Good (Berkeley)"], "nature": ["GNN Animals", "GNN Earth", "Mongabay", "Conservation Optimism"], "inspiring": ["GNN Heroes", "GNN Health", "GNN Heroes Spotlight"], "community": ["Shareable", "Yes! Magazine"] }, "commodity": { "commodity-news": ["Kitco News", "Mining.com", "Bloomberg Commodities", "Reuters Commodities", "S&P Global Commodity", "CNBC Commodities"], "gold-silver": ["Kitco Gold", "Gold Price News", "Silver Price News", "Precious Metals", "World Gold Council", "GoldSeek", "SilverSeek", "Gold Silver Worlds", "FX Empire Gold"], "energy": ["OilPrice.com", "Rigzone", "EIA Reports", "OPEC News", "Natural Gas News", ["Energy Intel", "", "", 0, null, null, "u7"], ["Reuters Energy", "", "", 0, null, null, "u8"]], "mining-news": ["Mining Journal", "Northern Miner", "Mining Weekly", "Mining Technology", "Australian Mining", "Mine Web (SNL)", "Resource World"], "critical-minerals": ["Benchmark Mineral", "Lithium Market", "Cobalt Market", "Rare Earths News", "EV Battery Supply", "IEA Critical Minerals", "Uranium Market"], "base-metals": ["LME Metals", "Copper Market", "Nickel News", "Aluminum & Zinc", "Iron Ore Market", "Metals Bulletin"], "mining-companies": ["BHP News", "Rio Tinto News", "Glencore & Vale", "Gold Majors", "Freeport & Copper Miners", "Critical Mineral Companies"], "supply-chain": ["Shipping & Freight", "Trade Routes", "China Commodity Imports", "Port & Logistics"], "commodity-regulation": ["Mining Regulation", "ESG in Mining", "Trade & Tariffs", "Indonesia Nickel Policy", "China Mineral Policy"], "markets": ["Yahoo Finance Commodities", ["CNBC Markets", "", "", 0, null, null, "u5"], "Seeking Alpha Metals", "Commodity Futures"], "finance": ["CNBC", "MarketWatch", "Yahoo Finance", "Financial Times", "Reuters Business"] }, "energy": { "live-news": ["OilPrice.com", "Rigzone", "Reuters Energy", "Bloomberg Energy", "FT Energy", "IEA News", "S&P Global Platts"], "energy": ["OilPrice.com", "Rigzone", "EIA Reports", "OPEC & Crude", "Natural Gas & LNG", "Pipelines & Chokepoints", "Energy Crisis & Shortages", "Refinery & Disruptions", ["Energy Intel", "", "", 0, null, null, "u9"]], "supply-chain": ["Tanker & Shipping", "Strategic Chokepoints", "Energy Sanctions", "Port & Terminal"] }, "ondemand": { "nq-news": ["Reuters Nasdaq Futures", "Nasdaq-100 & QQQ", "Federal Reserve", "NQ Influence Basket", "Semiconductors"] } }, "intel": [["Defense One", "", "", 0, null, "defense"], ["The War Zone", "", "", 0, null, "defense"], ["Defense News", "", "", 0, null, "defense"], ["Janes", "", "", 0, null, "defense"], ["Military Times", "", "", 0, null, "defense"], ["Task & Purpose", "", "", 0, null, "defense"], ["USNI News", "", "", 0, null, "defense"], ["gCaptain", "", "", 0, null, "defense"], ["Oryx OSINT", "", "", 0, null, "defense"], ["Breaking Defense", "", "", 0, null, "defense"], ["UK MOD", "", "", 0, null, "defense"], ["CSIS", "", "", 0, null, "defense"], ["Chatham House", "", "", 0, null, "intl"], ["ECFR", "", "", 0, null, "intl"], ["Foreign Policy", "", "", 0, null, "intl"], ["Foreign Affairs", "", "", 0, null, "intl"], ["Atlantic Council", "", "", 0, null, "intl"], ["Middle East Institute", "", "", 0, null, "intl"], ["RAND", "", "", 0, null, "research"], ["Brookings", "", "", 0, null, "research"], ["Carnegie", "", "", 0, null, "research"], ["FAS", "", "", 0, null, "research"], ["NTI", "", "", 0, null, "research"], ["RUSI", "", "", 0, null, "research"], ["Wilson Center", "", "", 0, null, "research"], ["GMF", "", "", 0, null, "research"], ["Stimson Center", "", "", 0, null, "research"], ["CNAS", "", "", 0, null, "research"], ["Lowy Institute", "", "", 0, null, "research"], ["Arms Control Assn", "", "", 0, null, "nuclear"], ["Bulletin of Atomic Scientists", "", "", 0, null, "nuclear"], ["Bellingcat", "", "", 0, null, "osint"], ["Krebs Security", "", "", 0, null, "cyber"], ["Ransomware.live", "", "", 0, null, "cyber"], ["FAO News", "", "", 0, null, "economic"], ["FAO GIEWS", "", "", 0, null, "economic"], ["OCCRP", "", "", 0, null, "investigative"], ["DFRLab", "", "", 0, null, "investigative"], ["Lighthouse Reports", "", "", 0, null, "investigative"], ["The Sentry", "", "", 0, null, "investigative"], ["GITOC", "", "", 0, null, "investigative"], ["VSquare", "", "", 0, null, "investigative"], ["Correctiv", "", "", 0, null, "investigative"], ["EU ISS", "", "", 0, null, "intl"]], "digestLayout": { "full": ["politics", "us", "europe", "middleeast", "tech", "ai", "finance", "commodities", "gov", "africa", "latam", "asia", "energy", "thinktanks", "crisis", "layoffs", "science"], "tech": ["tech", "ai", "startups", "vcblogs", "regionalStartups", "unicorns", "accelerators", "security", "policy", "github", "funding", "cloud", "layoffs", "finance", "dev", "ipo", "producthunt", "hardware", "outages", "thinktanks", "podcasts"], "finance": ["markets", "forex", "bonds", "commodities", "crypto", "centralbanks", "economic", "ipo", "derivatives", "fintech", "fin-regulation", "institutional", "analysis", "gccNews", "nq-news"], "commodity": ["commodity-news", "gold-silver", "energy", "mining-news", "critical-minerals", "base-metals", "mining-companies", "supply-chain", "commodity-regulation", "markets", "finance"], "happy": ["positive", "science", "nature", "inspiring", "community"], "energy": ["live-news", "energy", "supply-chain"] } };

// src/config/feeds-meta.ts
function digestEditionsFor(category) {
  return digestEditionsForCategory(BROWSER_NEWS_CATALOG_META, category);
}
var FULL_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "full");
var TECH_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "tech");
var FINANCE_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "finance");
var HAPPY_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "happy");
var COMMODITY_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "commodity");
var ENERGY_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "energy");
var FEEDS_META = SITE_VARIANT === "tech" ? TECH_FEEDS_META : SITE_VARIANT === "finance" ? FINANCE_FEEDS_META : SITE_VARIANT === "happy" ? HAPPY_FEEDS_META : SITE_VARIANT === "commodity" ? COMMODITY_FEEDS_META : SITE_VARIANT === "energy" ? ENERGY_FEEDS_META : FULL_FEEDS_META;
var ON_DEMAND_FEEDS_META = browserCategoryFeedMeta(BROWSER_NEWS_CATALOG_META, "ondemand");
var CANONICAL_FEEDS_META = mergeCanonicalFeeds([
  FULL_FEEDS_META,
  TECH_FEEDS_META,
  FINANCE_FEEDS_META,
  COMMODITY_FEEDS_META,
  ENERGY_FEEDS_META,
  HAPPY_FEEDS_META,
  ON_DEMAND_FEEDS_META
]);
var INTEL_SOURCES_META = browserIntelSourceMeta(BROWSER_NEWS_CATALOG_META);
var _sourcePanelMap = null;
function getSourcePanelId(sourceName) {
  if (!_sourcePanelMap) {
    _sourcePanelMap = /* @__PURE__ */ new Map();
    for (const [category, feeds] of Object.entries(CANONICAL_FEEDS_META)) {
      for (const feed of feeds) _sourcePanelMap.set(feed.name, category);
    }
    for (const [category, feeds] of Object.entries(FEEDS_META)) {
      for (const feed of feeds) _sourcePanelMap.set(feed.name, category);
    }
    for (const feed of INTEL_SOURCES_META) _sourcePanelMap.set(feed.name, "intel");
  }
  return _sourcePanelMap.get(sourceName) ?? "politics";
}
var SOURCE_REGION_MAP = {
  // Full (geopolitical) variant regions
  worldwide: { labelKey: "header.sourceRegionWorldwide", feedKeys: ["politics", "crisis"] },
  us: { labelKey: "header.sourceRegionUS", feedKeys: ["us", "gov"] },
  europe: { labelKey: "header.sourceRegionEurope", feedKeys: ["europe"] },
  middleeast: { labelKey: "header.sourceRegionMiddleEast", feedKeys: ["middleeast"] },
  africa: { labelKey: "header.sourceRegionAfrica", feedKeys: ["africa"] },
  latam: { labelKey: "header.sourceRegionLatAm", feedKeys: ["latam"] },
  asia: { labelKey: "header.sourceRegionAsiaPacific", feedKeys: ["asia"] },
  topical: { labelKey: "header.sourceRegionTopical", feedKeys: ["energy", "tech", "ai", "finance", "layoffs", "thinktanks", "science"] },
  intel: { labelKey: "header.sourceRegionIntel", feedKeys: [] },
  // Tech variant regions
  techNews: { labelKey: "header.sourceRegionTechNews", feedKeys: ["tech", "hardware"] },
  aiMl: { labelKey: "header.sourceRegionAiMl", feedKeys: ["ai"] },
  startupsVc: { labelKey: "header.sourceRegionStartupsVc", feedKeys: ["startups", "vcblogs", "funding", "unicorns", "accelerators", "ipo"] },
  regionalTech: { labelKey: "header.sourceRegionRegionalTech", feedKeys: ["regionalStartups"] },
  developer: { labelKey: "header.sourceRegionDeveloper", feedKeys: ["github", "cloud", "dev", "producthunt", "outages"] },
  cybersecurity: { labelKey: "header.sourceRegionCybersecurity", feedKeys: ["security"] },
  techPolicy: { labelKey: "header.sourceRegionTechPolicy", feedKeys: ["policy", "thinktanks"] },
  techMedia: { labelKey: "header.sourceRegionTechMedia", feedKeys: ["podcasts", "layoffs", "finance"] },
  // Finance variant regions
  marketsAnalysis: { labelKey: "header.sourceRegionMarkets", feedKeys: ["markets", "analysis", "ipo"] },
  fixedIncomeFx: { labelKey: "header.sourceRegionFixedIncomeFx", feedKeys: ["forex", "bonds"] },
  commoditiesRegion: { labelKey: "header.sourceRegionCommodities", feedKeys: ["commodities"] },
  cryptoDigital: { labelKey: "header.sourceRegionCryptoDigital", feedKeys: ["crypto", "fintech"] },
  centralBanksEcon: { labelKey: "header.sourceRegionCentralBanks", feedKeys: ["centralbanks", "economic"] },
  dealsCorpFin: { labelKey: "header.sourceRegionDeals", feedKeys: ["institutional", "derivatives"] },
  finRegulation: { labelKey: "header.sourceRegionFinRegulation", feedKeys: ["fin-regulation"] },
  gulfMena: { labelKey: "header.sourceRegionGulfMena", feedKeys: ["gccNews"] }
};
function listConfiguredFeedNames() {
  const names = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(CANONICAL_FEEDS_META)) {
    for (const feed of feeds) names.add(feed.name);
  }
  for (const feed of INTEL_SOURCES_META) names.add(feed.name);
  return [...names].sort((a, b) => a.localeCompare(b));
}
var FRONTLINE_EUROPE_PROTECTED_SOURCES = [
  "Kyiv Independent",
  "TVN24",
  "Rzeczpospolita",
  "Meduza",
  "Moscow Times",
  "Ukrainska Pravda EN",
  "NV EN"
];
var EASTERN_FLANK_EN_DEFAULT_SOURCES = [
  "Daily Sabah",
  "ERR News"
];
var AFRICA_DEPTH_EN_DEFAULT_SOURCES = [
  "Hiiraan Online",
  "RFI Afrique"
];
var CAUCASUS_EN_DEFAULT_SOURCES = [
  "Civil.ge",
  "OC Media"
];
var CENTRAL_ASIA_EN_DEFAULT_SOURCES = [
  "Eurasianet",
  "The Astana Times"
];
var INDO_PACIFIC_EN_DEFAULT_SOURCES = [
  "Focus Taiwan",
  "Dawn",
  "Rappler"
];
var CRISIS_FLOOR_EN_DEFAULT_SOURCES = [
  "Yemen Online",
  "Syria Direct",
  "+972 Magazine",
  "HaitiLibre English",
  "Amu TV",
  "Naharnet Lebanon",
  "Caracas Chronicles",
  "Havana Times",
  "Libya Herald",
  "Egypt Independent",
  "The Daily Star",
  "Daily Nation",
  "The Guardian Post"
];
var CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES = [
  "Annahar",
  "Studio Tamani",
  "leFaso.net",
  "ActuNiger"
];
var CRISIS_FLOOR_OPT_IN_SOURCES = [
  "Sana'a Center",
  "Enab Baladi English",
  "WAFA English",
  "AyiboPost",
  "Pajhwok Afghan News",
  "L'Orient Today",
  "A\xEFr Info",
  "Efecto Cocuyo",
  "14ymedio",
  "Mada Masr",
  "Dhaka Tribune",
  "Tchadinfos",
  "Alwihda Info",
  "Radio Ndeke Luka"
];
var CRISIS_DESK_ROLLOUT_SOURCES = [
  ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
  ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES,
  ...CRISIS_FLOOR_OPT_IN_SOURCES
];
var REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES = [
  ...EASTERN_FLANK_EN_DEFAULT_SOURCES,
  ...CAUCASUS_EN_DEFAULT_SOURCES,
  ...CENTRAL_ASIA_EN_DEFAULT_SOURCES,
  ...INDO_PACIFIC_EN_DEFAULT_SOURCES,
  ...AFRICA_DEPTH_EN_DEFAULT_SOURCES
];
var REGIONAL_FEED_ROLLOUT_OPT_IN_SOURCES = [
  "Seznam Zpr\xE1vy",
  "Digi24",
  "HotNews",
  "G4Media",
  "Dnevnik",
  "LRT English",
  "LSM English",
  "JAMnews",
  "Azertag",
  "Armenpress",
  "Zerkalo",
  "NewsMaker",
  "Ziarul de Gard\u0103",
  "Radio Tamazuj",
  "The Reporter Ethiopia",
  "Actualite.cd",
  "Radio Okapi",
  "MyJoyOnline",
  "Le Quotidien",
  "RFE/RL Central Asia",
  "The Times of Central Asia",
  "Taipei Times",
  "Taiwan News",
  "Geo News",
  "Jakarta Post",
  "The Star (Malaysia)",
  "Irrawaddy",
  "Ethiopia Insight",
  "Dabanga Sudan",
  "Citi Newsroom"
];
var CANADA_EN_DEFAULT_SOURCES = [
  "CBC News",
  "CTV News",
  "Toronto Star"
];
var CANADA_ARCTIC_OPT_IN_SOURCES = [
  "Globe and Mail",
  "Global News",
  "Yle News",
  "NRK",
  "Aftenposten",
  "DR Nyheder",
  "Arctic Today"
];
var CANADA_DEPTH_OPT_IN_SOURCES = [
  "National Post",
  "Financial Post",
  "iPolitics",
  "The Narwhal",
  "The Tyee",
  "Radio-Canada",
  "La Presse",
  "Le Devoir",
  "TVA Nouvelles",
  "Vancouver Sun",
  "Calgary Herald",
  "Winnipeg Free Press",
  "Ottawa Citizen",
  "Edmonton Journal",
  "Maclean's",
  "The Province",
  "CP24",
  "Montreal Gazette"
];
var CURATED_REGIONAL_OPT_IN_SOURCES = [
  "Guardian Africa",
  "France 24 Africa",
  "Guardian Caribbean",
  "Guardian Pacific",
  "France 24 Asia Pacific"
];
var MAJOR_PUBLISHER_DEFAULT_SOURCES = [
  "New York Times World",
  "Washington Post World",
  "The Economist",
  "The Independent",
  "Sky News",
  "Times of Israel",
  "Middle East Eye",
  "Japan Times"
];
var BBC_UK_DEFAULT_SOURCES = ["BBC UK"];
var GERMAN_RSS_SOURCES = ["Deutschlandfunk", "ZDFheute"];
var COUNTRY_COVERAGE_OPT_IN_SOURCES = country_news_opt_ins_default;
var BRAZIL_OPT_IN_SOURCES = ["Guardian Brazil", "Brazil Reports", "G1 Pol\xEDtica", "Ag\xEAncia Brasil"];
var PUBLISHER_DIRECT_OPT_IN_SOURCES = publisher_direct_opt_ins_default;
var SCIENCE_DEFAULT_SOURCES = [
  "Reuters Science",
  "Nature News",
  "BBC Science",
  "Guardian Science",
  "ScienceDaily"
];
var REGIONAL_FEED_ROLLOUT_STAGES = [
  {
    introducedNames: [
      "Civil.ge",
      "OC Media",
      "JAMnews",
      "Azertag",
      "Armenpress",
      "Zerkalo",
      "NewsMaker",
      "Ziarul de Gard\u0103",
      "Radio Tamazuj",
      "The Reporter Ethiopia",
      "Actualite.cd",
      "Radio Okapi",
      "MyJoyOnline",
      "Le Quotidien",
      "Eurasianet",
      "RFE/RL Central Asia",
      "The Astana Times",
      "The Times of Central Asia"
    ],
    protectedNames: [...FRONTLINE_EUROPE_PROTECTED_SOURCES]
  },
  {
    introducedNames: [
      "Focus Taiwan",
      "Taipei Times",
      "Taiwan News",
      "Dawn",
      "Geo News",
      "Jakarta Post",
      "Rappler",
      "The Star (Malaysia)",
      "Irrawaddy"
    ],
    protectedNames: [...FRONTLINE_EUROPE_PROTECTED_SOURCES]
  },
  {
    introducedNames: [
      "Daily Sabah",
      "Seznam Zpr\xE1vy",
      "Digi24",
      "HotNews",
      "G4Media",
      "Dnevnik",
      "ERR News",
      "LRT English",
      "LSM English"
    ],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...EASTERN_FLANK_EN_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [
      "Ethiopia Insight",
      "Dabanga Sudan",
      "Hiiraan Online",
      "Citi Newsroom",
      "RFI Afrique"
    ],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...EASTERN_FLANK_EN_DEFAULT_SOURCES,
      ...AFRICA_DEPTH_EN_DEFAULT_SOURCES
    ]
  },
  {
    // #5960 is newer than the schema-5 regional wave. Keeping its names in a
    // chronological stage removes them from every pre-pack fingerprint
    // while still allowing current-cap states to be reconstructed after it.
    // Freeze CBC as the historical default-on name so expanding
    // CANADA_EN_DEFAULT_SOURCES does not rewrite this stage.
    introducedNames: [
      "CBC News",
      ...CANADA_ARCTIC_OPT_IN_SOURCES
    ],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      "CBC News"
    ]
  },
  {
    // Canada depth pack (#6604/#6605). Introduces the remaining national,
    // francophone, and regional names after the #5960 trio.
    introducedNames: [
      "Toronto Star",
      "CTV News",
      ...CANADA_DEPTH_OPT_IN_SOURCES
    ],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES
    ]
  },
  {
    // Validated crisis desks (#6813-#6830): defaults, strategic defaults, and opt-ins.
    introducedNames: [
      ...CRISIS_DESK_ROLLOUT_SOURCES
    ],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...CURATED_REGIONAL_OPT_IN_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...MAJOR_PUBLISHER_DEFAULT_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...BBC_UK_DEFAULT_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...SCIENCE_DEFAULT_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...GERMAN_RSS_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...BRAZIL_OPT_IN_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...COUNTRY_COVERAGE_OPT_IN_SOURCES, "Gulf News"],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  },
  {
    introducedNames: [...PUBLISHER_DIRECT_OPT_IN_SOURCES],
    protectedNames: [
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...CANADA_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
      ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
    ]
  }
];
var FREE_CAP_PROTECTED_SOURCES = [
  ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
  ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
  ...CANADA_EN_DEFAULT_SOURCES,
  ...CRISIS_FLOOR_EN_DEFAULT_SOURCES,
  ...CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES
];
function getStrategicDefaultSources() {
  const strategic = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(FULL_FEEDS_META)) {
    for (const feed of feeds) {
      if (feed.strategicDefault) strategic.add(feed.name);
    }
  }
  for (const feed of INTEL_SOURCES_META) {
    if (feed.strategicDefault) strategic.add(feed.name);
  }
  return strategic;
}
var DEFAULT_ENABLED_SOURCES = {
  politics: [
    "BBC World",
    "Guardian World",
    "AP News",
    "Reuters World",
    "CNN World",
    "New York Times World",
    "Washington Post World",
    "The Economist",
    "The Independent"
  ],
  // Canada pack (#5960/#6604/#6605): CBC News + CTV News + Toronto Star
  // default-on for North America keyCountry CA (floors.CA = 3). Globe and Mail
  // + Global News remain catalog opt-in (arctic pack). Remaining depth names
  // are catalog opt-in. FR sources are locale-boosted only. CTV's digest reads its news sitemap;
  // the browser uses Google News.
  us: ["Reuters US", "NPR News", "PBS NewsHour", "ABC News", "CBS News", "NBC News", "Wall Street Journal", "Politico", "The Hill", "CBC News", "CTV News", "Toronto Star"],
  // Europe defaults — Ukraine war frontline (#5949) + UA/RU balance rule (#5950):
  // ≥1 dedicated UA primary (Kyiv Independent) + ≥1 independent RU (Meduza, Moscow Times).
  // PL frontline: TVN24 + Rzeczpospolita (not all three PL; noise control).
  // TASS/RT never default-on. Extra UA outlets deferred to #5951.
  // HU/EL locale packs remain locale-boosted only, not EN default-on.
  // Eastern flank (#5952): Daily Sabah (EN Turkey) + ERR News (EN Baltic) as
  // default-on; RO/BG/CS feeds stay locale-boosted (lang tags).
  europe: [
    "France 24",
    "EuroNews",
    "Le Monde",
    "DW News",
    "Tagesschau",
    "ANSA",
    "NOS Nieuws",
    "SVT Nyheter",
    "Balkan Insight",
    ...EASTERN_FLANK_EN_DEFAULT_SOURCES,
    ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
    // Periphery packs (#5953) — Caucasus, Belarus/Moldova
    ...CAUCASUS_EN_DEFAULT_SOURCES,
    "Sky News",
    ...BBC_UK_DEFAULT_SOURCES
  ],
  middleeast: ["BBC Middle East", "Al Jazeera", "Al Arabiya", "Guardian ME", "BBC Persian", "Iran International", "IRNA", "Mehr News", "Haaretz", "Jerusalem Post", "Ynetnews", "Asharq News", "The National", "Gulf News", "Yemen Online", "Syria Direct", "+972 Magazine", "Naharnet Lebanon", "Libya Herald", "Egypt Independent", "Times of Israel", "Middle East Eye"],
  africa: [
    "BBC Africa",
    "News24",
    "Africanews",
    "Jeune Afrique",
    "Africa News",
    "Premium Times",
    "Channels TV",
    "Sahel Crisis",
    ...AFRICA_DEPTH_EN_DEFAULT_SOURCES,
    "Daily Nation",
    "The Guardian Post"
  ],
  latam: ["BBC Latin America", "Reuters LatAm", "InSight Crime", "Mexico News Daily", "Clar\xEDn", "Primicias", "Infobae Americas", "El Universo", "HaitiLibre English", "Caracas Chronicles", "Havana Times"],
  asia: [
    "BBC Asia",
    "The Diplomat",
    "South China Morning Post",
    "Reuters Asia",
    "Reuters India",
    "Nikkei Asia",
    "CNA",
    "Asia News",
    "The Hindu",
    ...CENTRAL_ASIA_EN_DEFAULT_SOURCES,
    ...INDO_PACIFIC_EN_DEFAULT_SOURCES,
    "Amu TV",
    "The Daily Star",
    "Japan Times"
  ],
  tech: ["Hacker News", "Ars Technica", "The Verge", "MIT Tech Review"],
  ai: ["AI News", "VentureBeat AI", "The Verge AI", "MIT Tech Review", "ArXiv AI"],
  finance: ["CNBC", "MarketWatch", "Yahoo Finance", "Financial Times", "Reuters Business"],
  gov: ["White House", "State Dept", "Pentagon", "UN News", "CISA", "Treasury", "DOJ", "CDC"],
  layoffs: ["Layoffs.fyi", "TechCrunch Layoffs", "Layoffs News"],
  thinktanks: ["Foreign Policy", "Atlantic Council", "Foreign Affairs", "CSIS", "RAND", "Brookings", "Carnegie", "War on the Rocks", "ISW"],
  crisis: ["CrisisWatch", "IAEA", "WHO", "UNHCR"],
  energy: ["Oil & Gas", "Nuclear Energy", "Reuters Energy", "Mining & Resources"],
  science: [...SCIENCE_DEFAULT_SOURCES]
};
var DEFAULT_ENABLED_INTEL = [
  "Defense One",
  "Breaking Defense",
  "The War Zone",
  "Defense News",
  "Military Times",
  "USNI News",
  "Bellingcat",
  "Krebs Security"
];
function getExplicitDefaultEnabledSources() {
  const s = /* @__PURE__ */ new Set();
  for (const names of Object.values(DEFAULT_ENABLED_SOURCES)) names.forEach((n) => s.add(n));
  DEFAULT_ENABLED_INTEL.forEach((n) => s.add(n));
  return s;
}
function getAllDefaultEnabledSources() {
  const s = getExplicitDefaultEnabledSources();
  for (const name of getStrategicDefaultSources()) s.add(name);
  return s;
}
function getLanguageMatchedSources(locale) {
  const lang = (locale.split("-")[0] ?? "en").toLowerCase();
  const boosted = /* @__PURE__ */ new Set();
  if (lang === "en") return boosted;
  const allFeeds = [...Object.values(FULL_FEEDS_META).flat(), ...INTEL_SOURCES_META];
  for (const f of allFeeds) {
    if (f.lang === lang) boosted.add(f.name);
    if (f.urlLangs?.includes(lang)) boosted.add(f.name);
  }
  return boosted;
}
function getLocaleBoostedSources(locale) {
  const sources = getLanguageMatchedSources(locale);
  for (const name of [...BRAZIL_OPT_IN_SOURCES, ...COUNTRY_COVERAGE_OPT_IN_SOURCES, ...PUBLISHER_DIRECT_OPT_IN_SOURCES]) {
    sources.delete(name);
  }
  return sources;
}
function computeDefaultDisabledSources(locale) {
  const enabled = getAllDefaultEnabledSources();
  if (locale) {
    for (const name of getLocaleBoostedSources(locale)) enabled.add(name);
  }
  const all = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(FULL_FEEDS_META)) for (const f of feeds) all.add(f.name);
  for (const f of INTEL_SOURCES_META) all.add(f.name);
  return [...all].filter((name) => !enabled.has(name));
}
var PRE_ROLLOUT_RECONCILIATION_DEFAULTS = [
  "Ukrainska Pravda EN",
  "NV EN",
  "NewsMaker"
];
function computePreStrategicDefaultDisabledSources(locale) {
  const enabled = getExplicitDefaultEnabledSources();
  for (const name of PRE_ROLLOUT_RECONCILIATION_DEFAULTS) enabled.add(name);
  if (locale) {
    for (const name of getLanguageMatchedSources(locale)) enabled.add(name);
  }
  const all = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(FULL_FEEDS_META)) for (const feed of feeds) all.add(feed.name);
  for (const feed of INTEL_SOURCES_META) all.add(feed.name);
  return [...all].filter((name) => !enabled.has(name));
}
function computePreRegionalFeedRolloutDefaultDisabledSources(locale) {
  const introduced = new Set(
    REGIONAL_FEED_ROLLOUT_STAGES.flatMap((stage) => [...stage.introducedNames])
  );
  return computePreStrategicDefaultDisabledSources(locale).filter((name) => !introduced.has(name));
}
function computeLegacyDefaultDisabledSources() {
  const disabled = new Set(computePreStrategicDefaultDisabledSources());
  for (const name of FRONTLINE_EUROPE_PROTECTED_SOURCES) disabled.add(name);
  return [...disabled];
}
function getTotalFeedCount() {
  const all = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(FULL_FEEDS_META)) for (const f of feeds) all.add(f.name);
  for (const f of INTEL_SOURCES_META) all.add(f.name);
  return all.size;
}
if (define_import_meta_env_default.DEV) {
  const allFeedNames = /* @__PURE__ */ new Set();
  for (const feeds of Object.values(FULL_FEEDS_META)) for (const f of feeds) allFeedNames.add(f.name);
  for (const f of INTEL_SOURCES_META) allFeedNames.add(f.name);
  const defaultEnabled = getAllDefaultEnabledSources();
  for (const name of defaultEnabled) {
    if (!allFeedNames.has(name)) console.error(`[feeds] DEFAULT_ENABLED name "${name}" not found in FULL_FEEDS_META!`);
  }
  console.log(`[feeds] ${defaultEnabled.size} unique default-enabled sources / ${allFeedNames.size} total`);
}
var ALERT_KEYWORDS = [
  "war",
  "invasion",
  "military",
  "nuclear",
  "sanctions",
  "missile",
  "airstrike",
  "drone strike",
  "troops deployed",
  "armed conflict",
  "bombing",
  "casualties",
  "ceasefire",
  "peace treaty",
  "nato",
  "coup",
  "martial law",
  "assassination",
  "terrorist",
  "terror attack",
  "cyber attack",
  "hostage",
  "evacuation order"
];
var ALERT_EXCLUSIONS = [
  "protein",
  "couples",
  "relationship",
  "dating",
  "diet",
  "fitness",
  "recipe",
  "cooking",
  "shopping",
  "fashion",
  "celebrity",
  "movie",
  "tv show",
  "sports",
  "game",
  "concert",
  "festival",
  "wedding",
  "vacation",
  "travel tips",
  "life hack",
  "self-care",
  "wellness"
];

// src/config/feeds.ts
var proxyCatalogUrl = (url) => /^https?:\/\//.test(url) ? rssProxyUrl(url) : url;
function proxied(feed) {
  const url = typeof feed.url === "string" ? proxyCatalogUrl(feed.url) : Object.fromEntries(Object.entries(feed.url).map(([lang, href]) => [lang, proxyCatalogUrl(href)]));
  return { ...feed, url };
}
function browserFeeds(edition) {
  return Object.fromEntries(
    Object.entries(browserCategoryFeeds(BROWSER_NEWS_CATALOG, edition)).map(([category, feeds]) => [category, feeds.map(proxied)])
  );
}
var FULL_FEEDS = browserFeeds("full");
var TECH_FEEDS = browserFeeds("tech");
var FINANCE_FEEDS = browserFeeds("finance");
var HAPPY_FEEDS = browserFeeds("happy");
var COMMODITY_FEEDS = browserFeeds("commodity");
var ENERGY_FEEDS = browserFeeds("energy");
var FEEDS = SITE_VARIANT === "tech" ? TECH_FEEDS : SITE_VARIANT === "finance" ? FINANCE_FEEDS : SITE_VARIANT === "happy" ? HAPPY_FEEDS : SITE_VARIANT === "commodity" ? COMMODITY_FEEDS : SITE_VARIANT === "energy" ? ENERGY_FEEDS : FULL_FEEDS;
var ON_DEMAND_FEEDS = browserFeeds("ondemand");
var CANONICAL_FEEDS = mergeCanonicalFeeds([
  FULL_FEEDS,
  TECH_FEEDS,
  FINANCE_FEEDS,
  COMMODITY_FEEDS,
  ENERGY_FEEDS,
  HAPPY_FEEDS,
  ON_DEMAND_FEEDS
]);
var INTEL_SOURCES = browserIntelSources(BROWSER_NEWS_CATALOG).map(proxied);
export {
  ALERT_EXCLUSIONS,
  ALERT_KEYWORDS,
  BBC_UK_DEFAULT_SOURCES,
  BRAZIL_OPT_IN_SOURCES,
  CANADA_ARCTIC_OPT_IN_SOURCES,
  CANADA_DEPTH_OPT_IN_SOURCES,
  CANADA_EN_DEFAULT_SOURCES,
  CANONICAL_FEEDS,
  CANONICAL_FEEDS_META,
  COUNTRY_COVERAGE_OPT_IN_SOURCES,
  CRISIS_DESK_ROLLOUT_SOURCES,
  CRISIS_FLOOR_EN_DEFAULT_SOURCES,
  CRISIS_FLOOR_OPT_IN_SOURCES,
  CRISIS_FLOOR_STRATEGIC_DEFAULT_SOURCES,
  CURATED_REGIONAL_OPT_IN_SOURCES,
  DEFAULT_ENABLED_INTEL,
  DEFAULT_ENABLED_SOURCES,
  FEEDS,
  FEEDS_META,
  FREE_CAP_PROTECTED_SOURCES,
  FRONTLINE_EUROPE_PROTECTED_SOURCES,
  FULL_FEEDS,
  FULL_FEEDS_META,
  GERMAN_RSS_SOURCES,
  INTEL_SOURCES,
  INTEL_SOURCES_META,
  MAJOR_PUBLISHER_DEFAULT_SOURCES,
  ON_DEMAND_FEEDS,
  ON_DEMAND_FEEDS_META,
  PUBLISHER_DIRECT_OPT_IN_SOURCES,
  REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
  REGIONAL_FEED_ROLLOUT_OPT_IN_SOURCES,
  REGIONAL_FEED_ROLLOUT_STAGES,
  SCIENCE_DEFAULT_SOURCES,
  SOURCE_REGION_MAP,
  computeDefaultDisabledSources,
  computeLegacyDefaultDisabledSources,
  computePreRegionalFeedRolloutDefaultDisabledSources,
  computePreStrategicDefaultDisabledSources,
  digestEditionsFor,
  getAllDefaultEnabledSources,
  getLanguageMatchedSources,
  getLocaleBoostedSources,
  getSourcePanelId,
  getStrategicDefaultSources,
  getTotalFeedCount,
  listConfiguredFeedNames
};
