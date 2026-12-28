// <define:import.meta.env>
var define_import_meta_env_default = { DEV: false, PROD: true, SSR: false, MODE: "test", BASE_URL: "/", VITE_VARIANT: "full", VITE_RSS_DIRECT_TO_RELAY: "false" };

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

// src/config/news-catalog.meta.generated.ts
var BROWSER_NEWS_CATALOG_META = { "version": 3, "editions": { "full": { "politics": ["BBC World", "Guardian World", "AP News", "Reuters World", "CNN World", "Trump - Truth Social", "New York Times World", "Washington Post World", "The Economist", "The Independent", "NPR World"], "us": ["Reuters US", "NPR News", "PBS NewsHour", "ABC News", "CBS News", "NBC News", "Wall Street Journal", "Politico", "The Hill", "Axios", "Fox News", "CBC News", "Globe and Mail", "Global News", "Toronto Star", "National Post", "Financial Post", "iPolitics", "The Narwhal", "The Tyee", ["Radio-Canada", "fr", "fr"], ["La Presse", "fr", "fr"], ["Le Devoir", "fr", "fr"], ["TVA Nouvelles", "fr", "fr"], "Vancouver Sun", "Calgary Herald", "Winnipeg Free Press", "Ottawa Citizen", "Edmonton Journal", "Maclean's", "The Province", "CTV News", "CP24", "Montreal Gazette", "ProPublica", "The Atlantic"], "europe": [["France 24", "", "", 0, ["en", "fr", "es", "ar"]], ["EuroNews", "", "", 0, ["en", "fr", "de", "it", "es", "pt", "ru", "el"]], ["Le Monde", "", "", 0, ["en", "fr"]], ["DW News", "", "", 0, ["en", "de", "es"]], "Telegraph", "Interfax EN", ["El Pa\xEDs", "es", "es"], ["El Mundo", "es", "es"], ["BBC Mundo", "es", "es"], ["Tagesschau", "de", "de"], ["Bild", "de", "de"], ["Der Spiegel", "de", "de"], ["Die Zeit", "de", "de"], ["Handelsblatt", "de", "de"], ["Welt", "de", "de"], ["ANSA", "it", "it"], ["Corriere della Sera", "it", "it"], ["Repubblica", "it", "it"], ["NOS Nieuws", "nl", "nl"], ["NRC", "nl", "nl"], ["De Telegraaf", "nl", "nl"], ["SVT Nyheter", "sv", "sv"], ["Dagens Nyheter", "sv", "sv"], ["Svenska Dagbladet", "sv", "sv"], "Yle News", "NRK", "Aftenposten", "DR Nyheder", "Arctic Today", ["BBC Turkce", "tr", "tr"], ["DW Turkish", "tr", "tr"], ["Hurriyet", "tr", "", 1], "Daily Sabah", ["TVN24", "", "", 0, ["en", "pl"]], ["Polsat News", "pl", "", 1], ["Rzeczpospolita", "", "", 0, ["en", "pl"]], ["PAP", "pl", "pl"], ["Gazeta Wyborcza", "pl", "pl"], ["Polityka", "pl", "pl"], ["Onet", "pl", "pl"], ["OKO.press", "pl", "pl"], ["TVP Info", "pl", "pl"], ["Telex", "hu", "hu"], ["Index.hu", "hu", "hu"], ["HVG", "hu", "hu"], ["444.hu", "hu", "hu"], ["24.hu", "hu", "hu"], ["H\xEDrad\xF3", "hu", "hu"], ["Portfolio.hu", "hu", "hu"], ["ATV", "hu", "hu"], ["Seznam Zpr\xE1vy", "cs", "cs"], ["N1 Croatia", "hr", "hr"], ["Index.hr", "hr", "hr"], ["Jutarnji list", "hr", "hr"], "Balkan Insight", ["Digi24", "ro", "ro"], ["HotNews", "ro", "ro"], ["G4Media", "ro", "ro"], ["Dnevnik", "bg", "bg"], ["Kathimerini", "el", "", 1], ["Naftemporiki", "el", "el"], ["in.gr", "el", "el"], ["iefimerida", "el", "el"], ["Proto Thema", "el", "el"], ["ERT", "el", "el"], ["AMNA", "el", "el"], ["Ta Nea", "el", "el"], ["Liberal GR", "el", "el"], ["CNN Greece", "el", "el"], "ERR News", "LRT English", "LSM English", ["BBC Russian", "ru", "ru"], ["Interfax RU", "ru", "ru"], ["Meduza", "", "", 0, ["en", "ru"]], ["Novaya Gazeta Europe", "ru", "ru"], "TASS", "RT", "RT Russia", "Kyiv Independent", ["Ukrinform", "", "", 0, ["en", "uk"]], ["Suspilne", "", "", 0, ["en", "uk"]], "Ukrainska Pravda EN", "NV EN", "Hromadske EN", ["Ukrainska Pravda", "uk", "uk"], ["Hromadske", "uk", "uk"], ["Bihus.Info", "uk", "uk"], ["Slidstvo.Info", "uk", "uk"], ["ZN.UA", "uk", "uk"], ["UNIAN", "uk", "uk"], ["BBC Ukrainian", "uk", "uk"], "Moscow Times", "Civil.ge", "OC Media", "JAMnews", "Azertag", "Armenpress", "Zerkalo", ["NewsMaker", "ru", "ru"], ["Ziarul de Gard\u0103", "ro", "ro"], "Sky News", "BBC UK", "BBC Northern Ireland", ["Deutschlandfunk", "de", "", 2], ["ZDFheute", "de", "", 2], ["15min.lt", "lt", "", 2], ["24.kg", "ru", "", 2], ["24ur.com", "sl", "", 2], ["AP \u2014 Denmark", "en", "", 2], ["AP \u2014 Liechtenstein", "en", "", 2], ["AP \u2014 Montenegro", "en", "", 2], ["AP \u2014 North Macedonia", "en", "", 2], ["AP \u2014 Vatican City", "en", "", 2], ["ABC News Albania", "sq", "", 2], ["Akipress", "en", "", 2], ["Aktuality.sk", "sk", "", 2], ["Asia-Plus", "ru", "", 2], ["Avesta", "ru", "", 2], ["Azadliq Radiosu (RFE/RL - Azerbaijan)", "az", "", 2], ["BBC \u2014 Liechtenstein", "en", "", 2], ["BBC \u2014 Vatican City", "en", "", 2], ["Belsat TV", "be", "", 2], ["Bondia", "ca", "", 2], ["Chronicles of Turkmenistan", "ru", "", 2], ["CivilNet", "hy", "", 2], ["Cyprus Mail", "en", "", 2], ["Cyprus News Agency", "en", "", 2], ["DELFI Lithuania", "lt", "", 2], ["Dagsavisen", "no", "", 2], ["Danas", "sr", "", 2], ["De Standaard", "nl", "", 2], ["Delfi Latvia", "lv", "", 2], ["Delo", "sl", "", 2], ["Denn\xEDk N", "sk", "", 2], ["Der Standard", "de", "", 2], ["Diari d'Andorra", "ca", "", 2], ["Die Presse", "de", "", 2], ["Diena", "lv", "", 2], ["EVN Report", "en", "", 2], ["El Peri\xF2dic d'Andorra", "ca", "", 2], ["Euroradio", "be", "", 2], ["Expresso", "pt", "", 2], ["Falter", "de", "", 2], ["Franceinfo", "fr", "", 2], ["Gazeta.uz", "uz", "", 2], ["Giornale.sm", "it", "", 2], ["Guardian \u2014 Liechtenstein", "en", "", 2], ["Helsingin Sanomat", "fi", "", 2], ["Hetq", "hy", "", 2], ["Hospod\xE1\u0159sk\xE9 noviny", "cs", "", 2], ["Hufvudstadsbladet", "sv", "", 2], ["Iceland Review", "en", "", 2], ["Il Post", "it", "", 2], ["Informburo.kz", "ru", "", 2], ["Insajder", "sr", "", 2], ["Ir", "lv", "", 2], ["Irish Independent", "en", "", 2], ["Jyllands-Posten", "da", "", 2], ["KRIK", "sr", "", 2], ["Kallxo", "sq", "", 2], ["Klix.ba", "bs", "", 2], ["Kloop.kg", "ru", "", 2], ["Koha", "sq", "", 2], ["Kosovo 2.0", "sq", "", 2], ["Kun.uz", "uz", "", 2], ["Le Soir", "fr", "", 2], ["Le Temps", "fr", "", 2], ["Libertas.sm", "it", "", 2], ["Lib\xE9ration", "fr", "", 2], ["Liechtensteiner Vaterland", "de", "", 2], ["Luxemburger Wort", "de", "", 2], ["Makfax", "mk", "", 2], ["Mediapool.bg", "bg", "", 2], ["Meta.mk", "mk", "", 2], ["Meydan TV", "az", "", 2], ["Moldova 1", "ro", "", 2], ["Monaco Life", "en", "", 2], ["Monaco Tribune", "fr", "", 2], ["Monaco-Matin", "fr", "", 2], ["N1 Bosna i Hercegovina", "bs", "", 2], ["N1 Info", "sr", "", 2], ["Nasha Niva", "be", "", 2], ["Netgazeti", "ka", "", 2], ["Neue Z\xFCrcher Zeitung", "de", "", 2], ["Novi list", "hr", "", 2], ["ORF.at", "de", "", 2], ["Observador", "pt", "", 2], ["Oslobo\u0111enje", "bs", "", 2], ["Phileleftheros", "el", "", 2], ["Podrobno.uz", "ru", "", 2], ["Politis", "el", "", 2], ["Postimees", "et", "", 2], ["RTBF Info", "fr", "", 2], ["RTL Luxembourg", "de", "", 2], ["RTL Nieuws", "nl", "", 2], ["RTP Not\xEDcias", "pt", "", 2], ["RTV Slovenija", "sl", "", 2], ["RTVE Noticias", "es", "", 2], ["RT\xC9 News", "en", "", 2], ["Radio Azatlyk", "tk", "", 2], ["Radio Azattyk", "ky", "", 2], ["Radio Azattyq", "kk", "", 2], ["Radio Ozodi", "tg", "", 2], ["Radio Prague International", "en", "", 2], ["Recorder", "ro", "", 2], ["Reporter.al", "sq", "", 2], ["Reuters \u2014 Andorra", "en", "", 2], ["Reuters \u2014 Bulgaria", "en", "", 2], ["Reuters \u2014 Denmark", "en", "", 2], ["Reuters \u2014 Estonia", "en", "", 2], ["Reuters \u2014 Iceland", "en", "", 2], ["Reuters \u2014 Monaco", "en", "", 2], ["Reuters \u2014 Montenegro", "en", "", 2], ["Reuters \u2014 Portugal", "en", "", 2], ["Reuters \u2014 Vatican City", "en", "", 2], ["R\xDAV (R\xEDkis\xFAtvarpi\xF0)", "is", "", 2], ["San Marino Fixing", "it", "", 2], ["San Marino RTV", "it", "", 2], ["Schweizer Radio und Fernsehen (SRF)", "de", "", 2], ["Sme", "sk", "", 2], ["Sveriges Radio", "sv", "", 2], ["TA3", "sk", "", 2], ["TV 2", "no", "", 2], ["TV8", "ro", "", 2], ["Tages-Anzeiger", "de", "", 2], ["The Insider", "ru", "", 2], ["The Irish Times", "en", "", 2], ["The Reykjav\xEDk Grapevine", "en", "", 2], ["The Sofia Globe", "en", "", 2], ["The Tashkent Times", "en", "", 2], ["TheJournal.ie", "en", "", 2], ["Tirana Times", "en", "", 2], ["Turan", "az", "", 2], ["Turkmen.news", "ru", "", 2], ["Turun Sanomat", "fi", "", 2], ["VRT NWS", "nl", "", 2], ["Vatican News English", "en", "", 2], ["Verslo \u017Einios", "lt", "", 2], ["Vijesti", "cnr", "", 2], ["Vlast.kz", "ru", "", 2], ["Woxx", "de", "", 2], ["Your.tj", "ru", "", 2], ["de Volkskrant", "nl", "", 2], ["elDiario.es", "es", "", 2], ["\xC4rip\xE4ev", "et", "", 2], ["\u010CT24", "cs", "", 2], ["Le Quotidien Luxembourg", "fr", "", 2], ["N1 Slovenia", "sl", "", 2], "BBC News", "Guardian UK", "Channel 4 News", ["Le Monde \xE0 la une", "fr", "", 2], ["Le Monde International", "fr", "", 2], ["Le Figaro", "fr", "", 2], ["L'Express", "fr", "", 2], ["Le Nouvel Obs", "fr", "", 2], ["Courrier international", "fr", "", 2], ["France 24 Fran\xE7ais", "fr", "", 2], ["RFI", "fr", "", 2], ["TV5Monde Info", "fr", "", 2], ["CERT-FR", "fr", "fr"], "EU Civil Protection", ["ICI (France Bleu)", "fr", "fr"], ["Ouest-France", "fr", "fr"], ["Sud Ouest", "fr", "fr"], ["La D\xE9p\xEAche du Midi", "fr", "fr"], ["Le Progr\xE8s", "fr", "fr"], ["Derni\xE8res Nouvelles d'Alsace", "fr", "fr"], ["Nice-Matin", "fr", "fr"], ["BFMTV Police-Justice", "fr", "fr"]], "middleeast": ["BBC Middle East", ["Al Jazeera", "", "", 0, ["en", "ar"]], ["Al Arabiya", "", "", 0, ["en", "ar"]], "Guardian ME", ["BBC Persian", "", "fa"], "Iran International", "Fars News", "IRNA", "Mehr News", "Haaretz", "Jerusalem Post", "Ynetnews", "Arab News", "The National", "Oman Observer", "Asharq Business", ["Asharq News", "ar", "ar"], "Rudaw", "Yemen Online", "Sana'a Center", "Syria Direct", "Enab Baladi English", "+972 Magazine", "WAFA English", "Naharnet Lebanon", "L'Orient Today", ["Annahar", "ar", "", 1], "Libya Herald", "Egypt Independent", "Mada Masr", "Times of Israel", "Middle East Eye", ["AP \u2014 Bahrain", "en", "", 2], ["Ahram Online", "en", "", 2], ["Al Mada Newspaper", "ar", "", 2], ["Al Wasat", "ar", "", 2], ["Al-Ayam (\u0627\u0644\u0623\u064A\u0627\u0645)", "ar", "", 2], ["Al-Jumhuriya", "ar", "", 2], ["Al-Quds Newspaper", "ar", "", 2], ["Al-Roya", "ar", "", 2], ["Al-Sumaria", "ar", "", 2], ["Alg\xE9rie Presse Service", "ar", "", 2], ["Ammon News", "ar", "", 2], ["Arab Times Kuwait", "en", "", 2], ["Bahrain Mirror", "ar", "", 2], ["BirG\xFCn", "tr", "", 2], ["Cumhuriyet", "tr", "", 2], ["Daily News Egypt", "en", "", 2], ["Doha News", "en", "", 2], ["El Khabar", "ar", "", 2], ["Entekhab.ir", "fa", "", 2], ["Evrensel", "tr", "", 2], ["Gulf Daily News", "en", "", 2], ["Gulf News", "en", "", 2], ["Gulf Times", "en", "", 2], ["Hespress", "ar", "", 2], ["Inkyfada", "fr", "", 2], ["Jordan News", "en", "", 2], ["Khaleej Times", "en", "", 2], ["Kuwait News Agency", "en", "", 2], ["Kuwait Times", "en", "", 2], ["La Nation", "fr", "", 2], ["La Presse de Tunisie", "fr", "", 2], ["La Voix de Djibouti", "fr", "", 2], ["Le Desk", "fr", "", 2], ["MaltaToday", "en", "", 2], ["Morocco World News", "en", "", 2], ["Mosaique FM", "ar", "", 2], ["Muscat Daily", "en", "", 2], ["Nawaat", "ar", "", 2], ["Newsbook Malta", "mt", "", 2], ["Palestine News Network", "en", "", 2], ["RTD Djibouti", "fr", "", 2], ["Reuters \u2014 Algeria", "en", "", 2], ["Reuters \u2014 Bahrain", "en", "", 2], ["Reuters \u2014 Djibouti", "en", "", 2], ["Reuters \u2014 Jordan", "en", "", 2], ["Reuters \u2014 Kuwait", "en", "", 2], ["Reuters \u2014 Libya", "en", "", 2], ["Reuters \u2014 Palestinian Territories", "en", "", 2], ["Reuters \u2014 Saudi Arabia", "en", "", 2], ["Reuters \u2014 United Arab Emirates", "en", "", 2], ["Reuters \u2014 Yemen", "en", "", 2], ["Saudi Gazette", "en", "", 2], ["Shafaq News", "ar", "", 2], ["Shargh Daily", "fa", "", 2], ["TSA Alg\xE9rie (Tout Sur l'Alg\xE9rie)", "fr", "", 2], ["TelQuel", "fr", "", 2], ["The Jordan Times", "en", "", 2], ["The Libya Observer", "en", "", 2], ["The Peninsula Qatar", "en", "", 2], ["The Public Source", "en", "", 2], ["The Shift News", "en", "", 2], ["The Syrian Observer", "en", "", 2], ["Times of Malta", "en", "", 2], ["Times of Oman", "en", "", 2]], "tech": ["Hacker News", "Ars Technica", "The Verge", "MIT Tech Review", "Wired"], "ai": ["AI News", "VentureBeat AI", "The Verge AI", ["MIT Tech Review", "", "", 0, null, null, "u0"], "ArXiv AI"], "finance": ["CNBC", "MarketWatch", "Yahoo Finance", "Financial Times", "Reuters Business", "Fox Business", "Business Insider", "GlobeNewswire", "Business Wire", "PR Newswire", "Chainwire", "Coinbase Blog", "Binance Announcements", ["Jin10", "zh", "zh"]], "gov": ["White House", "White House Actions", "State Dept", "Pentagon", "Treasury", "DOJ", "Federal Reserve", "SEC", "CDC", "FEMA", "DHS", "U.S. Trade Representative", "UN News", "CISA"], "layoffs": [["Layoffs.fyi", "", "", 0, null, null, "u1"], "TechCrunch Layoffs", "Layoffs News"], "thinktanks": ["Foreign Policy", "Atlantic Council", "Foreign Affairs", "CSIS", "RAND", "Brookings", "Carnegie", "War on the Rocks", "Responsible Statecraft", "RUSI", "FPRI", "ISW"], "crisis": ["CrisisWatch", "IAEA", "WHO", "UNHCR"], "africa": ["Guardian Africa", "France 24 Africa", "Africa News", "Sahel Crisis", "News24", "BBC Africa", ["Jeune Afrique", "fr", "", 1], ["Africanews", "", "", 0, ["en", "fr"]], ["BBC Afrique", "fr", "fr"], "Premium Times", "Vanguard Nigeria", "Channels TV", "Daily Trust", "ThisDay", "Radio Tamazuj", "The Reporter Ethiopia", "Ethiopia Insight", "Dabanga Sudan", "Hiiraan Online", ["Actualite.cd", "fr", "fr"], ["Radio Okapi", "fr", "fr"], "MyJoyOnline", "Citi Newsroom", ["Le Quotidien", "fr", "fr"], "RFI Afrique", ["Studio Tamani", "fr", "", 1], ["leFaso.net", "fr", "", 1], ["ActuNiger", "fr", "", 1], ["A\xEFr Info", "fr", "fr"], "Daily Nation", "The Guardian Post", ["Tchadinfos", "fr", "fr"], ["Alwihda Info", "fr", "fr"], ["Radio Ndeke Luka", "fr", "fr"], ["2424.mg", "fr", "", 2], ["A Na\xE7\xE3o", "pt", "", 2], ["AHORAEG Guinea Ecuatorial", "es", "", 2], ["AP \u2014 Comoros", "en", "", 2], ["AP \u2014 Equatorial Guinea", "en", "", 2], ["AP \u2014 Eritrea", "en", "", 2], ["AP \u2014 Eswatini", "en", "", 2], ["AP \u2014 Guinea-Bissau", "en", "", 2], ["AP \u2014 Seychelles", "en", "", 2], ["AP \u2014 Zambia", "en", "", 2], ["Addis Fortune", "en", "", 2], ["Addis Standard", "en", "", 2], ["Agence Ivoirienne de Presse (AIP)", "fr", "", 2], ["Agence de Presse Senegalaise (APS)", "fr", "", 2], ["Ag\xEAncia de Not\xEDcias da Guin\xE9 (ANG)", "pt", "", 2], ["Alakhbar", "ar", "", 2], ["Awate.com", "en", "", 2], ["Awoko", "en", "", 2], ["BBC \u2014 Angola", "en", "", 2], ["BBC \u2014 Central African Republic", "en", "", 2], ["BBC \u2014 Comoros", "en", "", 2], ["BBC \u2014 C\xF4te d\u2019Ivoire", "en", "", 2], ["BBC \u2014 Equatorial Guinea", "en", "", 2], ["BBC \u2014 Eswatini", "en", "", 2], ["Burkina24", "fr", "", 2], ["CRTV (Cameroon Radio Television)", "en", "", 2], ["Carta de Mo\xE7ambique", "pt", "", 2], ["Catholic Radio Network", "en", "", 2], ["Citizen TV", "en", "", 2], ["Club of Mozambique", "en", "", 2], ["CongoPage", "fr", "", 2], ["Connection Ivoirienne", "fr", "", 2], ["Corbeau News Centrafrique", "fr", "", 2], ["Daily Maverick", "en", "", 2], ["Daily News", "en", "", 2], ["Expresso das Ilhas", "pt", "", 2], ["Eye Radio", "en", "", 2], ["Foroyaa", "en", "", 2], ["Reuters \u2014 Benin", "en", "", 2], ["FrontPage Africa", "en", "", 2], ["Gabon Actu", "fr", "", 2], ["Gabonews", "fr", "", 2], ["Gabonreview", "fr", "", 2], ["Garowe Online", "en", "", 2], ["Ghana Business News", "en", "", 2], ["Goobjoog News", "so", "", 2], ["Graphic Online", "en", "", 2], ["GroundUp", "en", "", 2], ["Guardian \u2014 Angola", "en", "", 2], ["Guinee7.com", "fr", "", 2], ["Guineematin.com", "fr", "", 2], ["Guin\xE9enews.org", "fr", "", 2], ["Habari Za Comores", "fr", "", 2], ["ITV Tanzania", "sw", "", 2], ["IciLome", "fr", "", 2], ["Inforpress", "pt", "", 2], ["Iwacu", "fr", "", 2], ["Jornal Tropical", "pt", "", 2], ["Journal de Brazza", "fr", "", 2], ["Journal du Mali", "fr", "", 2], ["KT Press", "en", "", 2], ["L'Express Mauritius", "fr", "", 2], ["L'Express de Madagascar", "fr", "", 2], ["L'Union", "fr", "", 2], ["La Nouvelle Tribune", "fr", "", 2], ["Le Calame", "fr", "", 2], ["Le D\xE9fi Media Group", "fr", "", 2], ["Le Jour", "fr", "", 2], ["Le Mauricien", "fr", "", 2], ["Le Pays Tchad", "fr", "", 2], ["Le Potentiel", "fr", "", 2], ["Reuters \u2014 Mali", "en", "", 2], ["Le Sahel", "fr", "", 2], ["Le Soleil", "fr", "", 2], ["Les D\xE9p\xEAches de Brazzaville", "fr", "", 2], ["Lesotho Times", "en", "", 2], ["Liberian Observer", "en", "", 2], ["Linfodrome", "fr", "", 2], ["Lusaka Times", "en", "", 2], ["Madagascar-Tribune.com", "fr", "", 2], ["Mail & Guardian", "en", "", 2], ["Malagen", "en", "", 2], ["Malawi Nyasa Times", "en", "", 2], ["Malawi24", "en", "", 2], ["Matin Libre", "fr", "", 2], ["Midi Madagasikara", "fr", "", 2], ["Mmegi", "en", "", 2], ["Namibia Economist", "en", "", 2], ["New Era", "en", "", 2], ["News Diggers!", "en", "", 2], ["NewsDay Zimbabwe", "en", "", 2], ["Not\xEDcias do Norte", "pt", "", 2], ["O Democrata", "pt", "", 2], ["O Pa\xEDs", "pt", "", 2], ["ORTB Benin", "fr", "", 2], ["PressAfrik", "fr", "", 2], ["Public Eye", "en", "", 2], ["Radio Ergo", "so", "", 2], ["Reuters \u2014 Angola", "en", "", 2], ["Reuters \u2014 Botswana", "en", "", 2], ["Reuters \u2014 Burkina Faso", "en", "", 2], ["Reuters \u2014 Burundi", "en", "", 2], ["Reuters \u2014 Cameroon", "en", "", 2], ["Reuters \u2014 Central African Republic", "en", "", 2], ["Reuters \u2014 Chad", "en", "", 2], ["Reuters \u2014 Comoros", "en", "", 2], ["Reuters \u2014 Congo - Brazzaville", "en", "", 2], ["Reuters \u2014 Congo - Kinshasa", "en", "", 2], ["Reuters \u2014 Equatorial Guinea", "en", "", 2], ["Reuters \u2014 Eritrea", "en", "", 2], ["Reuters \u2014 Guinea", "en", "", 2], ["Reuters \u2014 Guinea-Bissau", "en", "", 2], ["Reuters \u2014 Lesotho", "en", "", 2], ["Reuters \u2014 Liberia", "en", "", 2], ["Reuters \u2014 Mauritania", "en", "", 2], ["Reuters \u2014 Mauritius", "en", "", 2], ["Reuters \u2014 Namibia", "en", "", 2], ["Reuters \u2014 Rwanda", "en", "", 2], ["Reuters \u2014 Seychelles", "en", "", 2], ["Reuters \u2014 Sierra Leone", "en", "", 2], ["Reuters \u2014 Sudan", "en", "", 2], ["Reuters \u2014 Togo", "en", "", 2], ["Reuters \u2014 Zambia", "en", "", 2], ["Reuters \u2014 Zimbabwe", "en", "", 2], ["R\xE1dio Nacional de Angola (RNA)", "pt", "", 2], ["R\xE1dio Somos Todos Primos (RSTP)", "pt", "", 2], ["SOS M\xE9dias Burundi", "fr", "", 2], ["STP-Press", "pt", "", 2], ["Sahara Medias", "ar", "", 2], ["Sahelien.com", "fr", "", 2], ["Setit", "en", "", 2], ["Seychelles Broadcasting Corporation", "crs", "", 2], ["Seychelles Nation", "en", "", 2], ["Studio Kalangou", "fr", "", 2], ["Studio Yafa", "fr", "", 2], ["Sudan Tribune", "ar", "", 2], ["Sudan War Monitor", "ar", "", 2], ["Sudans Post", "en", "", 2], ["Swaziland News", "en", "", 2], ["Taarifa Rwanda", "en", "", 2], ["The Botswana Gazette", "en", "", 2], ["The Calabash Newspaper", "en", "", 2], ["The Chanzo", "en", "", 2], ["The Citizen Tanzania", "en", "", 2], ["The Financial Gazette", "en", "", 2], ["The Independent (Uganda)", "en", "", 2], ["The Monitor Uganda", "en", "", 2], ["The Namibian", "en", "", 2], ["The Nation Malawi", "en", "", 2], ["The New Dawn Liberia", "en", "", 2], ["The New Times Rwanda", "en", "", 2], ["The Observer", "en", "", 2], ["The Point", "en", "", 2], ["The Reporter Lesotho", "en", "", 2], ["The Sierra Leone Telegraph", "en", "", 2], ["The Standard", "en", "", 2], ["The Standard Kenya", "en", "", 2], ["The Star Kenya", "en", "", 2], ["The Times Group Malawi", "en", "", 2], ["The Voice", "en", "", 2], ["The Zimbabwe Independent", "en", "", 2], ["Times of Eswatini", "en", "", 2], ["Togotopnews", "fr", "", 2], ["Togo\u2011Presse", "fr", "", 2], ["T\xE9la N\xF3n", "pt", "", 2], ["Uganda Radio Network (URN)", "en", "", 2], ["Yaga Burundi", "fr", "", 2], ["Zitamar News", "en", "", 2]], "latam": ["Guardian Caribbean", "Latin America", "BBC Latin America", "Reuters LatAm", "Guardian Americas", ["Clar\xEDn", "es", "es"], ["O Globo", "pt", "pt"], ["Folha de S.Paulo", "pt", "pt"], ["Brasil Paralelo", "pt", "pt"], ["El Tiempo", "es", "es"], ["La Silla Vac\xEDa", "", "es"], ["Primicias", "es", "es"], ["Infobae Americas", "es", "es"], ["El Universo", "es", "es"], "Mexico News Daily", "Mexico Security", "AP Mexico", "InSight Crime", "France 24 LatAm", "HaitiLibre English", ["AyiboPost", "fr", "fr"], "Caracas Chronicles", ["Efecto Cocuyo", "es", "es"], "Havana Times", ["14ymedio", "es", "es"], "Guardian Brazil", "Brazil Reports", ["G1 Pol\xEDtica", "pt", "", 2], ["Ag\xEAncia Brasil", "pt", "", 2], ["ABS TV Radio Antigua & Barbuda", "en", "", 2], ["AP \u2014 Dominica", "en", "", 2], ["AP \u2014 El Salvador", "en", "", 2], ["AP \u2014 Panama", "en", "", 2], ["AP \u2014 Paraguay", "en", "", 2], ["AP \u2014 St. Kitts & Nevis", "en", "", 2], ["AP \u2014 St. Vincent & Grenadines", "en", "", 2], ["AP \u2014 Suriname", "en", "", 2], ["AP \u2014 Trinidad & Tobago", "en", "", 2], ["Amandala", "en", "", 2], ["Antigua News Room", "en", "", 2], ["Antigua Observer", "en", "", 2], ["Antigua.news", "en", "", 2], ["BBC \u2014 Barbados", "en", "", 2], ["BBC \u2014 El Salvador", "en", "", 2], ["Barbados Today", "en", "", 2], ["BioBioChile", "es", "", 2], ["Brecha", "es", "", 2], ["CNC3", "en", "", 2], ["CNN Chile", "es", "", 2], ["Caribbean Broadcasting Corporation (CBC)", "en", "", 2], ["Channel 5 Belize", "en", "", 2], ["Ciperchile", "es", "", 2], ["Confidencial", "es", "", 2], ["Criterio.hn", "es", "", 2], ["DBS TV St Lucia", "en", "", 2], ["De Ware Tijd", "nl", "", 2], ["De West", "nl", "", 2], ["Demerara Waves Online News", "en", "", 2], ["Diario Co Latino", "es", "", 2], ["Diario Libre", "es", "", 2], ["Diario de Cuba", "es", "", 2], ["Divergentes", "es", "", 2], ["Dominica News Online", "en", "", 2], ["El Comercio", "es", "", 2], ["El Comercio Peru", "es", "", 2], ["El Deber", "es", "", 2], ["El D\xEDa", "es", "", 2], ["El Espectador", "es", "", 2], ["El Faro", "es", "", 2], ["El Pa\xEDs Uruguay", "es", "", 2], ["El Pitazo", "es", "", 2], ["Emonews", "en", "", 2], ["Expreso", "es", "", 2], ["Eyewitness News", "en", "", 2], ["Grenada Broadcasting Network (GBN)", "en", "", 2], ["Guardian \u2014 Barbados", "en", "", 2], ["Guardian \u2014 Bolivia", "en", "", 2], ["Hoy", "es", "", 2], ["IDL-Reporteros", "es", "", 2], ["Jamaica Information Service (JIS)", "en", "", 2], ["Jamaica Observer", "en", "", 2], ["Kaieteur News", "en", "", 2], ["La Diaria", "es", "", 2], ["La Hora", "es", "", 2], ["La Naci\xF3n", "es", "", 2], ["La Naci\xF3n Argentina", "es", "", 2], ["La Naci\xF3n Paraguay", "es", "", 2], ["La Prensa", "es", "", 2], ["La Prensa Honduras", "es", "", 2], ["La Prensa Nicaragua", "es", "", 2], ["La Rep\xFAblica Colombia", "es", "", 2], ["La Rep\xFAblica Peru", "es", "", 2], ["La Tercera", "es", "", 2], ["Le Nouvelliste", "en", "", 2], ["Los Tiempos", "es", "", 2], ["Love FM", "en", "", 2], ["MercoPress", "en", "", 2], ["NBC Radio", "en", "", 2], ["NOW Grenada", "en", "", 2], ["News Room Guyana", "en", "", 2], ["Nicaragua Investiga", "es", "", 2], ["Plaza P\xFAblica", "es", "", 2], ["Prensa Comunitaria", "es", "", 2], ["Proceso Digital", "es", "", 2], ["P\xE1gina/12", "es", "", 2], ["RPP Noticias", "es", "", 2], ["Radio Jamaica News", "en", "", 2], ["Reforma", "es", "", 2], ["Reuters \u2014 Bolivia", "en", "", 2], ["Reuters \u2014 Costa Rica", "en", "", 2], ["Reuters \u2014 Cuba", "en", "", 2], ["Reuters \u2014 Dominica", "en", "", 2], ["Reuters \u2014 Dominican Republic", "en", "", 2], ["Reuters \u2014 Grenada", "en", "", 2], ["Reuters \u2014 Guatemala", "en", "", 2], ["Reuters \u2014 Guyana", "en", "", 2], ["Reuters \u2014 Honduras", "en", "", 2], ["Reuters \u2014 Mexico", "en", "", 2], ["Reuters \u2014 Panama", "en", "", 2], ["Reuters \u2014 Paraguay", "en", "", 2], ["Reuters \u2014 St. Kitts & Nevis", "en", "", 2], ["St Lucia Times", "en", "", 2], ["St Vincent Times", "en", "", 2], ["Suriname Herald", "nl", "", 2], ["TVN Noticias", "es", "", 2], ["Tal Cual", "es", "", 2], ["Guardian \u2014 Paraguay", "en", "", 2], ["Telenoticias (Teletica)", "es", "", 2], ["The Gleaner", "en", "", 2], ["The Haitian Times", "en", "", 2], ["The Nassau Guardian", "en", "", 2], ["The San Pedro Sun", "en", "", 2], ["The St Lucia Star", "en", "", 2], ["The St. Kitts-Nevis Observer", "en", "", 2], ["The Tico Times", "en", "", 2], ["The Tribune", "en", "", 2], ["The Voice of Saint Lucia", "en", "", 2], ["Trinidad Express", "en", "", 2], ["Trinidad Guardian", "en", "", 2], ["WEE FM Radio Grenada", "en", "", 2], ["WINNFM 98.9", "en", "", 2], ["ZNS Bahamas", "en", "", 2], ["iWitness News", "en", "", 2], ["g1", "pt", "", 2], ["g1 Mundo", "pt", "", 2], ["Folha Mundo", "pt", "", 2], ["Estad\xE3o Pol\xEDtica", "pt", "", 2], ["Estad\xE3o Internacional", "pt", "", 2], ["BBC News Brasil", "pt", "", 2], ["Nexo Jornal", "pt", "", 2], ["DW Brasil", "pt", "", 2], ["RFI Brasil", "pt", "", 2]], "asia": ["Asia News", "BBC Asia", "The Diplomat", "South China Morning Post", "Reuters Asia", "Reuters India", "Xinhua", "Japan Today", "Nikkei Asia", ["Asahi Shimbun", "ja", "", 1], ["The Hindu", "en"], "Indian Express", "NDTV", "India News Network", ["BBC Hindi", "hi", "hi"], ["Aaj Tak", "hi", "hi"], ["NDTV India", "hi", "hi"], ["Amar Ujala", "hi", "hi"], "CNA", ["MIIT (China)", "zh", "", 1], ["MOFCOM (China)", "zh", "", 1], ["Bangkok Post", "th", "", 1], ["Thai PBS", "th", "th"], ["VnExpress", "vi", "", 1], ["Tuoi Tre News", "vi", "vi"], ["Yonhap News", "ko", "", 1], ["Chosun Ilbo", "ko", "ko"], "ABC News Australia", "Guardian Australia", "Guardian Pacific", "France 24 Asia Pacific", "Island Times (Palau)", "Eurasianet", "RFE/RL Central Asia", "The Astana Times", "The Times of Central Asia", "Focus Taiwan", "Taipei Times", "Taiwan News", "Dawn", "Geo News", "Jakarta Post", "Rappler", "The Star (Malaysia)", "Irrawaddy", "Amu TV", "Pajhwok Afghan News", "The Daily Star", "Dhaka Tribune", ["Times of India", "en", "en"], "Japan Times", ["ABS-CBN News", "en", "", 2], ["ANTARA News", "id", "", 2], ["AP \u2014 Kiribati", "en", "", 2], ["AP \u2014 Marshall Islands", "en", "", 2], ["AP \u2014 Micronesia", "en", "", 2], ["AP \u2014 Myanmar (Burma)", "en", "", 2], ["AP \u2014 Nauru", "en", "", 2], ["AP \u2014 Palau", "en", "", 2], ["AP \u2014 Tonga", "en", "", 2], ["AP \u2014 Tuvalu", "en", "", 2], ["AP \u2014 Vanuatu", "en", "", 2], ["Al Jazeera \u2014 Micronesia", "en", "", 2], ["BBC Korean", "ko", "", 2], ["BBC \u2014 Kiribati", "en", "", 2], ["BBC \u2014 Laos", "en", "", 2], ["BBC \u2014 Micronesia", "en", "", 2], ["BBC \u2014 Nauru", "en", "", 2], ["BBC \u2014 Tonga", "en", "", 2], ["BBC \u2014 Tuvalu", "en", "", 2], ["BBC \u2014 Vanuatu", "en", "", 2], ["Bernama", "en", "", 2], ["Bhutan Broadcasting Service", "en", "", 2], ["Borneo Bulletin", "en", "", 2], ["Reuters \u2014 Bhutan", "en", "", 2], ["Business Recorder", "en", "", 2], ["Caixin Global", "en", "", 2], ["CamboJA News", "en", "", 2], ["Daily Mirror Sri Lanka", "en", "", 2], ["Daily NK", "en", "", 2], ["Dhauru", "dv", "", 2], ["EMTV Online", "en", "", 2], ["EconomyNext", "en", "", 2], ["Etilaat Roz", "fa", "", 2], ["Express Tribune", "en", "", 2], ["FBC News", "en", "", 2], ["Fiji Sun", "en", "", 2], ["Fiji Times", "en", "", 2], ["GMA News", "en", "", 2], ["GoGo Mongolia", "mn", "", 2], ["Guardian \u2014 Kiribati", "en", "", 2], ["Guardian \u2014 Laos", "en", "", 2], ["Guardian \u2014 Marshall Islands", "en", "", 2], ["Guardian \u2014 Micronesia", "en", "", 2], ["Guardian \u2014 Nauru", "en", "", 2], ["Guardian \u2014 Palau", "en", "", 2], ["Guardian \u2014 Tuvalu", "en", "", 2], ["Hankyoreh", "ko", "", 2], ["Island Sun", "en", "", 2], ["Islands Business", "en", "", 2], ["Japan Wire by Kyodo News", "en", "", 2], ["Khaosod English", "en", "", 2], ["Kiripost", "en", "", 2], ["Kompas", "id", "", 2], ["Korea Times", "en", "", 2], ["Kuensel", "en", "", 2], ["Laotian Times", "en", "", 2], ["Malay Mail", "en", "", 2], ["Malaysiakini", "en", "", 2], ["Maldives Independent", "en", "", 2], ["Matangi Tonga", "en", "", 2], ["Montsame", "mn", "", 2], ["Mothership", "en", "", 2], ["Myanmar Now", "en", "", 2], ["NHK (\u65E5\u672C\u653E\u9001\u5354\u4F1A)", "ja", "", 2], ["NK News", "en", "", 2], ["Nepali Times", "en", "", 2], ["New Zealand Herald", "en", "", 2], ["News First Sri Lanka", "en", "", 2], ["News.MN", "en", "", 2], ["Newsroom", "en", "", 2], ["Online Khabar", "ne", "", 2], ["Papua New Guinea Post-Courier", "en", "", 2], ["Philippine Daily Inquirer", "en", "", 2], ["Phnom Penh Post", "en", "", 2], ["Prachatai", "th", "", 2], ["Prothom Alo", "bn", "", 2], ["RNZ", "en", "", 2], ["Reuters \u2014 Brunei", "en", "", 2], ["Reuters \u2014 Kiribati", "en", "", 2], ["Reuters \u2014 Laos", "en", "", 2], ["Reuters \u2014 Maldives", "en", "", 2], ["Reuters \u2014 Marshall Islands", "en", "", 2], ["Reuters \u2014 Myanmar (Burma)", "en", "", 2], ["Reuters \u2014 Nauru", "en", "", 2], ["Reuters \u2014 North Korea", "en", "", 2], ["Reuters \u2014 Palau", "en", "", 2], ["Reuters \u2014 Papua New Guinea", "en", "", 2], ["Reuters \u2014 Samoa", "en", "", 2], ["Reuters \u2014 Timor-Leste", "en", "", 2], ["Reuters \u2014 Tonga", "en", "", 2], ["Reuters \u2014 Tuvalu", "en", "", 2], ["Rukhshana Media", "fa", "", 2], ["SBS News", "en", "", 2], ["SIBC", "en", "", 2], ["Samoa Global News", "en", "", 2], ["Samoa Observer", "en", "", 2], ["Scroll.in", "en", "", 2], ["Setopati", "ne", "", 2], ["Sixth Tone", "en", "", 2], ["Solomon Star", "en", "", 2], ["Solomon Times", "en", "", 2], ["Straits Times", "en", "", 2], ["Stuff NZ", "en", "", 2], ["Sun Online", "en", "", 2], ["Sydney Morning Herald", "en", "", 2], ["Talamua Online News", "en", "", 2], ["Tatoli", "tet", "", 2], ["Tempo Indonesia", "id", "", 2], ["Thanh Ni\xEAn", "vi", "", 2], ["The Bhutanese", "en", "", 2], ["The Bruneian", "en", "", 2], ["The Cambodia Daily", "km", "", 2], ["The Dili Weekly", "tet", "", 2], ["The Island", "en", "", 2], ["The Kathmandu Post", "en", "", 2], ["The Korea Herald", "en", "", 2], ["The Marshall Islands Journal", "en", "", 2], ["The National PNG", "en", "", 2], ["The Online Citizen", "en", "", 2], ["The Reporter", "zh", "", 2], ["The Scoop", "en", "", 2], ["The UB Post", "en", "", 2], ["Timor Post", "tet", "", 2], ["VBTC Vanuatu", "bi", "", 2], ["Vanuatu Daily Post", "en", "", 2], ["Vietnam News", "en", "", 2], ["bdnews24", "bn", "", 2], ["Matichon", "th", "", 2]], "energy": ["Oil & Gas", "Nuclear Energy", ["Reuters Energy", "", "", 0, null, null, "u2"], "Mining & Resources"], "science": ["Reuters Science", "Nature News", "BBC Science", "Guardian Science", "ScienceDaily"] }, "tech": { "tech": ["TechCrunch", "The Verge", "Ars Technica", "Hacker News", "MIT Tech Review", "ZDNet", "TechMeme", "Engadget", "Fast Company", "Wired"], "ai": ["AI News", "VentureBeat AI", "The Verge AI", ["MIT Tech Review AI", "", "", 0, null, null, "u0"], "MIT Research", "ArXiv AI", "ArXiv ML", "AI Weekly", "Anthropic News", "OpenAI News"], "startups": ["TechCrunch Startups", "VentureBeat", "Crunchbase News", "SaaStr", "AngelList News", "TechCrunch Venture", "The Information", "Fortune Term Sheet", "PitchBook News", "CB Insights"], "vcblogs": ["Y Combinator Blog", "a16z Blog", "First Round Review", "Sequoia Blog", "Paul Graham Essays", "VC Insights", "Lenny's Newsletter", "Stratechery", "FwdStart Newsletter"], "regionalStartups": ["EU Startups", "Tech.eu", "Sifted (Europe)", "The Next Web", "Tech in Asia", "KrASIA", "SEA Startups", "Asia VC News", "China Startups", "36Kr English", "China Tech Giants", "Japan Startups", "Japan Tech News", "Nikkei Tech", "Korea Tech News", "Korea Startups", "Inc42 (India)", "YourStory", "India Startups", "India Tech News", "SEA Tech News", "Vietnam Tech", "Indonesia Tech", "Taiwan Tech", "LATAM Startups", "Startups LATAM", "Brazil Tech", "FinTech LATAM", "TechCabal (Africa)", "Africa Startups", "Africa Tech News", "TechCentral (South Africa)", "TechAfrica News", "MENA Startups", "MENA Tech News"], "github": ["GitHub Blog", "GitHub Trending", "YC Launches", "Dev Events", "Open Source News"], "ipo": [["IPO News", "", "", 0, null, null, "u3"], "Renaissance IPO", "Tech IPO News"], "funding": ["IPO Filing News", "VC News", "Seed & Pre-Seed", "Startup Funding"], "producthunt": ["Product Hunt"], "outages": ["AWS Status", "Cloud Outages"], "security": ["Krebs Security", "The Hacker News", "Dark Reading", "Schneier", "DataBreaches.net", "The Record", "BleepingComputer", "ACSC Alerts", "ACSC Advisories"], "policy": ["Politico Tech", "AI Regulation", "Tech Antitrust", "EFF News", "EU Digital Policy", "EU Commission Digital", "China Tech Policy", "UK Tech Policy", "India Tech Policy", "Africa Tech Policy"], "thinktanks": ["Brookings Tech", "CSIS Tech", "MIT Tech Policy", "Stanford HAI", "AI Now Institute", "OECD Digital", "EU Tech Policy", "Chatham House Tech", "ISEAS (Singapore)", "ORF Tech (India)", "RIETI (Japan)", "Asia Pacific Tech", "China Tech Analysis", "DigiChina"], "finance": ["CNBC Tech", "MarketWatch Tech", "Yahoo Finance", "Seeking Alpha Tech"], "hardware": ["Tom's Hardware", "SemiAnalysis", "Semiconductor News"], "cloud": ["InfoQ", "The New Stack", "DevOps.com", "Africa Digital Infrastructure"], "dev": ["Dev.to", "Lobsters", "Changelog", "Show HN"], "layoffs": [["Layoffs.fyi", "", "", 0, null, null, "u4"], "TechCrunch Layoffs"], "unicorns": ["Unicorn News", "CB Insights Unicorn", "Decacorn News", "New Unicorns"], "accelerators": ["YC News", "Techstars News", "500 Global News", "Demo Day News", "Startup School"], "podcasts": ["Acquired Episodes", "All-In Podcast", "a16z Insights", "TWIST Episodes", "20VC Episodes", "Lex Fridman Tech", "Verge Shows", "Hard Fork (NYT)", "Pivot Podcast", "Tech Newsletters", "AI Podcasts", "AI Interviews", "How I Built This", "Masters of Scale"] }, "finance": { "markets": [["CNBC", "", "", 0, null, null, "u5"], "MarketWatch", "Yahoo Finance", "Seeking Alpha", "Reuters Markets", "Bloomberg Markets", "Investing.com News", "Fox Business", "Business Insider", "GlobeNewswire", "Business Wire", "PR Newswire"], "forex": ["Forex News", "Dollar Watch", "Central Bank Rates"], "bonds": ["Bond Market", "Treasury Watch", "Corporate Bonds"], "commodities": ["Oil & Gas", "Gold & Metals", "Agriculture", "Commodity Trading"], "crypto": ["CoinDesk", "Cointelegraph", "The Block", "Crypto News", "DeFi News", "Decrypt", "The Defiant", "Bitcoin Magazine", "DL News", "CryptoSlate", "Unchained", "Wu Blockchain", "Messari", "Bloomberg Crypto", "Chainwire", "Coinbase Blog", "Binance Announcements", ["Jin10", "zh", "zh"], "Reuters Crypto", "NFT News", "Stablecoin Policy"], "centralbanks": ["Federal Reserve", "ECB Watch", "BoJ Watch", "BoE Watch", "PBoC Watch", "Global Central Banks"], "economic": ["Economic Data", "Trade & Tariffs", "Housing Market"], "ipo": [["IPO News", "", "", 0, null, null, "u6"], "Earnings Reports", "M&A News"], "derivatives": ["Options Market", "Futures Trading"], "fintech": ["Fintech News", "Trading Tech", "Blockchain Finance"], "fin-regulation": ["SEC", "Financial Regulation", "Banking Rules", "Crypto Regulation"], "institutional": ["Hedge Fund News", "Private Equity", "Sovereign Wealth"], "analysis": ["Market Outlook", "Risk & Volatility", "Bank Research"], "gccNews": ["Arabian Business", "The National", "Arab News", "Gulf FDI", "Gulf Investments", "Vision 2030"] }, "happy": { "positive": ["Good News Network", "Positive.News", "Reasons to be Cheerful", "Optimist Daily", "Upworthy", "DailyGood", "Good Good Good", "GOOD Magazine", "Sunny Skyz", "The Better India"], "science": ["GNN Science", "ScienceDaily", "Nature News", "Live Science", "New Scientist", "Singularity Hub", "Human Progress", "Greater Good (Berkeley)"], "nature": ["GNN Animals", "GNN Earth", "Mongabay", "Conservation Optimism"], "inspiring": ["GNN Heroes", "GNN Health", "GNN Heroes Spotlight"], "community": ["Shareable", "Yes! Magazine"] }, "commodity": { "commodity-news": ["Kitco News", "Mining.com", "Bloomberg Commodities", "Reuters Commodities", "S&P Global Commodity", "CNBC Commodities"], "gold-silver": ["Kitco Gold", "Gold Price News", "Silver Price News", "Precious Metals", "World Gold Council", "GoldSeek", "SilverSeek", "Gold Silver Worlds", "FX Empire Gold"], "energy": ["OilPrice.com", "Rigzone", "EIA Reports", "OPEC News", "Natural Gas News", ["Energy Intel", "", "", 0, null, null, "u7"], ["Reuters Energy", "", "", 0, null, null, "u8"]], "mining-news": ["Mining Journal", "Northern Miner", "Mining Weekly", "Mining Technology", "Australian Mining", "Mine Web (SNL)", "Resource World"], "critical-minerals": ["Benchmark Mineral", "Lithium Market", "Cobalt Market", "Rare Earths News", "EV Battery Supply", "IEA Critical Minerals", "Uranium Market"], "base-metals": ["LME Metals", "Copper Market", "Nickel News", "Aluminum & Zinc", "Iron Ore Market", "Metals Bulletin"], "mining-companies": ["BHP News", "Rio Tinto News", "Glencore & Vale", "Gold Majors", "Freeport & Copper Miners", "Critical Mineral Companies"], "supply-chain": ["Shipping & Freight", "Trade Routes", "China Commodity Imports", "Port & Logistics"], "commodity-regulation": ["Mining Regulation", "ESG in Mining", "Trade & Tariffs", "Indonesia Nickel Policy", "China Mineral Policy"], "markets": ["Yahoo Finance Commodities", ["CNBC Markets", "", "", 0, null, null, "u5"], "Seeking Alpha Metals", "Commodity Futures"], "finance": ["CNBC", "MarketWatch", "Yahoo Finance", "Financial Times", "Reuters Business"] }, "energy": { "live-news": ["OilPrice.com", "Rigzone", "Reuters Energy", "Bloomberg Energy", "FT Energy", "IEA News", "S&P Global Platts"], "energy": ["OilPrice.com", "Rigzone", "EIA Reports", "OPEC & Crude", "Natural Gas & LNG", "Pipelines & Chokepoints", "Energy Crisis & Shortages", "Refinery & Disruptions", ["Energy Intel", "", "", 0, null, null, "u9"]], "supply-chain": ["Tanker & Shipping", "Strategic Chokepoints", "Energy Sanctions", "Port & Terminal"] }, "ondemand": { "nq-news": ["Reuters Nasdaq Futures", "Nasdaq-100 & QQQ", "Federal Reserve", "NQ Influence Basket", "Semiconductors"] } }, "intel": [["Defense One", "", "", 0, null, "defense"], ["The War Zone", "", "", 0, null, "defense"], ["Defense News", "", "", 0, null, "defense"], ["Janes", "", "", 0, null, "defense"], ["Military Times", "", "", 0, null, "defense"], ["Task & Purpose", "", "", 0, null, "defense"], ["USNI News", "", "", 0, null, "defense"], ["gCaptain", "", "", 0, null, "defense"], ["Oryx OSINT", "", "", 0, null, "defense"], ["Breaking Defense", "", "", 0, null, "defense"], ["UK MOD", "", "", 0, null, "defense"], ["CSIS", "", "", 0, null, "defense"], ["Chatham House", "", "", 0, null, "intl"], ["ECFR", "", "", 0, null, "intl"], ["Foreign Policy", "", "", 0, null, "intl"], ["Foreign Affairs", "", "", 0, null, "intl"], ["Atlantic Council", "", "", 0, null, "intl"], ["Middle East Institute", "", "", 0, null, "intl"], ["RAND", "", "", 0, null, "research"], ["Brookings", "", "", 0, null, "research"], ["Carnegie", "", "", 0, null, "research"], ["FAS", "", "", 0, null, "research"], ["NTI", "", "", 0, null, "research"], ["RUSI", "", "", 0, null, "research"], ["Wilson Center", "", "", 0, null, "research"], ["GMF", "", "", 0, null, "research"], ["Stimson Center", "", "", 0, null, "research"], ["CNAS", "", "", 0, null, "research"], ["Lowy Institute", "", "", 0, null, "research"], ["Arms Control Assn", "", "", 0, null, "nuclear"], ["Bulletin of Atomic Scientists", "", "", 0, null, "nuclear"], ["Bellingcat", "", "", 0, null, "osint"], ["Krebs Security", "", "", 0, null, "cyber"], ["Ransomware.live", "", "", 0, null, "cyber"], ["FAO News", "", "", 0, null, "economic"], ["FAO GIEWS", "", "", 0, null, "economic"], ["OCCRP", "", "", 0, null, "investigative"], ["DFRLab", "", "", 0, null, "investigative"], ["Lighthouse Reports", "", "", 0, null, "investigative"], ["The Sentry", "", "", 0, null, "investigative"], ["GITOC", "", "", 0, null, "investigative"], ["VSquare", "", "", 0, null, "investigative"], ["Correctiv", "", "", 0, null, "investigative"], ["EU ISS", "", "", 0, null, "intl"]], "digestLayout": { "full": ["politics", "us", "europe", "middleeast", "tech", "ai", "finance", "commodities", "gov", "africa", "latam", "asia", "energy", "thinktanks", "crisis", "layoffs", "science"], "tech": ["tech", "ai", "startups", "vcblogs", "regionalStartups", "unicorns", "accelerators", "security", "policy", "github", "funding", "cloud", "layoffs", "finance", "dev", "ipo", "producthunt", "hardware", "outages", "thinktanks", "podcasts"], "finance": ["markets", "forex", "bonds", "commodities", "crypto", "centralbanks", "economic", "ipo", "derivatives", "fintech", "fin-regulation", "institutional", "analysis", "gccNews", "nq-news"], "commodity": ["commodity-news", "gold-silver", "energy", "mining-news", "critical-minerals", "base-metals", "mining-companies", "supply-chain", "commodity-regulation", "markets", "finance"], "happy": ["positive", "science", "nature", "inspiring", "community"], "energy": ["live-news", "energy", "supply-chain"] } };

// src/config/feeds-meta.ts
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

// src/services/source-cap.ts
function canonicalStringSet(values) {
  return JSON.stringify([...values].sort());
}
function isSubset(values, of) {
  for (const value of values) if (!of.has(value)) return false;
  return true;
}
function filterFeeds(feedsByCategory, intelSources, include) {
  const feeds = {};
  for (const [category, entries] of Object.entries(feedsByCategory)) {
    if (!entries) {
      feeds[category] = entries;
      continue;
    }
    feeds[category] = entries.filter((entry) => include(entry.name));
  }
  return {
    feeds,
    intel: intelSources.filter((entry) => include(entry.name))
  };
}
function countNamesOutside({ feeds, intel }, names) {
  const outside = /* @__PURE__ */ new Set();
  for (const entries of [...Object.values(feeds), intel]) {
    for (const { name } of entries ?? []) if (!names.has(name)) outside.add(name);
  }
  return outside.size;
}
function computeRolloutLegacyDisabledStates(feedsByCategory, intelSources, initialDisabled, cap, baselineProtectedNames, stages, matching) {
  const allIntroducedNames = /* @__PURE__ */ new Set();
  for (const stage of stages) {
    for (const name of stage.introducedNames) {
      if (allIntroducedNames.has(name)) {
        throw new Error(`Source "${name}" is introduced by more than one rollout stage`);
      }
      allIntroducedNames.add(name);
    }
  }
  if (matching && !isSubset(initialDisabled, matching)) return [];
  const states = /* @__PURE__ */ new Map();
  const remember = (state) => {
    const key = matching ? JSON.stringify([...matching].filter((name) => !state.has(name))) : canonicalStringSet(state);
    states.set(key, state);
  };
  const rememberCapped = (state, protectedNames, catalog) => {
    const { autoDisabled } = selectSourcesUnderCap(
      catalog.feeds,
      catalog.intel,
      state,
      cap,
      protectedNames
    );
    if (matching && !isSubset(autoDisabled, matching)) return;
    remember(/* @__PURE__ */ new Set([...state, ...autoDisabled]));
  };
  const candidates = filterFeeds(feedsByCategory, intelSources, (name) => !initialDisabled.has(name));
  if (matching) {
    const protections = [baselineProtectedNames, ...stages.map((stage) => stage.protectedNames)];
    const holdsProtectedName = protections.every((names) => names.size <= cap) && [...baselineProtectedNames].some((name) => matching.has(name) && !initialDisabled.has(name) && protections.every((names) => names.has(name)));
    if (holdsProtectedName || countNamesOutside(candidates, matching) < cap) {
      return initialDisabled.size === matching.size ? [new Set(initialDisabled)] : [];
    }
  }
  const unreleasedNames = new Set(allIntroducedNames);
  const releasedCatalog = () => filterFeeds(
    candidates.feeds,
    candidates.intel,
    (name) => !unreleasedNames.has(name)
  );
  remember(new Set(initialDisabled));
  rememberCapped(initialDisabled, baselineProtectedNames, releasedCatalog());
  for (const stage of stages) {
    for (const name of stage.introducedNames) unreleasedNames.delete(name);
    const catalog = releasedCatalog();
    if (matching && countNamesOutside(catalog, matching) > cap) break;
    for (const state of [...states.values()]) rememberCapped(state, stage.protectedNames, catalog);
  }
  const reached = [...states.values()];
  return matching ? reached.filter((state) => state.size === matching.size) : reached;
}
function selectSourcesUnderCap(feedsByCategory, intelSources, userDisabled, cap, protectedNames = /* @__PURE__ */ new Set()) {
  if (cap < 0) {
    return { keep: /* @__PURE__ */ new Set(), autoDisabled: /* @__PURE__ */ new Set() };
  }
  const buckets = [];
  for (const [category, feeds] of Object.entries(feedsByCategory)) {
    if (!feeds) continue;
    const names = feeds.map((f) => f.name).filter((n) => !userDisabled.has(n));
    if (names.length > 0) buckets.push({ category, remaining: names });
  }
  const intelNames = intelSources.map((f) => f.name).filter((n) => !userDisabled.has(n));
  if (intelNames.length > 0) buckets.push({ category: "__intel__", remaining: intelNames });
  const keep = /* @__PURE__ */ new Set();
  if (protectedNames.size > 0) {
    const eligibleNames = /* @__PURE__ */ new Set();
    for (const bucket of buckets) {
      for (const name of bucket.remaining) eligibleNames.add(name);
    }
    for (const name of protectedNames) {
      if (keep.size >= cap) break;
      if (eligibleNames.has(name)) keep.add(name);
    }
  }
  let madeProgress = true;
  while (keep.size < cap && madeProgress) {
    madeProgress = false;
    for (const bucket of buckets) {
      if (keep.size >= cap) break;
      while (bucket.remaining.length > 0 && keep.has(bucket.remaining[0])) {
        bucket.remaining.shift();
      }
      if (bucket.remaining.length === 0) continue;
      keep.add(bucket.remaining.shift());
      madeProgress = true;
    }
  }
  const autoDisabled = /* @__PURE__ */ new Set();
  for (const bucket of buckets) {
    for (const name of bucket.remaining) {
      if (!keep.has(name)) autoDisabled.add(name);
    }
  }
  return { keep, autoDisabled };
}

// src/services/regional-feed-rollout.ts
var REGIONAL_FEED_ROLLOUT_NAMES = new Set(
  REGIONAL_FEED_ROLLOUT_STAGES.flatMap((stage) => [...stage.introducedNames])
);
var STRATEGIC_DEFAULT_SOURCES = getStrategicDefaultSources();
var COUNTRY_COVERAGE_OPT_INS = new Set(COUNTRY_COVERAGE_OPT_IN_SOURCES);
var PRE_STRATEGIC_FREE_CAP_PROTECTED_SOURCES = new Set(FREE_CAP_PROTECTED_SOURCES);
var INITIAL_FRONTLINE_DEFAULT_SOURCES = [
  "Kyiv Independent",
  "TVN24",
  "Rzeczpospolita",
  "Meduza",
  "Moscow Times"
];
var UKRAINE_DEPTH_ROLLOUT_DEFAULT_SOURCES = [
  "Ukrainska Pravda EN",
  "NV EN",
  "ISW"
];
var UKRAINE_DEPTH_ROLLOUT_OPT_IN_SOURCES = [
  "Ukrinform",
  "Suspilne",
  "Hromadske EN"
];
var UKRAINE_DEPTH_ROLLOUT_NAMES = /* @__PURE__ */ new Set([
  ...UKRAINE_DEPTH_ROLLOUT_DEFAULT_SOURCES,
  ...UKRAINE_DEPTH_ROLLOUT_OPT_IN_SOURCES
]);
var RECONCILED_ROLLOUT_NAMES = /* @__PURE__ */ new Set([
  ...INITIAL_FRONTLINE_DEFAULT_SOURCES,
  ...UKRAINE_DEPTH_ROLLOUT_NAMES,
  ...REGIONAL_FEED_ROLLOUT_NAMES
]);
function catalogLanguages() {
  const languages = /* @__PURE__ */ new Set(["en"]);
  for (const feed of [...Object.values(FEEDS_META).flat(), ...INTEL_SOURCES_META]) {
    if (feed.lang) languages.add(feed.lang.toLowerCase());
    if (feed.urlLangs) {
      for (const language of feed.urlLangs) languages.add(language.toLowerCase());
    }
  }
  return [...languages].sort();
}
function legacyLocaleProtectedNames(locale) {
  const protectedNames = getLanguageMatchedSources(locale);
  for (const name of COUNTRY_COVERAGE_OPT_INS) protectedNames.delete(name);
  protectedNames.delete("NewsMaker");
  return protectedNames;
}
function buildPreStrategicDefaultDisabledStates(cap, locale) {
  const locales = locale ? [(locale.split("-")[0] ?? "en").toLowerCase()] : catalogLanguages();
  const baseDisabled = computePreStrategicDefaultDisabledSources();
  const uniqueStates = /* @__PURE__ */ new Map();
  for (const language of locales) {
    const localeProtected = legacyLocaleProtectedNames(language);
    const defaultDisabled = new Set(baseDisabled);
    if (language === "ru") defaultDisabled.add("NewsMaker");
    for (const name of localeProtected) defaultDisabled.delete(name);
    const protectedNames = /* @__PURE__ */ new Set([
      ...PRE_STRATEGIC_FREE_CAP_PROTECTED_SOURCES,
      ...localeProtected
    ]);
    const { autoDisabled } = selectSourcesUnderCap(
      FEEDS_META,
      INTEL_SOURCES_META,
      defaultDisabled,
      cap,
      protectedNames
    );
    const capDisabled = /* @__PURE__ */ new Set([...defaultDisabled, ...autoDisabled]);
    uniqueStates.set(canonicalStringSet(defaultDisabled), defaultDisabled);
    uniqueStates.set(canonicalStringSet(capDisabled), capDisabled);
  }
  return [...uniqueStates.values()];
}
function buildRegionalFeedRolloutMigrationTargets(cap, locale, matching) {
  const locales = locale ? [(locale.split("-")[0] ?? "en").toLowerCase()] : catalogLanguages();
  const targets = [];
  for (const language of locales) {
    const localeProtected = legacyLocaleProtectedNames(language);
    const localeDefaults = new Set(
      [...getLanguageMatchedSources(language)].filter((name) => RECONCILED_ROLLOUT_NAMES.has(name) && !COUNTRY_COVERAGE_OPT_INS.has(name))
    );
    const defaultNames = /* @__PURE__ */ new Set([
      ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
      ...UKRAINE_DEPTH_ROLLOUT_DEFAULT_SOURCES,
      ...REGIONAL_FEED_ROLLOUT_DEFAULT_SOURCES,
      ...STRATEGIC_DEFAULT_SOURCES,
      ...localeDefaults
    ]);
    const optInNames = new Set(
      [...UKRAINE_DEPTH_ROLLOUT_OPT_IN_SOURCES, ...REGIONAL_FEED_ROLLOUT_OPT_IN_SOURCES].filter((name) => !defaultNames.has(name))
    );
    const postUkraineDefault = new Set(
      computePreRegionalFeedRolloutDefaultDisabledSources(language)
    );
    const postFrontlineDefault = new Set(postUkraineDefault);
    for (const name of UKRAINE_DEPTH_ROLLOUT_NAMES) postFrontlineDefault.delete(name);
    const preFrontlineDefault = new Set(postFrontlineDefault);
    for (const name of INITIAL_FRONTLINE_DEFAULT_SOURCES) {
      if (!localeProtected.has(name)) preFrontlineDefault.add(name);
    }
    const regionalStages = REGIONAL_FEED_ROLLOUT_STAGES.map((stage) => ({
      introducedNames: new Set(stage.introducedNames),
      protectedNames: /* @__PURE__ */ new Set([...stage.protectedNames, ...localeProtected])
    }));
    const postFrontlineStages = [
      {
        introducedNames: UKRAINE_DEPTH_ROLLOUT_NAMES,
        protectedNames: /* @__PURE__ */ new Set([
          ...FRONTLINE_EUROPE_PROTECTED_SOURCES,
          ...localeProtected
        ])
      },
      ...regionalStages
    ];
    const languageStates = [
      // Dormant schema-1/2 rows last written before #5949. This sequence is
      // intentionally rooted in a frozen pre-frontline fingerprint so later
      // catalog additions cannot strand it before schema 4.
      ...computeRolloutLegacyDisabledStates(
        FEEDS_META,
        INTEL_SOURCES_META,
        preFrontlineDefault,
        cap,
        localeProtected,
        postFrontlineStages,
        matching
      ),
      // Profiles that consumed the frontline migration but predate the
      // Ukraine depth pack.
      ...computeRolloutLegacyDisabledStates(
        FEEDS_META,
        INTEL_SOURCES_META,
        postFrontlineDefault,
        cap,
        /* @__PURE__ */ new Set([...INITIAL_FRONTLINE_DEFAULT_SOURCES, ...localeProtected]),
        postFrontlineStages,
        matching
      ),
      // Fresh profiles created after the Ukraine depth pack but before one or
      // more of the regional releases.
      ...computeRolloutLegacyDisabledStates(
        FEEDS_META,
        INTEL_SOURCES_META,
        postUkraineDefault,
        cap,
        /* @__PURE__ */ new Set([...FRONTLINE_EUROPE_PROTECTED_SOURCES, ...localeProtected]),
        regionalStages,
        matching
      )
    ];
    const uniqueStates = /* @__PURE__ */ new Map();
    for (const legacyDisabled of languageStates) {
      uniqueStates.set(canonicalStringSet(legacyDisabled), legacyDisabled);
    }
    for (const legacyDisabled of uniqueStates.values()) {
      targets.push({ legacyDisabled, defaultNames, optInNames });
    }
  }
  return targets;
}
export {
  buildPreStrategicDefaultDisabledStates,
  buildRegionalFeedRolloutMigrationTargets
};
