// ============================================================
//  TV Loop — configurazione condivisa (TV + pannello admin)
// ============================================================

// Progetto Supabase (chiave pubblica: può stare nel codice)
window.TV_CONFIG = {
  SUPABASE_URL: "https://jdsiobysyrjwcnfyccsk.supabase.co",
  SUPABASE_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impkc2lvYnlzeXJqd2NuZnljY3NrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxOTQxNTksImV4cCI6MjA5OTc3MDE1OX0.Dv_vQext-FNdW-SWJFA2l-GBohWwqhADK4gQazHVF-s",
  BUCKET: "tv-media",
  MAX_MB: 50
};

// Generi e canali SomaFM (radio senza pubblicità)
window.TV_GENRES = [
  { id: "chill", name: "Chill & Lounge", channels: [
    { id: "groovesalad",  name: "Groove Salad",          desc: "Chill elettronico, il classico sottofondo" },
    { id: "groovesalad2", name: "Groove Salad 2",        desc: "Downtempo e chill, più fresco" },
    { id: "gsclassic",    name: "Groove Salad Classic",  desc: "Chill dei primi anni 2000" },
    { id: "beatblender",  name: "Beat Blender",          desc: "Deep house e chill da sera" },
    { id: "lush",         name: "Lush",                  desc: "Voci femminili morbide ed elettroniche" },
    { id: "secretagent",  name: "Secret Agent",          desc: "Lounge da film di spie" },
    { id: "illstreet",    name: "Illinois Street Lounge",desc: "Lounge ed exotica vintage" },
    { id: "bossa",        name: "Bossa Beyond",          desc: "Bossa nova e dintorni" }
  ]},
  { id: "pop", name: "Pop & Rock", channels: [
    { id: "indiepop",     name: "Indie Pop Rocks!",      desc: "Indie pop nuovo e classico" },
    { id: "poptron",      name: "PopTron",               desc: "Electropop e indie dance" },
    { id: "u80s",         name: "Underground 80s",       desc: "Synthpop e new wave anni '80" },
    { id: "seventies",    name: "Left Coast 70s",        desc: "Rock morbido anni '70" },
    { id: "covers",       name: "Covers",                desc: "Cover di canzoni famose" },
    { id: "folkfwd",      name: "Folk Forward",          desc: "Indie folk e alt-folk" },
    { id: "bootliquor",   name: "Boot Liquor",           desc: "Americana e country alternativo" },
    { id: "metal",        name: "Metal Detector",        desc: "Metal di ogni tipo" }
  ]},
  { id: "dance", name: "Elettronica", channels: [
    { id: "thetrip",      name: "The Trip",              desc: "Progressive house e trance" },
    { id: "spacestation", name: "Space Station Soma",    desc: "Elettronica spaziale a ritmo medio" },
    { id: "fluid",        name: "Fluid",                 desc: "Hip hop strumentale e beat" },
    { id: "vaporwaves",   name: "Vaporwaves",            desc: "Vaporwave e synth retrò" },
    { id: "digitalis",    name: "Digitalis",             desc: "Elettronica alternativa" },
    { id: "defcon",       name: "DEF CON Radio",         desc: "Musica 'da hacker', elettronica scura" },
    { id: "cliqhop",      name: "cliqhop idm",           desc: "IDM, bip e beat" },
    { id: "dubstep",      name: "Dub Step Beyond",       desc: "Dubstep e bassi profondi" }
  ]},
  { id: "soul", name: "Soul, Jazz & Mondo", channels: [
    { id: "7soul",        name: "Seven Inch Soul",       desc: "Soul vintage dai vinili 45 giri" },
    { id: "insound",      name: "The In-Sound",          desc: "Pop e beat anni '60" },
    { id: "sonicuniverse",name: "Sonic Universe",        desc: "Jazz moderno e sperimentale" },
    { id: "reggae",       name: "Heavyweight Reggae",    desc: "Reggae, ska e rocksteady" },
    { id: "suburbsofgoa", name: "Suburbs of Goa",        desc: "Ritmi world dall'Asia" },
    { id: "tikitime",     name: "Tiki Time",             desc: "Musica tiki ed esotica" },
    { id: "thistle",      name: "ThistleRadio",          desc: "Musica celtica" }
  ]},
  { id: "ambient", name: "Ambient", channels: [
    { id: "dronezone",    name: "Drone Zone",            desc: "Atmosfere senza ritmo, rilassanti" },
    { id: "deepspaceone", name: "Deep Space One",        desc: "Ambient spaziale" },
    { id: "synphaera",    name: "Synphaera",             desc: "Ambient elettronico moderno" },
    { id: "missioncontrol", name: "Mission Control",     desc: "Ambient con voci della NASA" },
    { id: "darkzone",     name: "The Dark Zone",         desc: "Ambient cupo, da mistero" }
  ]},
  { id: "xmas", name: "Natale", channels: [
    { id: "christmas",    name: "Christmas Lounge",      desc: "Natale lounge e rilassato" },
    { id: "deptstore",    name: "Department Store Christmas", desc: "Natale da centro commerciale" },
    { id: "xmasrocks",    name: "Christmas Rocks!",      desc: "Natale in versione rock" },
    { id: "jollysoul",    name: "Jolly Ol' Soul",        desc: "Natale soul e R&B" },
    { id: "xmasinfrisko", name: "Xmas in Frisko",        desc: "Natale alternativo e strano" }
  ]}
];

window.TV_LOGOS = {"beatblender":"png","bootliquor":"png","bossa":"jpg","christmas":"png","xmasrocks":"png","cliqhop":"png","covers":"png","darkzone":"jpg","deepspaceone":"png","defcon":"png","deptstore":"png","digitalis":"png","dronezone":"png","dubstep":"png","fluid":"jpg","folkfwd":"png","groovesalad":"png","groovesalad2":"png","gsclassic":"jpg","reggae":"png","illstreet":"jpg","insound":"jpg","indiepop":"png","jollysoul":"png","seventies":"jpg","lush":"png","metal":"png","missioncontrol":"png","poptron":"png","secretagent":"png","7soul":"png","sonicuniverse":"png","spacestation":"png","suburbsofgoa":"png","synphaera":"jpg","thistle":"jpg","tikitime":"jpg","thetrip":"jpg","u80s":"png","vaporwaves":"png","xmasinfrisko":"jpg"};

window.tvChannel = function (id) {
  for (const g of window.TV_GENRES) for (const c of g.channels) if (c.id === id) return Object.assign({ genre: g.name }, c);
  return { id, name: id, desc: "", genre: "" };
};
window.tvLogo = function (id) {
  return "https://api.somafm.com/logos/256/" + id + "256." + (window.TV_LOGOS[id] || "png");
};
// Indirizzi del flusso audio: il primo è quello consigliato da SomaFM, gli altri sono riserve
window.tvStreams = function (id) {
  return [
    "https://ice.somafm.com/" + id,
    "https://ice2.somafm.com/" + id + "-128-mp3",
    "https://ice5.somafm.com/" + id + "-128-mp3",
    "https://ice1.somafm.com/" + id + "-128-mp3",
    "https://ice4.somafm.com/" + id + "-128-mp3"
  ];
};
