/* Mon vocabulaire — toutes les données restent sur l'appareil (localStorage). */
{
const APP_VERSION = '3.12.0';
const DAY = 86400000;
const INTER = [0, 1, 3, 7, 16, 35, 90];
const PTS = [0, 1, 2, 4, 8, 16, 40];
const BOXL = ['Nouv.', '1 j', '3 j', '1 sem', '2 sem', '1 mois', '3 mois'];
const TOP = INTER.length - 1;
// link of the support page (Ko-fi, Buy Me a Coffee, PayPal…); empty = no support button
const SUPPORT_URL = '';
const PRESETS = {
  foret: { name: 'Forêt', main: '#14613f', accent: '#c8f169' },
  cobalt: { name: 'Cobalt', main: '#1f3fd1', accent: '#ffd84a' },
  seoul: { name: 'Séoul', main: '#c60c30', accent: '#ffe9a8' },
  corail: { name: 'Corail', main: '#e0533b', accent: '#fff1a8' },
  prune: { name: 'Prune', main: '#5e1d52', accent: '#ffb3d1' },
  nuit: { name: 'Nuit', main: '#10141f', accent: '#7cc4ff', btn: '#2f6bff' }
};
const LANG_PRESETS = [['Anglais', 'en'], ['Coréen', 'ko'], ['Espagnol', 'es'], ['Italien', 'it'], ['Allemand', 'de'], ['Portugais', 'pt'], ['Japonais', 'ja'], ['Chinois', 'zh']];
const STARTER = `to work = travailler
to live = habiter / vivre
to speak = parler
to like = aimer
to drive = conduire
to go = aller
to study = étudier
every day = tous les jours
girlfriend = petite amie / copine
relationship = relation / couple
truck = camion
to build = construire
construction = bâtiment / construction
to be hungry = avoir faim
to be cold = avoir froid
today = aujourd'hui
Saturday = samedi`;
const THEMES = [
  ['Politesse et expressions',
   "bonjour salut merci s'il vous plait s'il te plait pardon excusez moi excuse moi au revoir bienvenue oui non d'accord bonsoir bonne nuit de rien felicitations bravo enchante desole bonne journee a bientot a plus tard ca va comment ca va peut etre bien sur je voudrais est ce que je peux avoir",
   "hello hi thanks thank you please sorry excuse me goodbye bye welcome yes no okay ok good morning good evening good night you're welcome congratulations nice to meet you how are you maybe of course i would like can i have"],
  ['Chiffres et nombres',
   "zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante soixante cent cents mille million milliard premier premiere deuxieme troisieme quatrieme cinquieme",
   "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion first second third fourth fifth"],
  ['Temps et calendrier',
   "lundi mardi mercredi jeudi vendredi samedi dimanche janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre aujourd'hui demain hier semaine mois annee an ans jour jours matin apres midi soir soiree nuit midi minuit heure heures minute seconde week end saison printemps ete automne hiver tous les jours toujours jamais souvent parfois maintenant tard tot bientot date anniversaire calendrier horaire demi quart temps libre",
   "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december today tomorrow yesterday week month year day morning afternoon evening night noon midnight hour minute second weekend season spring summer autumn fall winter always never often sometimes now late early soon date birthday o'clock half quarter free time years old"],
  ['Famille et relations',
   "mere pere maman papa frere soeur fils fille enfant enfants bebe mari femme epouse copine copain petite amie petit ami ami amie amis parents grand mere grand pere oncle tante cousin cousine neveu niece famille relation couple mariage marie voisin voisine homme garcon gens personne",
   "mother father mom mum dad brother sister son daughter child children baby husband wife girlfriend boyfriend friend friends parents grandmother grandfather uncle aunt cousin nephew niece family relationship couple wedding married neighbour neighbor man woman boy girl people person"],
  ['Travail et chantier',
   "travail boulot travailler batiment construction chantier ouvrier electricien plombier macon patron chef collegue client outil outils marteau perceuse tournevis cable fil mur toit beton ciment brique echelle casque bureau reunion salaire entreprise societe metier apprenti apprentissage plan electricite prise interrupteur tableau electrique gaine securite contrat stage formation bts vis clou scie metre niveau peinture gants bois equipe",
   "work job worker building construction site electrician plumber mason boss manager colleague coworker customer client tool tools hammer drill screwdriver cable wire wall roof concrete cement brick ladder helmet office meeting salary company business apprentice plan electricity socket outlet switch safety contract training screw nail saw tape paint gloves wood team"],
  ['Maison',
   "maison appartement chambre cuisine salle de bain salon toilettes porte fenetre lit table chaise canape cle loyer jardin garage escalier etage lumiere meuble placard frigo douche lampe sol plafond proprietaire bailleur locataire caution bail chauffage factures machine a laver meuble meublee",
   "house home flat apartment bedroom kitchen bathroom living room toilet door window bed table chair sofa couch key rent garden yard garage stairs floor furniture cupboard fridge shower lamp ceiling landlord tenant deposit lease heating bills washing machine furnished"],
  ['Nourriture et boissons',
   "eau pain viande poisson poulet boeuf porc riz fruit fruits legume legumes pomme banane orange cafe the biere vin lait oeuf oeufs fromage repas petit dejeuner dejeuner diner restaurant faim soif sucre sel poivre soupe gateau nouilles kimchi boisson nourriture manger boire menu epice epicee",
   "water bread meat fish chicken beef pork rice fruit vegetable vegetables apple banana orange coffee tea beer wine milk egg eggs cheese meal breakfast lunch dinner restaurant hungry thirsty sugar salt pepper soup cake noodles drink food eat menu spicy"],
  ['Transports et voyage',
   "voiture camion bus train avion metro velo moto gare aeroport billet route rue autoroute passeport visa valise hotel voyage voyager taxi vol arret station trajet essence parking conduire",
   "car truck lorry bus train plane airplane subway underground metro bike bicycle motorbike station airport ticket road street highway motorway passport visa suitcase luggage hotel trip travel journey taxi flight stop fuel petrol gas parking drive"],
  ['Corps et santé',
   "tete main mains pied pieds bras jambe jambes oeil yeux bouche dent dents dos coeur ventre nez oreille oreilles cheveux malade maladie medecin docteur hopital douleur pharmacie medicament sante fievre rhume blessure",
   "head hand hands foot feet arm leg legs eye eyes mouth tooth teeth back heart stomach belly nose ear ears hair sick ill illness doctor hospital pain pharmacy medicine health fever injury"],
  ['Questions',
   "quoi qu'est ce que ou quand qui pourquoi comment combien lequel laquelle lesquels",
   "what where when who why how which how many how much how long whose"],
  ['Possessifs',
   "mon ma mes ton ta tes votre vos son sa ses notre nos leur leurs",
   "my your his her our their its"],
  ['Directions',
   "gauche droite tout droit loin pres a cote en face derriere devant",
   "left right straight ahead far near next to opposite behind in front"],
  ['Démarches et papiers',
   "adresse formulaire signature e mail email mail rendez vous numero telephone document documents papiers dossier",
   "address form signature email mail appointment phone number document documents papers file"],
  ['Technologie',
   "ordinateur imprimante 3d portable internet ecran clavier souris logiciel application appli",
   "computer printer 3d laptop internet screen keyboard mouse software app"],
  ['Couleurs',
   "rouge bleu bleue vert verte jaune noir noire blanc blanche gris grise rose violet marron couleur",
   "red blue green yellow black white grey gray pink purple brown colour color"],
  ['Argent et achats',
   "argent banque prix euro euros won compte carte bancaire magasin marche supermarche cher chere bon marche monnaie facture ticket caisse acheter payer vendre especes liquide",
   "money bank price euro euros won account card shop store market supermarket expensive cheap change bill receipt cashier buy pay sell cash"],
  ['Pays et langues',
   "france coree anglais anglaise francais francaise coreen coreenne pays ville langue nationalite seoul marseille angleterre amerique etats unis europe asie japon chine",
   "france korea english french korean country city town language nationality seoul marseille england america usa europe asia japan china"]
];
const ADJ = "grand grande petit petite bon bonne mauvais mauvaise beau belle joli jolie nouveau nouvelle vieux vieille jeune facile difficile heureux heureuse triste fatigue fatiguee content contente chaud chaude froid froide rapide lent lente fort forte faible gentil gentille mechant drole calme occupe libre long longue court courte haut haute bas basse proche loin propre sale plein pleine vide lourd lourde leger legere pret prete dangereux dangereuse ferme fermee ouvert ouverte neuf neuve";
const ADJ_EN = "big large small little good bad beautiful pretty nice new old young easy difficult hard happy sad tired glad hot warm cold fast quick slow strong weak kind funny calm busy free long short high low near far clean dirty full empty heavy light ready dangerous closed open";
const deaccent = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const joinDigits = s => String(s).replace(/(\d)[\s.,\u00a0\u202f'’](?=\d{3}(?!\d))/g, '$1').replace(/(\d)[\s.,\u00a0\u202f'’](?=\d{3}(?!\d))/g, '$1');
const frKey = s => deaccent(joinDigits(s).toLowerCase()).replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim();
// tokens: lower, no accents, hyphens/apostrophes as spaces, leading article removed when something follows
const tok = (s, en) => {
  let t = ' ' + frKey(s).replace(/[-']/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
  t = en ? t.replace(/^ (to|a|an|the) (?=\S)/, ' ') : t.replace(/^ (le|la|les|l|un|une|des|du|de la|d) (?=\S)/, ' ');
  return t;
};
function splitKeys(list) {
  // multi-word keys are the known phrases; everything else is one word
  const phrases = ["s'il vous plait", 'je voudrais', 'est ce que je peux avoir', 'i would like', 'can i have', 'temps libre', 'free time', 'years old', 'machine a laver', 'washing machine', 'how many', 'how much', 'how long', "qu'est ce que", 'tout droit', 'straight ahead', 'a cote', 'en face', 'next to', 'in front', 'rendez vous', 'e mail', 'phone number', "s'il te plait", 'excusez moi', 'excuse moi', 'au revoir', "d'accord", 'bonne nuit', 'de rien', 'bonne journee', 'a bientot', 'a plus tard', 'ca va', 'comment ca va', 'peut etre', 'bien sur', 'thank you', 'excuse me', 'good morning', 'good evening', 'good night', "you're welcome", 'nice to meet you', 'how are you', 'of course', 'apres midi', 'week end', 'tous les jours', 'petite amie', 'petit ami', 'grand mere', 'grand pere', 'tableau electrique', 'salle de bain', 'living room', 'petit dejeuner', 'carte bancaire', 'bon marche', 'etats unis'];
  let rest = ' ' + list + ' ';
  const keys = [];
  phrases.forEach(p => { if (rest.includes(' ' + p + ' ')) { keys.push(p); rest = rest.replace(' ' + p + ' ', ' '); } });
  return keys.concat(rest.split(' ').filter(Boolean)).map(k => k.replace(/'/g, ' '));
}
const THEME_SETS = THEMES.map(([name, fr, en]) => [name, splitKeys(fr), splitKeys(en)]);
const NUM_FR = new Set(THEMES[1][1].split(' ').concat(['dix sept','dix huit','dix neuf','soixante dix','quatre vingt','quatre vingts','quatre vingt dix','vingt et un'])), NUM_EN = new Set(THEMES[1][2].split(' ').concat(['twenty one']));
const ADJ_SET = splitKeys(ADJ), ADJ_EN_SET = splitKeys(ADJ_EN);
function guessTheme(w, langCode) {
  const learned = cfg.learn || {};
  for (const f of w.fr) { const k = frKey(f); if (learned[k]) return learned[k]; }
  const frs = w.fr.map(f => tok(f, false));
  const ens = langCode === 'en' ? w.en.map(t => tok(t, true)) : [];
  const hit = (arr, k) => arr.some(t => t.includes(' ' + k + ' '));
  // numbers: only when the whole answer is a number (not "3D printer", "phone number" or "neuf" meaning new)
  const isNumFr = f => /^\d+\s*(er|re|e|eme|ème)?$/i.test(joinDigits(f).trim()) || NUM_FR.has(frKey(f).replace(/-/g, ' ').replace(/^(le|la|l') ?/, ''));
  const isNumEn = t => /^\d+(st|nd|rd|th)?$/i.test(t.trim()) || NUM_EN.has(frKey(t).replace(/-/g, ' ').replace(/^the /, ''));
  if (w.fr.some(f => /^\d+\s*(er|re|e|eme|ème)?$/i.test(joinDigits(f).trim())) || (w.fr.some(isNumFr) && (langCode !== 'en' || w.en.some(isNumEn)))) return 'Chiffres et nombres';
  if (langCode === 'en' && w.en.some(t => /^to\s/i.test(t.trim()))) return 'Verbes';
  let best = null, bestN = 0;
  for (const [name, fk, ek] of THEME_SETS) {
    if (name === 'Chiffres et nombres') continue;
    const n = fk.filter(k => hit(frs, k)).length + ek.filter(k => hit(ens, k)).length;
    if (n > bestN) { best = name; bestN = n; }
  }
  if (best) return best;
  // words of the mots du jour list: their theme is written in the list
  if (langCode === 'en') { const h = w.en.map(dailyLib).find(Boolean); if (h) return h; }
  const plain = w.fr.map(frKey);
  if (langCode !== 'en' && plain.some(f => /^(avoir|etre|faire|aller|se|s') /.test(f) || (!f.includes(' ') && /(er|ir|oir|re)$/.test(f) && f.length > 3))) return 'Verbes';
  if (ADJ_SET.some(k => hit(frs, k)) || ADJ_EN_SET.some(k => hit(ens, k))) return 'Adjectifs';
  return 'Divers';
}
// French answers: tolerant (accents, articles, plurals, small typos)
const frLoose = s => frKey(s).replace(/^(le|la|les|un|une|des|du|de la|de l'|l'|d')\s*/, '').replace(/[-']/g, ' ').replace(/\s+/g, ' ').trim().split(' ').map(x => x.length > 3 ? x.replace(/[sx]$/, '') : x).join(' ').replace(/(.)\1+/g, '$1');
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
// typo tolerance: same first letter, long enough word, and not another French word the user knows
function frClose(given, target, known) {
  const g = frLoose(given), t = frLoose(target);
  if (!g) return false;
  if (g === t) return true;
  const tol = t.length >= 10 ? 2 : t.length >= 6 ? 1 : 0;
  if (!tol || g[0] !== t[0] || (known && known.has(g))) return false;
  return lev(g, t) <= tol;
}

const defaultCfg = () => ({
  rev: 0,
  langs: [{ id: 'en', name: 'Anglais', code: 'en' }],
  libs: [{ id: 'default', lang: 'en', name: 'Premières leçons' }],
  theme: { preset: 'foret', mode: 'auto', main: '#14613f', accent: '#c8f169' },
  filt: { on: ['en'], to: ['fr', 'en'], mix: true, theme: 'all' },
  stats: { day: '', streak: 0, best: 0, bestScore: 0, goal: 20, days: {}, sprintBest: 0, bossWins: 0, duels: 0, bestCombo: 0 },
  badges: {},
  duelNames: ['Joueur 1', 'Joueur 2']
});

let words = new Map();
let cfg = defaultCfg();
let view = 'home';
let backend = null;
let framed = false;
let session = null;
const sessions = { w: null, e: null };
const isPlay = () => view === 'rev' || view === 'ear' || view === 'hunt';
// switching between plume and oreille keeps each its own review session
function setTrack(t) {
  if (t === TR) return;
  sessions[TR] = session; TR = t; session = sessions[t];
  if (typeof stopSprint === 'function') stopSprint();
  ui.sprint = null; ui.duel = null;
}
let popBox = -1, popScore = false;
const ui = { theme: 'all', q: '', libLang: null, openId: null, importText: '', addLang: 'en', addLib: '__auto', addNew: false, editLib: null, confirm: null, newLib: false, restore: null, backupText: '' };

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => joinDigits(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?;,]+$/, '').trim();
// every word and translation starts with a capital letter (scripts without capitals are left as they are)
const cap = s => String(s).replace(/\p{L}/u, c => c.toLocaleUpperCase('fr'));
const split = s => String(s).split(/[\/;]/).map(x => cap(x.trim())).filter(Boolean);
// English: a lone article in front of a single word is useless ("A bat" -> "Bat"); kept in expressions where it matters ("A lot")
const KEEP_ART = new Set(['lot', 'few', 'little', 'bit', 'couple', 'while', 'same', 'most', 'least', 'best', 'worst', 'rest', 'other', 'others', 'way']);
const stripArt = s => { const m = String(s).match(/^(a|an|the)\s+([^\s(]+)(\s*\(.*\))?$/i); return m && !KEEP_ART.has(m[2].toLowerCase()) ? cap(m[2] + (m[3] || '')) : s; };
// existing words written before the rule: fixed at start-up, only the words that change are saved
function capExisting() {
  [...words.values()].forEach(w => {
    const isEn = getLang(wLang(w)).code === 'en';
    const en = w.en.map(x => isEn ? stripArt(cap(x)) : cap(x)), fr = w.fr.map(cap);
    if (en.some((x, i) => x !== w.en[i]) || fr.some((x, i) => x !== w.fr[i])) update(w, { en, fr });
  });
}
const midnight = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const ymd = t => { const d = new Date(t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
// two tracks on the same words: 'w' = plume (written), 'e' = oreille (listening, stored in w.e)
let TR = 'w';
const ST = w => TR === 'e' ? (w.e || { lvl: 0, due: 0, ok: 0, ko: 0 }) : w;
const lvlOf = w => ST(w).lvl || 0;
function upd(w, p) { return TR === 'e' ? update(w, { e: { ...ST(w), ...p } }) : update(w, p); }
const isDue = w => (ST(w).due || 0) <= Date.now();
const wLang = w => w.lang || 'en';
const wLib = w => w.lib || 'default';
const getLang = id => cfg.langs.find(l => l.id === id) || { id, name: id, code: '' };
const getLib = id => cfg.libs.find(l => l.id === id) || { id, name: 'Sans thème', lang: '' };
const lower = s => s.toLowerCase();
// English: 'to', 'a', 'an' and 'the' at the start never decide whether an answer is right
const normT = (s, lang) => getLang(lang).code === 'en' ? norm(s).replace(/^(to|a|an|the) /, '') : norm(s);
const scoreW = () => [...words.values()].reduce((s, w) => s + PTS[w.lvl], 0);
const scoreE = () => [...words.values()].reduce((s, w) => s + PTS[w.e?.lvl || 0], 0);
const score = () => scoreW() + scoreE();
const plural = (n, a, b) => n + ' ' + (n > 1 ? b : a);
const fmt = n => n.toLocaleString('fr-FR');

/* ---------- config ---------- */
function mergeCfg(d) {
  d = JSON.parse(JSON.stringify(d || {}));
  const c = defaultCfg();
  const out = { ...c, ...d, theme: { ...c.theme, ...(d.theme || {}) }, stats: { ...c.stats, ...(d.stats || {}) }, langs: d.langs?.length ? d.langs : c.langs, libs: (d.libs || c.libs).map(l => ({ id: l.id, lang: l.lang, name: l.name })) };
  const f = d.filt || {};
  const ids = out.langs.map(l => l.id);
  let on = Array.isArray(f.on) ? f.on : (f.lang && f.lang !== 'all' ? [f.lang] : ids);
  on = on.filter(x => ids.includes(x));
  if (!on.length) on = ids.slice();
  let ans = f.ans;
  if (typeof ans === 'string' || !ans) { const v = typeof ans === 'string' ? ans : 'mix'; ans = {}; ids.forEach(i => ans[i] = v); }
  let to = Array.isArray(f.to) ? f.to : null, mix = !!f.mix;
  if (!to) {
    const own = Array.isArray(f.own) ? f.own : (f.mode && ids.includes(f.mode) ? [f.mode] : []);
    mix = Array.isArray(f.own) ? !!f.mix : (f.mode ? f.mode === 'mix' : true);
    to = own.length ? own.slice() : ['fr'];
    if (own.length && on.some(x => !own.includes(x))) to.unshift('fr');
  }
  to = to.filter(x => x === 'fr' || ids.includes(x));
  if (!to.length) to = ['fr'];
  out.filt = { on, to, mix, hide: !!f.hide, theme: f.theme && f.theme !== 'all' && out.libs.some(l => l.id === f.theme) ? f.theme : (f.lib && f.lib !== 'all' && out.libs.some(l => l.id === f.lib) ? f.lib : 'all') };
  return out;
}

/* ---------- storage ---------- */
function localBackend() {
  const KEY = 'vocab-anglais-v1', CK = 'vocab-config-v1';
  try { JSON.parse(localStorage.getItem(KEY) || '[]').forEach(w => words.set(w.id, w)); } catch (e) {}
  try { const c = localStorage.getItem(CK); if (c) cfg = mergeCfg(JSON.parse(c)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...words.values()])); } catch (e) { toast('Mémoire du téléphone pleine : fais une sauvegarde.'); } };
  return { put: save, del: save, cfg: () => { try { localStorage.setItem(CK, JSON.stringify(cfg)); } catch (e) {} } };
}
function remoteBackend(db, id) {
  const col = db.collection('data/users/' + id);
  const chain = {};
  const queue = (key, fn) => {
    chain[key] = (chain[key] || Promise.resolve()).then(fn).catch(e => {
      toast(e && e.code === 'quota_exceeded' ? 'Espace plein : supprime quelques mots.' : "Enregistrement impossible pour l'instant.");
    });
  };
  let first = true;
  const timer = setTimeout(() => setStatus('Connexion lente : tes mots arrivent…'), 10000);
  col.onSnapshot(snap => {
    if (!snap.metadata.fromCache) { clearTimeout(timer); setStatus(''); }
    const m = new Map();
    snap.docs.forEach(d => {
      if (!d.exists) return;
      if (d.id === '_config') { const data = d.data(); if ((data.rev || 0) >= (cfg.rev || 0)) cfg = mergeCfg(data); }
      else m.set(d.id, { ...JSON.parse(JSON.stringify(d.data())), id: d.id });
    });
    words = m;
    applyTheme();
    if (first) { first = false; capExisting(); startSessionIfNeeded(); installCheck(); firstRun(); dailyCheck(); }
    render(true);
  }, () => { clearTimeout(timer); setStatus('Mots indisponibles pour le moment.'); });
  return {
    put: w => { const { id: wid, ...data } = w; queue(wid, () => col.doc(wid).set(data)); },
    del: w => queue(w.id, () => col.doc(w.id).delete()),
    cfg: () => { const c = JSON.parse(JSON.stringify(cfg)); queue('_config', () => col.doc('_config').set(c)); }
  };
}
const saveCfg = () => { cfg.rev = (cfg.rev || 0) + 1; backend?.cfg(); };
function setStatus(t) { $('#status').textContent = t; }

const canUpdate = () => !framed && /^https?:$/.test(location.protocol);
async function latestVersion() {
  try { const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }); return r.ok ? (await r.json()).version : null; } catch (e) { return null; }
}
async function hardUpdate() {
  toast('Mise à jour en cours…');
  try { if (ui.newVersion) localStorage.setItem('vocab-upd-tried', ui.newVersion); } catch (e) {}
  try { const regs = await navigator.serviceWorker?.getRegistrations(); await Promise.all((regs || []).map(r => r.unregister())); } catch (e) {}
  try { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } catch (e) {}
  location.replace(location.pathname + '?v=' + Date.now());
}
async function checkUpdate(manual) {
  if (!canUpdate()) return;
  const v = await latestVersion();
  let tried = null; try { tried = localStorage.getItem('vocab-upd-tried'); } catch (e) {}
  if (v && v !== APP_VERSION) { ui.newVersion = v; ui.updFailed = tried === v; render(); }
  else if (v) { try { localStorage.removeItem('vocab-upd-tried'); } catch (e) {} }
  else if (manual) toast(v ? 'Tu as la dernière version.' : 'Impossible de vérifier (pas de connexion ?).');
}
// back on the app on another day: new words of the day (not in the middle of an answer)
document.addEventListener('visibilitychange', () => { if (!document.hidden && backend && words && !isPlay() && dailyCheck()) render(); });
async function boot() {
  let db = null, user = null, id = null;
  try { framed = window.top !== window; } catch (e) { framed = true; }
  if (framed) for (let i = 0; i < 20 && !window.claude?.use; i++) await new Promise(r => setTimeout(r, 100));
  try {
    if (window.claude?.use) {
      [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      id = user ? await user.id() : null;
    }
  } catch (e) { db = null; }
  if (db && id) { backend = remoteBackend(db, id); setStatus('Chargement de tes mots…'); }
  else {
    backend = localBackend();
    setStatus(framed ? 'Mode hors ligne : les mots restent sur cet appareil.' : '');
    applyTheme(); capExisting(); startSessionIfNeeded(); checkBadges(); installCheck(); firstRun(); dailyCheck(); render();
    checkUpdate(false);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(false); });
  }
}

/* ---------- theme ---------- */
function lum(hex) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
/* dark theme: badges and monsters drawn on the card colour (#161b2e), file name ending in -d.webp.
   Only the images listed here exist in a dark version; the others keep their white version. */
// every badge has its dark version; monsters are added here as they are made
const DARK_BOSS = new Set(["ladon", "apophis", "serket", "bennou", "momie", "sobek", "khepri", "chacal", "taweret", "medjed", "seth", "orochi", "nue", "omukade", "gashadokuro", "umibozu", "nekomata", "kamaitachi", "ushioni", "kasaobake", "baku", "leviathan", "scylla", "charybde", "cetus", "aspidochelone", "lusca", "makara", "hippocampe", "bakekujira", "sirene", "graoully", "melusine", "ankou", "carcolh", "coulobre", "korrigan", "chevalmallet", "bugulnoz", "dahu", "dragonrouge", "dragonblanc", "glatissante", "chevaliervert", "cathpalug", "twrch", "geantmsm", "afanc", "cerfblanc", "gwiber", "zmei", "kochtchei", "oiseaufeu", "sirine", "likho", "kikimora", "vodianoi", "psoglav", "tchort", "domovoi", "rokh", "bahamut", "ifrit", "divblanc", "zahhak", "goule", "karkadann", "shadhavar", "almiraj", "houma", "ahuizotl", "ammit", "anansi", "babayaga", "bakunawa", "banshee", "basilic", "biche", "bigfoot", "bulgasari", "bunyip", "cavalier", "cerbere", "chimere", "chupacabra", "curupira", "cyclope", "djinn", "dokkaebi", "drac", "dragon", "draugr", "fenrir", "gargouille", "garuda", "geryon", "gevaudan", "gobelin", "golem", "griffon", "grootslang", "gumiho", "haetae", "harpie", "hydre", "impundulu", "jiangshi", "jormungandr", "jorogumo", "juments", "kappa", "kelpie", "kitsune", "kraken", "lamassu", "leshy", "lionnemee", "loupgarou", "manticore", "mapinguari", "meduse", "minotaure", "mokele", "naga", "ninkinanka", "nuckelavee", "oni", "orthros", "pegase", "pixiu", "quetzalcoatl", "raiju", "rakshasa", "roussalka", "sanglier", "selkie", "simurgh", "sphinx", "strigoi", "stymphale", "taniwha", "tarasque", "taureau", "tengu", "thunderbird", "tikbalang", "troll", "vaccares", "vouivre", "wendigo", "yacumama", "yeti", "nian", "krampus"]);
const hasDark = base => base.startsWith('badge-') || DARK_BOSS.has(base.replace(/^boss-/, ''));
const isDark = () => cfg.theme.mode === 'dark' || (cfg.theme.mode !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
function swapDark(root) {
  const dark = isDark();
  root.querySelectorAll('img[src^="badge-"],img[src^="boss-"]').forEach(im => {
    const src = im.getAttribute('src'), base = src.replace(/(-d)?\.webp$/, '');
    const want = dark && hasDark(base) ? base + '-d.webp' : base + '.webp';
    if (src !== want) {
      // if the dark file is missing (not uploaded yet), fall back to the light one
      if (want.endsWith('-d.webp')) im.onerror = () => { im.onerror = null; im.setAttribute('src', base + '.webp'); };
      im.setAttribute('src', want);
    }
  });
}
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (cfg.theme.mode === 'auto') render(); }); } catch (e) {}
function applyTheme() {
  if (!['auto', 'light', 'dark'].includes(cfg.theme.mode)) cfg.theme.mode = 'auto';
  const t = cfg.theme, p = t.preset === 'custom' ? { main: t.main, accent: t.accent } : (PRESETS[t.preset] || PRESETS.foret);
  const r = document.documentElement.style;
  r.setProperty('--main', p.main);
  r.setProperty('--accent', p.accent);
  r.setProperty('--btn', p.btn || (lum(p.main) > .45 ? '#121626' : p.main));
  r.setProperty('--bandInk', lum(p.main) > .45 ? '#121626' : '#ffffff');
  if (t.mode === 'auto') r.removeProperty('color-scheme'); else r.setProperty('color-scheme', t.mode);
  barMain = p.main; syncBars(true);
}
// phone status bar (and on some phones the bottom bar): green only while the green band is under it, the page colour otherwise
var barMain = '#14613f', barNow = '';
function syncBars(force) {
  const m = document.querySelector('meta[name=theme-color]'), h = document.querySelector('header');
  if (!m || !h) return;
  const c = scrollY < h.offsetHeight - 4 ? barMain : getComputedStyle(document.body).backgroundColor;
  if (force || c !== barNow) { barNow = c; m.content = c; }
}
addEventListener('scroll', () => syncBars(), { passive: true });

/* ---------- words ---------- */
function themeId(lang, name) {
  let l = cfg.libs.find(x => x.lang === lang && norm(x.name) === norm(name));
  if (!l) { l = { id: uid(), lang, name }; cfg.libs.push(l); cfg._dirty = true; }
  return l.id;
}
function addWords(pairs, lang, lib) {
  let added = 0, merged = 0;
  const code = getLang(lang).code;
  // a verb and a noun are two words: "To drink" is not merged into "Drink"
  const wk = (t, l) => getLang(l).code === 'en' ? norm(t).replace(/^(a|an|the) /, '') : normT(t, l);
  const key = w => wLang(w) + '|' + wk(w.en[0], wLang(w));
  const byKey = new Map([...words.values()].map(w => [key(w), w]));
  for (let [t, fr] of pairs) {
    const t0 = t;
    if (code === 'en') t = t.map(stripArt);
    const k = lang + '|' + wk(t[0], lang);
    const ex = byKey.get(k);
    if (ex) {
      const all = [...ex.fr];
      fr.forEach(f => { if (!all.some(a => norm(a) === norm(f))) all.push(f); });
      if (all.length !== ex.fr.length) { update(ex, { fr: all }); merged++; }
      continue;
    }
    const forced = pairs.themes?.get(t0);
    const wl = forced ? themeId(lang, forced) : lib === '__auto' ? themeId(lang, guessTheme({ en: t, fr }, code)) : lib;
    const w = { id: uid(), en: t, fr, lang, lib: wl, lvl: 0, due: Date.now(), ok: 0, ko: 0, added: Date.now() };
    words.set(w.id, w); byKey.set(k, w); backend.put(w); added++;
  }
  if (cfg._dirty) { delete cfg._dirty; saveCfg(); }
  if (added) { const t0 = midnight(Date.now()); if ([...words.values()].filter(w => (w.added || 0) >= t0).length >= 100) award('boulimique'); }
  return { added, merged };
}
function parseImport(text) {
  const pairs = [], bad = [];
  pairs.themes = new Map();
  let cur = null;
  text.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => {
    const h = l.match(/^(?:#+|th[eè]me\s*:)\s*(.+)$/i);
    if (h) { cur = h[1].trim(); return; }
    const m = l.match(/^(.+?)\s*(?:=|\t)\s*(.+)$/);
    if (!m) { bad.push(l); return; }
    const t = split(m[1]), fr = split(m[2]);
    if (t.length && fr.length) { pairs.push([t, fr]); if (cur) pairs.themes.set(t, cur); } else bad.push(l);
  });
  return { pairs, bad };
}
function update(w, patch) { const n = { ...w, ...patch }; words.set(n.id, n); backend.put(n); return n; }
function autoSort(lang) {
  const code = getLang(lang).code, before = [];
  const hadWords = new Set([...words.values()].filter(w => wLang(w) === lang).map(wLib));
  let moved = 0;
  [...words.values()].filter(w => wLang(w) === lang).forEach(w => {
    const g = guessTheme(w, code), cur = getLib(wLib(w));
    // nothing known about this word: leave it in a theme the user chose himself
    if (g === 'Divers' && cur && cur.lang === lang && !/^(divers|premi[eè]res le[cç]ons)$/i.test(cur.name)) return;
    const id = themeId(lang, g);
    if (id !== wLib(w)) { before.push([w.id, wLib(w)]); update(w, { lib: id }); moved++; }
  });
  const used = new Set([...words.values()].map(wLib));
  const removed = cfg.libs.filter(l => l.lang === lang && hadWords.has(l.id) && !used.has(l.id));
  cfg.libs = cfg.libs.filter(l => !removed.includes(l));
  delete cfg._dirty; saveCfg();
  return { moved, undo: () => { cfg.libs.push(...removed); before.forEach(([id, lib]) => { const w = words.get(id); if (w) update(w, { lib }); }); saveCfg(); } };
}
function libsOf(lang) { return cfg.libs.filter(l => l.lang === lang).sort((a, b) => a.name.localeCompare(b.name)); }
function ensureLib(lang) {
  let l = libsOf(lang)[0];
  if (!l) { l = { id: uid(), lang, name: 'Général' }; cfg.libs.push(l); saveCfg(); }
  return l.id;
}
function addLanguage(name, code) {
  const l = { id: uid(), name, code };
  cfg.langs.push(l);
  cfg.libs.push({ id: uid(), lang: l.id, name: 'Général' });
  cfg.filt.on.push(l.id);
  saveCfg();
  return l;
}

/* ---------- progress ---------- */
// the last title is hidden: it is never announced before being reached
const TITLES = [[0, 'Débutant'], [50, 'Apprenti'], [150, 'Lecteur'], [400, 'Scribe'], [1000, 'Lettré'], [2500, 'Érudit'], [5000, 'Savant'], [10000, 'Maître des mots'], [20000, 'Immortel', true]];
const titleOf = sc => { let t = TITLES[0]; for (const x of TITLES) if (sc >= x[0]) t = x; return t[1]; };
const nextTitle = sc => TITLES.find(x => x[0] > sc && !x[2]);
// daily challenge: 20 good answers make the day count, then higher tiers colour it darker
const TIERS = [20, 40, 70, 100, 150];
const goalOf = () => TIERS[0];
const tierOfN = n => { let t = -1; TIERS.forEach((v, i) => { if (n >= v) t = i; }); return t; };
const nextTier = n => TIERS.find(v => v > n) || null;
const todayCount = () => (cfg.stats.days || {})[ymd(Date.now())] || 0;
// goal of a given day (remembered for each day, so changing the goal does not rewrite the past)
// before the tiers, a day counted with its own chosen goal (10 was enough); never more than 20 is required
const dayGoal = k => k === ymd(Date.now()) ? goalOf() : Math.min(goalOf(), (cfg.stats.goals || {})[k] || goalOf());
function streakNow() {
  const d = cfg.stats.days || {};
  let t = Date.now();
  if ((d[ymd(t)] || 0) < dayGoal(ymd(t))) t -= DAY;
  let n = 0;
  while ((d[ymd(t)] || 0) >= dayGoal(ymd(t))) { n++; t -= DAY; }
  return n;
}
function addDay() {
  const st = cfg.stats, k = ymd(Date.now());
  st.days = { ...(st.days || {}) };
  st.days[k] = (st.days[k] || 0) + 1;
  st.goals = { ...(st.goals || {}), [k]: goalOf() };
  if (TIERS.includes(st.days[k])) ui.goalDone = TIERS.indexOf(st.days[k]) + 1;
  const keys = Object.keys(st.days);
  if (keys.length > 420) { const lim = Date.now() - 400 * DAY; keys.forEach(x => { const [y, m, dd] = x.split('-').map(Number); if (new Date(y, m - 1, dd).getTime() < lim) { delete st.days[x]; delete st.goals[x]; } }); }
  const sk = streakNow(); if (sk > (st.best || 0)) st.best = sk;
}
const ring = (p, size, sw, col) => { const r = (size - sw) / 2, c = 2 * Math.PI * r, v = Math.max(0, Math.min(1, p)); return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="${sw}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col || 'var(--accent)'}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c * v} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };

/* ---------- badges ---------- */
// 10 families of 6 tiers; each tier has its own name and picture (badge-<img>-<tier>.webp)
const ACH_VER = 3;
const ACH = [
  { id: 'goal', label: 'Défis du jour réussis', unit: 'défis réussis', steps: [1, 10, 50, 100, 365, 730], names: ['Premier défi', 'Assidu', 'Acharné', 'Infatigable', 'Légende du quotidien', 'Éternel'], img: 'defis' },
  { id: 'streak', label: 'Jours d\'affilée', unit: 'jours d\'affilée', steps: [3, 7, 30, 100, 200, 365], names: ['Petite flamme', 'Brasier', 'Incendie', 'Volcan', 'Soleil', 'Supernova'], img: 'serie' },
  { id: 'combo', label: 'Bonnes réponses d\'affilée', unit: 'bonnes réponses d\'affilée', steps: [10, 25, 50, 100, 200, 500], names: ['En rythme', 'Sur sa lancée', 'Inarrêtable', 'Machine', 'Perfection', 'Dieu vivant'], img: 'combo' },
  { id: 'total', label: 'Ascension', unit: 'bonnes réponses au total', steps: [100, 500, 2000, 5000, 15000, 30000], names: ['Caillou', 'Rocher', 'Colline', 'Montagne', 'Sommet enneigé', 'Olympe'], img: 'ascension' },
  { id: 'words', label: 'Mots dans une bibliothèque', unit: 'mots dans une même langue', steps: [250, 1000, 2500, 5000, 8000, 12000], names: ['Carnet', 'Cahier', 'Dictionnaire', 'Encyclopédie', 'Grande bibliothèque', 'Bibliothèque d\'Alexandrie'], img: 'mots' },
  { id: 'mastered', label: 'Mots maîtrisés', unit: 'mots maîtrisés dans une même langue', steps: [1, 100, 500, 1500, 3000, 6000], names: ['Première graine', 'Jeune pousse', 'Arbuste', 'Grand arbre', 'Forêt', 'Arbre-monde'], img: 'maitrise' },
  { id: 'sprint', label: 'Sprint 60 s', unit: 'bonnes réponses en 60 s', steps: [10, 15, 20, 25, 30, 40], names: ['Étincelle', 'Double éclair', 'Boule de foudre', 'Orage', 'Tempête', 'Foudre divine'], img: 'sprint' },
  { id: 'boss', label: 'Boss battus', unit: 'boss battus (un seul compte par jour)', steps: [1, 10, 50, 150, 300, 500], names: ['Genin', 'Chūnin', 'Jōnin', 'Rōnin', 'Shōgun', 'Kami'], img: 'boss' },
  { id: 'duels', label: 'Duels joués', unit: 'duels joués', steps: [1, 5, 20, 50, 100, 500], names: ['Challenger', 'Rival', 'Duelliste', 'Gladiateur', 'Maître d\'armes', 'Gladiateur invaincu'], img: 'duels' },
  { id: 'langs', label: 'Polyglotte', unit: 'langues parlées', hint: 'Le français compte pour une langue, puis chaque langue où tu maîtrises au moins 500 mots.', steps: [2, 3, 4, 5, 6, 8], names: ['Bilingue', 'Trilingue', 'Polyglotte', 'Interprète', 'Bâtisseur', 'Tour de Babel'], img: 'langues' }
];
// secret badges: hidden ("?") until found
const SECRETS = [
  ['oiseau-nuit', 'Oiseau de nuit', 'Réviser entre minuit et 4 h du matin.'],
  ['leve-tot', 'Lève-tôt', 'Réviser entre 4 h et 6 h du matin.'],
  ['phenix', 'Phénix', 'Battre un boss avec une seule vie restante.'],
  ['fair-play', 'Fair-play', 'Perdre un duel 0 à 10.'],
  ['marathonien', 'Marathonien', 'Faire 300 bonnes réponses dans la journée.'],
  ['retour-heros', 'Le retour du héros', 'Revenir réviser après plus de 30 jours d\'absence.'],
  ['sans-filet', 'Sans filet', 'Faire au moins 20 bonnes réponses dans la journée sans aucune erreur.'],
  ['photo-finish', 'Photo finish', 'Trouver une bonne réponse dans la dernière seconde d\'un sprint.'],
  ['meteore', 'Météore', 'Faire 10 bonnes réponses en 15 secondes pendant un sprint.'],
  ['vengeance', 'Vengeance', 'Battre un boss juste après avoir perdu contre lui.'],
  ['jour-an', 'Jour de l\'an', 'Réviser le 1er janvier.'],
  ['lutin', 'Lutin studieux', 'Réviser le 25 décembre.'],
  ['grand-ecart', 'Grand écart', 'Répondre dans 3 langues différentes le même jour.'],
  ['feu-sacre', 'Feu sacré', 'Atteindre le palier 4 (100 bonnes réponses) sept jours de suite.'],
  ['collectionneur', 'Collectionneur', 'Obtenir le premier niveau de toutes les familles de succès.'],
  ['faucheuse', 'La Faucheuse', 'Réviser le soir d\'Halloween, le 31 octobre.'],
  ['coeur', 'Cœur d\'artichaut', 'Réviser le jour de la Saint-Valentin.'],
  ['poisson-avril', 'Poisson d\'avril', 'Réviser le 1er avril.'],
  ['seollal', 'Seollal', 'Réviser du coréen pendant le Nouvel An coréen.'],
  ['un-an', 'Un an déjà', 'Utiliser l\'appli un an après avoir ajouté ton premier mot.'],
  ['sisyphe', 'Sisyphe', 'Rater le même mot 10 fois.'],
  ['elephant', 'Mémoire d\'éléphant', 'Amener un mot jusqu\'à la case 3 mois sans jamais le rater.'],
  ['insomniaque', 'Insomniaque', 'Réviser entre minuit et 4 h trois nuits dans la même semaine.'],
  ['boulimique', 'Boulimique', 'Ajouter 100 mots dans la même journée.'],
  ['perfectionniste', 'Perfectionniste', 'Faire 50 bonnes réponses dans la journée sans aucune erreur.'],
  ['escargot', 'Escargot', 'Finir un sprint sans aucune bonne réponse.']
];
const SEOLLAL = ['2026-02-17', '2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23', '2032-02-11', '2033-01-31', '2034-02-19', '2035-02-08', '2036-01-28'];
// calendar colours for the 5 tiers of the daily challenge, from light to dark, by theme (chosen in the settings)
const CAL_THEMES = {
  feu: ['Feu', ['#f2b33d', '#ec7a1c', '#d23a22', '#8e1b2e', '#4a0d1a']],
  foret: ['Forêt', ['#8fcf7a', '#3fa34d', '#1e6b3a', '#0f3b24', '#06200f']],
  ocean: ['Océan', ['#5fd3c9', '#2a9fd6', '#1f5fae', '#16306e', '#0b1740']],
  crepuscule: ['Crépuscule', ['#f29ac1', '#c96bd1', '#8a4fc0', '#4d2a7c', '#24123f']],
  classique: ['Classique', ['#3b82f6', '#16a34a', '#f59e0b', '#e11d48', '#111827']]
};
const tierCol = t => (CAL_THEMES[cfg.calTheme] || CAL_THEMES.feu)[1][Math.max(0, Math.min(4, t))];
const TIER_COL = ['#c4874f', '#9aa7b8', '#e8b923', '#5cc6cf', '#a77bf0', '#1b1b22'];
const isKorean = id => { const l = id && id !== 'fr' && getLang(id); return !!l && (l.code === 'ko' || /cor/i.test(l.name)); };
function achValues() {
  const all = [...words.values()], st = cfg.stats, days = st.days || {};
  const perLang = f => Math.max(0, ...cfg.langs.map(l => all.filter(w => wLang(w) === l.id && f(w)).length));
  const sumOk = all.reduce((n, w) => n + (w.ok || 0) + (w.e?.ok || 0), 0);
  if (sumOk > (st.totalOk || 0)) st.totalOk = sumOk;
  return {
    goal: Object.keys(days).filter(k => days[k] >= dayGoal(k)).length,
    streak: Math.max(streakNow(), st.best || 0),
    combo: st.bestCombo || 0,
    total: st.totalOk || 0,
    words: perLang(() => true),
    mastered: perLang(w => w.lvl === TOP),
    sprint: st.sprintBest || 0,
    boss: st.bossDays ?? (st.bossWins || 0),
    duels: st.duels || 0,
    langs: 1 + cfg.langs.filter(l => all.filter(w => wLang(w) === l.id && w.lvl === TOP).length >= 500).length
  };
}
const tierOf = (a, v) => a.steps.filter(x => v >= x).length;
const secretOf = id => SECRETS.find(x => x[0] === id);
// gives a secret badge once; it is announced by celebrate()
function award(id) {
  cfg.secrets = cfg.secrets || {};
  if (cfg.secrets[id] || !secretOf(id)) return;
  cfg.secrets = { ...cfg.secrets, [id]: Date.now() };
  cfg.lastBadge = { img: 'secret-' + id, name: secretOf(id)[1], t: Date.now() };
  (ui.newSecrets = ui.newSecrets || []).push(id);
  saveCfg();
}
// returns the newly reached tiers; the first time (or after a badge rework) it records the current state silently
function checkBadges() {
  const v = achValues(), first = !cfg.tiers || cfg.achVer !== ACH_VER, prev = cfg.tiers || {}, now = {}, nw = [];
  ACH.forEach(a => { now[a.id] = tierOf(a, v[a.id]); if (!first && now[a.id] > (prev[a.id] || 0)) nw.push([a, now[a.id]]); });
  if (first || ACH.some(a => now[a.id] !== (prev[a.id] || 0))) {
    cfg.tiers = now; cfg.achVer = ACH_VER;
    const dates = { ...(cfg.tierDates || {}) };
    nw.forEach(([a, t]) => { for (let i = (prev[a.id] || 0) + 1; i <= t; i++) dates[a.id + '-' + i] = Date.now(); });
    cfg.tierDates = dates;
    if (nw.length) { const [a, t] = nw[nw.length - 1]; cfg.lastBadge = { img: a.img + '-' + t, name: a.names[t - 1], t: Date.now() }; }
    saveCfg();
  }
  if (ACH.every(a => now[a.id] >= 1)) award('collectionneur');
  return nw;
}
// secret badges checked after each answer (ev: { ok, q, mode })
function secretsAfterAnswer(ev) {
  const st = cfg.stats, now = new Date(), h = now.getHours(), k = ymd(Date.now()), md = String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0'), today = midnight(Date.now());
  // absence of more than 30 days (lastSeen = last answer)
  if (st.lastSeen && Date.now() - st.lastSeen > 30 * DAY) award('retour-heros');
  st.lastSeen = Date.now();
  const timeOk = clockOk(); st.maxSeen = Math.max(st.maxSeen || 0, Date.now());
  if (!ev.ok) {
    st.wrongDays = { ...(st.wrongDays || {}), [k]: ((st.wrongDays || {})[k] || 0) + 1 };
    const wd = Object.keys(st.wrongDays); if (wd.length > 40) wd.sort().slice(0, wd.length - 40).forEach(x => delete st.wrongDays[x]);
    const w = ev.q && words.get(ev.q.id); if (w && w.ko >= 10) award('sisyphe');
    return;
  }
  if (!timeOk) return;
  if (h < 4) {
    award('oiseau-nuit');
    const nights = [...new Set([...(st.nights || []), today])].filter(x => today - x < 7 * DAY);
    st.nights = nights; if (nights.length >= 3) award('insomniaque');
  } else if (h < 6) award('leve-tot');
  if (md === '01-01') award('jour-an');
  if (md === '12-25') award('lutin');
  if (md === '10-31') award('faucheuse');
  if (md === '02-14') award('coeur');
  if (md === '04-01') award('poisson-avril');
  if (ev.q && (isKorean(ev.q.pl) || isKorean(ev.q.al)) && SEOLLAL.some(d => { const [y, m, dd] = d.split('-').map(Number); return Math.abs(new Date(y, m - 1, dd).getTime() - today) <= 1.5 * DAY; })) award('seollal');
  if (ev.q) { const al = st.alDay && st.alDay.d === k ? st.alDay.l : []; if (!al.includes(ev.q.al)) st.alDay = { d: k, l: [...al, ev.q.al] }; if (st.alDay.l.length >= 3) award('grand-ecart'); }
  const n = todayCount(), wrong = (st.wrongDays || {})[k] || 0;
  if (n >= 300) award('marathonien');
  if (n >= 20 && !wrong) award('sans-filet');
  if (n >= 50 && !wrong) award('perfectionniste');
  if (n >= TIERS[3]) { let ok7 = true; for (let i = 0; i < 7; i++) { const d = ymd(Date.now() - i * DAY); if (((st.days || {})[d] || 0) < TIERS[3]) ok7 = false; } if (ok7) award('feu-sacre'); }
  const w = ev.q && words.get(ev.q.id);
  if (w && w.lvl === TOP && !w.ko) award('elephant');
  const all = [...words.values()], first = Math.min(...all.map(x => x.added || Date.now()));
  if (all.length && Date.now() - first >= 365 * DAY) award('un-an');
}
// after any answer: daily goal, new badges, mastered word → message + confetti
function celebrate() {
  const nb = checkBadges(), msg = [];
  let fx = false;
  if (ui.fxMastered) { ui.fxMastered = false; fx = true; }
  if (ui.goalDone) { msg.push(ui.goalDone === 1 ? 'Défi du jour réussi !' : `Palier ${ui.goalDone} atteint !`); ui.goalDone = false; }
  if (nb.length) msg.push((nb.length > 1 ? 'Nouveaux succès : ' : 'Nouveau succès : ') + nb.map(([a, t]) => `${a.names[t - 1]} (${a.label})`).join(', '));
  if (ui.newSecrets?.length) { msg.push((ui.newSecrets.length > 1 ? 'Badges secrets : ' : 'Badge secret : ') + ui.newSecrets.map(id => secretOf(id)[1]).join(', ') + ' !'); ui.newSecrets = []; }
  if (msg.length) { saveCfg(); toast(msg.join(' · ')); fx = true; }
  if (fx) confetti();
  if (msg.length) renderHeader();
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const cols = ['var(--accent)', 'var(--main)', '#ffffff', 'var(--green)', '#ff8a5b'];
  box.innerHTML = Array.from({ length: 46 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${(Math.random() * .3).toFixed(2)}s;animation-duration:${(1.1 + Math.random() * .9).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2600);
}

/* ---------- review ---------- */
const inScope = w => cfg.filt.on.includes(wLang(w)) && (ui.theme === 'all' || cfg.filt.on.length !== 1 || wLib(w) === ui.theme);
const answerLangs = () => { const f = cfg.filt; if (f.mix) return ['fr', ...f.on]; const t = f.to.filter(x => x === 'fr' || f.on.includes(x)); return t.length ? t : ['fr']; };
const langName = id => id === 'fr' ? 'français' : lower(getLang(id).name);
const langCode = id => id === 'fr' ? 'fr' : getLang(id).code;
const uniq = a => [...new Set(a)];
function cpIndex() {
  const m = new Map();
  for (const w of words.values()) if (cfg.filt.on.includes(wLang(w))) for (const f of w.fr) { const k = wLang(w) + '|' + frLoose(f); if (!m.has(k)) m.set(k, []); m.get(k).push(w); }
  return m;
}
const counterparts = (w, lang, idx) => uniq(w.fr.flatMap(f => idx.get(lang + '|' + frLoose(f)) || [])).filter(x => x !== w);
// every way this word can be asked, given the chosen answer languages
function questions(w, S, idx) {
  const L = wLang(w), res = [];
  if (S.includes('fr')) res.push({ prompt: w.en, pl: L, answers: w.fr, al: 'fr', addTo: 'fr' });
  if (S.includes(L)) {
    res.push({ prompt: w.fr, pl: 'fr', answers: w.en, al: L, addTo: 'en' });
    cfg.filt.on.filter(x => x !== L).forEach(L1 => { const c = counterparts(w, L1, idx); if (c.length) res.push({ prompt: uniq(c.flatMap(x => x.en)), pl: L1, answers: w.en, al: L, addTo: 'en' }); });
  }
  S.filter(x => x !== 'fr' && x !== L).forEach(L2 => { const c = counterparts(w, L2, idx); if (c.length) res.push({ prompt: w.en, pl: L, answers: uniq(c.flatMap(x => x.en)), al: L2, addTo: null }); });
  return res;
}
// at the oreille, the foreign word is heard; answering in its own language = dictation
const hasVoice = id => { if (!canSpeak() || id === 'fr') return false; const v = speechSynthesis.getVoices(); return !v.length || v.some(x => x.lang && x.lang.toLowerCase().startsWith(langCode(id).toLowerCase())); };
function earQs(w, S, idx) {
  const L = wLang(w), res = [];
  if (!hasVoice(L)) return res;
  if (S.includes('fr')) res.push({ prompt: w.en, pl: L, answers: w.fr, al: 'fr', addTo: 'fr' });
  if (S.includes(L)) res.push({ prompt: w.en, pl: L, answers: w.en, al: L, addTo: null, dict: true });
  S.filter(x => x !== 'fr' && x !== L).forEach(L2 => { const c = counterparts(w, L2, idx); if (c.length) res.push({ prompt: w.en, pl: L, answers: uniq(c.flatMap(x => x.en)), al: L2, addTo: null }); });
  return res;
}
const qsFor = (w, S, idx) => TR === 'e' ? earQs(w, S, idx) : questions(w, S, idx);
// two words with the same translation and no hint (Card / Map = Carte): either answer is accepted
const noHint = s => String(s).replace(/\([^)]*\)/g, ' ');
const hasHint = list => list.some(x => /\(.+\)/.test(x));
const frBase = f => frLoose(noHint(f));
function sharedWith(w) {
  const L = wLang(w), fk = new Set(w.fr.map(frBase)), ek = new Set(w.en.map(x => normT(noHint(x), L)));
  const byFr = [], byEn = [];
  for (const x of words.values()) {
    if (x === w || wLang(x) !== L) continue;
    if (x.fr.some(f => fk.has(frBase(f)))) byFr.push(x);
    if (x.en.some(e => ek.has(normT(noHint(e), L)))) byEn.push(x);
  }
  return { byFr, byEn };
}
function withAlts(q, w) {
  if (!q || !w || q.dict) return q;
  const L = wLang(w), sh = sharedWith(w);
  // asked in French, answered in the word's language
  if (q.al === L && q.pl === 'fr' && sh.byFr.length && !hasHint(w.fr)) return { ...q, alts: uniq(sh.byFr.flatMap(x => x.en)) };
  // asked in the word's language, answered in French
  if (q.al === 'fr' && q.pl === L && sh.byEn.length && !hasHint(w.en)) return { ...q, alts: uniq(sh.byEn.flatMap(x => x.fr)) };
  return q;
}
function askable() { const S = answerLangs(), idx = cpIndex(); return w => inScope(w) && qsFor(w, S, idx).length > 0; }
const inFilter = w => askable()(w);
function dueList() {
  const ok = askable();
  const ids = [...words.values()].filter(w => isDue(w) && ok(w)).map(w => w.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids;
}
const newSession = extra => ({ queue: extra ? [] : dueList(), extra, cur: null, state: 'ask', missed: session?.missed || new Set(), done: 0, good: 0, combo: 0, bestCombo: 0, gained: 0, last: [] });
function startSessionIfNeeded() {
  if (session || !words.size) return;
  session = newSession(false);
  next();
}
function restartSession() { session = null; startSessionIfNeeded(); }
function pickExtra() {
  const ok = askable();
  const cands = [...words.values()].filter(ok);
  const fresh = cands.filter(w => !session.last.includes(w.id));
  const pool = fresh.length ? fresh : cands;
  const wt = w => 1 / (lvlOf(w) + 1) + (ST(w).ko || 0) * .15;
  let r = Math.random() * pool.reduce((s, w) => s + wt(w), 0);
  for (const w of pool) { r -= wt(w); if (r <= 0) return w.id; }
  return pool[0]?.id;
}
function next() {
  const s = session, ok = s.focus ? (S => { const idx = cpIndex(); return w => qsFor(w, S, idx).length > 0; })(answerLangs()) : askable();
  let id = null;
  if (!s.extra) {
    while (s.queue.length && !(words.has(s.queue[0]) && ok(words.get(s.queue[0])))) s.queue.shift();
    if (s.focus && !s.queue.length) { s.cur = null; s.state = 'done'; return; }
    if (!s.queue.length) s.queue = dueList().filter(x => x !== s.cur?.id);
    const cw = s.cur && words.get(s.cur.id);
    if (!s.queue.length && cw && isDue(cw) && ok(cw)) s.queue = [cw.id];
    id = s.queue.shift() || null;
  } else id = pickExtra();
  if (!id) { s.cur = null; s.state = 'done'; return; }
  s.last = [id, ...s.last].slice(0, 3);
  const qs = qsFor(words.get(id), answerLangs(), cpIndex());
  const q = withAlts(qs[Math.floor(Math.random() * qs.length)], words.get(id));
  s.cur = { id, ...q, given: '', delta: 0, from: 0, to: 0 };
  ui.toCard = s.done > 0;
  s.state = 'ask';
}
const variants = t => { const v = String(t).replace(/\([^)]*\)/g, ' ').split(/[,\/;]/).map(x => x.trim()).filter(Boolean); return v.length ? v : [t]; };
function check(given, q) {
  const parts = String(given).replace(/\([^)]*\)/g, ' ').split(/[,\/;]/).map(x => x.trim()).filter(Boolean);
  const all = homo([...q.answers, ...(q.alts || [])].flatMap(variants), q.al);
  const known = q.al === 'fr' ? new Set([...words.values()].flatMap(w => w.fr.flatMap(variants)).map(frLoose)) : null;
  const one = g => all.some(t => q.al === 'fr' ? frClose(g, t, known) : normT(t, q.al) === normT(g, q.al));
  return one(given) || (parts.length > 1 && parts.every(one));
}
const mustRetype = q => q.al !== 'fr';
// words that sound the same are accepted at the oreille
const HOMO = ['there their they\'re', 'to too two', 'right write rite', 'see sea', 'hear here', 'know no', 'knew new', 'buy by bye', 'for four', 'one won', 'eight ate', 'son sun', 'meet meat', 'week weak', 'road rode', 'flower flour', 'pair pear', 'piece peace', 'hole whole', 'hour our', 'wear where', 'weather whether', 'which witch', 'mail male', 'tail tale', 'plain plane', 'sail sale', 'blue blew', 'red read', 'night knight', 'not knot', 'whose who\'s', 'its it\'s', 'your you\'re', 'bare bear', 'break brake', 'cell sell', 'dear deer', 'fair fare', 'flew flu', 'heal heel', 'made maid', 'way weigh', 'wood would', 'steal steel', 'stair stare', 'sweet suite', 'threw through', 'waist waste', 'wait weight', 'allowed aloud', 'board bored', 'cent scent sent', 'die dye', 'feat feet', 'groan grown', 'hair hare', 'higher hire', 'hymn him', 'idle idol', 'in inn', 'lead led', 'loan lone', 'medal meddle', 'missed mist', 'morning mourning', 'peak peek', 'principal principle', 'rain reign rein', 'role roll', 'root route', 'sole soul', 'some sum', 'stationary stationery', 'tide tied', 'toe tow', 'vain vein', 'wail whale', 'war wore'].map(x => x.split(' '));
function homo(list, al) {
  if (TR !== 'e' || langCode(al) !== 'en') return list;
  const out = [...list];
  list.forEach(t => { const n = normT(t, al); HOMO.forEach(g => { if (g.some(x => normT(x, al) === n)) out.push(...g); }); });
  return uniq(out);
}
function submit(val) {
  const s = session, w = words.get(s.cur.id);
  if (!w) return;
  if (s.state === 'right' || (s.state === 'wrong' && !mustRetype(s.cur))) { next(); render(); return; }
  if (s.state === 'wrong') {
    if (check(val, s.cur)) { next(); render(); }
    else { const i = $('#ans'); i.value = ''; i.placeholder = 'Pas tout à fait, recopie-la'; i.focus(); }
    return;
  }
  if (!val.trim()) return;
  if (s.state === 'ask') {
    s.cur.given = val;
    if (check(val, s.cur)) { s.cur.altHit = !!s.cur.alts?.length && !check(val, { ...s.cur, alts: [] }); s.cur.loose = !s.cur.altHit && s.cur.al === 'fr' && !s.cur.answers.flatMap(variants).some(t => norm(t) === norm(val)); grade(w, true); s.state = 'right'; }
    else { grade(w, false); s.state = 'wrong'; s.cur.conf = noteConfusion(val, s.cur, w); }
    secretsAfterAnswer({ ok: s.state === 'right', q: s.cur });
    render();
    celebrate();
  }
}
function copyPrompt(t) { (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('Demande copiée : colle-la dans ton IA.'), () => toast('Copie impossible sur cet appareil.')); }
// review only a chosen list of words (Points faibles), in Vue or Ouïe
function startFocus(ids, tr, label) {
  if (!ids.length) return;
  ui.mode = 'rev'; go(tr === 'e' ? 'ear' : 'rev');
  const q = [...ids]; for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
  session = newSession(false); session.queue = q; session.focus = true; session.focusLabel = label || 'Points faibles'; next(); render();
}
// a wrong answer that is the translation of another of your words: shown at once and kept for Points faibles
function noteConfusion(val, q, w) {
  const L = wLang(w);
  let x = null;
  if (q.al === 'fr') { const g = frLoose(noHint(val)); x = [...words.values()].find(o => o !== w && wLang(o) === L && o.fr.some(f => frBase(f) === g)); }
  else { const g = normT(noHint(val), q.al); x = [...words.values()].find(o => o !== w && wLang(o) === q.al && o.en.some(e => normT(noHint(e), q.al) === g)); }
  if (!x) return null;
  const k = [w.id, x.id].sort().join('|'), c = (cfg.confus = cfg.confus || {});
  c[k] = { a: w.id, b: x.id, n: (c[k]?.n || 0) + 1, t: Date.now() };
  const keys = Object.keys(c); if (keys.length > 300) keys.sort((p, r) => c[p].t - c[r].t).slice(0, keys.length - 300).forEach(z => delete c[z]);
  saveCfg();
  return q.al === 'fr' ? { said: val, is: x.en.join(' / '), lang: L } : { said: val, is: x.fr.join(' / '), lang: 'fr' };
}
function touchDay() {
  const st = cfg.stats, today = ymd(Date.now());
  if (st.day === today) return false;
  st.streak = st.day === ymd(Date.now() - DAY) ? st.streak + 1 : 1;
  st.best = Math.max(st.best, st.streak);
  st.day = today;
  return true;
}
function grade(w, good) {
  const s = session, from = lvlOf(w);
  s.done++;
  let to = from;
  if (good) {
    s.good++; s.combo++; s.bestCombo = Math.max(s.bestCombo, s.combo);
    addDay();
    if (s.combo > (cfg.stats.bestCombo || 0)) cfg.stats.bestCombo = s.combo;
    if ((s.extra || s.focus) && !isDue(w)) upd(w, { ok: (ST(w).ok || 0) + 1 });
    else {
      to = s.missed.has(w.id) ? 1 : Math.min(from + 1, TOP);
      upd(w, { lvl: to, due: midnight(Date.now() + INTER[to] * DAY), ok: (ST(w).ok || 0) + 1 });
    }
  } else {
    s.combo = 0; s.missed.add(w.id); to = 0;
    upd(w, { lvl: 0, due: Date.now(), ko: (ST(w).ko || 0) + 1, lastKo: Date.now() });
    // a missed word comes back 25 to 30 words later (or at the end of the round)
    if (!s.extra) s.queue.splice(Math.min(25 + Math.floor(Math.random() * 6), s.queue.length), 0, w.id);
  }
  s.cur.from = from; s.cur.to = to; s.cur.delta = PTS[to] - PTS[from]; s.gained += s.cur.delta;
  popBox = to !== from ? to : -1;
  popScore = s.cur.delta > 0;
  const sc = score();
  if (sc > cfg.stats.bestScore) cfg.stats.bestScore = sc;
  if (to === TOP && from !== TOP) { ui.fxMastered = true; if (!cfg.stats.firstMastered) { cfg.stats.firstMastered = Date.now(); ui.celebrate = true; } }
  saveCfg();
}
function acceptMine() {
  const s = session, w = words.get(s.cur.id), key = s.cur.addTo;
  if (!key) return;
  let restored = update(w, { [key]: [...w[key], s.cur.given.trim()] });
  restored = upd(restored, { lvl: s.cur.from, ko: Math.max(0, (ST(restored).ko || 0) - 1), due: Date.now() });
  s.cur.answers = [...s.cur.answers, s.cur.given.trim()];
  s.missed.delete(w.id); s.done--; s.gained -= s.cur.delta;
  const qi = s.queue.indexOf(w.id); if (qi >= 0) s.queue.splice(qi, 1);
  grade(restored, true); s.state = 'right'; render();
}

/* ---------- games: sprint, boss, duel ---------- */
// built-in English grammar cards and irregular verbs (other languages: created with an AI, stored in cfg.gram / cfg.verbs)
const GRAM_EN = [{"id": "articles", "cat": "Les mots de base", "title": "A, an, the… ou rien", "rule": "« A » s'utilise devant un son de consonne, « an » devant un son de voyelle : c'est le son qui compte, pas la lettre (an hour, a university). « The » désigne une chose précise, déjà connue. Pour parler d'une chose en général, au pluriel ou indénombrable, on ne met rien.", "ex": [["I saw a cat.", "J'ai vu un chat."], ["An apple a day.", "Une pomme par jour."], ["The cat is on the roof.", "Le chat est sur le toit."], ["I love music.", "J'aime la musique."]], "trap": "En français, on met « le » ou « la » pour parler en général. Pas en anglais : « Life is beautiful », jamais « The life is beautiful »."}, {"id": "pluriel", "cat": "Les mots de base", "title": "Le pluriel des noms", "rule": "En général, on ajoute -s (cats). Après -s, -sh, -ch, -x ou -o, on ajoute -es (boxes, tomatoes). Un nom en consonne + y devient -ies (city, cities). Quelques noms sont irréguliers et doivent être appris par cœur.", "ex": [["one child, two children", "un enfant, deux enfants"], ["a man, three men", "un homme, trois hommes"], ["a foot, my feet", "un pied, mes pieds"], ["a mouse, two mice", "une souris, deux souris"]], "trap": "Certains mots n'ont pas de pluriel en anglais : information, advice, furniture, news. On dit « some information », jamais « informations »."}, {"id": "demonstratifs", "cat": "Les mots de base", "title": "This, that, these, those", "rule": "« This » (pluriel « these ») désigne ce qui est proche de moi. « That » (pluriel « those ») désigne ce qui est loin. Ils remplacent à la fois « ce, cette, ces » et « celui-ci, celui-là ».", "ex": [["This book is mine.", "Ce livre (ici) est à moi."], ["That car is fast.", "Cette voiture (là-bas) est rapide."], ["These shoes hurt.", "Ces chaussures (que je porte) me font mal."], ["Look at those birds!", "Regarde ces oiseaux (là-bas) !"]], "trap": "Au pluriel, « this » devient « these » et « that » devient « those » : on ne dit pas « this shoes »."}, {"id": "pronoms", "cat": "Les mots de base", "title": "Les pronoms : I, me, my, mine", "rule": "Chaque personne a quatre formes. Sujet : I, you, he, she, it, we, they. Complément : me, you, him, her, it, us, them. Possessif devant un nom : my, your, his, her, its, our, their. Possessif seul : mine, yours, his, hers, ours, theirs.", "ex": [["I see him.", "Je le vois."], ["She gave me her book.", "Elle m'a donné son livre."], ["This pen is mine.", "Ce stylo est à moi."], ["They love their dog.", "Ils aiment leur chien."]], "trap": "« His » et « her » dépendent du possesseur, pas de l'objet : « Paul et sa mère » se dit « Paul and his mother » ; « Marie et son père » se dit « Marie and her father »."}, {"id": "genitif", "cat": "Les mots de base", "title": "Le possessif avec 's", "rule": "Pour dire « le … de quelqu'un », on met le possesseur d'abord, suivi de 's, puis l'objet possédé. Au pluriel en -s, on ajoute seulement l'apostrophe.", "ex": [["Julien's car", "la voiture de Julien"], ["my brother's house", "la maison de mon frère"], ["the students' books", "les livres des élèves"], ["the children's toys", "les jouets des enfants"]], "trap": "L'ordre est inversé par rapport au français : on dit « Eva's phone », pas « the phone of Eva »."}, {"id": "quantite", "cat": "Les mots de base", "title": "Some, any, much, many, a lot of", "rule": "« Some » s'utilise dans les phrases affirmatives, « any » dans les questions et les négations. « Many » va avec ce qui se compte (many books), « much » avec ce qui ne se compte pas (much water). « A lot of » marche avec les deux.", "ex": [["I have some money.", "J'ai de l'argent."], ["I don't have any time.", "Je n'ai pas de temps."], ["How many friends?", "Combien d'amis ?"], ["A lot of people.", "Beaucoup de gens."]], "trap": "Dans une phrase affirmative, « much » sonne bizarre : on dit « I have a lot of work » plutôt que « I have much work »."}, {"id": "be-have", "cat": "Les verbes", "title": "To be et to have", "rule": "« To be » (être) : I am, you are, he / she / it is, we / you / they are. « To have » (avoir) : I have, you have, he / she / it has, we / you / they have. On les contracte souvent à l'oral : I'm, you're, he's, I've.", "ex": [["I'm tired.", "Je suis fatigué."], ["She has two brothers.", "Elle a deux frères."], ["We're 30 years old.", "Nous avons 30 ans."], ["I'm hungry.", "J'ai faim."]], "trap": "L'âge, la faim, la soif, le froid et la peur se disent avec « to be » : « I am 30 », « I'm cold », jamais « I have 30 years »."}, {"id": "present-simple", "cat": "Les verbes", "title": "Le présent simple", "rule": "Il sert pour les habitudes, les vérités générales et ce qui se répète. On utilise la base du verbe, et on ajoute -s à la troisième personne du singulier (he, she, it).", "ex": [["I work in Marseille.", "Je travaille à Marseille."], ["She plays the guitar.", "Elle joue de la guitare."], ["Water boils at 100 degrees.", "L'eau bout à 100 degrés."], ["He goes to work by car.", "Il va au travail en voiture."]], "trap": "Le -s de la troisième personne est l'oubli le plus fréquent : « he works », jamais « he work »."}, {"id": "present-ing", "cat": "Les verbes", "title": "Le présent en -ing", "rule": "Il sert pour ce qui se passe en ce moment même, ou pour une situation temporaire. Il se forme avec « to be » + le verbe en -ing.", "ex": [["I'm working right now.", "Je suis en train de travailler."], ["She's reading a book.", "Elle lit un livre (en ce moment)."], ["It's raining.", "Il pleut."], ["We're living in Aix this year.", "Nous habitons à Aix cette année."]], "trap": "« I work » (en général) et « I'm working » (maintenant) se traduisent tous les deux par « je travaille » : c'est le contexte qui choisit."}, {"id": "preterit", "cat": "Les verbes", "title": "Le passé simple (prétérit)", "rule": "Il sert pour une action terminée, à un moment précis du passé. Les verbes réguliers prennent -ed (worked, played). Les verbes irréguliers ont leur propre forme, à apprendre par cœur : voir la liste des verbes irréguliers. Le prétérit est le même à toutes les personnes.", "ex": [["I worked yesterday.", "J'ai travaillé hier."], ["We went to London in 2020.", "Nous sommes allés à Londres en 2020."], ["She bought a car.", "Elle a acheté une voiture."], ["He saw the film last week.", "Il a vu le film la semaine dernière."]], "trap": "Le passé composé français (« j'ai mangé ») se traduit le plus souvent par un prétérit (« I ate ») dès qu'on précise quand."}, {"id": "present-perfect", "cat": "Les verbes", "title": "Le present perfect (I have done)", "rule": "Il relie le passé au présent : une expérience de la vie, un résultat visible maintenant, ou une action qui dure encore. Il se forme avec « have » (ou « has ») + le participe passé. Pas de date précise avec lui.", "ex": [["I have visited Korea.", "J'ai déjà visité la Corée."], ["She has lost her keys.", "Elle a perdu ses clés (elle ne les a toujours pas)."], ["I've lived here for 3 years.", "J'habite ici depuis 3 ans."], ["Have you ever eaten kimchi?", "As-tu déjà mangé du kimchi ?"]], "trap": "« J'habite ici depuis 3 ans » ne se dit pas au présent : « I have lived here for 3 years », jamais « I live here since 3 years »."}, {"id": "futur", "cat": "Les verbes", "title": "Le futur : will et going to", "rule": "« Will » + verbe sert pour une décision prise sur le moment, une promesse ou une prévision. « Be going to » + verbe sert pour un projet déjà décidé, ou quelque chose qu'on voit arriver.", "ex": [["I'll call you tomorrow.", "Je t'appellerai demain."], ["I'm going to buy a house.", "Je vais acheter une maison."], ["It's going to rain.", "Il va pleuvoir."], ["I'll help you!", "Je vais t'aider !"]], "trap": "Après « when » pour parler du futur, on met le présent : « When I arrive, I'll call you », jamais « When I will arrive »."}, {"id": "modaux", "cat": "Les verbes", "title": "Can, must, should", "rule": "« Can » exprime la capacité ou la permission, « must » l'obligation forte, « should » le conseil. Ils sont suivis du verbe sans « to », ne prennent jamais de -s, et forment leur négation directement : can't, mustn't, shouldn't.", "ex": [["I can swim.", "Je sais nager."], ["You must wear a helmet.", "Tu dois porter un casque."], ["You should rest.", "Tu devrais te reposer."], ["He can't come.", "Il ne peut pas venir."]], "trap": "« You mustn't » veut dire « tu ne dois surtout pas » ; pour « tu n'es pas obligé », on dit « you don't have to »."}, {"id": "questions", "cat": "Les verbes", "title": "Poser une question et dire non", "rule": "Au présent, on ajoute « do » (ou « does » avec he, she, it) ; au passé, « did ». Le verbe principal reste alors à la base. Avec « to be » et les modaux (can, must…), pas besoin de « do » : on inverse simplement.", "ex": [["Do you like coffee?", "Aimes-tu le café ?"], ["She doesn't work today.", "Elle ne travaille pas aujourd'hui."], ["Did you see him?", "L'as-tu vu ?"], ["Are you ready?", "Es-tu prêt ?"]], "trap": "Après « does » ou « did », le verbe perd son -s ou son passé : « Does she work? », « Did he go? », jamais « Does she works? » ou « Did he went? »."}, {"id": "ordre", "cat": "Construire une phrase", "title": "L'ordre des mots", "rule": "La phrase suit l'ordre sujet + verbe + complément. L'adjectif se place toujours avant le nom, et il ne s'accorde jamais.", "ex": [["a red car", "une voiture rouge"], ["two big houses", "deux grandes maisons"], ["She speaks English very well.", "Elle parle très bien anglais."], ["I like this old song.", "J'aime cette vieille chanson."]], "trap": "L'adjectif ne prend jamais de -s : « two big houses », jamais « two bigs houses »."}, {"id": "in-on-at", "cat": "Construire une phrase", "title": "In, on, at", "rule": "Pour le temps : « at » avec une heure (at 8 o'clock), « on » avec un jour ou une date (on Monday), « in » avec un mois, une année, une saison (in July, in 2026). Pour le lieu : « in » à l'intérieur (in the box, in Paris), « on » sur une surface (on the table), « at » à un point précis (at the station, at home).", "ex": [["at 3 o'clock", "à 3 heures"], ["on Friday", "vendredi"], ["in summer", "en été"], ["at work, at home", "au travail, à la maison"]], "trap": "On dit « at night » mais « in the morning », et « at the weekend » (Royaume-Uni) ou « on the weekend » (États-Unis)."}, {"id": "comparer", "cat": "Construire une phrase", "title": "Comparer : bigger, the biggest", "rule": "Pour un adjectif court, on ajoute -er pour comparer (bigger than) et -est pour le superlatif (the biggest). Pour un adjectif long, on utilise « more » et « the most » (more interesting, the most interesting).", "ex": [["He is taller than me.", "Il est plus grand que moi."], ["the biggest city", "la plus grande ville"], ["more expensive", "plus cher"], ["the most beautiful day", "le plus beau jour"]], "trap": "Quelques comparatifs sont irréguliers : good, better, the best ; bad, worse, the worst ; far, further, the furthest."}, {"id": "there-is", "cat": "Construire une phrase", "title": "There is, there are", "rule": "C'est l'équivalent de « il y a ». « There is » s'utilise avec un singulier, « there are » avec un pluriel. Au passé : « there was », « there were ».", "ex": [["There is a dog in the garden.", "Il y a un chien dans le jardin."], ["There are many people.", "Il y a beaucoup de gens."], ["Is there a bank near here?", "Y a-t-il une banque près d'ici ?"], ["There were two cars.", "Il y avait deux voitures."]], "trap": "« Il y a » pour une durée passée ne se dit pas « there is » : « il y a deux ans » se dit « two years ago »."}, {"id": "frequence", "cat": "Construire une phrase", "title": "Always, often, never : où les placer", "rule": "Les adverbes de fréquence (always, usually, often, sometimes, rarely, never) se placent avant le verbe principal, mais après « to be ».", "ex": [["I always drink coffee.", "Je bois toujours du café."], ["She is never late.", "Elle n'est jamais en retard."], ["We often go to the beach.", "Nous allons souvent à la plage."], ["He sometimes works at night.", "Il travaille parfois la nuit."]], "trap": "En français, l'adverbe vient après le verbe (« je bois toujours ») ; en anglais, avant : « I always drink », jamais « I drink always »."}, {"id": "faux-amis", "cat": "Construire une phrase", "title": "Les faux amis", "rule": "Certains mots anglais ressemblent à des mots français mais veulent dire autre chose. Les plus piégeux : actually (en fait), library (bibliothèque), sensible (raisonnable), eventually (finalement), to attend (assister à), currently (actuellement), a lecture (un cours magistral).", "ex": [["Actually, I agree.", "En fait, je suis d'accord."], ["I go to the library.", "Je vais à la bibliothèque."], ["That's sensible.", "C'est raisonnable."], ["She eventually came.", "Elle a fini par venir."]], "trap": "« Actuellement » se dit « currently » ou « at the moment », jamais « actually »."}, {"id": "particules", "cat": "Construire une phrase", "title": "Les verbes à particule", "rule": "Beaucoup de verbes anglais changent de sens avec une petite particule (up, down, out, off, for…). Il faut les apprendre comme des mots à part entière.", "ex": [["get up", "se lever"], ["look for", "chercher"], ["give up", "abandonner"], ["turn off the light", "éteindre la lumière"]], "trap": "« Look at » (regarder), « look for » (chercher) et « look after » (s'occuper de) sont trois verbes différents."}, {"id": "heure-date", "cat": "Construire une phrase", "title": "Dire l'heure et la date", "rule": "Pour l'heure : « It's 3 o'clock », « half past 3 » (3 h 30), « quarter to 4 » (3 h 45). Pour la date, on écrit « July 14 » ou « 14 July » et on dit « the fourteenth of July ». Les jours et les mois prennent toujours une majuscule.", "ex": [["It's ten past six.", "Il est 6 h 10."], ["at half past nine", "à 9 h 30"], ["on Monday, March 3rd", "le lundi 3 mars"], ["in December", "en décembre"]], "trap": "Les jours et les mois prennent une majuscule en anglais (Monday, July), contrairement au français."}];
const VERBS_EN = [["be", "was / were", "been", "Être"], ["become", "became", "become", "Devenir"], ["begin", "began", "begun", "Commencer"], ["bite", "bit", "bitten", "Mordre"], ["blow", "blew", "blown", "Souffler"], ["break", "broke", "broken", "Casser"], ["bring", "brought", "brought", "Apporter"], ["build", "built", "built", "Construire"], ["burn", "burnt / burned", "burnt / burned", "Brûler"], ["buy", "bought", "bought", "Acheter"], ["catch", "caught", "caught", "Attraper"], ["choose", "chose", "chosen", "Choisir"], ["come", "came", "come", "Venir"], ["cost", "cost", "cost", "Coûter"], ["cut", "cut", "cut", "Couper"], ["deal", "dealt", "dealt", "Traiter"], ["dig", "dug", "dug", "Creuser"], ["do", "did", "done", "Faire"], ["draw", "drew", "drawn", "Dessiner"], ["dream", "dreamt / dreamed", "dreamt / dreamed", "Rêver"], ["drink", "drank", "drunk", "Boire"], ["drive", "drove", "driven", "Conduire"], ["eat", "ate", "eaten", "Manger"], ["fall", "fell", "fallen", "Tomber"], ["feed", "fed", "fed", "Nourrir"], ["feel", "felt", "felt", "Ressentir"], ["fight", "fought", "fought", "Se battre"], ["find", "found", "found", "Trouver"], ["fly", "flew", "flown", "Voler (dans les airs)"], ["forbid", "forbade", "forbidden", "Interdire"], ["forget", "forgot", "forgotten", "Oublier"], ["forgive", "forgave", "forgiven", "Pardonner"], ["freeze", "froze", "frozen", "Geler"], ["get", "got", "got / gotten", "Obtenir"], ["give", "gave", "given", "Donner"], ["go", "went", "gone", "Aller"], ["grow", "grew", "grown", "Grandir"], ["hang", "hung", "hung", "Accrocher"], ["have", "had", "had", "Avoir"], ["hear", "heard", "heard", "Entendre"], ["hide", "hid", "hidden", "Cacher"], ["hit", "hit", "hit", "Frapper"], ["hold", "held", "held", "Tenir"], ["hurt", "hurt", "hurt", "Blesser"], ["keep", "kept", "kept", "Garder"], ["know", "knew", "known", "Savoir"], ["lay", "laid", "laid", "Poser"], ["lead", "led", "led", "Mener"], ["learn", "learnt / learned", "learnt / learned", "Apprendre"], ["leave", "left", "left", "Partir"], ["lend", "lent", "lent", "Prêter"], ["let", "let", "let", "Laisser"], ["lie", "lay", "lain", "Être allongé"], ["light", "lit", "lit", "Allumer"], ["lose", "lost", "lost", "Perdre"], ["make", "made", "made", "Fabriquer"], ["mean", "meant", "meant", "Signifier"], ["meet", "met", "met", "Rencontrer"], ["pay", "paid", "paid", "Payer"], ["put", "put", "put", "Mettre"], ["quit", "quit", "quit", "Quitter"], ["read", "read", "read", "Lire"], ["ride", "rode", "ridden", "Monter (à vélo, à cheval)"], ["ring", "rang", "rung", "Sonner"], ["rise", "rose", "risen", "Se lever"], ["run", "ran", "run", "Courir"], ["say", "said", "said", "Dire"], ["see", "saw", "seen", "Voir"], ["sell", "sold", "sold", "Vendre"], ["send", "sent", "sent", "Envoyer"], ["set", "set", "set", "Fixer"], ["shake", "shook", "shaken", "Secouer"], ["shine", "shone", "shone", "Briller"], ["shoot", "shot", "shot", "Tirer"], ["show", "showed", "shown", "Montrer"], ["shut", "shut", "shut", "Fermer"], ["sing", "sang", "sung", "Chanter"], ["sink", "sank", "sunk", "Couler"], ["sit", "sat", "sat", "S'asseoir"], ["sleep", "slept", "slept", "Dormir"], ["speak", "spoke", "spoken", "Parler"], ["spend", "spent", "spent", "Dépenser"], ["stand", "stood", "stood", "Être debout"], ["steal", "stole", "stolen", "Voler (dérober)"], ["stick", "stuck", "stuck", "Coller"], ["sting", "stung", "stung", "Piquer"], ["strike", "struck", "struck", "Frapper"], ["swear", "swore", "sworn", "Jurer"], ["swim", "swam", "swum", "Nager"], ["take", "took", "taken", "Prendre"], ["teach", "taught", "taught", "Enseigner"], ["tear", "tore", "torn", "Déchirer"], ["tell", "told", "told", "Raconter"], ["think", "thought", "thought", "Penser"], ["throw", "threw", "thrown", "Lancer"], ["understand", "understood", "understood", "Comprendre"], ["wake", "woke", "woken", "Se réveiller"], ["wear", "wore", "worn", "Porter (un vêtement)"], ["win", "won", "won", "Gagner"], ["write", "wrote", "written", "Écrire"]].map(([b, p, pp, fr]) => ({ b, fr, f: [p, pp] }));
const VLAB_EN = ['Prétérit', 'Participe passé'];
const MODES = [['rev', 'Révision'], ['sprint', 'Sprint 60 s'], ['duel', 'Duel'], ['verbs', 'Verbes']];
const flagOf = q => TR === 'e' ? 'Écoute → ' + langName(q.al) + (q.dict ? ' (dictée)' : '') : (q.pl === 'fr' ? 'Français' : getLang(q.pl).name) + ' → ' + langName(q.al);
function pickQ(exclude) {
  const S = answerLangs(), idx = cpIndex();
  let pool = [...words.values()].filter(w => inScope(w) && qsFor(w, S, idx).length);
  const fresh = pool.filter(w => !exclude.includes(w.id));
  if (fresh.length) pool = fresh;
  if (!pool.length) return null;
  const w = pool[Math.floor(Math.random() * pool.length)], qs = qsFor(w, S, idx);
  return { id: w.id, ...withAlts(qs[Math.floor(Math.random() * qs.length)], w) };
}
// result of an answer outside the normal review (sprint, boss): same rules, no retype
function applyResult(w, good) {
  const from = lvlOf(w);
  let to = from;
  if (good) {
    addDay();
    if (isDue(w)) { to = Math.min(from + 1, TOP); upd(w, { lvl: to, due: midnight(Date.now() + INTER[to] * DAY), ok: (ST(w).ok || 0) + 1 }); }
    else upd(w, { ok: (ST(w).ok || 0) + 1 });
  } else { to = 0; upd(w, { lvl: 0, due: Date.now(), ko: (ST(w).ko || 0) + 1, lastKo: Date.now() }); }
  if (to === TOP && from !== TOP) ui.fxMastered = true;
  popBox = to !== from ? to : -1;
  popScore = PTS[to] > PTS[from];
  const sc = score(); if (sc > cfg.stats.bestScore) cfg.stats.bestScore = sc;
  saveCfg();
}
const answerInput = (q, ph, hint) => `<input id="ans" lang="${esc(langCode(q.al))}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${hint || 'done'}" placeholder="${esc(ph)}" aria-label="Ta réponse en ${esc(langName(q.al))}">`;
const resultBox = (q, ok) => ok
  ? `<div class="fb ok">Juste !${q.answers.length > 1 ? `<small>Toutes les réponses : ${esc(q.answers.join(' ou '))}</small>` : ''}</div>`
  : `<div class="fb ko">Ta réponse : <span class="yours">${esc(q.given)}</span><span class="right">${esc(q.answers.join(' ou '))}</span></div>`;

/* sprint */
let sprintTimer = null;
function stopSprint() { clearInterval(sprintTimer); sprintTimer = null; }
function sprintStart() {
  stopSprint();
  const sp = ui.sprint = { state: 'run', end: Date.now() + 60000, score: 0, wrong: 0, combo: 0, last: [] };
  sp.cur = pickQ([]);
  if (!sp.cur) { ui.sprint = { state: 'ready' }; toast('Aucun mot dans cette sélection.'); render(); return; }
  sprintTimer = setInterval(sprintTick, 200);
  ui.toCard = true;
  render();
}
function sprintTick() {
  const sp = ui.sprint;
  if (!sp || sp.state !== 'run') return stopSprint();
  const left = Math.max(0, (sp.end - Date.now()) / 1000);
  const t = $('#stime'), b = $('#tbar');
  if (t) t.textContent = Math.ceil(left);
  if (b) { b.style.width = (left / 60 * 100) + '%'; b.classList.toggle('low', left <= 10); }
  if (left <= 0) sprintEnd();
}
function sprintEnd() {
  stopSprint();
  const sp = ui.sprint;
  sp.state = 'end';
  sp.record = sp.score > (cfg.stats.sprintBest || 0);
  if (sp.record) { cfg.stats.sprintBest = sp.score; saveCfg(); confetti(); }
  if (!sp.score) award('escargot');
  if ((view === 'rev' || view === 'ear') && ui.mode === 'sprint') { document.activeElement?.blur?.(); render(); }
  celebrate();
}
function sprintAnswer(val) {
  const sp = ui.sprint;
  if (!sp || sp.state !== 'run' || !val.trim()) return;
  const q = sp.cur, w = words.get(q.id), ok = check(val, q);
  if (w) applyResult(w, ok);
  if (ok) { sp.score++; sp.combo++; if (sp.combo > (cfg.stats.bestCombo || 0)) cfg.stats.bestCombo = sp.combo; } else { sp.wrong++; sp.combo = 0; }
  if (ok) {
    if (sp.end - Date.now() < 1000) award('photo-finish');
    sp.hits = [...(sp.hits || []), Date.now()].slice(-10);
    if (sp.hits.length >= 10 && sp.hits[9] - sp.hits[0] <= 15000) award('meteore');
  }
  secretsAfterAnswer({ ok, q });
  sp.flash = { ok, p: q.prompt.join(' / '), a: q.answers.join(' ou ') };
  sp.last = [q.id, ...sp.last].slice(0, 6);
  sp.cur = pickQ(sp.last) || q;
  render();
  celebrate();
}
function renderSprint() {
  const sp = ui.sprint || (ui.sprint = { state: 'ready' }), best = cfg.stats.sprintBest || 0;
  const bolt = `<svg width="46" height="46" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="var(--accent)" stroke="var(--btn)" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  if (sp.state === 'ready') return `<div class="card done game">${bolt}<b class="big">Sprint 60 secondes</b><p>Un maximum de bonnes réponses en une minute. Pas besoin de recopier : on enchaîne.</p><p class="hint">Ton record : <b>${best}</b></p><div class="row center"><button class="btn" data-a="sprintgo">Démarrer</button></div></div>`;
  if (sp.state === 'end') return `<div class="card done game">${bolt}<b class="big">${sp.score}</b><p>${plural(sp.score, 'bonne réponse', 'bonnes réponses')} en 60 secondes${sp.record ? ' · <b>nouveau record !</b>' : ` · record ${best}`}</p><p class="hint">${plural(sp.wrong, 'erreur', 'erreurs')}</p><div class="row center"><button class="btn" data-a="sprintgo">Rejouer</button></div></div>`;
  const q = sp.cur, left = Math.max(0, Math.ceil((sp.end - Date.now()) / 1000));
  const flash = sp.flash ? `<div class="flash ${sp.flash.ok ? 'ok' : 'ko'}">${sp.flash.ok ? 'Juste' : 'Raté'} : ${esc(sp.flash.p)} = <b>${esc(sp.flash.a)}</b></div>` : '';
  return `<div class="card">
    <div class="dir"><span class="flag">${esc(flagOf(q))}</span><span><b id="stime" class="big2">${left}</b> s · <b>${sp.score}</b> ${sp.score > 1 ? 'justes' : 'juste'}</span></div>
    <div class="tbar"><i id="tbar" style="width:${left / 60 * 100}%"></i></div>
    ${promptBox(q, 's' + sp.score + '-' + sp.wrong + q.id, false)}
    <form id="sf" autocomplete="off" style="margin-top:14px">${answerInput(q, 'En ' + langName(q.al) + '…')}<div class="row"><button class="btn grow" type="submit">Valider</button></div></form>
    ${flash}
  </div>`;
}

/* monsters: creatures of the world's folklore, collected in the bestiary */
// mode: 'both' (plume and oreille), 'w' (plume only) or 'e' (oreille only)
// rar sets the hidden chance of appearing; cond: always, day, night, fullmoon, winter, winternight, summer, halloween, december, lunarny, korean
const BEASTS = [
  { id: 'gobelin', name: 'Gobelin', from: 'Europe', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Les gobelins sont de petits êtres de la terre, laids et malicieux, qui vivent sous les collines, dans les mines et les recoins sombres des maisons. On les accusait de tout ce qui tournait mal : le lait qui tourne, les outils qui disparaissent, les chevaux retrouvés épuisés au matin, la crinière pleine de nœuds. Ils détestent la lumière et sortent la nuit, en bande, en ricanant. Certains se glissaient dans les fermes et y semaient le désordre tant qu\'on ne les avait pas chassés. Dans les mines, on les entendait frapper la roche au loin, sans jamais les voir.',
    fact: 'Le mot « gobelin » viendrait du grec kobalos, « fripon ». Le métal cobalt tient son nom d\'un cousin allemand, le Kobold, accusé de gâcher le minerai des mineurs.',
    meaning: 'Le gobelin donnait un visage aux petits malheurs du quotidien : quand une chose disparaissait ou se cassait sans raison, c\'était sa faute. Il exprime aussi la peur de ce qui vit sous terre et dans le noir, là où les hommes ne voient pas.',
    origin: 'Du folklore d\'Europe de l\'Ouest, surtout français, anglais et germanique, depuis le Moyen Âge. Le mot apparaît en ancien français (gobelin) au XIIe siècle.',
    tip: 'C\'est souvent le premier adversaire d\'un chasseur : reste concentré et il ne fera pas long feu.' },
  { id: 'kappa', name: 'Kappa', from: 'Japon', reg: 'Asie', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Le kappa vit dans les rivières, les étangs et les marais du Japon. Il a la taille d\'un enfant, une carapace de tortue, des mains palmées et un bec. Sur le sommet du crâne, il porte un creux rempli d\'eau, la source de toute sa force. Il guette au bord de l\'eau, attire les imprudents, les nageurs ou même les chevaux, et les entraîne au fond pour les noyer. Mais il est aussi très poli : si on le salue en s\'inclinant, il s\'incline à son tour, l\'eau de son crâne se renverse, et il perd ses forces. Un kappa vaincu ou pris en pitié peut alors devenir un allié fidèle, et il apprend parfois aux hommes l\'art de soigner les os.',
    fact: 'Il adore les concombres : au Japon, on en jette encore dans les rivières pour l\'amadouer, et les sushis au concombre s\'appellent des kappa-maki.',
    meaning: 'Le kappa servait d\'avertissement : il rappelait aux enfants de ne pas jouer seuls près de l\'eau, où les noyades étaient fréquentes. Sa politesse fatale reflète aussi une valeur japonaise : même un monstre respecte les règles du savoir-vivre.',
    origin: 'Du folklore japonais. Il fait partie des yōkai, les créatures surnaturelles, et ses histoires sont déjà nombreuses à l\'époque d\'Edo (XVIIe-XIXe siècles).',
    tip: 'Reste poli et concentré : un combat classique, mais le kappa ne pardonne pas les erreurs répétées.' },
  { id: 'troll', name: 'Troll', from: 'Scandinavie', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Les trolls sont des géants anciens qui vivaient dans le Nord bien avant les hommes. Ils habitent les montagnes, les forêts profondes et le dessous des ponts. Énormes, lents et pas très malins, ils sont aussi rancuniers et d\'une force terrible. La nuit, ils rôdent autour des fermes pour voler le bétail, ou parfois les enfants. Ils amassent de l\'or dans leurs grottes et détestent le son des cloches d\'église. Mais leur plus grand ennemi, c\'est le soleil : un troll surpris dehors par l\'aube se change en pierre pour toujours.',
    fact: 'En Norvège, on montre encore aux enfants des rochers aux formes étranges en racontant qu\'il s\'agit de trolls surpris par l\'aube.',
    meaning: 'La légende des trolls expliquait le paysage du Nord : chaque rocher bizarre ou montagne en forme de visage pouvait être un troll pétrifié. Ils incarnent aussi la nature sauvage, puissante et hostile, qui commence là où s\'arrêtent les champs. Leur peur des cloches montre comment les vieilles croyances ont reculé devant le christianisme.',
    origin: 'Des croyances nordiques (Norvège, Suède, Islande). Ils apparaissent dans les sagas du Moyen Âge, et les contes norvégiens recueillis par Asbjørnsen et Moe au XIXe siècle les ont rendus célèbres.',
    tip: 'Il est solide : 20 mots à abattre, mais tu as 5 vies. Garde ton calme jusqu\'au bout.' },
  { id: 'golem', name: 'Golem', from: 'Europe centrale', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'w',
    story: 'À Prague, au XVIe siècle, la communauté juive vivait dans la peur des persécutions. Le grand rabbin Loew aurait alors façonné, avec l\'argile de la rivière Vltava, un géant de terre. Il lui écrivit sur le front le mot hébreu emet, « vérité », et la créature s\'éveilla. Le golem était muet, immensément fort et obéissait à son maître : il protégeait le quartier juif et faisait les travaux les plus durs. Mais il grandissait sans cesse et devint incontrôlable. Pour l\'arrêter, le rabbin effaça la première lettre du mot, qui devint met, « mort ». Le golem retomba en poussière. On dit que ses restes reposent toujours dans le grenier de la vieille synagogue de Prague.',
    fact: 'Le mot gravé était « emet », « vérité » en hébreu. En effaçant la première lettre, on obtient « met » : « mort ».',
    meaning: 'Le golem pose une question très moderne : que se passe-t-il quand l\'homme crée un être qu\'il ne maîtrise plus ? On le considère souvent comme un ancêtre des robots et de Frankenstein. Il symbolise aussi la protection d\'une communauté menacée.',
    origin: 'Du folklore juif d\'Europe centrale. L\'idée d\'un être d\'argile animé par des mots sacrés est ancienne, mais la légende du golem de Prague s\'est surtout répandue au XIXe siècle.',
    tip: 'Le golem vit par l\'écrit : il ne se combat qu\'à vue. Un colosse, alors économise tes vies.' },
  { id: 'minotaure', name: 'Minotaure', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Le roi Minos de Crète avait promis de sacrifier au dieu Poséidon un magnifique taureau blanc, mais il le garda pour lui. Pour le punir, le dieu rendit la reine Pasiphaé amoureuse de l\'animal, et de cette union naquit le Minotaure : un corps d\'homme surmonté d\'une tête de taureau. Il devint si féroce qu\'il fallut l\'enfermer. L\'architecte Dédale construisit pour lui le Labyrinthe, un palais aux couloirs si embrouillés que nul ne pouvait en sortir. Chaque année, Athènes devait envoyer en Crète sept jeunes gens et sept jeunes filles, livrés au monstre. Le héros Thésée finit par entrer dans le Labyrinthe, guidé par le fil que lui avait donné la princesse Ariane, et tua le Minotaure.',
    fact: 'Le « fil d\'Ariane » est devenu une expression pour parler de ce qui guide dans une situation compliquée.',
    meaning: 'Le Minotaure est né d\'une faute qui n\'était pas la sienne : la tricherie d\'un roi envers un dieu. Enfermé et nourri de victimes, il incarne la part bestiale cachée au cœur du pouvoir. Le Labyrinthe est resté le symbole de tout ce dont on ne trouve pas la sortie.',
    origin: 'De la mythologie grecque, liée à la Crète. On a longtemps rapproché le Labyrinthe de l\'immense palais de Cnossos, avec ses centaines de pièces et ses fresques de taureaux.',
    tip: 'Avance mot après mot, comme Thésée dans le Labyrinthe, sans perdre le fil.' },
  { id: 'harpie', name: 'Harpie', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['chrono'], mode: 'e',
    story: 'Les harpies sont des créatures au visage de femme et au corps d\'oiseau de proie, avec des serres crochues. On les appelait « les ravisseuses ». Rapides comme le vent, elles fondaient sur leurs victimes et les emportaient. Les dieux s\'en servaient pour punir : le roi Phinée, qui avait trop dévoilé les secrets de l\'avenir, était condamné à ce que les harpies volent ou souillent sa nourriture à chaque repas, si bien qu\'il mourait de faim. Elles furent finalement chassées par deux héros ailés, les fils du vent du Nord, jusqu\'aux îles Strophades, où elles s\'installèrent.',
    fact: 'Leur nom vient du grec harpazein, « arracher, saisir ». Le grand aigle harpie d\'Amérique du Sud leur doit son nom.',
    meaning: 'Les harpies étaient d\'abord les esprits des vents de tempête, ceux qui emportent les choses et les gens sans laisser de trace. Quand quelqu\'un disparaissait soudain, on disait que les harpies l\'avaient enlevé. Avec le temps, elles sont devenues le symbole de la cupidité et de la méchanceté.',
    origin: 'De la mythologie grecque. Hésiode les cite vers 700 avant J.-C., et elles apparaissent dans l\'histoire des Argonautes partis chercher la Toison d\'or.',
    tip: 'On la repère à ses cris : elle ne se chasse qu\'à l\'ouïe, et il faut répondre vite.' },
  { id: 'tengu', name: 'Tengu', from: 'Japon', reg: 'Asie', rar: 'Commun', cond: 'always', rules: ['chrono'], mode: 'both',
    story: 'Les tengu vivent au cœur des montagnes boisées du Japon. Les plus anciens ressemblaient à des rapaces, avec un bec et des ailes. Plus tard, on les a représentés comme des hommes au visage rouge et au très long nez, vêtus en moines des montagnes. Fiers et farouches, ils punissent les moines vaniteux et égarent les voyageurs. On les accusait aussi d\'enlever des enfants, qui revenaient des jours plus tard sans souvenir. Mais ce sont aussi de redoutables guerriers : selon la légende, le roi des tengu aurait appris le maniement du sabre au jeune Minamoto no Yoshitsune, qui devint un célèbre héros.',
    fact: 'Les premiers tengu ressemblaient à des oiseaux de proie. Le long nez n\'est apparu qu\'au fil des siècles.',
    meaning: 'Le tengu incarne la montagne, sauvage et pleine de mystères, et l\'orgueil qu\'il faut savoir dompter. D\'abord démon, il est peu à peu devenu un protecteur et un maître d\'arts martiaux : la frontière entre monstre et esprit gardien est souvent mince au Japon.',
    origin: 'Du folklore japonais, avec des racines dans un démon chinois en forme de chien céleste. On les trouve dans les textes japonais dès le VIIIe siècle.',
    tip: 'Le tengu frappe vite : 10 secondes par mot. Ne réfléchis pas trop longtemps.' },
  { id: 'chupacabra', name: 'Chupacabra', from: 'Amérique latine', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'En 1995, à Porto Rico, des fermiers retrouvent des chèvres et des poules mortes d\'une étrange façon : vidées de leur sang par de petites plaies au cou. Une habitante raconte avoir vu la créature responsable : un être de la taille d\'un enfant, debout sur deux pattes, avec de grands yeux et des épines le long du dos. Les journaux l\'appellent chupacabras, « suceur de chèvres ». En quelques mois, les témoignages se multiplient au Mexique, au Chili, puis jusqu\'au sud des États-Unis. Là-bas, il change d\'apparence : on le décrit plutôt comme un animal à quatre pattes, ressemblant à un chien sans poils.',
    fact: 'C\'est l\'un des rares monstres « modernes » : sa légende a à peine trente ans.',
    meaning: 'Le chupacabra montre comment une légende peut naître et se répandre à l\'époque moderne, grâce aux journaux, à la télévision puis à Internet. Les animaux retrouvés au Texas se sont souvent révélés être des coyotes malades, qui avaient perdu leurs poils à cause de la gale.',
    origin: 'De Porto Rico, en 1995. C\'est l\'une des très rares créatures dont on connaît la date de naissance.',
    tip: 'Une chasse classique : sois aussi patient que les fermiers qui le guettent la nuit.' },
  { id: 'kelpie', name: 'Kelpie', from: 'Écosse', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['fragile'], mode: 'both',
    story: 'Le kelpie hante les rivières et les lochs d\'Écosse. Il prend la forme d\'un magnifique cheval, souvent noir ou gris, à la crinière toujours humide, qui attend sagement au bord de l\'eau. Il semble avoir besoin d\'un cavalier. Mais quiconque monte sur son dos ne peut plus en descendre : sa peau devient collante comme de la glu. Le kelpie se jette alors dans l\'eau profonde et noie son cavalier. On disait qu\'on entendait parfois sa queue frapper l\'eau comme un coup de tonnerre. Il pouvait aussi prendre forme humaine, mais il gardait des algues dans les cheveux, ce qui le trahissait.',
    fact: 'Deux sculptures géantes de têtes de chevaux, « The Kelpies », hautes de 30 mètres, se dressent près de Falkirk en Écosse.',
    meaning: 'Le kelpie mettait en garde contre les dangers des rivières en crue et des lochs aux eaux froides et profondes. Il apprenait aussi aux enfants à se méfier de ce qui paraît trop beau ou trop facile.',
    origin: 'Du folklore écossais. Le nom viendrait du gaélique cailpeach, « génisse » ou « poulain », et ses histoires sont surtout recueillies aux XVIIIe et XIXe siècles.',
    tip: 'Une seule erreur et il t\'entraîne au fond : tu n\'as qu\'une vie.' },
  { id: 'dokkaebi', name: 'Dokkaebi', from: 'Corée', reg: 'Asie', rar: 'Commun', cond: 'korean', rules: ['classic'], mode: 'both',
    story: 'Les dokkaebi sont des esprits espiègles, nés dit-on de vieux objets abandonnés : un balai usé, une chaussure, une louche, imprégnés pendant des années du contact des humains. La nuit, ils prennent vie. Ils adorent la musique, la fête, les jeux et surtout la lutte, et ils défient souvent les voyageurs à un combat. Ils possèdent un gourdin magique, le dokkaebi bangmangi : quand on le frappe sur le sol, il fait apparaître tout ce qu\'on souhaite, de l\'or comme de la nourriture. Ils récompensent les gens honnêtes et punissent les menteurs et les gourmands. Ils sont aussi un peu naïfs, et on peut parfois les duper.',
    fact: 'L\'équipe de football de Corée du Sud était surnommée les « Diables rouges », et leur symbole s\'inspire souvent du dokkaebi.',
    meaning: 'Le dokkaebi n\'est pas vraiment méchant : c\'est un farceur qui rétablit la justice à sa façon. Les contes où un homme bon est récompensé par eux, alors que son voisin avide est puni, enseignent la générosité et l\'honnêteté.',
    origin: 'Du folklore coréen, dans les contes populaires transmis à l\'oral depuis des siècles. Ils sont bien plus amusants que les démons des autres pays.',
    tip: 'Il n\'apparaît que si tu révises le coréen. Un combat classique, joue franc-jeu.' },
  { id: 'hydre', name: 'Hydre', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['hydra'], mode: 'both',
    story: 'L\'hydre de Lerne vivait dans les marais près d\'Argos, en Grèce. C\'était un serpent d\'eau gigantesque à plusieurs têtes, neuf selon la plupart des récits. Son haleine était si toxique qu\'elle tuait ceux qui s\'approchaient, et son sang était un poison mortel. Pire encore, chaque fois qu\'on lui coupait une tête, deux autres repoussaient à la place. Pour son deuxième travail, Hercule l\'affronta. Son neveu Iolaos eut l\'idée de brûler chaque cou tranché avec une torche, pour empêcher les têtes de repousser. La dernière tête, immortelle, fut enterrée sous un énorme rocher. Hercule trempa ensuite ses flèches dans le sang de l\'hydre, qui devinrent mortelles.',
    fact: 'Les biologistes ont donné le nom d\'hydre à un minuscule animal d\'eau douce capable de se régénérer entièrement.',
    meaning: 'L\'hydre est le symbole d\'un problème qui s\'aggrave quand on l\'attaque mal : on l\'utilise encore aujourd\'hui pour parler d\'un fléau qui renaît sans cesse. Certains y voient aussi le souvenir des marais insalubres qu\'il fallait assécher pour vivre.',
    origin: 'De la mythologie grecque. Le marais de Lerne existe vraiment, près de la ville d\'Argos, dans le Péloponnèse.',
    tip: 'Chaque erreur fait pousser une tête, donc un mot de plus. Évite les fautes dès le début.' },
  { id: 'meduse', name: 'Méduse', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['chrono'], mode: 'w',
    story: 'Méduse n\'est pas née monstre. C\'était une jeune femme d\'une beauté célèbre, prêtresse dans le temple d\'Athéna, et sa chevelure faisait l\'admiration de tous. Le dieu de la mer, Poséidon, la prit de force dans le temple même. Athéna, furieuse que son sanctuaire soit souillé, s\'en prit à Méduse : elle changea ses cheveux en serpents et maudit son regard, qui changerait désormais en pierre tout être vivant. Rejetée de tous, Méduse s\'exila au bout du monde avec ses deux sœurs Gorgones. Son repaire se remplit peu à peu de statues : les hommes venus la tuer, figés pour toujours. Elle finit décapitée par Persée. Mais même morte, sa tête garda son pouvoir, et Athéna la fixa sur son bouclier.',
    fact: 'De son sang serait né Pégase, le cheval ailé.',
    meaning: 'L\'histoire de Méduse est celle d\'une victime devenue monstre, et c\'est pour ça qu\'on la relit beaucoup aujourd\'hui. Pour les Grecs, sa tête était surtout une protection : on la peignait sur les boucliers et les portes pour faire fuir le mal.',
    origin: 'De la mythologie grecque. Le poète Hésiode la cite vers 700 avant J.-C., et le Romain Ovide raconte son histoire complète dans les Métamorphoses, au Ier siècle.',
    tip: 'On l\'affronte du regard, donc à vue, et vite : 10 secondes par mot avant d\'être pétrifié.' },
  { id: 'sphinx', name: 'Sphinx', from: 'Égypte', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'w',
    story: 'Le sphinx est une créature au corps de lion et à tête humaine. En Égypte, c\'est un gardien bienveillant : il représente le pharaon, avec la force du lion et l\'intelligence de l\'homme, et veille sur les tombeaux et les temples. Le plus célèbre veille encore aujourd\'hui sur les pyramides de Gizeh. Les Grecs en ont fait un monstre bien plus inquiétant, avec des ailes et un visage de femme. Installé près de la ville de Thèbes, il posait une énigme à chaque passant : « Quel être marche à quatre pattes le matin, sur deux à midi et sur trois le soir ? » Ceux qui se trompaient étaient dévorés. Quand Œdipe répondit enfin « l\'homme », le sphinx se jeta du haut de son rocher.',
    fact: 'Le grand Sphinx de Gizeh, en Égypte, mesure 73 mètres de long et a plus de 4 500 ans.',
    meaning: 'Le sphinx est le gardien de ce qui est secret : il faut être sage pour passer. En Égypte, il protège ; en Grèce, il met à l\'épreuve. Dans les deux cas, il rappelle que l\'intelligence vaut plus que la force.',
    origin: 'D\'Égypte ancienne, où on en sculpte depuis plus de 4 500 ans, puis de la mythologie grecque, qui en a fait le monstre de l\'énigme.',
    tip: 'Le maître des énigmes écrites ne tolère aucune faute : orthographe parfaite exigée.' },
  { id: 'djinn', name: 'Djinn', from: 'Arabie', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['trick'], mode: 'both',
    story: 'Selon la tradition arabe, Dieu a créé les anges avec de la lumière, les hommes avec de la terre, et les djinns avec un feu sans fumée. Ils vivent dans un monde parallèle au nôtre, invisibles la plupart du temps, surtout dans les déserts, les ruines et les lieux abandonnés. Comme les humains, ils mangent, se marient, ont des enfants et peuvent être bons ou mauvais. Ils sont capables de prendre toutes les formes : un animal, un tourbillon de sable, un être humain. Les plus puissants peuvent être enfermés dans des objets et forcés de servir celui qui les libère, mais leurs vœux sont souvent pleins de pièges.',
    fact: 'Le mot « génie » en français vient en partie de « djinn », par les traductions des Mille et Une Nuits.',
    meaning: 'Les djinns expliquaient tout ce qui semblait mystérieux dans le désert : les mirages, les bruits de la nuit, les tempêtes de sable soudaines. Ce sont des êtres libres et ambigus, ni anges ni démons, qui rappellent qu\'il existe un monde caché à côté du nôtre.',
    origin: 'D\'Arabie, avant même l\'islam, puis du Coran qui en parle à plusieurs reprises. Les Mille et Une Nuits les ont fait connaître dans le monde entier.',
    tip: 'Le djinn brouille les pistes : la langue de réponse change à chaque mot. Lis bien la consigne.' },
  { id: 'babayaga', name: 'Baba Yaga', from: 'Russie', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['greedy'], mode: 'both',
    story: 'Baba Yaga est une vieille sorcière qui vit au plus profond de la forêt russe, dans une cabane perchée sur des pattes de poule. La cabane tourne sur elle-même et ne présente sa porte qu\'à ceux qui connaissent la formule. Autour, la palissade est faite d\'os humains et surmontée de crânes aux yeux brillants. Baba Yaga a des dents de fer, un nez si long qu\'il touche le plafond, et elle se déplace dans un mortier en bois en ramant avec un pilon, effaçant ses traces avec un balai. Elle dévore les imprudents. Mais elle peut aussi aider les héros courageux et polis, en leur confiant des objets magiques ou des conseils précieux.',
    fact: 'Le compositeur Moussorgski lui a consacré un morceau célèbre : « La Cabane sur des pattes de poule ».',
    meaning: 'Baba Yaga est un personnage double : terrifiante, mais aussi juste et sage. Aller chez elle est une épreuve qui fait grandir, et ceux qui la traversent avec courage et respect en ressortent changés. Elle incarne la forêt, la nature et peut-être une très ancienne déesse.',
    origin: 'Du folklore slave, surtout russe. Elle est célèbre grâce aux contes recueillis par Alexandre Afanassiev au XIXe siècle, comme Vassilissa la Très Belle.',
    tip: 'Chaque erreur la nourrit : le mot raté revient à la fin du combat.' },
  { id: 'gumiho', name: 'Gumiho', from: 'Corée', reg: 'Asie', rar: 'Rare', cond: 'korean', rules: ['trick'], mode: 'both',
    story: 'Un renard qui vit très longtemps accumule une force magique. Au bout de mille ans, il a neuf queues et peut prendre forme humaine, le plus souvent celle d\'une jeune femme d\'une grande beauté. Mais il reste à moitié bête et rêve de devenir humain pour de bon. Pour y parvenir, il doit dévorer le foie ou le cœur de cent hommes, ou, selon une autre version, ne tuer personne pendant mille jours. Dans la plupart des contes, il échoue au dernier moment : son secret est découvert juste avant la fin, et il reste renard à jamais.',
    fact: 'Le gumiho est l\'héroïne de nombreuses séries coréennes, souvent en personnage attachant plutôt qu\'en monstre.',
    meaning: 'Le gumiho met en garde contre les apparences trompeuses. Mais c\'est aussi une histoire triste : celle d\'une créature qui veut changer de nature sans jamais y parvenir. C\'est sans doute pour ça qu\'elle touche autant aujourd\'hui.',
    origin: 'Le renard à neuf queues apparaît en Chine il y a plus de 2 000 ans, dans le Classique des monts et des mers. La Corée en a fait sa propre version, plus sombre, transmise par les contes populaires.',
    tip: 'Il n\'apparaît que si tu révises le coréen, et il change la langue de réponse à chaque mot.' },
  { id: 'banshee', name: 'Banshee', from: 'Irlande', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['fragile'], mode: 'e',
    story: 'La banshee est une fée qui annonce la mort. On l\'entend avant de la voir : un long cri, un gémissement déchirant qui monte dans la nuit, près de la maison d\'une famille. Ce cri signifie qu\'un de ses membres va bientôt mourir. Certains l\'ont vue : une femme aux longs cheveux blancs ou roux, vêtue de gris ou de vert, les yeux rouges d\'avoir trop pleuré. Parfois, on la surprend au bord d\'une rivière, lavant les vêtements tachés de sang de celui qui va mourir. On disait qu\'elle ne suivait que les familles irlandaises les plus anciennes, celles dont le nom commence par « O\' » ou « Mac ».',
    fact: 'En gaélique, son nom s\'écrit bean sí, « femme du tertre des fées ».',
    meaning: 'La banshee n\'est pas méchante : elle ne tue pas, elle prévient et pleure. Elle rappelle une vieille coutume irlandaise : les pleureuses, des femmes qu\'on payait pour chanter des lamentations aux enterrements. Elle accompagne les familles dans le deuil.',
    origin: 'Du folklore irlandais, et aussi écossais. Les récits de banshees sont très anciens et ont été beaucoup recueillis aux XVIIIe et XIXe siècles.',
    tip: 'On l\'entend avant de la voir : elle ne se chasse qu\'à l\'ouïe, la nuit, et sans droit à l\'erreur.' },
  { id: 'strigoi', name: 'Strigoï', from: 'Roumanie', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['greedy'], mode: 'both',
    story: 'En Roumanie, on croyait que certains morts ne reposaient pas en paix. Ceux qui avaient vécu une vie mauvaise, été maudits, ou étaient nés avec une coiffe sur la tête pouvaient devenir des strigoï. La nuit, ils sortent de leur tombe pour rendre visite à leurs proches, boire leur sang ou leur voler leur force vitale. Les victimes s\'affaiblissent jour après jour. Certains strigoï seraient même vivants : des sorciers qui quittent leur corps pendant leur sommeil. Pour se protéger, on accrochait de l\'ail aux portes et aux fenêtres, et on retournait parfois les tombes pour planter un pieu dans le cœur du mort.',
    fact: 'Ces légendes roumaines ont inspiré l\'écrivain Bram Stoker pour son roman Dracula.',
    meaning: 'Les strigoï permettaient d\'expliquer les épidémies qui tuaient plusieurs membres d\'une même famille, les unes après les autres. Ils montrent aussi la peur que les morts ne soient pas vraiment partis, et les rites très stricts qu\'on suivait pour les enterrer.',
    origin: 'Du folklore roumain. Le nom viendrait du latin strix, une chouette de nuit qui suçait le sang selon les Romains.',
    tip: 'Il ne sort que la nuit, et chaque erreur le nourrit : le mot raté revient.' },
  { id: 'loupgarou', name: 'Loup-garou', from: 'Europe', reg: 'Europe', rar: 'Nocturne', cond: 'fullmoon', rules: ['colossus', 'regen'], mode: 'both',
    story: 'Le loup-garou est un homme qui se transforme en loup. Les nuits de pleine lune, il est pris d\'une fièvre étrange : son corps se couvre de poils, ses dents s\'allongent et il part courir les campagnes, attaquant les troupeaux et parfois les hommes. Au matin, il redevient humain, épuisé, souvent sans aucun souvenir. On le devenait de bien des façons : par une malédiction, par la morsure d\'un autre loup-garou, ou par un pacte avec le diable. On disait qu\'on pouvait le reconnaître le jour à des sourcils qui se rejoignent ou à des poils sous la langue. Pour le délivrer, il fallait le blesser et faire couler son sang.',
    fact: 'La peur des loups-garous a donné lieu à de vrais procès en France aux XVIe et XVIIe siècles.',
    meaning: 'Le loup-garou est né de la vraie peur des loups, qui attaquaient les troupeaux et parfois les gens. Il exprime aussi l\'idée que chacun cache une part sauvage et dangereuse, qui peut se réveiller. En France, des hommes ont même été jugés et condamnés comme loups-garous.',
    origin: 'De toute l\'Europe, depuis l\'Antiquité : les Grecs racontaient déjà l\'histoire du roi Lycaon changé en loup. Le mot « garou » vient du francique werwolf, « homme-loup ».',
    tip: 'Seulement les soirs de pleine lune : un colosse rapide. Une vraie épreuve d\'endurance.' },
  { id: 'yeti', name: 'Yéti', from: 'Himalaya', reg: 'Asie', rar: 'Saisonnier', cond: 'winter', rules: ['colossus'], mode: 'both',
    story: 'Le yéti vivrait dans les neiges éternelles de l\'Himalaya. Les sherpas et les habitants des montagnes le décrivent comme un grand singe couvert de poils roux ou gris, qui marche debout et pousse des cris aigus. On ne le voit presque jamais, mais on retrouve ses traces : d\'immenses empreintes de pieds dans la neige. Dans les traditions locales, il est parfois dangereux, parfois simplement farouche, et on raconte aux enfants de ne pas s\'aventurer seuls trop haut. Des monastères bouddhistes ont même prétendu conserver des reliques : un scalp ou une main de yéti.',
    fact: 'En 1951, l\'alpiniste Eric Shipton a photographié une empreinte de 33 cm, qui a fait le tour du monde.',
    meaning: 'Le yéti incarne le mystère des hautes montagnes, là où l\'homme est fragile et où tout peut exister. Les reliques analysées se sont révélées être des poils d\'ours ou de chèvre sauvage, mais la légende continue de fasciner les explorateurs.',
    origin: 'De l\'Himalaya, au Népal et au Tibet. Il est connu en Occident depuis les années 1920-1950, grâce aux expéditions d\'alpinistes, qui l\'ont surnommé « l\'abominable homme des neiges ».',
    tip: 'Il ne se montre qu\'en hiver : un colosse, alors garde tes forces.' },
  { id: 'wendigo', name: 'Wendigo', from: 'Amérique du Nord', reg: 'Amériques', rar: 'Saisonnier', cond: 'winternight', rules: ['greedy'], mode: 'both',
    story: 'Dans les forêts glacées du nord de l\'Amérique, quand l\'hiver est trop long et que la nourriture vient à manquer, rôde le wendigo. C\'est un être immense et décharné, aux os qui percent la peau, aux lèvres déchiquetées, qui sent la mort. Autrefois, c\'était un homme. Poussé par la famine, il a mangé de la chair humaine, et cette faute l\'a transformé. Depuis, il a toujours faim : plus il dévore, plus il grandit, et plus sa faim grandit avec lui. Il ne sera jamais rassasié. On dit qu\'il peut aussi posséder un humain et le changer peu à peu en wendigo.',
    fact: 'Pour ces peuples, le wendigo symbolise aussi l\'égoïsme et l\'avidité qui menacent une communauté en temps de famine.',
    meaning: 'Le wendigo était un avertissement contre le pire des tabous, le cannibalisme, que la famine pouvait pousser à commettre. Il symbolise aussi l\'égoïsme et l\'avidité qui détruisent une communauté quand chacun ne pense qu\'à soi.',
    origin: 'Des peuples algonquiens d\'Amérique du Nord (comme les Ojibwés et les Cris), dans les régions des Grands Lacs et du Canada.',
    tip: 'Uniquement les nuits d\'hiver, et chaque erreur le nourrit.' },
  { id: 'cavalier', name: 'Cavalier sans tête', from: 'Irlande et Amérique', reg: 'Europe', rar: 'Saisonnier', cond: 'halloween', rules: ['fragile', 'chrono'], mode: 'both',
    story: 'Le cavalier sans tête parcourt les routes la nuit, monté sur un cheval noir aux yeux de feu. En Irlande, on l\'appelle le Dullahan : il tient sa propre tête sous le bras, une tête au sourire effrayant qui voit dans le noir, et il fouette son cheval avec une colonne vertébrale humaine. Quand il s\'arrête devant une maison et prononce un nom, la personne meurt aussitôt. Aucune porte fermée ne peut l\'arrêter. Sa seule faiblesse : l\'or, qu\'il craint. En Amérique, le cavalier est devenu le fantôme d\'un soldat dont la tête a été emportée par un boulet de canon, et qui chevauche chaque nuit à sa recherche.',
    fact: 'La Légende de Sleepy Hollow, écrite par Washington Irving en 1820, est l\'une des plus anciennes histoires de fantômes américaines.',
    meaning: 'Le cavalier sans tête est un messager de la mort : il ne combat pas, il vient chercher. Ce mélange de cavalier fantôme et de tête coupée fait de lui l\'une des images les plus fortes de l\'horreur, et un personnage central d\'Halloween.',
    origin: 'Du folklore irlandais (le Dullahan), puis américain avec La Légende de Sleepy Hollow de Washington Irving, en 1820.',
    tip: 'Seulement la semaine d\'Halloween : rapide et sans pitié, une seule vie et 10 secondes par mot.' },
  { id: 'krampus', name: 'Krampus', from: 'Alpes', reg: 'Europe', rar: 'Saisonnier', cond: 'december', rules: ['hydra'], mode: 'both',
    story: 'Dans les Alpes, saint Nicolas ne voyage pas seul. Le soir du 5 décembre, il est accompagné du Krampus, une créature mi-chèvre mi-démon, couverte de poils noirs, avec de grandes cornes, des sabots fendus et une longue langue rouge. Il fait tinter des chaînes et des cloches et porte une poignée de branches de bouleau. Pendant que saint Nicolas récompense les enfants sages, le Krampus s\'occupe des autres : il les menace avec ses verges et, dans les histoires les plus terribles, il les fourre dans sa hotte pour les emporter.',
    fact: 'Chaque 5 décembre, des défilés de Krampus, les Krampuslauf, ont encore lieu en Autriche.',
    meaning: 'Le Krampus forme un couple avec saint Nicolas : la récompense d\'un côté, la punition de l\'autre. Il sert à faire peur aux enfants pour qu\'ils soient sages. Ses racines remontent sans doute à de vieilles fêtes d\'hiver d\'avant le christianisme, où des hommes masqués chassaient les mauvais esprits.',
    origin: 'Des Alpes : Autriche, Bavière, Tyrol. La tradition est très ancienne, et le Krampus est devenu célèbre sur les cartes de vœux du XIXe siècle.',
    tip: 'Uniquement en décembre : chaque erreur ajoute un mot au combat.' },
  { id: 'kraken', name: 'Kraken', from: 'Scandinavie', reg: 'Europe', rar: 'Légendaire', cond: 'always', rules: ['colossus', 'hydra'], mode: 'both',
    story: 'Au large de la Norvège et de l\'Islande vivrait un monstre si énorme qu\'on le prend pour une île. Le kraken flotte immobile, et des marins seraient même descendus sur son dos pour y allumer un feu, avant qu\'il ne plonge. Quand il remonte, il soulève de tels courants qu\'il peut engloutir un navire. Ses bras immenses, garnis de ventouses, enlacent les coques et les entraînent par le fond. Les pêcheurs disaient pourtant qu\'il attirait aussi les poissons : quand la pêche était exceptionnelle, c\'est que le kraken dormait juste en dessous.',
    fact: 'Le calmar géant, qui a sans doute inspiré la légende, n\'a été filmé vivant pour la première fois qu\'en 2004.',
    meaning: 'Le kraken donnait une forme aux dangers inconnus de la haute mer, à ses tourbillons et à ses naufrages inexpliqués. Il a sans doute été inspiré par de vrais calmars géants, qui peuvent dépasser 12 mètres, vus échoués ou à la surface.',
    origin: 'Du folklore scandinave. Il est décrit en détail en 1752 par l\'évêque norvégien Erik Pontoppidan, et ressemble à des monstres marins plus anciens des sagas islandaises.',
    tip: 'Une rencontre très rare. Colosse et hydre à la fois : le combat le plus long de la mer.' },
  { id: 'dragon', name: 'Dragon', from: 'Partout dans le monde', reg: 'Monde entier', rar: 'Légendaire', cond: 'always', rules: ['colossus', 'rush', 'regen'], mode: 'both',
    story: 'On trouve des dragons sur presque tous les continents. En Europe, c\'est un immense reptile ailé qui crache du feu, garde un trésor au fond de sa grotte et terrorise les villages, jusqu\'à ce qu\'un chevalier vienne l\'affronter, comme saint Georges. En Chine, au contraire, le dragon est sans ailes, long comme un serpent, et c\'est un être sage et bienfaisant : il commande la pluie, les rivières et les mers, et il était le symbole de l\'empereur. Entre ces deux extrêmes, chaque peuple a son dragon : serpent géant, gardien de sources, ou monstre de la fin du monde.',
    fact: 'Le mot vient du grec drakôn, « serpent », de la même racine que « voir clairement » : le dragon est celui qui voit tout.',
    meaning: 'Le dragon rassemble ce qui impressionnait le plus les hommes : le serpent, le rapace, le feu et l\'eau. En Occident, il représente le mal et le chaos qu\'il faut vaincre ; en Asie, la force de la nature qu\'il faut respecter. Les ossements géants découverts par les anciens ont sans doute nourri sa légende.',
    origin: 'De partout dans le monde : Mésopotamie, Chine, Grèce, Scandinavie… C\'est l\'une des créatures légendaires les plus anciennes et les plus répandues.',
    tip: 'Le plus rare de tous. 20 mots, 10 secondes chacun : il faudra être au sommet.' },
  { id: 'oni', name: 'Oni', from: 'Japon', reg: 'Asie', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Les oni sont des démons géants au corps rouge ou bleu, avec des cornes sur le front, des crocs et une crinière ébouriffée. Ils portent un pagne en peau de tigre et une lourde massue en fer garnie de pointes. Ils vivent dans les montagnes, sur des îles lointaines ou en enfer, où ils punissent les âmes des méchants. Ils descendent parfois dans les villages pour piller, enlever des gens et semer la terreur. Dans le célèbre conte de Momotarō, un garçon né d\'une pêche part avec un chien, un singe et un faisan pour vaincre les oni de l\'île d\'Onigashima et ramener leur trésor.',
    fact: 'Chaque année au Setsubun, les Japonais lancent des haricots en criant « Oni wa soto ! », « Les démons dehors ! ».',
    meaning: 'Les oni incarnent les malheurs qui viennent de l\'extérieur : maladies, catastrophes, bandits. Les chasser, c\'est protéger la maison. Avec le temps, certains sont devenus plus sympathiques, voire protecteurs, comme les tuiles d\'oni placées sur les toits des temples.',
    origin: 'Du folklore japonais, avec des influences du bouddhisme venu de Chine et d\'Inde. On parle d\'eux dans les textes japonais depuis plus de mille ans.',
    tip: 'Fort comme un colosse : 20 mots, 5 vies.' },
  { id: 'cyclope', name: 'Cyclope', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Les Cyclopes sont des géants qui n\'ont qu\'un seul œil, au milieu du front. Les premiers étaient des forgerons de génie : ils fabriquèrent pour Zeus la foudre, pour Poséidon le trident, et pour Hadès un casque d\'invisibilité. D\'autres Cyclopes, plus sauvages, vivaient sur une île en élevant des moutons. Le plus célèbre, Polyphème, enferma Ulysse et ses compagnons dans sa grotte et commença à les dévorer. Ulysse l\'enivra avec du vin, puis lui creva son œil unique avec un pieu brûlant, et s\'échappa caché sous le ventre des moutons.',
    fact: 'Pour le tromper, Ulysse s\'était présenté sous le nom de « Personne ». Quand Polyphème appela à l\'aide, il cria : « Personne m\'attaque ! »',
    meaning: 'Le Cyclope est la force brute sans ruse : immensément fort, mais vaincu par l\'intelligence. Les forgerons, eux, montrent le respect des Grecs pour l\'artisanat du métal. Ils auraient pu être inspirés par des crânes d\'éléphants nains fossiles, dont le grand trou nasal ressemble à une orbite unique.',
    origin: 'De la mythologie grecque, chez Hésiode et dans L\'Odyssée d\'Homère, vers le VIIIe siècle avant J.-C.',
    tip: 'Un colosse : ne te laisse pas impressionner par sa taille.' },
  { id: 'bigfoot', name: 'Bigfoot', from: 'Amérique du Nord', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Dans les forêts profondes du nord-ouest des États-Unis et du Canada vivrait une créature immense, mi-homme mi-singe. Bigfoot, aussi appelé Sasquatch, mesurerait plus de deux mètres, couvert de poils bruns, avec une odeur très forte. Il est timide et solitaire : il fuit les humains et ne laisse derrière lui que des cris dans la nuit, des branches cassées et surtout d\'énormes empreintes de pieds, qui lui ont donné son nom. Des milliers de personnes affirment l\'avoir aperçu, mais personne n\'a jamais trouvé de preuve définitive.',
    fact: 'Un célèbre film de 1967, tourné en Californie, montre une silhouette poilue qui traverse un ruisseau. On en débat encore aujourd\'hui.',
    meaning: 'Bigfoot montre notre envie de croire qu\'il reste des mystères dans la nature, même aujourd\'hui. Plusieurs empreintes célèbres se sont révélées être des canulars, mais la légende continue d\'attirer des chasseurs passionnés.',
    origin: 'Des légendes de plusieurs peuples autochtones d\'Amérique du Nord, qui parlaient d\'hommes sauvages des bois. Le nom Sasquatch vient de la langue halkomelem. Le surnom Bigfoot date de 1958.',
    tip: 'Discret mais coriace : un combat classique.' },
  { id: 'bunyip', name: 'Bunyip', from: 'Australie', reg: 'Océanie', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Le bunyip hante les billabongs, les marécages et les points d\'eau d\'Australie. Personne ne le décrit de la même façon : certains lui donnent une tête de chien et des défenses, d\'autres un long cou, des nageoires ou une fourrure épaisse. Tous s\'accordent sur un point : son cri terrible, un mugissement qui résonne la nuit au-dessus de l\'eau. Il se cache au fond des mares et attaque ceux qui s\'approchent trop près, surtout les femmes et les enfants, qu\'il entraîne sous l\'eau pour les dévorer.',
    fact: 'Au XIXe siècle, des colons ont exposé des os étranges en affirmant qu\'il s\'agissait d\'un crâne de bunyip.',
    meaning: 'Le bunyip apprenait aux enfants à se méfier des points d\'eau, vitaux mais dangereux dans un pays sec. Certains pensent qu\'il garde le souvenir de grands animaux disparus d\'Australie, ou qu\'il était inspiré par des phoques égarés dans les rivières.',
    origin: 'Des peuples aborigènes d\'Australie, qui en parlent depuis très longtemps. Les colons européens ont adopté la légende au XIXe siècle.',
    tip: 'Un combat classique, mais garde l\'œil ouvert : il frappe depuis l\'eau.' },
  { id: 'mokele', name: 'Mokèlé-mbembé', from: 'Afrique centrale', reg: 'Afrique et Moyen-Orient', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Au cœur des marais du bassin du Congo vivrait une créature gigantesque. Les habitants l\'appellent Mokèlé-mbembé, « celui qui arrête le cours des rivières ». Il aurait la taille d\'un éléphant, un long cou, une petite tête et une longue queue. Il vivrait dans les eaux profondes, sortant rarement, et se nourrirait de plantes. Pourtant, il serait très dangereux : il renverserait les pirogues et tuerait les hippopotames qui s\'aventurent sur son territoire. Les villageois évitent certaines portions de rivière à cause de lui.',
    fact: 'Certains chasseurs de mystères pensent qu\'il pourrait s\'agir d\'un dinosaure survivant, ce que les scientifiques jugent impossible.',
    meaning: 'Le Mokèlé-mbembé incarne la puissance mystérieuse d\'une forêt immense et encore peu explorée. Pour les habitants, c\'est un esprit des eaux à respecter.',
    origin: 'Des récits des peuples du bassin du Congo. Les Occidentaux en entendent parler à partir du début du XXe siècle, et de nombreuses expéditions sont parties à sa recherche.',
    tip: 'Massif comme un colosse : prends ton temps, mot après mot.' },
  { id: 'manticore', name: 'Manticore', from: 'Perse', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'both',
    story: 'La manticore vivrait dans les forêts lointaines de l\'Inde. Elle a le corps d\'un lion rouge, une tête presque humaine aux yeux bleus et à la bouche garnie de trois rangées de dents, et une queue de scorpion. Sa queue est hérissée de dards empoisonnés qu\'elle peut lancer comme des flèches, dans toutes les directions. Sa voix ressemble à un mélange de flûte et de trompette. Elle chasse les hommes et les dévore entiers, sans rien laisser, pas même les vêtements. Elle était si redoutable que même les éléphants la craignaient.',
    fact: 'Elle a été décrite par le médecin grec Ctésias vers 400 avant notre ère, qui avait vécu à la cour du roi de Perse.',
    meaning: 'La manticore est née des récits de voyageurs qui décrivaient des pays lointains en mélangeant ce qu\'ils avaient vu et entendu. Elle vient peut-être d\'une description déformée du tigre, l\'animal le plus redouté d\'Inde. Elle est devenue au Moyen Âge un symbole de la tyrannie et du mal.',
    origin: 'De Perse et d\'Inde, rapportée aux Grecs par le médecin Ctésias vers 400 avant J.-C. Son nom vient du persan et signifie « mangeuse d\'hommes ».',
    tip: 'Aucune faute tolérée : vise juste, comme son dard.' },
  { id: 'basilic', name: 'Basilic', from: 'Europe médiévale', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['chrono'], mode: 'both',
    story: 'Le basilic est le « roi des serpents ». Petit, mais terrifiant, il porte sur la tête une crête en forme de couronne. Son pouvoir est effroyable : son regard tue, son souffle brûle l\'herbe et brise les pierres, et son venin est si puissant qu\'il remonte le long d\'une lance pour tuer le chevalier qui le frappe. Selon les récits du Moyen Âge, il naît d\'un œuf pondu par un vieux coq et couvé par un crapaud. Seuls deux êtres peuvent le vaincre : la belette, immunisée contre son venin, et le coq, dont le chant le fait mourir. On pouvait aussi le tuer en lui tendant un miroir.',
    fact: 'Un vrai lézard d\'Amérique du Sud porte son nom : le basilic, capable de courir sur l\'eau.',
    meaning: 'Le basilic incarnait le mal absolu, celui qu\'on ne peut même pas regarder. Il servait à expliquer certaines morts soudaines ou les puits empoisonnés. Au Moyen Âge, il est devenu un symbole du péché et du diable.',
    origin: 'De l\'Antiquité romaine, où Pline l\'Ancien le décrit au Ier siècle. Les bestiaires du Moyen Âge l\'ont rendu beaucoup plus effrayant.',
    tip: 'Ne croise pas son regard trop longtemps : 10 secondes par mot.' },
  { id: 'haetae', name: 'Haetae', from: 'Corée', reg: 'Asie', rar: 'Rare', cond: 'korean', rules: ['classic'], mode: 'both',
    story: 'Le haetae est un animal sacré qui ressemble à un lion, au corps couvert d\'écailles, avec parfois une corne sur la tête et une clochette au cou. Il vit près de l\'eau et il a un pouvoir extraordinaire : il sait toujours qui dit vrai. Quand deux personnes se disputent, il encorne le coupable. On disait aussi qu\'il dévore le feu. Pour cette raison, on a placé des statues de haetae devant le palais de Gyeongbokgung, à Séoul, pour protéger la ville des incendies et garantir la justice du roi.',
    fact: 'Le haetae est aujourd\'hui le symbole officiel de la ville de Séoul.',
    meaning: 'Le haetae est le gardien de la justice et de la vérité. Il protège aussi contre le feu, très redouté dans les villes coréennes construites en bois. C\'est un monstre bienveillant, qui veille plutôt qu\'il ne menace.',
    origin: 'De Chine, où il s\'appelle xiezhi, puis de Corée qui en a fait un symbole de protection. Ses statues gardent les palais royaux de Séoul depuis la dynastie Joseon.',
    tip: 'Il n\'apparaît que si tu révises le coréen. Combat classique : sois juste.' },
  { id: 'jiangshi', name: 'Jiangshi', from: 'Chine', reg: 'Asie', rar: 'Nocturne', cond: 'night', rules: ['chrono'], mode: 'w',
    story: 'Le jiangshi est un mort qui revient à la vie. Il porte encore les habits de cérémonie de la dynastie Qing, avec un long manteau et un chapeau. Comme son corps est raide, il ne peut pas marcher : il avance en sautant, les bras tendus devant lui. Il ne voit pas, mais il sent la respiration des vivants et les poursuit pour aspirer leur énergie vitale. On le reconnaît à sa peau verdâtre et à son odeur. Pour l\'arrêter, les prêtres taoïstes collent sur son front un talisman en papier jaune, couvert d\'écritures sacrées. On le repousse aussi avec du riz gluant, des miroirs ou en retenant son souffle.',
    fact: 'Les films de jiangshi, mélange de kung-fu et de comédie d\'horreur, ont fait fureur à Hong Kong dans les années 1980.',
    meaning: 'Le jiangshi vient d\'une coutume réelle : quand quelqu\'un mourait loin de chez lui, on ramenait son corps à pied dans son village, parfois sur de longues distances. Les porteurs voyageaient de nuit, et les silhouettes qui semblaient sauter dans l\'obscurité auraient fait naître la légende.',
    origin: 'Du folklore chinois, surtout du sud de la Chine. Il est très populaire depuis le XVIIIe siècle et a ensuite été rendu célèbre par le cinéma de Hong Kong.',
    tip: 'Il obéit aux talismans écrits : à vue, la nuit, et vite.' },
  { id: 'nian', name: 'Nian', from: 'Chine', reg: 'Asie', rar: 'Saisonnier', cond: 'lunarny', rules: ['hydra'], mode: 'both',
    story: 'Le Nian est un monstre qui vit au fond de la mer ou dans les montagnes. Une fois par an, à la fin de l\'hiver, il sort de sa cachette affamé. Il descend dans les villages, dévore les récoltes, le bétail et même les habitants, surtout les enfants. Les villageois fuyaient chaque année dans les montagnes. Un jour, un vieil homme mystérieux resta au village. Il accrocha des papiers rouges aux portes, alluma des feux et fit exploser des bambous dans le feu. Le Nian, terrifié par le rouge, le bruit et la lumière, s\'enfuit. Depuis, chaque Nouvel An, on recommence pour le chasser.',
    fact: 'En chinois, « fêter le Nouvel An » se dit guo nian, « passer le Nian ».',
    meaning: 'La légende du Nian explique les traditions du Nouvel An chinois : les décorations rouges, les pétards, les lanternes et les feux d\'artifice. Elle célèbre aussi la fin de l\'hiver, la saison la plus dure, et l\'espoir d\'une nouvelle année.',
    origin: 'Du folklore chinois. C\'est un conte populaire lié au Nouvel An lunaire, raconté aux enfants depuis des générations.',
    tip: 'Il n\'apparaît qu\'autour du Nouvel An lunaire, et chaque erreur ajoute un mot.' },
  { id: 'griffon', name: 'Griffon', from: 'Grèce et Perse', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['chrono'], mode: 'both',
    story: 'Le griffon a le corps d\'un lion et la tête, les ailes et les serres d\'un aigle. Il réunit le roi des animaux et le roi des oiseaux. On disait qu\'il vivait dans les montagnes lointaines du nord, en Asie, où il gardait jalousement des mines d\'or. Il construisait son nid avec de l\'or et attaquait sans pitié les chercheurs qui s\'en approchaient. Il était assez fort pour emporter un cheval dans ses serres. Les Grecs racontaient même qu\'un peuple d\'hommes à un œil, les Arimaspes, se battait sans cesse contre les griffons pour leur voler leur or.',
    fact: 'Certains historiens pensent que des fossiles de dinosaures trouvés dans le désert de Gobi ont inspiré la légende.',
    meaning: 'Le griffon est le gardien des trésors et le symbole de la puissance, sur la terre et dans les airs. Au Moyen Âge, il est devenu un emblème de noblesse et de courage sur les blasons.',
    origin: 'Du Proche-Orient et de Perse, où on le sculpte depuis plus de 4 000 ans, puis de la Grèce antique. L\'historien Hérodote en parle au Ve siècle avant J.-C.',
    tip: 'Rapide comme l\'aigle : 10 secondes par mot.' },
  { id: 'tarasque', name: 'Tarasque', from: 'Provence', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['colossus', 'regen'], mode: 'both',
    story: 'La Tarasque vivait dans les marais du Rhône, près de la ville qu\'on appelle aujourd\'hui Tarascon. C\'était un monstre effrayant : une tête de lion, six pattes d\'ours, une carapace de tortue hérissée de piques et une queue de serpent terminée par un dard. Elle dévorait les troupeaux et les voyageurs, et renversait les bateaux sur le fleuve. Les chevaliers envoyés contre elle furent tous vaincus. C\'est une jeune femme, sainte Marthe, qui l\'affronta seule, armée d\'une croix et d\'eau bénite. Elle la dompta, la noua avec sa ceinture et la ramena au village, douce comme un agneau. Mais les habitants, encore terrifiés, la tuèrent à coups de pierres.',
    fact: 'Chaque dernier week-end de juin, les fêtes de la Tarasque font défiler une Tarasque géante dans les rues de Tarascon.',
    meaning: 'La Tarasque incarne les crues violentes et les dangers du Rhône, que les habitants ont fini par maîtriser. La légende raconte aussi comment la foi et la douceur triomphent de la force brute. La fin, où le monstre dompté est tué, laisse souvent un goût amer.',
    origin: 'De Provence, au Moyen Âge. La légende est racontée par Jacques de Voragine dans La Légende dorée au XIIIe siècle, et la fête de la Tarasque date de 1474.',
    tip: 'Un monstre de chez toi, solide comme un colosse.' },
  { id: 'vouivre', name: 'Vouivre', from: 'Jura', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['trick'], mode: 'both',
    story: 'La vouivre est un serpent ailé, ou parfois une femme-serpent, qui vit dans les grottes et près des sources et des rivières du Jura et de la Franche-Comté. Elle porte au milieu du front une escarboucle, une pierre précieuse rouge si brillante qu\'elle éclaire la nuit. C\'est son œil et son trésor. Quand elle va se baigner, elle doit poser sa pierre sur la rive. C\'est le seul moment où l\'on peut la voler. Celui qui y parvient devient immensément riche. Mais s\'il échoue, la vouivre le poursuit et le tue, et on dit que sans sa pierre, elle devient aveugle et folle de rage.',
    fact: 'L\'écrivain Marcel Aymé en a fait l\'héroïne de son roman La Vouivre, en 1943.',
    meaning: 'La vouivre est la gardienne des eaux et des richesses cachées dans la nature. Elle met en garde contre l\'avidité : la tentation de lui voler sa pierre se termine presque toujours mal. Elle incarne aussi le côté sauvage et mystérieux des montagnes jurassiennes.',
    origin: 'Du folklore de l\'est de la France, surtout du Jura et de la Franche-Comté. Son nom vient du latin vipera, « vipère ».',
    tip: 'Elle brille la nuit et brouille les pistes : la langue de réponse change à chaque mot.' },
  { id: 'cerbere', name: 'Cerbère', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['hydra'], mode: 'both',
    story: 'Cerbère est le chien monstrueux qui garde les portes des Enfers grecs. Il a trois têtes, une queue de serpent et, selon certains, des serpents qui sortent de son dos. Sa mission est simple : laisser entrer les morts, mais ne jamais laisser sortir personne. Il accueille les âmes en remuant la queue, puis dévore celles qui tentent de s\'échapper. Peu de vivants ont réussi à le passer. Le musicien Orphée l\'endormit en jouant de la lyre, et la Sibylle lui donna un gâteau au miel drogué. Pour son douzième et dernier travail, Hercule le vainquit à mains nues et le ramena un instant à la lumière du jour, avant de le rendre aux Enfers.',
    fact: 'Le mot « cerbère » est resté en français pour parler d\'un gardien sévère et difficile à passer.',
    meaning: 'Cerbère représente la frontière sans retour entre la vie et la mort. Il est terrible, mais pas méchant : il fait son travail de gardien. Ses trois têtes ont parfois été vues comme le passé, le présent et l\'avenir.',
    origin: 'De la mythologie grecque. Hésiode en parle vers 700 avant J.-C., et il apparaît dans de nombreux récits, de l\'Odyssée à l\'Énéide.',
    tip: 'Trois têtes à surveiller : chaque erreur ajoute un mot.' },
  { id: 'anansi', name: 'Anansi', from: 'Afrique de l\'Ouest', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['trick'], mode: 'e',
    story: 'Anansi est une araignée, mais c\'est aussi un petit homme rusé et bavard. Dans les contes, il est le plus malin de tous les animaux. Autrefois, toutes les histoires du monde appartenaient au dieu du ciel, Nyame. Anansi voulut les acheter. Le dieu lui demanda un prix impossible : capturer un python, un léopard, un essaim de frelons et une fée invisible. Grâce à ses ruses, Anansi les attrapa tous et devint le maître des histoires. Mais il est aussi paresseux, gourmand et menteur, et ses propres tours se retournent souvent contre lui.',
    fact: 'Avec la traite des esclaves, les histoires d\'Anansi ont voyagé jusqu\'aux Caraïbes, où on les raconte encore.',
    meaning: 'Anansi montre que l\'intelligence peut vaincre la force, et que les petits peuvent triompher des puissants. Pendant l\'esclavage, ses histoires ont aidé les Africains déportés à garder leur culture et leur espoir. Ses échecs enseignent aussi que la ruse ne remplace pas l\'honnêteté.',
    origin: 'Des Akan du Ghana, en Afrique de l\'Ouest. Ses histoires ont voyagé avec la traite vers les Caraïbes et l\'Amérique, où on l\'appelle Anancy ou Aunt Nancy.',
    tip: 'La gardienne des histoires racontées : elle ne se chasse qu\'à l\'ouïe, et elle aime tromper.' },
  { id: 'grootslang', name: 'Grootslang', from: 'Afrique du Sud', reg: 'Afrique et Moyen-Orient', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Au fond d\'une grotte immense d\'Afrique du Sud, qu\'on appelle le Trou sans fond, vivrait le grootslang. On raconte qu\'au commencement, les dieux créèrent des êtres trop puissants, mêlant la force de l\'éléphant et la ruse du serpent. Se rendant compte de leur erreur, ils les séparèrent en éléphants et en serpents. Mais l\'un d\'eux s\'échappa : le grootslang, gigantesque serpent à tête d\'éléphant. Il est fou de pierres précieuses et garde dans sa caverne un trésor de diamants. Il attire les éléphants dans son antre pour les dévorer. Un humain peut parfois sauver sa vie en lui offrant des pierres précieuses.',
    fact: 'Son nom signifie « grand serpent » en afrikaans.',
    meaning: 'Le grootslang garde les richesses cachées de la terre, comme les diamants pour lesquels l\'Afrique du Sud est célèbre. Sa légende parle aussi d\'une erreur de création qu\'on ne peut plus réparer, et met en garde contre l\'avidité.',
    origin: 'D\'Afrique du Sud, dans la région du Richtersveld. Son nom est en afrikaans, la langue des colons d\'origine néerlandaise, mais la légende est sans doute plus ancienne.',
    tip: 'Ancien et massif : un colosse à 20 mots.' },
  { id: 'curupira', name: 'Curupira', from: 'Brésil', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['chrono'], mode: 'both',
    story: 'Le curupira est le gardien de la forêt amazonienne. Il ressemble à un petit garçon à la chevelure rouge feu, mais ses pieds sont tournés vers l\'arrière. Ainsi, ceux qui suivent ses traces partent dans la mauvaise direction. Il protège les animaux et les arbres contre ceux qui chassent trop, coupent sans besoin ou tuent les femelles avec leurs petits. Il les égare dans la jungle, les fait tourner en rond jusqu\'à ce qu\'ils perdent la raison. Ses sifflements aigus résonnent entre les arbres pour les effrayer. Les chasseurs prudents lui laissaient du tabac ou de l\'alcool en offrande pour qu\'il les laisse en paix.',
    fact: 'Au Brésil, une loi fait du 17 juillet le « jour de protection des forêts », et le curupira en est souvent le symbole.',
    meaning: 'Le curupira est l\'un des premiers défenseurs de l\'environnement : il punit ceux qui prennent plus que ce dont ils ont besoin. Il rappelle aussi qu\'on peut facilement se perdre dans la forêt amazonienne, immense et sans repères.',
    origin: 'Des peuples tupi-guarani du Brésil. Un missionnaire portugais, José de Anchieta, en parle dès 1560, ce qui en fait l\'une des plus anciennes légendes notées au Brésil.',
    tip: 'Vif comme un feu follet : 10 secondes par mot.' },
  { id: 'lamassu', name: 'Lamassu', from: 'Mésopotamie', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'w',
    story: 'Le lamassu est un génie protecteur gigantesque, au corps de taureau ou de lion, aux grandes ailes d\'aigle et à la tête d\'homme barbu coiffée d\'une tiare à cornes. Les rois d\'Assyrie en faisaient sculpter des paires, hautes de plusieurs mètres, de chaque côté des portes de leurs palais et de leurs villes. Ils montaient la garde jour et nuit et empêchaient les démons et les ennemis d\'entrer. Les sculpteurs leur donnaient souvent cinq pattes : vus de face, ils semblent immobiles, et vus de côté, ils semblent marcher. Ainsi, ils gardaient la porte, quel que soit l\'endroit d\'où on les regardait.',
    fact: 'On peut voir de vrais lamassus de plus de 4 mètres au musée du Louvre et au British Museum.',
    meaning: 'Le lamassu réunit la force du taureau, la rapidité de l\'aigle et la sagesse de l\'homme : tout ce qu\'il faut à un gardien parfait. Il montrait aussi la puissance du roi à tous ceux qui entraient dans sa ville. C\'est un monstre bienveillant, un protecteur.',
    origin: 'De Mésopotamie, surtout de l\'empire assyrien, entre le IXe et le VIIe siècle avant J.-C., dans des villes comme Nimroud, Ninive et Khorsabad.',
    tip: 'Gardien des inscriptions : à vue uniquement, et sans la moindre faute.' },
  { id: 'roussalka', name: 'Roussalka', from: 'Pays slaves', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['fragile'], mode: 'e',
    story: 'La roussalka est l\'esprit d\'une jeune femme morte noyée, souvent de chagrin ou d\'un amour malheureux. Elle hante les rivières, les lacs et les étangs. On la voit au clair de lune, assise sur une branche au-dessus de l\'eau, peignant ses longs cheveux verts ou blonds, toujours mouillés. Elle chante d\'une voix si belle que les jeunes hommes s\'approchent, ensorcelés. Elle les entraîne alors sous l\'eau, ou les chatouille jusqu\'à la mort. Au début de l\'été, pendant la « semaine des roussalki », elle sort de l\'eau pour danser dans les champs et les forêts, et il valait mieux ne pas s\'y aventurer seul.',
    fact: 'Le compositeur Dvořák en a fait un opéra, Rusalka, dont le « Chant à la lune » est très célèbre.',
    meaning: 'La roussalka parle des morts injustes, surtout celles des jeunes filles, et de l\'idée que leur âme ne trouve pas la paix. Elle est liée à l\'eau, qui donne la vie aux champs mais peut aussi la prendre. Au départ, elle était sans doute un esprit de la fertilité, avant de devenir un fantôme dangereux.',
    origin: 'Du folklore slave : Russie, Ukraine, Biélorussie. Les fêtes des roussalki se célébraient encore dans les campagnes au XIXe siècle.',
    tip: 'Elle attire par sa voix : à l\'ouïe, la nuit, avec une seule vie.' },
  { id: 'fenrir', name: 'Fenrir', from: 'Scandinavie', reg: 'Europe', rar: 'Légendaire', cond: 'always', rules: ['colossus', 'rush'], mode: 'both',
    story: 'Fenrir est un loup monstrueux, fils du dieu farceur Loki et d\'une géante. Les dieux l\'élevèrent à Asgard, mais il grandissait si vite et si fort que des prophéties annoncèrent qu\'il causerait leur perte. Ils voulurent l\'enchaîner. Deux fois, Fenrir brisa les chaînes les plus solides. Les nains forgèrent alors un ruban magique, fin comme un fil de soie, fait de choses impossibles : le bruit des pas d\'un chat, la barbe d\'une femme, les racines d\'une montagne. Méfiant, Fenrir accepta d\'être lié seulement si un dieu mettait la main dans sa gueule. Seul Týr osa. Le ruban tint, et Fenrir lui arracha la main. Il reste enchaîné jusqu\'à la fin du monde, le Ragnarök, où il dévorera le dieu Odin.',
    fact: 'Le mardi s\'appelle « Tuesday » en anglais : le jour de Týr, le dieu manchot.',
    meaning: 'Fenrir est la force sauvage que même les dieux ne peuvent pas vaincre, seulement retarder. La légende parle aussi du sacrifice : Týr perd sa main pour protéger les autres. Et elle rappelle que, chez les Vikings, même les dieux savaient qu\'ils finiraient par mourir.',
    origin: 'De la mythologie nordique, racontée dans l\'Edda en prose de Snorri Sturluson au XIIIe siècle en Islande.',
    tip: 'Très rare. Un colosse rapide : il faudra tenir les 20 mots, 10 secondes chacun.' },
  { id: 'garuda', name: 'Garuda', from: 'Inde', reg: 'Asie', rar: 'Rare', cond: 'always', rules: ['rush'], mode: 'both',
    story: 'Garuda est le roi des oiseaux, un être immense à corps d\'homme, avec une tête, un bec, des ailes et des serres d\'aigle. À sa naissance, il brillait si fort que les dieux le prirent pour le feu de la fin du monde. Sa mère était l\'esclave des serpents, les Nagas. Pour la libérer, ceux-ci exigèrent qu\'il leur rapporte l\'amrita, la boisson d\'immortalité gardée par les dieux. Garuda traversa des murs de flammes et des roues tranchantes, vainquit les gardiens et s\'empara du breuvage. Il libéra sa mère, mais trompa les serpents, qui ne purent jamais le boire. Impressionné, le dieu Vishnou en fit sa monture. Depuis, Garuda est l\'ennemi éternel des serpents.',
    fact: 'La compagnie aérienne nationale d\'Indonésie s\'appelle Garuda, et il figure sur les armoiries du pays.',
    meaning: 'Garuda est le symbole de la force, de la vitesse et de la loyauté. Son combat contre les serpents représente la lutte du ciel contre les forces du dessous. Il protège aussi contre les morsures de serpents, un vrai danger en Inde.',
    origin: 'De la mythologie hindoue, dans le Mahabharata et les textes sacrés de l\'Inde. Il a ensuite été adopté par le bouddhisme et par toute l\'Asie du Sud-Est.',
    tip: 'Rapide comme le vent : 10 secondes par mot.' },
  { id: 'naga', name: 'Naga', from: 'Inde et Asie du Sud-Est', reg: 'Asie', rar: 'Commun', cond: 'always', rules: ['hydra'], mode: 'both',
    story: 'Les Nagas sont des serpents divins, souvent à plusieurs têtes déployées comme celle d\'un cobra. Ils vivent dans un monde souterrain plein de palais et de trésors, et dans les rivières, les lacs et les puits. Ils peuvent prendre forme humaine, et certaines familles royales d\'Asie affirmaient descendre d\'une princesse naga. Ils commandent la pluie : un Naga en colère provoque la sécheresse ou les inondations. Le plus célèbre, Mucalinda, protégea le Bouddha d\'un orage pendant sa méditation, en enroulant son corps autour de lui et en déployant ses sept têtes au-dessus de lui comme un parapluie.',
    fact: 'Au Cambodge, les balustrades du temple d\'Angkor Vat sont de longs nagas sculptés.',
    meaning: 'Les Nagas représentent l\'eau, source de vie et de récoltes, mais aussi capable de tout détruire. Ils sont puissants et ambigus : il faut les respecter et les honorer. On les retrouve sur les temples comme gardiens des portes et des escaliers.',
    origin: 'De l\'Inde, dans l\'hindouisme et le bouddhisme, puis de toute l\'Asie du Sud-Est : Cambodge, Thaïlande, Laos, Indonésie.',
    tip: 'Plusieurs têtes, comme l\'Hydre : chaque erreur ajoute un mot.' },
  { id: 'quetzalcoatl', name: 'Quetzalcoatl', from: 'Mexique', reg: 'Amériques', rar: 'Légendaire', cond: 'always', rules: ['colossus', 'regen'], mode: 'both',
    story: 'Quetzalcoatl, le « serpent à plumes », est un grand dieu des peuples du Mexique ancien. Il est à la fois serpent, la créature de la terre, et oiseau aux plumes vertes de quetzal, la créature du ciel. Selon la légende, il descendit au royaume des morts pour récupérer les os des hommes des mondes précédents, les arrosa de son propre sang et créa ainsi l\'humanité actuelle. Il offrit ensuite aux hommes le maïs, le calendrier et l\'art d\'écrire. Un jour, trompé par un dieu rival, il dut quitter son peuple. Il partit vers l\'est sur un radeau de serpents, en promettant de revenir.',
    fact: 'À Chichén Itzá, au Mexique, l\'ombre du soleil dessine un serpent qui descend l\'escalier de la pyramide aux équinoxes.',
    meaning: 'Quetzalcoatl réunit le ciel et la terre, le serpent et l\'oiseau : il est le dieu de la vie, du vent et de la connaissance. Sa promesse de revenir par l\'est a été rapprochée de l\'arrivée des Espagnols en 1519, mais les historiens pensent que ce lien a surtout été inventé après la conquête.',
    origin: 'Du Mexique ancien : les Toltèques, les Aztèques et les Mayas, qui l\'appelaient Kukulcán. Son culte existe depuis plus de 1 500 ans, à Teotihuacan notamment.',
    tip: 'Très rare. Long et trompeur : 20 mots, avec une langue qui change.' },
  { id: 'ahuizotl', name: 'Ahuizotl', from: 'Mexique', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['greedy'], mode: 'both',
    story: 'L\'ahuizotl est une petite créature des lacs et des sources, de la taille d\'un chien, au pelage noir et lisse comme celui d\'une loutre. Ses pattes ressemblent à des mains de singe, et au bout de sa queue se trouve une autre main, humaine. Il guette au bord de l\'eau. Pour attirer ses proies, il imite les pleurs d\'un bébé ou fait remonter des poissons à la surface. Dès qu\'un homme s\'approche, sa queue-main l\'attrape et l\'entraîne au fond. Quelques jours plus tard, le corps remonte sans yeux, sans ongles et sans dents, mais sans aucune autre blessure. Les Aztèques disaient que la victime avait été choisie par les dieux de la pluie.',
    fact: 'Un empereur aztèque, oncle du célèbre Moctezuma, portait le nom d\'Ahuitzotl.',
    meaning: 'L\'ahuizotl expliquait les noyades dans les lacs autour de Tenochtitlan, la capitale aztèque bâtie sur l\'eau. Pour les Aztèques, ces morts n\'étaient pas des accidents : la victime était appelée au paradis du dieu de la pluie, Tláloc.',
    origin: 'Du Mexique aztèque. Il est décrit au XVIe siècle par le moine espagnol Bernardino de Sahagún, qui a recueilli les savoirs des Aztèques.',
    tip: 'Il ne lâche rien : chaque mot raté revient.' },
  { id: 'taniwha', name: 'Taniwha', from: 'Nouvelle-Zélande', reg: 'Océanie', rar: 'Rare', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Les taniwha sont des êtres puissants qui vivent dans les rivières, les lacs, les grottes et les eaux profondes de la mer. On les imagine comme d\'énormes reptiles, des requins ou des baleines, et ils peuvent changer de forme. Pour les Maoris, chaque taniwha est lié à une tribu : c\'est un gardien qui protège son peuple, le prévient des dangers et le guide sur la mer. Mais pour les étrangers ou ceux qui violent les lieux sacrés, il peut être redoutable : il provoque des naufrages, des noyades et dévore les ennemis de sa tribu.',
    fact: 'En 2002, la construction d\'une autoroute en Nouvelle-Zélande a été modifiée par respect pour un taniwha de la rivière Waikato.',
    meaning: 'Le taniwha montre le lien profond entre les Maoris et la nature : les rivières et les lieux ont des gardiens qu\'il faut respecter. Encore aujourd\'hui, on en tient compte quand on construit une route ou un pont en Nouvelle-Zélande.',
    origin: 'Des Maoris de Nouvelle-Zélande. Selon leurs traditions, certains taniwha auraient accompagné les grandes pirogues lors de l\'arrivée de leurs ancêtres depuis la Polynésie.',
    tip: 'Puissant gardien des eaux : un colosse à 20 mots.' },
  { id: 'ammit', name: 'Ammit', from: 'Égypte', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'w',
    story: 'Ammit, « la Dévoreuse des morts », attend à côté de la balance du jugement, dans l\'au-delà égyptien. Elle a une tête de crocodile, l\'avant du corps d\'un lion et l\'arrière d\'un hippopotame : les trois animaux les plus dangereux d\'Égypte. Quand un mort arrive, son cœur est posé sur un plateau de la balance, et sur l\'autre, une plume, celle de la déesse Maât, la vérité. Si le cœur est léger, le mort rejoint le paradis. S\'il est trop lourd de mauvaises actions, Ammit le dévore aussitôt. L\'âme disparaît alors pour toujours, sans espoir de vie éternelle.',
    fact: 'La scène de la pesée du cœur figure dans le Livre des Morts, des rouleaux de papyrus placés dans les tombes.',
    meaning: 'Ammit n\'est pas adorée : elle est crainte. Elle représente la seconde mort, la pire de toutes pour un Égyptien, celle qui efface pour toujours. Elle poussait chacun à bien vivre pour avoir un cœur léger au moment du jugement.',
    origin: 'De l\'Égypte ancienne, dans le Livre des Morts, des textes funéraires utilisés à partir d\'environ 1550 avant J.-C.',
    tip: 'Elle juge ce qui est écrit : à vue, et sans la moindre erreur.' },
  { id: 'bakunawa', name: 'Bakunawa', from: 'Philippines', reg: 'Asie', rar: 'Nocturne', cond: 'fullmoon', rules: ['greedy'], mode: 'both',
    story: 'Le Bakunawa est un serpent de mer gigantesque, avec une bouche aussi grande qu\'un lac, des branchies rouges et des ailes. Autrefois, le ciel comptait sept lunes, et elles étaient si belles que le Bakunawa tomba amoureux d\'elles. Ou, selon d\'autres, il en était jaloux. Il surgit de l\'océan et en avala six, l\'une après l\'autre. Les hommes, terrifiés à l\'idée de perdre la dernière, se mirent à frapper sur des casseroles et des gongs pour le faire fuir. Le dieu suprême planta des bambous sur la lune pour la protéger. Mais le Bakunawa revient toujours, et quand la lune disparaît dans une éclipse, c\'est qu\'il essaie encore de l\'avaler.',
    fact: 'Lors des éclipses, on faisait encore du bruit il n\'y a pas si longtemps aux Philippines pour lui faire lâcher la lune.',
    meaning: 'Le Bakunawa expliquait les éclipses de lune et de soleil, qui terrifiaient les anciens. La légende raconte aussi qu\'en faisant du bruit ensemble, les hommes peuvent protéger le ciel : une façon de se rassurer face à un phénomène qu\'on ne comprenait pas.',
    origin: 'Des Philippines, surtout des îles Visayas. La légende est antérieure à l\'arrivée des Espagnols au XVIe siècle.',
    tip: 'Il n\'apparaît qu\'à la pleine lune, et chaque erreur le nourrit.' },
  { id: 'selkie', name: 'Selkie', from: 'Écosse et Irlande', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['fragile'], mode: 'both',
    story: 'Les selkies sont des phoques dans la mer, mais sur la terre, ils retirent leur peau et deviennent des humains d\'une grande beauté. Les nuits de pleine lune, ils viennent danser sur les plages désertes. Un pêcheur qui volait la peau d\'une selkie pouvait la forcer à rester avec lui et à devenir sa femme, car sans sa peau, elle ne pouvait plus retourner dans la mer. Elle vivait alors sur terre, avait des enfants, mais regardait toujours l\'océan avec tristesse. Le jour où elle retrouvait sa peau cachée, elle partait aussitôt, sans se retourner, et ne revenait jamais.',
    fact: 'Certaines familles des Orcades affirmaient descendre d\'une selkie, et en voyaient la preuve dans des doigts légèrement palmés.',
    meaning: 'L\'histoire des selkies parle de la nostalgie, du mal du pays et de la liberté qu\'on ne peut pas enfermer. Elle raconte aussi des amours impossibles entre deux mondes. Certains y voient la vie des femmes mariées de force et le désir de reprendre leur liberté.',
    origin: 'Du folklore des îles du nord de l\'Écosse (Orcades et Shetland), d\'Irlande et des îles Féroé, où les phoques sont très nombreux.',
    tip: 'Elle glisse entre les doigts : une seule erreur et elle repart.' },
  { id: 'simurgh', name: 'Simurgh', from: 'Perse', reg: 'Afrique et Moyen-Orient', rar: 'Légendaire', cond: 'always', rules: ['chrono', 'strict'], mode: 'both',
    story: 'Le Simurgh est un oiseau immense et très ancien, si vieux qu\'il a vu le monde se détruire et renaître trois fois. Il a la tête d\'un chien, des griffes de lion et un plumage aux couleurs magnifiques. Il vit au sommet du mont Qaf, au bout du monde, sur l\'Arbre de toutes les graines, et quand il s\'envole, les graines tombent et ensemencent la terre. Dans le Livre des Rois, un bébé abandonné, Zal, est recueilli par le Simurgh, qui l\'élève dans son nid. Quand Zal repart vers les hommes, l\'oiseau lui donne trois plumes : il suffit d\'en brûler une pour qu\'il vienne en aide.',
    fact: 'Dans le poème La Conférence des oiseaux, trente oiseaux partent à sa recherche, et découvrent que « si-morgh » signifie « trente oiseaux ».',
    meaning: 'Le Simurgh est un oiseau sage et bienveillant, gardien de la connaissance et guérisseur. Pour les poètes soufis, il représente même Dieu, que l\'âme cherche à atteindre au terme d\'un long voyage intérieur.',
    origin: 'De Perse, dans les textes anciens de l\'Iran puis dans le Livre des Rois, le grand poème de Ferdowsi écrit vers l\'an 1000.',
    tip: 'Très rare. Rapide et exigeant : 10 secondes par mot, sans aucune faute.' },
  { id: 'bulgasari', name: 'Bulgasari', from: 'Corée', reg: 'Asie', rar: 'Rare', cond: 'korean', rules: ['colossus', 'regen'], mode: 'both',
    story: 'À la fin du royaume de Goryeo, un moine fuyait les soldats qui persécutaient les bouddhistes. Caché chez sa sœur, il passait le temps en modelant une petite créature avec des grains de riz. Elle prit vie et se mit à manger tout le métal qu\'elle trouvait : aiguilles, cuillères, marmites, puis les portes et les armes. À chaque repas, elle grandissait. Elle devint un monstre énorme au corps de fer, impossible à tuer : les flèches et les épées ne lui faisaient rien, et quand on essaya de la brûler, elle devint brûlante et mit le feu à la ville. Son nom, Bulgasari, peut se lire « celle qu\'on ne peut pas tuer ».',
    fact: 'Un film de monstre nord-coréen de 1985, Pulgasari, a raconté son histoire.',
    meaning: 'Le Bulgasari est né à une période de guerres et d\'injustices. Il représente un malheur qui grandit à force de se nourrir de tout, ou au contraire une révolte du peuple que les puissants n\'arrivent pas à arrêter. Il est aussi devenu un gardien contre les cauchemars et les mauvais esprits.',
    origin: 'Du folklore coréen, à la fin de la dynastie Goryeo, au XIVe siècle. On le représentait sur des briques et des murs pour éloigner le mal.',
    tip: 'Il n\'apparaît que si tu révises le coréen : un colosse de fer.' },
  { id: 'chimere', name: 'Chimère', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['hydra'], mode: 'both',
    story: 'La Chimère est un monstre fait de trois animaux : une tête de lion à l\'avant, une tête de chèvre au milieu du dos, et une queue qui se termine en tête de serpent. Elle crachait du feu et dévastait la région de Lycie, en Asie Mineure, brûlant les récoltes et les troupeaux. Le roi de Lycie chargea le héros Bellérophon de la tuer, en pensant qu\'il ne reviendrait jamais. Mais Bellérophon avait apprivoisé le cheval ailé Pégase. Du haut du ciel, hors de portée des flammes, il la cribla de flèches. Selon une version, il lui enfonça une lance garnie de plomb dans la gueule : le feu de la Chimère fit fondre le plomb, qui la tua.',
    fact: 'Aujourd\'hui, « une chimère » désigne un rêve impossible, et en biologie un être formé de cellules de deux origines.',
    meaning: 'La Chimère est l\'assemblage de ce qui est impossible. On pense qu\'elle était inspirée par un lieu réel de Turquie, le mont Chimère, où des flammes de gaz naturel sortent du sol depuis des milliers d\'années.',
    origin: 'De la mythologie grecque. Homère la décrit déjà dans l\'Iliade, au VIIIe siècle avant J.-C.',
    tip: 'Trois têtes à la fois : chaque erreur ajoute un mot.' },
  { id: 'lionnemee', name: 'Lion de Némée', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'both',
    story: 'Le lion de Némée terrorisait la région de Némée, en Grèce. Il était énorme, et sa peau dorée était si dure qu\'aucune arme ne pouvait la percer : flèches, lances et épées rebondissaient dessus. Il vivait dans une grotte à deux entrées, d\'où il sortait pour dévorer les troupeaux et les habitants. Pour son premier travail, Hercule l\'affronta. Voyant ses flèches inutiles, il boucha une des entrées de la grotte, entra par l\'autre et étrangla le lion à mains nues. Il essaya ensuite de le dépouiller, mais rien ne coupait sa peau. Il eut l\'idée d\'utiliser les griffes du lion lui-même. Depuis, Hercule porte sa peau comme une armure et sa tête comme un casque.',
    fact: 'Les Grecs pensaient que le lion de Némée était devenu la constellation du Lion.',
    meaning: 'Le lion de Némée est l\'épreuve par laquelle tout commence pour Hercule : il montre qu\'il faut parfois réfléchir autrement quand la force ne suffit pas. Sa peau, devenue l\'emblème du héros, transforme la menace en protection.',
    origin: 'De la mythologie grecque. Némée est une vraie vallée du Péloponnèse, où l\'on célébrait des jeux sportifs en l\'honneur de Zeus.',
    tip: 'Aucune faille dans sa peau : aucune faute permise.' },
  { id: 'pegase', name: 'Pégase noir', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['chrono'], mode: 'both',
    story: 'Pégase est le cheval ailé né du sang de Méduse, au moment où Persée lui trancha la tête. Il était si sauvage que personne ne pouvait l\'approcher. Le héros Bellérophon reçut en rêve de la déesse Athéna une bride en or, et quand il se réveilla, la bride était bien là. Grâce à elle, il put enfin dompter Pégase et accomplir des exploits, comme vaincre la Chimère. Mais Bellérophon devint orgueilleux et voulut voler jusqu\'à l\'Olympe, chez les dieux. Zeus envoya un taon piquer Pégase, qui se cabra et fit tomber son cavalier. Pégase continua seul jusqu\'à l\'Olympe, où il porte depuis la foudre de Zeus.',
    fact: 'D\'un coup de sabot, Pégase aurait fait jaillir une source sur le mont Hélicon : l\'Hippocrène, la source des poètes.',
    meaning: 'Pégase symbolise la liberté et l\'inspiration : c\'est le cheval des poètes. La chute de Bellérophon met en garde contre l\'orgueil de celui qui veut s\'élever au rang des dieux. Le Pégase noir de l\'appli rappelle qu\'il est né d\'un monstre.',
    origin: 'De la mythologie grecque, racontée par Hésiode et Pindare entre le VIIIe et le Ve siècle avant J.-C. Il est devenu une constellation.',
    tip: 'Il fend le ciel : 10 secondes par mot.' },
  { id: 'jormungandr', name: 'Jörmungandr', from: 'Scandinavie', reg: 'Europe', rar: 'Légendaire', cond: 'always', rules: ['colossus', 'hydra'], mode: 'both',
    story: 'Jörmungandr est un serpent de mer, frère du loup Fenrir et fils du dieu Loki. Quand il était encore jeune, le dieu Odin, inquiet des prophéties, le jeta dans l\'océan qui entoure le monde. Mais le serpent grandit tant qu\'il fit le tour de la Terre entière et finit par se mordre la queue. On l\'appelle le Serpent de Midgard, le monde des hommes. Son grand ennemi est le dieu Thor, qui essaya un jour de le pêcher en utilisant une tête de bœuf comme appât. Lors du Ragnarök, la fin du monde, Jörmungandr sortira de la mer. Thor le tuera, mais il ne fera que neuf pas avant de mourir, empoisonné par son venin.',
    fact: 'L\'image d\'un serpent qui se mord la queue s\'appelle un ouroboros, symbole d\'éternité dans de nombreuses cultures.',
    meaning: 'Jörmungandr est le chaos qui encercle le monde ordonné des hommes. Tant qu\'il tient sa queue, l\'univers reste en place ; quand il la lâchera, ce sera la fin. Son combat avec Thor oppose l\'ordre et le désordre, qui finissent par se détruire mutuellement.',
    origin: 'De la mythologie nordique, dans l\'Edda poétique et l\'Edda en prose de Snorri Sturluson, au XIIIe siècle en Islande.',
    tip: 'Très rare. Le plus long des serpents : colosse et hydre à la fois.' },
  { id: 'draugr', name: 'Draugr', from: 'Scandinavie', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['greedy'], mode: 'both',
    story: 'Le draugr est un mort qui ne repose pas en paix. Enterré avec ses trésors dans un tertre funéraire, il garde jalousement son or et attaque ceux qui viennent le voler. Son corps est gonflé, noir ou bleu comme celui d\'un noyé, et il sent la mort. Il possède une force surhumaine, peut grandir à volonté et changer de forme. La nuit, certains sortent pour terroriser leur ancienne ferme, tuer le bétail, et rendre fous les habitants. Dans la saga de Grettir, le héros affronte le draugr Glámr dans une lutte terrible. Pour l\'arrêter définitivement, il faut le décapiter et brûler son corps.',
    fact: 'Pour empêcher un mort de revenir, les Vikings posaient parfois des ciseaux ouverts sur sa poitrine.',
    meaning: 'Le draugr exprime la peur des morts qui ne sont pas vraiment partis, surtout les personnes avides ou violentes de leur vivant. Il met aussi en garde contre le pillage des tombes. Les rites funéraires vikings servaient en partie à empêcher les morts de revenir.',
    origin: 'Des sagas islandaises du Moyen Âge, écrites aux XIIIe et XIVe siècles à partir de récits plus anciens.',
    tip: 'Il ne sort que la nuit, et chaque erreur lui rend des forces.' },
  { id: 'nuckelavee', name: 'Nuckelavee', from: 'Écosse (Orcades)', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['fragile', 'chrono'], mode: 'both',
    story: 'Le nuckelavee est le plus terrible des démons des Orcades. Il sort de la mer pour parcourir les îles. On croit d\'abord voir un cavalier sur son cheval, mais les deux ne font qu\'un : un torse humain sort du dos du cheval, avec de très longs bras qui touchent le sol et une énorme tête qui roule de gauche à droite. Le cheval n\'a qu\'un seul œil, rouge comme le feu. Le plus horrible : il n\'a pas de peau. On voit ses veines noires, ses muscles et ses tendons. Son souffle empoisonné fait faner les récoltes et tombe le bétail malade. Sa seule faiblesse : il ne supporte pas l\'eau douce, et on peut lui échapper en traversant un ruisseau.',
    fact: 'Il ne quittait la mer qu\'en été. En hiver, une autre créature, la Mither o\' the Sea, le tenait enfermé.',
    meaning: 'Le nuckelavee était tenu responsable des épidémies, des maladies du bétail et des sécheresses qui frappaient les îles. Il incarne la mer comme source de tous les malheurs, pour des gens qui en dépendaient entièrement.',
    origin: 'Des Orcades, au nord de l\'Écosse. Le folkloriste Walter Traill Dennison a recueilli au XIXe siècle les récits des derniers habitants qui y croyaient.',
    tip: 'Rapide et implacable : une seule vie, 10 secondes par mot.' },
  { id: 'leshy', name: 'Leshy', from: 'Russie', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['trick'], mode: 'both',
    story: 'Le leshy est le maître de la forêt. Il ressemble à un vieil homme à la barbe verte, couvert d\'écorce et de mousse, et sa taille change selon l\'endroit où il se trouve : grand comme les arbres en forêt, minuscule dans l\'herbe. Il protège les animaux sauvages et règne sur eux. Quand un voyageur entre dans ses bois sans respect, il le fait tourner en rond, imite la voix de ses proches pour l\'attirer au fond de la forêt, ou le chatouille jusqu\'à épuisement. Pour se libérer de son sort, il fallait retourner ses vêtements et mettre ses chaussures à l\'envers.',
    fact: 'Les chasseurs russes lui laissaient du pain et du sel à l\'orée du bois pour obtenir sa protection.',
    meaning: 'Le leshy représente la forêt immense et vivante, qui nourrit mais où l\'on peut facilement se perdre. Il rappelle qu\'on n\'y entre pas en maître, mais en invité. Les chasseurs et les bergers passaient des accords avec lui pour protéger leurs troupeaux.',
    origin: 'Du folklore slave, surtout russe. Les croyances autour du leshy sont très anciennes et ont été recueillies aux XIXe et XXe siècles.',
    tip: 'Il fait perdre le nord : la langue de réponse change à chaque mot.' },
  { id: 'kitsune', name: 'Kitsune', from: 'Japon', reg: 'Asie', rar: 'Rare', cond: 'always', rules: ['trick'], mode: 'both',
    story: 'Au Japon, les renards possèdent des pouvoirs magiques qui grandissent avec l\'âge. Tous les cent ans, un kitsune gagne une nouvelle queue, jusqu\'à en avoir neuf. Il peut alors prendre forme humaine, créer des illusions, posséder les gens et faire apparaître des feux follets, le kitsunebi. Il en existe deux sortes. Les renards célestes servent Inari, la divinité du riz et de la prospérité, et protègent les hommes. Les renards sauvages, eux, adorent jouer des tours, et certains séduisent des humains sous l\'apparence d\'une belle femme. On peut les démasquer, car leur ombre ou leur reflet garde la forme d\'un renard, et ils ont peur des chiens.',
    fact: 'Plus de 30 000 sanctuaires d\'Inari au Japon sont gardés par des statues de renards.',
    meaning: 'Le kitsune est ni tout à fait bon, ni tout à fait mauvais : il peut être un messager divin ou un farceur dangereux. Il montre l\'importance du renard dans la vie des paysans japonais, qui le voyaient chasser les rats dans les rizières et l\'associaient donc aux bonnes récoltes.',
    origin: 'Du folklore japonais, avec des racines dans les légendes chinoises du renard à neuf queues. Les histoires de kitsune existent au Japon depuis au moins le VIIIe siècle.',
    tip: 'Le renard trompe son monde : la langue de réponse change à chaque mot.' },
  { id: 'jorogumo', name: 'Jorōgumo', from: 'Japon', reg: 'Asie', rar: 'Nocturne', cond: 'night', rules: ['greedy'], mode: 'both',
    story: 'La jorōgumo est une araignée qui, en vieillissant, acquiert des pouvoirs magiques. Quand elle atteint 400 ans, elle peut prendre l\'apparence d\'une très belle femme. Elle vit dans les forêts, près des cascades et des maisons isolées. Elle attire les jeunes hommes qui passent seuls, en jouant du biwa, un luth japonais, ou en leur demandant de l\'aide. Une fois sous son charme, ils sont pris dans ses fils de soie, invisibles et plus solides que des cordes. Elle les garde parfois longtemps, les affaiblissant peu à peu, avant de les dévorer. Autour de sa demeure, on retrouve les os de ses victimes.',
    fact: 'Près de la cascade de Jōren, à Izu, une légende raconte qu\'un bûcheron vit ses fils s\'enrouler autour de son pied.',
    meaning: 'La jorōgumo met en garde contre les apparences et contre la séduction qui piège. Elle s\'inspire d\'une vraie araignée japonaise, aux couleurs jaunes et noires, qui tisse de grandes toiles dorées.',
    origin: 'Du folklore japonais. Elle apparaît dans les recueils de légendes de l\'époque d\'Edo (XVIIe-XIXe siècles), comme ceux du peintre Toriyama Sekien.',
    tip: 'Elle tisse sa toile la nuit, et chaque erreur la renforce.' },
  { id: 'rakshasa', name: 'Rakshasa', from: 'Inde', reg: 'Asie', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'both',
    story: 'Les rakshasas sont des démons qui changent de forme à volonté. Ils peuvent apparaître en hommes, en animaux ou en monstres aux crocs énormes, avec des griffes et des yeux de feu. Ils sont surtout actifs la nuit, quand leur pouvoir est au plus fort. Ils troublent les prières et les cérémonies, profanent les tombes et dévorent les humains. Le plus célèbre d\'entre eux est Ravana, le roi démon à dix têtes du Ramayana. Il régnait sur l\'île de Lanka et enleva Sita, l\'épouse du prince Rama. Rama, aidé par l\'armée des singes du dieu Hanuman, l\'affronta dans une grande guerre et finit par le tuer d\'une flèche divine.',
    fact: 'Chaque année en Inde, lors de la fête de Dussehra, on brûle d\'immenses effigies de Ravana.',
    meaning: 'Les rakshasas incarnent le désordre et l\'égoïsme qui s\'opposent à l\'harmonie du monde. Mais tous ne sont pas mauvais : certains sont sages et justes. Ravana lui-même était un grand savant et un fidèle du dieu Shiva, ce qui en fait un méchant complexe.',
    origin: 'De l\'Inde ancienne, dans le Ramayana et le Mahabharata, les deux grandes épopées de l\'hindouisme. Ils sont aussi présents dans le bouddhisme et en Asie du Sud-Est.',
    tip: 'Rusé et précis : aucune faute ne sera pardonnée.' },
  { id: 'thunderbird', name: 'Thunderbird', from: 'Amérique du Nord', reg: 'Amériques', rar: 'Saisonnier', cond: 'summer', rules: ['rush'], mode: 'e',
    story: 'Le Thunderbird, l\'Oiseau-Tonnerre, est un esprit gigantesque des peuples d\'Amérique du Nord. Il est si grand qu\'il pourrait emporter une baleine dans ses serres. Quand il bat des ailes, il provoque le tonnerre, et quand il ouvre ou ferme les yeux, les éclairs jaillissent. Il vit au sommet des montagnes, au-dessus des nuages. Il apporte la pluie qui fait pousser les plantes, et il combat les esprits mauvais des profondeurs, notamment les grands serpents cornus et les monstres de l\'eau. Dans certaines histoires, il a aidé des peuples affamés en leur apportant une baleine à manger.',
    fact: 'Il est souvent sculpté au sommet des mâts totémiques de la côte nord-ouest du Pacifique.',
    meaning: 'Le Thunderbird explique les orages, à la fois redoutables et nécessaires pour la pluie. Il est souvent vu comme un protecteur puissant. Son combat contre les monstres de l\'eau montre l\'équilibre entre le ciel et les profondeurs.',
    origin: 'De nombreux peuples autochtones d\'Amérique du Nord, en particulier ceux de la côte nord-ouest du Pacifique, des Plaines et de la région des Grands Lacs.',
    tip: 'On l\'entend avant de le voir : à l\'ouïe, en été, et vite.' },
  { id: 'raiju', name: 'Raijū', from: 'Japon', reg: 'Asie', rar: 'Rare', cond: 'always', rules: ['rush'], mode: 'e',
    story: 'Le raijū est la « bête de la foudre ». Il accompagne Raijin, le dieu du tonnerre, et prend la forme d\'un animal fait d\'éclairs : un loup, un chat ou une belette au pelage bleu ou blanc, qui crépite d\'électricité. Quand il bondit d\'un nuage à l\'autre, il fait gronder le tonnerre. Quand l\'orage éclate, il saute du ciel sur la terre, et l\'endroit où il tombe est frappé par la foudre. Il est d\'habitude calme, mais devient fou furieux pendant les orages. On raconte aussi qu\'il aime se cacher et dormir dans le nombril des humains.',
    fact: 'C\'est pour ça qu\'au Japon, on conseille aux enfants de cacher leur nombril pendant les orages.',
    meaning: 'Le raijū donne un corps aux éclairs : les arbres fendus et les traces de brûlure sur le sol étaient les marques de ses griffes.',
    origin: 'Du folklore japonais. Il est décrit dans les textes et les gravures de l\'époque d\'Edo, qui prétendaient parfois avoir capturé un vrai raijū.',
    tip: 'Le tonnerre s\'écoute : à l\'ouïe uniquement, et à la vitesse de l\'éclair.' },
  { id: 'mapinguari', name: 'Mapinguari', from: 'Amazonie', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Au fond de la forêt amazonienne vivrait le mapinguari, une créature gigantesque couverte d\'une épaisse fourrure rouge. Il marche parfois debout, a de longues griffes recourbées et, selon certains récits, un seul œil au milieu du front et une bouche au milieu du ventre. Il dégage une odeur si horrible qu\'elle peut faire perdre connaissance. Il pousse des cris terribles qui résonnent dans la jungle. Les balles et les flèches rebondissent sur sa peau, aussi dure qu\'une carapace. Il ne craint que l\'eau, et il chasse surtout les chasseurs qui se perdent dans la forêt.',
    fact: 'Certains scientifiques pensent que la légende garde le souvenir des paresseux géants, éteints il y a environ 10 000 ans.',
    meaning: 'Le mapinguari, comme le curupira, est un gardien de la forêt qui punit ceux qui s\'y aventurent sans respect. Pour les habitants, c\'est un esprit qu\'il ne faut pas provoquer.',
    origin: 'Des peuples d\'Amazonie, au Brésil et en Bolivie. Il est connu à travers les récits des chasseurs, des cueilleurs de caoutchouc et des villages de la forêt.',
    tip: 'Lent mais très résistant : un colosse.' },
  { id: 'impundulu', name: 'Impundulu', from: 'Afrique australe', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['chrono'], mode: 'e',
    story: 'L\'impundulu, l\'« oiseau-foudre », est un esprit qui prend la forme d\'un grand oiseau noir et blanc. Quand il bat des ailes, il provoque le tonnerre, et quand il plonge vers la terre, il frappe sous forme d\'éclair. Il sert souvent une sorcière, qui le transmet à sa fille. Il peut aussi prendre l\'apparence d\'un jeune homme séduisant pour approcher ses victimes. Insatiable, il boit le sang des humains et du bétail. À l\'endroit où la foudre est tombée, il pondrait un œuf, et seuls des guérisseurs traditionnels pouvaient le trouver et le détruire avant qu\'il ne cause d\'autres malheurs.',
    fact: 'Les guérisseurs traditionnels étaient appelés pour déterrer « l\'œuf de foudre » après un orage.',
    meaning: 'L\'impundulu donne une explication aux orages violents, très meurtriers dans la région. Il est aussi lié à la peur de la sorcellerie : quand quelqu\'un tombait malade sans raison, on accusait parfois un impundulu.',
    origin: 'Des peuples Xhosa, Zoulou et Pondo d\'Afrique du Sud. On le connaît surtout grâce aux récits recueillis aux XIXe et XXe siècles.',
    tip: 'On l\'entend gronder : à l\'ouïe, et vite.' },
  { id: 'tikbalang', name: 'Tikbalang', from: 'Philippines', reg: 'Asie', rar: 'Commun', cond: 'always', rules: ['trick'], mode: 'both',
    story: 'Le tikbalang vit dans les forêts et les montagnes des Philippines. C\'est une créature grande et maigre, à tête et pieds de cheval, avec des bras et des jambes démesurément longs : assis, ses genoux dépassent sa tête. Il s\'amuse à égarer les voyageurs : ils marchent pendant des heures, croyant avancer, mais tournent en rond sur un chemin qu\'ils connaissent pourtant. Pour rompre le sort, il faut retourner sa chemise. Mais le tikbalang a un secret : il a dans sa crinière trois poils dorés. Celui qui arrive à grimper sur son dos et à les arracher le dompte, et le tikbalang devient son serviteur fidèle.',
    fact: 'Aux Philippines, quand il pleut sous le soleil, on dit qu\'un tikbalang se marie.',
    meaning: 'Le tikbalang expliquait l\'impression troublante de se perdre sur un chemin familier, surtout la nuit en forêt. La légende des trois poils dorés montre qu\'on peut dompter ce qui fait peur, à condition d\'avoir du courage.',
    origin: 'Des Philippines, du folklore tagalog. La légende est antérieure à la colonisation espagnole, mais les Espagnols ont pu y ajouter les sabots de cheval, un animal qu\'ils ont apporté.',
    tip: 'Il brouille les chemins : la langue de réponse change à chaque mot.' },
  { id: 'ninkinanka', name: 'Ninki Nanka', from: 'Afrique de l\'Ouest', reg: 'Afrique et Moyen-Orient', rar: 'Rare', cond: 'always', rules: ['greedy'], mode: 'both',
    story: 'Le Ninki Nanka vit dans les marais et les rivières de Gambie et des pays voisins. C\'est un dragon d\'eau énorme, au corps de crocodile, avec un long cou, une tête de cheval, une crête brillante sur le crâne et des écailles qui reflètent la lumière comme un miroir. On le voit rarement, mais il est extrêmement dangereux. On dit que celui qui le regarde tombe gravement malade et meurt dans les semaines qui suivent. Pour cette raison, les anciens interdisent aux enfants de s\'approcher des marais.',
    fact: 'En 2006, une expédition britannique est partie en Gambie à sa recherche, sans succès.',
    meaning: 'Le Ninki Nanka servait à protéger les enfants des dangers réels des marais : crocodiles, noyades et maladies transmises par l\'eau stagnante. C\'est un monstre de prévention, comme beaucoup de créatures des eaux.',
    origin: 'Du folklore de l\'Afrique de l\'Ouest, surtout de Gambie, du Sénégal et de Guinée. Les anciens en parlent toujours dans les villages au bord du fleuve Gambie.',
    tip: 'Chaque erreur le renforce : le mot raté revient.' },
  { id: 'yacumama', name: 'Yacumama', from: 'Amazonie', reg: 'Amériques', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'La Yacumama, la « mère des eaux », est un serpent géant qui vit au fond de l\'Amazone et des lacs de la forêt. Elle mesurerait plusieurs dizaines de mètres, et sa tête serait aussi large qu\'un tronc d\'arbre. On dit qu\'elle aspire tout ce qui passe à moins de cent pas de sa gueule : poissons, animaux et pêcheurs. Mais elle est aussi la gardienne et la mère de toutes les eaux. Les sources et les rivières naîtraient d\'elle. Avant d\'entrer dans l\'eau, les pêcheurs soufflaient dans une corne pour la prévenir et lui demander la permission.',
    fact: 'L\'anaconda vert, qui a inspiré la légende, est le plus lourd serpent du monde.',
    meaning: 'La Yacumama incarne la force du fleuve, nourricier mais dangereux, et ses courants qui emportent les hommes. Elle rappelle qu\'il faut demander la permission à la nature avant d\'y entrer.',
    origin: 'Des peuples d\'Amazonie, au Pérou et au Brésil. Son nom vient du quechua : yaku, « eau », et mama, « mère ».',
    tip: 'Massive comme la rivière : un colosse à 20 mots.' },
  { id: 'gargouille', name: 'Gargouille', from: 'France', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['strict'], mode: 'w',
    story: 'Au VIIe siècle, un dragon appelé la Gargouille vivait dans la Seine, près de Rouen. Il crachait du feu et de l\'eau, renversait les bateaux et provoquait des inondations. Chaque année, les habitants devaient lui sacrifier une victime. L\'évêque saint Romain décida de l\'affronter, accompagné d\'un seul condamné à mort. Il dompta le monstre en faisant le signe de croix, et le ramena en ville tenu par une simple étole. La Gargouille fut brûlée, mais sa tête et son cou, durcis par son propre feu, refusèrent de brûler. On les fixa alors sur les murs de la cathédrale. Depuis, on dit que les gargouilles de pierre gardent les églises.',
    fact: 'Les vraies gargouilles servent de gouttières : elles évacuent l\'eau de pluie par leur bouche. Leur nom vient de « gargouiller ».',
    meaning: 'La légende relie un monstre à une invention bien réelle : les gouttières sculptées des cathédrales. Les crues de la Seine étaient un vrai danger pour Rouen. Les gargouilles de pierre, aux visages effrayants, étaient aussi censées chasser le mal des lieux saints.',
    origin: 'De Rouen, en Normandie. La légende de saint Romain est racontée depuis le Moyen Âge, et le mot « gargouille » apparaît au XIIIe siècle.',
    tip: 'Figée dans la pierre gravée : à vue, la nuit, et sans faute.' },
  { id: 'drac', name: 'Drac', from: 'Provence', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['trick'], mode: 'both',
    story: 'Le Drac est un dragon qui vit au fond du Rhône, près de Beaucaire. Il peut se rendre invisible et prendre forme humaine pour se promener en ville. Selon la légende, une lavandière qui lavait son linge au bord du fleuve vit flotter une coupe d\'or. En voulant l\'attraper, elle fut entraînée au fond de l\'eau par le Drac, qui l\'emmena dans son palais sous le fleuve pour qu\'elle nourrisse son petit. Elle y resta sept ans. Un jour, par erreur, elle se frotta l\'œil avec de la graisse magique et put voir le Drac même invisible. Elle finit par être libérée. Mais des années plus tard, le reconnaissant en ville, elle le salua. Furieux d\'être démasqué, le Drac lui creva l\'œil.',
    fact: 'Chaque été, les fêtes de Beaucaire font encore défiler un Drac géant.',
    meaning: 'Le Drac incarne le Rhône, ses crues et ses noyades, mais aussi la tentation : il attire ses victimes avec de l\'or. La fin de l\'histoire montre qu\'il est dangereux de voir ce qui doit rester caché.',
    origin: 'De Provence, au Moyen Âge. Le récit est rapporté par l\'écrivain Gervais de Tilbury au début du XIIIe siècle.',
    tip: 'Il change d\'apparence : la langue de réponse change à chaque mot.' },
  { id: 'gevaudan', name: 'Bête du Gévaudan', from: 'France', reg: 'Europe', rar: 'Nocturne', cond: 'night', rules: ['greedy'], mode: 'both',
    story: 'Entre 1764 et 1767, une bête mystérieuse terrorise le Gévaudan, une région de montagnes du sud de la France. Elle attaque surtout des enfants et des femmes qui gardent les troupeaux. On compte environ cent morts. Les témoins décrivent un animal plus grand qu\'un loup, au pelage roux, avec une raie noire sur le dos, une longue queue et une gueule énorme. Elle semble insensible aux balles et apparaît à des endroits très éloignés le même jour. Le roi Louis XV envoie ses meilleurs chasseurs. En 1765, son porte-arquebuse tue un grand loup, mais les attaques reprennent. C\'est en 1767 qu\'un paysan, Jean Chastel, abat enfin une bête, et les attaques cessent.',
    fact: 'Personne ne sait encore aujourd\'hui ce qu\'était vraiment la Bête : loup, hybride, animal exotique échappé ?',
    meaning: 'La Bête du Gévaudan est une histoire vraie qui est devenue une légende : les attaques ont bien eu lieu. Elle montre comment la peur, les rumeurs et les journaux de l\'époque ont transformé des attaques de loups en mystère national.',
    origin: 'Du Gévaudan, l\'actuelle Lozère, au XVIIIe siècle. C\'est l\'une des premières affaires suivies par toute la presse française et européenne.',
    tip: 'Elle rôde la nuit et ne lâche pas sa proie : le mot raté revient.' },
  { id: 'pixiu', name: 'Pixiu', from: 'Chine', reg: 'Asie', rar: 'Rare', cond: 'always', rules: ['strict'], mode: 'both',
    story: 'Le pixiu est une créature céleste à tête de dragon, au corps de lion, avec des ailes, des sabots et une ou deux cornes. Il est le fils du Roi Dragon et a un appétit insatiable pour l\'or, l\'argent et les pierres précieuses. Mais un jour, il se soulagea dans le palais céleste, et l\'Empereur de Jade, furieux, le punit : il lui boucha le derrière pour toujours. Depuis, le pixiu peut tout avaler, mais plus rien ne sort. Les richesses qu\'il mange restent en lui. Il est aussi un féroce gardien qui chasse les démons et les mauvais esprits.',
    fact: 'En Chine, de nombreux commerçants posent une statuette de pixiu près de leur caisse, tournée vers la porte.',
    meaning: 'Le pixiu est devenu un porte-bonheur pour attirer l\'argent et surtout le garder. Comme les richesses entrent en lui mais n\'en sortent jamais, il protège contre les pertes et la ruine. C\'est pour ça qu\'on le trouve chez les commerçants et dans les banques.',
    origin: 'De Chine, depuis plus de 2 000 ans. On a retrouvé des statues de créatures ailées de ce type devant des tombeaux de la dynastie Han.',
    tip: 'Rien ne lui échappe : aucune faute permise.' },
  { id: 'biche', name: 'Biche de Cérynie', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['rush'], mode: 'both',
    story: 'La biche de Cérynie était une créature sacrée de la déesse Artémis. Plus grande qu\'un taureau, elle avait des sabots de bronze et des bois en or. Elle était si rapide qu\'elle pouvait distancer une flèche en plein vol. Pour son troisième travail, Hercule devait la capturer vivante, sans la blesser, pour ne pas offenser Artémis. Il la poursuivit pendant une année entière, à travers toute la Grèce et jusqu\'au pays mystérieux des Hyperboréens. Il finit par la prendre au moment où, épuisée, elle s\'arrêtait pour boire dans une rivière.',
    fact: 'Les biches n\'ont normalement pas de bois : c\'est ce qui rendait celle-ci si extraordinaire.',
    meaning: 'La biche de Cérynie n\'est pas un monstre : c\'est un animal sacré, et l\'épreuve n\'est pas de la tuer, mais de la rattraper sans lui faire de mal. Elle teste la patience et l\'endurance du héros plutôt que sa force.',
    origin: 'De la mythologie grecque. Cérynie se trouvait dans le Péloponnèse, en Arcadie. Le poète Pindare et l\'auteur Apollodore racontent sa poursuite.',
    tip: 'La plus rapide de toutes : 10 secondes par mot.' },
  { id: 'sanglier', name: 'Sanglier d\'Érymanthe', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Le sanglier d\'Érymanthe était une bête énorme et furieuse qui vivait sur le mont Érymanthe, en Arcadie. Il dévastait les champs, déracinait les arbres et éventrait les hommes et les animaux avec ses défenses gigantesques. Pour son quatrième travail, Hercule devait le capturer vivant. C\'était l\'hiver. Hercule eut une idée : il poussa le sanglier par ses cris jusque dans la neige profonde du sommet. La bête, enlisée et épuisée, ne pouvait plus avancer. Hercule la ligota et la ramena sur ses épaules au roi Eurysthée, qui fut si terrifié en la voyant qu\'il alla se cacher dans une jarre en bronze.',
    fact: 'Les défenses du sanglier auraient été conservées dans un temple d\'Apollon, en Grèce.',
    meaning: 'Le sanglier d\'Érymanthe montre la force sauvage de la nature, que l\'homme ne vainc pas en l\'affrontant de face mais en utilisant le terrain. Le roi caché dans sa jarre est un moment comique, qui montre la lâcheté du commanditaire face au courage du héros.',
    origin: 'De la mythologie grecque. Le mont Érymanthe existe vraiment, dans le nord-ouest du Péloponnèse.',
    tip: 'Une charge de colosse : tiens bon jusqu\'au bout.' },
  { id: 'stymphale', name: 'Oiseaux du Stymphale', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['hydra'], mode: 'e',
    story: 'Autour du lac Stymphale, en Grèce, vivait une nuée d\'oiseaux monstrueux. Leurs plumes étaient de bronze, si tranchantes qu\'ils les lançaient comme des flèches sur les hommes et les troupeaux. Leurs becs et leurs griffes perçaient les armures, et ils étaient si nombreux qu\'ils cachaient le soleil quand ils s\'envolaient. Leur fiente empoisonnée gâchait les récoltes. Pour son sixième travail, Hercule ne pouvait pas les atteindre dans les marais. La déesse Athéna lui donna des crotales de bronze, des castagnettes forgées par Héphaïstos. Leur vacarme effraya les oiseaux, qui s\'envolèrent tous d\'un coup, et Hercule les abattit avec ses flèches.',
    fact: 'C\'est par le bruit qu\'Hercule les a vaincus : une victoire à l\'ouïe.',
    meaning: 'Les oiseaux du Stymphale représentent un fléau qui vient du ciel et qu\'on ne peut pas combattre directement. La solution n\'est pas la force, mais le bruit : il faut d\'abord les faire sortir de leur cachette.',
    origin: 'De la mythologie grecque. Le lac Stymphale se trouve dans le Péloponnèse, en Arcadie, et existe encore aujourd\'hui.',
    tip: 'On les chasse au son, à l\'ouïe. Une nuée : chaque erreur en ajoute un.' },
  { id: 'taureau', name: 'Taureau de Crète', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['colossus'], mode: 'both',
    story: 'Le taureau de Crète était un animal magnifique, blanc comme la neige, que le dieu Poséidon avait fait sortir de la mer. Il l\'avait offert au roi Minos, qui devait le lui sacrifier. Mais Minos le trouva si beau qu\'il le garda et sacrifia un autre taureau à la place. Pour se venger, Poséidon rendit l\'animal fou furieux. Le taureau ravagea l\'île de Crète, détruisant les récoltes et les murs. Pour son septième travail, Hercule le captura à mains nues et l\'emmena en Grèce. Libéré, il erra jusqu\'à Marathon, où il continua à semer la terreur, jusqu\'à ce que le héros Thésée le capture à son tour.',
    fact: 'Ce taureau serait le père du Minotaure.',
    meaning: 'Le taureau de Crète est né d\'une promesse non tenue à un dieu. Il montre ce qui arrive quand on garde pour soi ce qu\'on a promis de donner. Le taureau était aussi un animal sacré en Crète, où l\'on pratiquait des jeux acrobatiques en sautant par-dessus.',
    origin: 'De la mythologie grecque, liée à la civilisation minoenne de Crète, connue pour ses fresques de taureaux au palais de Cnossos.',
    tip: 'Force brute : un colosse à 20 mots.' },
  { id: 'juments', name: 'Juments de Diomède', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['greedy'], mode: 'both',
    story: 'Le roi Diomède régnait sur la Thrace, une région sauvage au nord de la Grèce. Il possédait quatre juments magnifiques mais terrifiantes : elles ne mangeaient pas de foin, mais de la chair humaine. Le roi leur donnait à dévorer les étrangers qui arrivaient dans son royaume. Elles étaient si féroces qu\'on devait les attacher avec des chaînes de bronze à des mangeoires de bronze. Elles soufflaient du feu par les naseaux. Pour son huitième travail, Hercule devait les ramener. Il vainquit Diomède et le donna à manger à ses propres juments. Une fois repues, elles devinrent calmes, et Hercule put les emmener.',
    fact: 'Selon la légende, la célèbre lignée du cheval d\'Alexandre le Grand, Bucéphale, descendrait de ces juments.',
    meaning: 'Les juments de Diomède montrent la cruauté d\'un roi tyran, puni par là où il avait péché. Le cheval, symbole de noblesse et de puissance, devient ici un monstre, car il a été mal élevé par son maître.',
    origin: 'De la mythologie grecque. La Thrace correspond à une région partagée aujourd\'hui entre la Grèce, la Bulgarie et la Turquie.',
    tip: 'Elles sont insatiables : chaque mot raté revient.' },
  { id: 'geryon', name: 'Géryon', from: 'Grèce', reg: 'Europe', rar: 'Rare', cond: 'always', rules: ['hydra'], mode: 'both',
    story: 'Géryon était un géant qui vivait sur l\'île d\'Érythie, à l\'extrême ouest du monde, là où le soleil se couche. Il avait trois corps reliés à la taille, avec trois têtes, six bras et six jambes, et selon certains, des ailes. Il possédait un magnifique troupeau de bœufs rouges, gardé par le berger Eurytion et par Orthros, un chien à deux têtes. Pour son dixième travail, Hercule devait voler ce troupeau. Il traversa la mer dans une coupe d\'or prêtée par le dieu Soleil, tua le chien et le berger, puis affronta Géryon. Il le vainquit en tirant une seule flèche qui transperça les trois corps.',
    fact: 'En route, Hercule aurait dressé deux colonnes de chaque côté du détroit de Gibraltar : les « colonnes d\'Hercule ».',
    meaning: 'Géryon représente les terres lointaines et inconnues de l\'Ouest, au bout du monde connu des Grecs. Ses trois corps en font un adversaire triple, que le héros doit vaincre d\'un seul coup.',
    origin: 'De la mythologie grecque. On situait son île près de Cadix, en Espagne, au-delà du détroit de Gibraltar.',
    tip: 'Trois guerriers en un : chaque erreur ajoute un mot.' },
  { id: 'orthros', name: 'Orthros', from: 'Grèce', reg: 'Europe', rar: 'Commun', cond: 'always', rules: ['classic'], mode: 'both',
    story: 'Orthros était un chien monstrueux à deux têtes, le frère de Cerbère, le chien des Enfers. Selon certains, il avait aussi une queue de serpent. Il gardait le troupeau de bœufs rouges du géant Géryon, sur l\'île d\'Érythie, à l\'extrême ouest du monde, avec le berger Eurytion. Rien ne lui échappait, car ses deux têtes surveillaient dans deux directions à la fois. Quand Hercule arriva pour son dixième travail, Orthros se jeta sur lui le premier. Le héros l\'assomma d\'un seul coup de sa massue d\'olivier, avant d\'affronter le berger puis Géryon lui-même.',
    fact: 'Il était aussi le père du Sphinx et du lion de Némée, selon certains auteurs grecs.',
    meaning: 'Orthros est le gardien qui ne dort jamais, mais qui tombe le premier. Il fait partie d\'une grande famille de monstres grecs : fils de Typhon et d\'Échidna, il est le frère de Cerbère, de l\'hydre et de la Chimère.',
    origin: 'De la mythologie grecque, chez Hésiode vers 700 avant J.-C. Il est souvent représenté sur les vases grecs à côté d\'Hercule et de Géryon.',
    tip: 'Deux têtes, mais un combat classique.' },
  { id: 'ladon', name: 'Ladon', from: 'Grèce', reg: 'Europe', rar: 'Légendaire', cond: 'always', rules: ['strict', 'colossus'], mode: 'both',
    story: 'Ladon était un dragon à cent têtes, chacune parlant une langue différente. La déesse Héra lui avait confié la garde du jardin des Hespérides, à l\'extrême ouest du monde, où poussait un arbre aux pommes d\'or. Ces pommes étaient un cadeau de mariage offert à Héra, et elles donnaient l\'immortalité. Ladon s\'enroulait autour de l\'arbre et ne dormait jamais. Pour son onzième travail, Hercule devait rapporter trois pommes d\'or. Selon les versions, il tua Ladon d\'une flèche empoisonnée trempée dans le sang de l\'hydre, ou il demanda au géant Atlas d\'aller cueillir les pommes à sa place.',
    fact: 'Après sa mort, Héra l\'aurait placé dans le ciel : c\'est la constellation du Dragon.',
    meaning: 'Ladon est le gardien du trésor le plus précieux, l\'immortalité. Les héros qui veulent s\'en approcher doivent passer par lui.',
    origin: 'De la mythologie grecque. Hésiode et Apollodore racontent l\'histoire du jardin des Hespérides et des pommes d\'or.',
    tip: 'Très rare. 20 mots sans la moindre faute : le vrai défi des Douze Travaux.' },
  { id: "apophis", name: "Apophis", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Légendaire", cond: "night", rules: ["colossus", "greedy"], mode: "both",
    story: "Apophis est le serpent géant du chaos, l'ennemi éternel du soleil. Chaque soir, quand le dieu-soleil Rê descend sous la terre à bord de sa barque, Apophis l'attend dans les ténèbres du monde des morts. Il est si long qu'il barre le fleuve souterrain, et son regard peut paralyser l'équipage. Il tente alors d'avaler la barque pour que le soleil ne se lève plus jamais. Chaque nuit, les dieux le combattent et le découpent, mais il ne meurt jamais vraiment : la nuit suivante, il est de retour. Quand le ciel s'assombrit en plein jour, c'est qu'Apophis a réussi à mordre le soleil, pour un instant seulement.",
    fact: "Les prêtres égyptiens fabriquaient de petites figurines d'Apophis en cire, puis les piétinaient, crachaient dessus et les brûlaient, pour aider les dieux à le vaincre.",
    meaning: "Apophis représente le désordre qui menace à chaque instant le monde bien rangé des dieux. Comme il revient toujours, le combat n'est jamais gagné pour de bon : il faut le recommencer chaque nuit pour que le soleil se lève. Chaque matin est donc une petite victoire sur le chaos.",
    origin: "De l'Égypte ancienne. Il apparaît dans les textes depuis environ 2000 avant J.-C., et un « Livre pour repousser Apophis » était encore récité par les prêtres au IVe siècle avant J.-C.",
    tip: "Il encaisse beaucoup et se nourrit de tes erreurs : vise juste du premier au dernier mot." },
  { id: "serket", name: "Serket", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["strict"], mode: "both",
    story: "Serket est la déesse-scorpion d'Égypte, et les scorpions géants sont ses gardiens. Elle peut tuer d'une piqûre, mais elle peut aussi guérir les venins : c'est elle qu'on implore quand quelqu'un est piqué. Un jour, la déesse Isis dut se cacher dans les marais avec son fils Horus. Serket lui envoya sept scorpions pour la protéger. Une femme riche refusa d'ouvrir sa porte à Isis, et l'un des scorpions, furieux, piqua son fils. Isis eut pitié de l'enfant et le sauva avec ses formules magiques, tandis qu'une pauvre femme qui l'avait accueillie fut récompensée.",
    fact: "Dans le tombeau de Toutânkhamon, découvert en 1922, une statue dorée de Serket, un scorpion sur la tête, montait la garde autour du coffre qui contenait les organes du jeune roi.",
    meaning: "Serket montre que ce qui tue peut aussi soigner : la déesse du venin est aussi celle qui le combat. Ses prêtres étaient d'ailleurs des guérisseurs, spécialistes des piqûres et des morsures, un vrai danger dans la vie de tous les jours en Égypte.",
    origin: "De l'Égypte ancienne, où elle est vénérée depuis les premiers pharaons, il y a plus de 5 000 ans.",
    tip: "Implacable : la moindre faute de frappe est une piqûre. Prends le temps d'écrire juste." },
  { id: "bennou", name: "Bennou", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "day", rules: ["chrono"], mode: "both",
    story: "Le Bennou est un grand héron sacré, l'oiseau du soleil. Au tout début du monde, quand rien n'existait encore qu'une eau sombre et immobile, une butte de terre sortit des flots. Le Bennou vint s'y poser et poussa un cri : c'est ce premier cri qui fit commencer le temps. On le vénérait à Héliopolis, la ville du soleil, où il se perchait sur une pierre sacrée. Comme le soleil qui meurt chaque soir et renaît chaque matin, le Bennou se renouvelle sans fin, et il revient à intervalles réguliers pour annoncer une nouvelle ère.",
    fact: "La NASA a donné son nom à l'astéroïde Bennu, d'où la sonde OSIRIS-REx a rapporté des poussières sur Terre en 2023.",
    meaning: "Le Bennou est l'image du recommencement : chaque lever de soleil, chaque crue du Nil, chaque nouvelle année. Les Grecs, qui en ont entendu parler en Égypte, s'en sont inspirés pour créer le phénix, l'oiseau qui renaît de ses cendres.",
    origin: "De l'Égypte ancienne, surtout de la ville d'Héliopolis. L'historien grec Hérodote le décrit vers 450 avant J.-C. sous le nom de phénix.",
    tip: "Il ne se montre qu'en plein jour et ne te laisse que 10 secondes par mot : réponds vite." },
  { id: "momie", name: "Momie gardienne", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Nocturne", cond: "night", rules: ["greedy"], mode: "both",
    story: "Les Égyptiens embaumaient leurs morts pour que leur corps traverse l'éternité. On vidait le corps, on le séchait dans du sel pendant des semaines, puis on l'enveloppait de centaines de mètres de bandelettes et d'amulettes. La momie était ensuite enfermée dans un tombeau, avec tout ce dont le défunt aurait besoin dans l'au-delà. Des malédictions gravées à l'entrée menaçaient les pilleurs. Quand le tombeau de Toutânkhamon fut ouvert en 1922 et que son mécène mourut quelques mois plus tard, toute l'Europe parla d'une « malédiction du pharaon » : on imagina alors des momies qui se lèvent la nuit pour punir ceux qui troublent leur repos.",
    fact: "Jusqu'au XVIIIe siècle, des momies égyptiennes réduites en poudre étaient vendues en Europe comme médicament, sous le nom de « mumie ».",
    meaning: "Pour les Égyptiens, la momie n'avait rien d'un monstre : c'était la promesse d'une vie éternelle. La momie qui marche est née bien plus tard, de la fascination et de la peur des Européens devant ces tombeaux qu'ils pillaient. Elle raconte surtout la crainte de déranger les morts.",
    origin: "L'embaumement est pratiqué en Égypte pendant plus de 3 000 ans. La momie vivante apparaît dans les romans européens au XIXe siècle, puis au cinéma en 1932.",
    tip: "Chaque erreur lui rend un peu de vie : ne la laisse pas se refaire une santé." },
  { id: "sobek", name: "Sobek", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "Sobek est le dieu-crocodile du Nil, et les grands crocodiles sacrés sont ses envoyés. On raconte que le Nil lui-même est né de sa sueur. Il est le maître des eaux, de la fertilité et de la force brute, celui qui protège le pharaon et ses armées. Dans la ville de Crocodilopolis, un crocodile vivant incarnait le dieu : il vivait dans un bassin du temple, paré de boucles d'oreilles en or et de bracelets, et les prêtres le nourrissaient de viande, de gâteaux et de vin. Mais Sobek reste un crocodile : imprévisible, il peut aussi bien protéger que dévorer.",
    fact: "À Kom Ombo, en Égypte, un musée expose des dizaines de crocodiles momifiés, retrouvés dans un cimetière qui leur était réservé.",
    meaning: "Sobek montre comment les Égyptiens vivaient avec un danger quotidien : plutôt que de seulement craindre les crocodiles du Nil, ils en ont fait un dieu à respecter et à amadouer. Sa force sauvage devenait ainsi une protection.",
    origin: "De l'Égypte ancienne, où il est vénéré depuis plus de 4 000 ans, surtout dans la région du Fayoum et à Kom Ombo.",
    tip: "Un colosse : 20 mots et 5 vies. Garde ton souffle jusqu'au bout." },
  { id: "khepri", name: "Scarabée de Khépri", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "always", rules: ["hydra"], mode: "both",
    story: "Les Égyptiens observaient le scarabée qui roule devant lui une boule de bouse bien plus grosse que lui. Ils y virent une image du ciel : chaque matin, un scarabée géant, Khépri, pousse le soleil au-dessus de l'horizon comme sa boule. Ils croyaient aussi que les petits scarabées naissaient tout seuls de cette boule, sans parents. Khépri devint donc le dieu du soleil levant et de la naissance de toutes choses. Son nom veut dire « celui qui vient à l'existence ».",
    fact: "Les vrais bousiers se repèrent la nuit grâce à la Voie lactée pour rouler leur boule en ligne droite : c'est le premier animal connu à s'orienter ainsi.",
    meaning: "Le scarabée était le symbole de la renaissance : comme le soleil qui revient chaque matin, le mort devait renaître dans l'au-delà. On plaçait donc un scarabée de pierre sur le cœur des momies, et des milliers d'amulettes en forme de scarabée protégeaient les vivants.",
    origin: "De l'Égypte ancienne. Les amulettes-scarabées sont parmi les objets égyptiens les plus répandus, fabriquées pendant plus de 2 000 ans.",
    tip: "Chaque erreur ajoute un mot au combat : mieux vaut être sûr de toi." },
  { id: "chacal", name: "Chacal d'Anubis", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "always", rules: ["classic"], mode: "both",
    story: "Dans l'Égypte ancienne, on voyait rôder les chacals au bord du désert, là où l'on enterrait les morts. Pour protéger les tombes, on fit de ce rôdeur un dieu : Anubis, à tête de chacal noir. C'est lui qui inventa l'embaumement, en préparant le corps du dieu Osiris. Il accueille les morts, les guide dans l'au-delà, et tient la balance où l'on pèse leur cœur. Ses chacals sacrés gardent les nécropoles : malheur à qui vient y voler les offrandes.",
    fact: "Des analyses génétiques ont montré en 2015 que le « chacal » d'Égypte est en réalité un loup, le loup doré africain.",
    meaning: "Anubis est l'exemple parfait d'un danger transformé en protecteur. Le chacal qui fouillait les tombes devint le gardien des morts, et sa couleur noire, celle de la terre fertile du Nil et des corps embaumés, devint un symbole de renaissance.",
    origin: "De l'Égypte ancienne, où Anubis est l'un des plus anciens dieux, vénéré depuis plus de 5 000 ans.",
    tip: "Un combat classique : reste concentré et le gardien te laissera passer." },
  { id: "taweret", name: "Taweret", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "always", rules: ["colossus"], mode: "both",
    story: "Taweret, « la Grande », est une déesse au corps d'hippopotame femelle, aux pattes de lionne et au dos de crocodile. Elle a l'air terrifiante, et c'est voulu : elle effraie les démons qui rôdent autour des maisons. Elle protège les femmes enceintes, les mères et les nouveau-nés pendant la naissance, le moment le plus dangereux de la vie. Les familles égyptiennes la sculptaient sur les lits, les appuie-tête et les amulettes, et elle montait la garde la nuit près de ceux qui dormaient.",
    fact: "Les Égyptiens voyaient Taweret dans le ciel : une constellation du nord, près de l'étoile Polaire, la représentait.",
    meaning: "Taweret montre que la force peut être douce. Les Égyptiens savaient qu'une mère hippopotame est l'un des animaux les plus dangereux quand elle défend son petit : ils en ont fait la protectrice de toutes les mères.",
    origin: "De l'Égypte ancienne, où elle est surtout vénérée dans les maisons, plus que dans les grands temples, depuis plus de 4 000 ans.",
    tip: "Un colosse au grand cœur : 20 mots et 5 vies, garde ton calme." },
  { id: "medjed", name: "Médjed", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "night", rules: ["chrono"], mode: "both",
    story: "Médjed est l'une des créatures les plus mystérieuses d'Égypte. Le Livre des Morts, recueil de formules pour voyager dans l'au-delà, ne lui consacre qu'une phrase : il est « celui qui frappe », qui lance des rayons de ses yeux, et que personne ne peut voir. Il ferait partie des êtres qui veillent sur la maison d'Osiris, le dieu des morts. Un seul papyrus le dessine, comme une forme drapée d'un grand voile, avec deux yeux et deux pieds. C'est tout ce qu'on sait de lui, et cela suffit à le rendre inquiétant.",
    fact: "En 2012, son dessin exposé à Tokyo a fait de Médjed une star d'Internet au Japon, où il apparaît depuis dans des jeux vidéo et des dessins animés.",
    meaning: "Médjed rappelle que nous ne connaissons qu'une petite partie des croyances égyptiennes : beaucoup de dieux et de gardiens ne nous ont laissé qu'un nom et une phrase. Il incarne les forces invisibles qui surveillent le monde des morts.",
    origin: "Du Livre des Morts égyptien. Son seul portrait connu figure sur le papyrus Greenfield, vers 1050 avant J.-C., conservé au British Museum à Londres.",
    tip: "On ne le voit pas venir : 10 secondes par mot, ne te laisse pas surprendre." },
  { id: "seth", name: "La Bête de Seth", from: "Égypte", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["strict"], mode: "both",
    story: "Seth est le dieu du désert, des tempêtes et du désordre, et la bête qui le représente ne ressemble à aucun animal connu : un museau long et courbé, des oreilles hautes et carrées, une queue raide et fourchue. Jaloux de son frère Osiris, Seth l'enferma dans un coffre et le jeta dans le Nil, puis découpa son corps. Il affronta ensuite pendant quatre-vingts ans Horus, le fils d'Osiris, pour le trône d'Égypte. Pourtant, Seth n'est pas qu'un méchant : chaque nuit, c'est lui, le plus fort des dieux, qui se tient à la proue de la barque du soleil pour repousser le serpent Apophis.",
    fact: "Les savants ne savent toujours pas quel animal a inspiré la Bête de Seth : on a proposé l'oryctérope, le lévrier, le chacal ou même un animal disparu.",
    meaning: "Seth montre que les Égyptiens ne voyaient pas le monde en noir et blanc : la violence et le chaos sont dangereux, mais on en a aussi besoin pour combattre un chaos encore pire. Le désordre fait partie de l'équilibre du monde.",
    origin: "De l'Égypte ancienne, où Seth est vénéré depuis les tout premiers pharaons. Le roi Péribsen, il y a près de 4 700 ans, plaça même sa bête au-dessus de son nom.",
    tip: "Implacable : aucune faute de frappe n'est pardonnée par le dieu du chaos." },
  { id: "orochi", name: "Yamata no Orochi", from: "Japon", reg: "Asie", rar: "Légendaire", cond: "night", rules: ["colossus", "regen"], mode: "both",
    story: "Yamata no Orochi est un serpent-dragon à huit têtes et huit queues, si immense que son corps couvre huit vallées et huit collines. Des mousses, des cyprès et des cèdres poussent sur son dos, ses yeux sont rouges comme des cerises d'hiver et son ventre ruisselle de sang. Chaque année, il venait dévorer l'une des huit filles d'un vieux couple du pays d'Izumo. Il ne restait plus que la dernière, Kushinada, quand arriva Susanoo, le dieu des tempêtes, chassé du ciel. Il changea la jeune fille en peigne pour la cacher dans ses cheveux, puis fit préparer huit cuves d'un saké très fort. Orochi plongea une tête dans chaque cuve, but tout et s'endormit. Susanoo le découpa alors en morceaux, et dans l'une des queues, sa lame se brisa sur une épée merveilleuse.",
    fact: "Cette épée, Kusanagi, fait partie des trois trésors sacrés de l'empereur du Japon. Elle serait gardée au sanctuaire d'Atsuta, à Nagoya, mais personne n'a le droit de la voir.",
    meaning: "Orochi représente les forces sauvages de la nature, peut-être les crues des rivières d'Izumo qui ravageaient les rizières chaque année. En le tuant par la ruse plutôt que par la force, Susanoo montre que l'intelligence vient à bout des monstres les plus énormes.",
    origin: "Des plus anciens livres du Japon, le Kojiki (712) et le Nihon shoki (720), qui racontent les origines du pays et de la famille impériale.",
    tip: "Huit têtes et une santé de fer : il se régénère si tu traînes. Enchaîne les bonnes réponses." },
  { id: "nue", name: "Nue", from: "Japon", reg: "Asie", rar: "Rare", cond: "night", rules: ["strict"], mode: "both",
    story: "Le Nue est une chimère de la nuit, avec une tête de singe, un corps de tanuki, des pattes de tigre et un serpent à la place de la queue. Une année, l'empereur tomba gravement malade. Chaque nuit, vers deux heures, un nuage noir se posait sur le palais, et l'on entendait un cri lugubre. On appela le meilleur archer du pays, Minamoto no Yorimasa. Une nuit, il visa le cœur du nuage et tira : une créature tomba du ciel, et son serviteur l'acheva d'un coup de sabre. C'était le Nue. L'empereur guérit aussitôt, et le corps du monstre fut mis dans une barque et abandonné au fil de l'eau.",
    fact: "« Nue » était d'abord le nom d'un oiseau, la grive dorée, dont le chant nocturne et plaintif effrayait les Japonais. Aujourd'hui, on dit d'une personne ou d'une chose difficile à classer qu'elle est « comme un nue ».",
    meaning: "Le Nue est fait de morceaux d'animaux qui ne vont pas ensemble : il incarne ce qu'on ne comprend pas, la maladie mystérieuse qui frappe sans raison. L'archer qui l'abat montre que le courage et l'adresse peuvent chasser le mal.",
    origin: "Du Dit des Heike, un grand récit de guerre japonais du XIIIe siècle, qui raconte la chute du clan Taira.",
    tip: "Implacable : pas une seule faute de frappe, comme une flèche qui doit toucher le cœur." },
  { id: "omukade", name: "Ōmukade", from: "Japon", reg: "Asie", rar: "Rare", cond: "always", rules: ["hydra"], mode: "both",
    story: "L'Ōmukade est un mille-pattes géant qui vivait sur le mont Mikami, si long qu'il faisait sept fois et demie le tour de la montagne. Il dévorait les dragons du lac Biwa. Un jour, le roi-dragon du lac prit la forme d'un serpent et se coucha en travers d'un pont. Tout le monde avait peur de passer, sauf le guerrier Fujiwara no Hidesato, qui l'enjamba sans hésiter. Impressionné, le roi-dragon lui demanda de l'aider. Hidesato tira deux flèches sur le mille-pattes : elles rebondirent sur sa carapace. Pour la troisième, il mouilla la pointe de sa salive, qu'on disait mortelle pour les mille-pattes, et elle se planta dans la tête du monstre.",
    fact: "Le roi-dragon récompensa Hidesato avec un sac de riz qui ne se vidait jamais, d'où son surnom : Tawara Tōda, « Tōda au sac de riz ».",
    meaning: "Ce récit célèbre le courage et la ruse du héros, qui réussit là où la force seule échoue. Le mille-pattes, qui n'a peur de rien et n'avance jamais à reculons, était aussi admiré : certains samouraïs le portaient en emblème.",
    origin: "Du folklore japonais, raconté depuis le Moyen Âge autour du lac Biwa, près de Kyoto.",
    tip: "Comme ses pattes, les mots se multiplient à chaque erreur : vise juste." },
  { id: "gashadokuro", name: "Gashadokuro", from: "Japon", reg: "Asie", rar: "Nocturne", cond: "night", rules: ["colossus"], mode: "both",
    story: "Le Gashadokuro est un squelette géant, quinze fois plus grand qu'un homme. On dit qu'il se forme avec les ossements de tous ceux qui sont morts de faim ou sur les champs de bataille sans être enterrés. Leur colère se rassemble jusqu'à devenir ce colosse. La nuit, il erre dans la campagne. On l'entend avant de le voir : ses os s'entrechoquent avec un bruit de « gasha gasha ». S'il trouve un voyageur seul, il le saisit et lui arrache la tête. Personne ne peut le tuer, puisqu'il est déjà mort : il faut se cacher et attendre qu'il passe.",
    fact: "Son image vient d'une célèbre estampe d'Utagawa Kuniyoshi, vers 1844, où une sorcière fait surgir un squelette géant qui se penche par-dessus un rideau.",
    meaning: "Le Gashadokuro rappelle qu'il faut honorer et enterrer les morts : ceux qu'on oublie reviennent hanter les vivants. Il donne aussi une forme effrayante aux souvenirs des famines et des guerres.",
    origin: "C'est un yōkai récent : il apparaît dans des livres japonais sur les monstres au milieu du XXe siècle, inspiré par l'estampe de Kuniyoshi.",
    tip: "Un colosse d'os : 20 mots et 5 vies, tiens la distance." },
  { id: "umibozu", name: "Umibōzu", from: "Japon", reg: "Asie", rar: "Rare", cond: "always", rules: ["greedy"], mode: "both",
    story: "Umibōzu, « le moine de la mer », surgit la nuit quand la mer est parfaitement calme. Une immense tête noire et lisse sort de l'eau près d'un bateau, avec deux yeux pâles, puis des épaules gigantesques. Parfois, il ne dit rien et brise le navire. Parfois, il demande un tonneau ou une louche. Les marins savent qu'il ne faut pas lui donner une louche normale : il s'en servirait pour remplir le bateau d'eau et le couler. Il faut lui tendre une louche percée, ou un tonneau sans fond. Il s'épuise alors à écoper en vain, et l'équipage peut s'enfuir.",
    fact: "Certains pensent que les récits d'Umibōzu viennent de vagues scélérates, ces murs d'eau qui surgissent soudain d'une mer calme et peuvent couler un grand navire.",
    meaning: "Umibōzu est la peur de la mer elle-même : un danger immense qui sort de nulle part, même par beau temps. L'histoire de la louche percée apprend qu'on peut survivre à plus fort que soi par la ruse et le sang-froid.",
    origin: "Du folklore des pêcheurs japonais, très répandu à l'époque d'Edo (XVIIe-XIXe siècles).",
    tip: "Chaque erreur lui rend de la vie : ne lui tends pas la louche." },
  { id: "nekomata", name: "Nekomata", from: "Japon", reg: "Asie", rar: "Commun", cond: "night", rules: ["chrono"], mode: "both",
    story: "Au Japon, on disait qu'un chat qui vit très vieux finit par changer. Sa queue s'allonge, puis se fend en deux : il devient un nekomata. Il marche alors sur ses pattes arrière, parle comme un humain et se met à jouer des tours aux gens de la maison. On raconte qu'il peut faire danser les morts comme des marionnettes. Les nekomata les plus sauvages quittent les villages et vivent dans les montagnes, où ils attaquent les voyageurs qui s'attardent la nuit.",
    fact: "Le chat japonais à queue courte, le bobtail, était apprécié au Japon, et on raconte qu'une partie de son succès venait de la peur que les chats à longue queue ne deviennent un jour des nekomata.",
    meaning: "Le nekomata montre le double visage du chat : un compagnon tendre le jour, un mystérieux chasseur la nuit. Il exprimait aussi une vieille idée japonaise : tout ce qui vit très longtemps finit par acquérir des pouvoirs.",
    origin: "Du folklore japonais. Le moine Kenkō en parle déjà vers 1330 dans ses Heures oisives, et le nekomata devient très populaire à l'époque d'Edo.",
    tip: "Il a de la ressource : 10 secondes par mot, garde le rythme." },
  { id: "kamaitachi", name: "Kamaitachi", from: "Japon", reg: "Asie", rar: "Commun", cond: "always", rules: ["chrono"], mode: "both",
    story: "Dans les montagnes du Japon, il arrive qu'un voyageur se retrouve soudain avec une longue entaille à la jambe, sans avoir rien vu ni rien senti, et sans presque saigner. C'est l'œuvre du kamaitachi, la « belette-faucille ». Ces belettes voyagent dans les tourbillons de vent, avec des lames à la place des pattes. Elles vont souvent par trois : la première fait tomber le voyageur, la deuxième le coupe, et la troisième pose un remède sur la plaie pour qu'elle ne fasse pas mal. Elles disparaissent avant même qu'on ait compris ce qui s'est passé.",
    fact: "On a longtemps expliqué ces coupures par un « vide d'air » créé par le vent. En réalité, elles viendraient surtout de la peau qui se fend sous l'effet du froid et du vent sec.",
    meaning: "Le kamaitachi donnait une explication à un phénomène réel et mystérieux : les coupures nettes et sans douleur qui apparaissaient en plein hiver. Le trio de belettes qui blesse puis soigne montre aussi que les yōkai ne sont pas toujours purement méchants.",
    origin: "Du folklore des régions froides et montagneuses du Japon. Le peintre Toriyama Sekien l'a dessiné en 1776 dans son célèbre livre de yōkai.",
    tip: "Rapide comme le vent : 10 secondes par mot, ne réfléchis pas trop." },
  { id: "ushioni", name: "Ushi-oni", from: "Japon", reg: "Asie", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "L'Ushi-oni, le « démon-taureau », rôde sur les plages et au bord des rivières de l'ouest du Japon. Il a la tête cornue d'un taureau et le corps d'une araignée géante, ou parfois celui d'un démon. Son souffle est empoisonné, et il dévore ceux qui s'approchent trop de l'eau. On dit qu'il travaille parfois avec la Nure-onna, une femme-serpent qui tend un bébé aux passants : celui qui le prend ne peut plus le lâcher, car l'enfant devient lourd comme une pierre, et l'Ushi-oni n'a plus qu'à surgir.",
    fact: "À Uwajima, sur l'île de Shikoku, une fête de l'Ushi-oni a lieu chaque été : des chars géants en forme de démon-taureau, longs de plusieurs mètres, défilent dans les rues pour chasser le mal.",
    meaning: "L'Ushi-oni incarne les dangers du bord de l'eau, où l'on peut se noyer en un instant. Dans certaines régions, il a changé de camp : le monstre qui faisait peur est devenu un protecteur qui chasse les mauvais esprits.",
    origin: "Du folklore de l'ouest du Japon, surtout de l'île de Shikoku et de la région de Shimane, connu depuis l'époque d'Edo.",
    tip: "Un colosse : 20 mots et 5 vies. Ne lâche rien." },
  { id: "kasaobake", name: "Kasa-obake", from: "Japon", reg: "Asie", rar: "Commun", cond: "always", rules: ["classic"], mode: "w",
    story: "Au Japon, on raconte qu'un objet qui atteint cent ans peut recevoir une âme et devenir un tsukumogami. Le plus célèbre d'entre eux est le Kasa-obake, la vieille ombrelle en papier oubliée au fond d'un placard. Un jour, elle se réveille : un gros œil s'ouvre au milieu de la toile, une longue langue sort, et le manche se change en une jambe unique. Elle sautille alors dans les rues les soirs de pluie, pour surprendre et effrayer les passants. Elle est rarement dangereuse, mais elle n'aime pas qu'on l'ait jetée.",
    fact: "Le Kasa-obake n'apparaît presque dans aucune histoire ancienne : il est surtout connu par les images et les jeux de cartes de yōkai, très populaires chez les enfants japonais.",
    meaning: "Les tsukumogami rappelaient qu'il faut respecter les objets et ne pas les jeter à la légère. Un objet maltraité ou abandonné pouvait se venger. C'est une façon amusante d'apprendre à prendre soin de ses affaires.",
    origin: "Du folklore japonais de l'époque d'Edo (XVIIe-XIXe siècles), où il apparaît surtout dans les estampes et les illustrations.",
    tip: "Il ne se chasse qu'à vue : garde l'œil ouvert, lui aussi te regarde." },
  { id: "baku", name: "Baku", from: "Japon", reg: "Asie", rar: "Commun", cond: "night", rules: ["classic"], mode: "both",
    story: "Le Baku est une chimère étrange, avec une trompe et des défenses d'éléphant, un corps d'ours, des pattes de tigre et une queue de bœuf. Il se nourrit des cauchemars. Au Japon, quand un enfant se réveille d'un mauvais rêve, il peut appeler trois fois : « Baku, mange-le ! » La créature vient alors avaler le cauchemar pour qu'il ne revienne pas. Mais il ne faut pas l'appeler trop souvent : on dit qu'un Baku encore affamé pourrait aussi dévorer les beaux rêves et les espoirs.",
    fact: "En japonais, le tapir s'appelle aussi « baku » : à cause de sa trompe, on lui a donné le nom de la créature.",
    meaning: "Le Baku est un gardien du sommeil : il transforme la peur des cauchemars en quelque chose qu'on peut chasser. On brodait son image sur les oreillers et on la plaçait près des lits pour dormir en paix.",
    origin: "Il vient de Chine, où on l'appelle mo, puis il est arrivé au Japon au Moyen Âge, où il est devenu le mangeur de rêves.",
    tip: "Un combat classique : tu n'as rien à craindre de lui, sauf l'inattention." },
  { id: "leviathan", name: "Léviathan", from: "Proche-Orient", reg: "Afrique et Moyen-Orient", rar: "Légendaire", cond: "always", rules: ["colossus", "regen"], mode: "both",
    story: "Le Léviathan est le monstre marin le plus redoutable de la Bible, un immense serpent-dragon des profondeurs. Le livre de Job le décrit ainsi : ses écailles sont serrées comme des boucliers, aucune épée ne peut le percer, des flammes jaillissent de sa gueule et de la fumée de ses narines, et quand il nage, il fait bouillonner la mer comme une marmite. Aucun homme ne peut le capturer : seul Dieu, qui l'a créé, peut le vaincre. Une vieille tradition raconte qu'à la fin des temps, il sera tué et que sa chair servira au grand festin des justes.",
    fact: "En hébreu moderne, « livyatan » est tout simplement le mot qui désigne la baleine.",
    meaning: "Le Léviathan incarne la mer sauvage et le chaos que l'homme ne peut pas dompter. Il montre la petitesse des humains face aux forces de la nature. En 1651, le philosophe Thomas Hobbes a donné son nom à l'État tout-puissant, un géant fait de tous les citoyens.",
    origin: "De la Bible hébraïque (livres de Job, des Psaumes et d'Isaïe). Il vient d'un monstre plus ancien, Lotan, cité sur des tablettes de la ville d'Ougarit, en Syrie, vers 1300 avant J.-C.",
    tip: "Un colosse qui se régénère : frappe vite et sans t'arrêter." },
  { id: "scylla", name: "Scylla", from: "Grèce", reg: "Europe", rar: "Rare", cond: "always", rules: ["hydra"], mode: "both",
    story: "Scylla était autrefois une belle nymphe. Le dieu marin Glaucos tomba amoureux d'elle, mais la magicienne Circé, jalouse, versa un poison dans l'eau où Scylla se baignait. Le bas de son corps se changea en une meute de chiens monstrueux qui aboient sans fin. Désespérée, elle se cacha dans une grotte du détroit qui sépare l'Italie de la Sicile. De là, elle lance ses six têtes au bout de longs cous pour saisir les marins sur les navires qui passent. Quand Ulysse franchit le détroit, il perdit ainsi six de ses compagnons, un par tête.",
    fact: "Sur la côte italienne, face à la Sicile, un village porte encore son nom : Scilla, construit au pied du rocher où l'on situait sa grotte.",
    meaning: "Scylla montre qu'on ne peut pas toujours éviter de perdre quelque chose : Ulysse choisit de passer près d'elle en sacrifiant six hommes, plutôt que de risquer de perdre tout le navire face à Charybde. C'est l'image d'un choix difficile entre deux dangers.",
    origin: "De la mythologie grecque. Elle apparaît dans l'Odyssée d'Homère, vers le VIIIe siècle avant J.-C. ; l'histoire de sa transformation est racontée par le poète latin Ovide.",
    tip: "Chaque erreur ajoute une tête au combat : reste précis." },
  { id: "charybde", name: "Charybde", from: "Grèce", reg: "Europe", rar: "Rare", cond: "always", rules: ["greedy"], mode: "both",
    story: "Charybde était la fille de Poséidon, le dieu de la mer. Elle était si vorace que Zeus, furieux, la foudroya et la jeta au fond de la mer. Depuis, elle n'est plus qu'une gueule géante cachée sous un rocher, face à la grotte de Scylla. Trois fois par jour, elle avale d'un coup toute l'eau du détroit, avec les navires qui s'y trouvent, puis la recrache dans un tourbillon terrible. Ulysse lui échappa de justesse : quand son radeau fut aspiré, il s'agrippa à un figuier qui poussait sur le rocher et attendit qu'elle recrache les débris.",
    fact: "L'expression « tomber de Charybde en Scylla » veut dire échapper à un danger pour tomber dans un autre encore pire.",
    meaning: "Charybde est la mer qui engloutit tout. Les marins grecs connaissaient les courants violents et les tourbillons du détroit de Messine : Charybde leur donnait un visage. Elle rappelle qu'il faut parfois accepter un risque pour en éviter un plus grand.",
    origin: "De la mythologie grecque, dans l'Odyssée d'Homère, vers le VIIIe siècle avant J.-C. Les tourbillons du détroit de Messine, entre l'Italie et la Sicile, sont bien réels.",
    tip: "Vorace : chaque erreur lui rend de la vie. Ne la nourris pas." },
  { id: "cetus", name: "Cétus", from: "Grèce", reg: "Europe", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "Cétus est le monstre marin que Poséidon envoya ravager le royaume d'Éthiopie. La reine Cassiopée s'était vantée d'être plus belle que les nymphes de la mer, et le dieu voulait la punir. Pour calmer sa colère, un oracle ordonna de livrer au monstre la princesse Andromède. On l'enchaîna donc à un rocher, face à la mer. Cétus surgissait des flots quand le héros Persée, qui revenait de tuer Méduse, passa dans le ciel avec ses sandales ailées. Il plongea sur le monstre et le tua, puis épousa Andromède.",
    fact: "Le mot « cétacé », qui désigne les baleines et les dauphins, vient du grec kêtos, le nom de ce monstre. Il a aussi sa constellation : la Baleine.",
    meaning: "Cétus punit l'orgueil de la reine, mais c'est la princesse innocente qui doit payer : une injustice que seul le courage d'un héros peut réparer. Il représente aussi la mer menaçante qui pouvait détruire les côtes et les villes.",
    origin: "De la mythologie grecque, racontée notamment par le poète latin Ovide dans ses Métamorphoses, au Ier siècle.",
    tip: "Un colosse des mers : 20 mots et 5 vies, tiens bon." },
  { id: "aspidochelone", name: "Aspidochélone", from: "Bestiaires médiévaux", reg: "Europe", rar: "Rare", cond: "day", rules: ["colossus"], mode: "both",
    story: "L'aspidochélone est une tortue de mer, ou une baleine selon les récits, si gigantesque qu'elle dort à la surface pendant des années. Le sable, les rochers, puis l'herbe et les arbres recouvrent son dos, et elle ressemble à une île. Des marins l'aperçoivent, y jettent l'ancre et descendent à terre. Mais quand ils allument un feu pour faire cuire leur repas, la chaleur réveille la créature. Elle plonge d'un coup au fond de l'océan et entraîne avec elle le navire et tout l'équipage. Quand elle a faim, elle ouvre la gueule et souffle une odeur si douce que les poissons viennent s'y jeter.",
    fact: "Dans la légende de saint Brendan, un moine irlandais du VIe siècle, l'équipage célèbre Pâques sur une « île » qui se révèle être une baleine géante. Sinbad le marin vit la même aventure dans les Mille et Une Nuits.",
    meaning: "Au Moyen Âge, l'aspidochélone servait de leçon : elle représentait le diable, qui paraît sûr et accueillant pour mieux entraîner les imprudents. Elle rappelle de se méfier des apparences.",
    origin: "Du Physiologus, un livre grec sur les animaux écrit entre le IIe et le IVe siècle, puis des bestiaires du Moyen Âge, qui l'ont copiée pendant mille ans.",
    tip: "Un colosse lent mais endurant : 20 mots et 5 vies, ne t'endors pas sur son dos." },
  { id: "lusca", name: "Lusca", from: "Bahamas", reg: "Amériques", rar: "Commun", cond: "always", rules: ["strict"], mode: "both",
    story: "Aux Bahamas, au large de l'île d'Andros, la mer est percée de « trous bleus » : des puits sous-marins d'un bleu profond, qui plongent à des dizaines de mètres. C'est là que vit la Lusca, moitié requin, moitié pieuvre. Sa tête de requin attrape les nageurs, et ses longs tentacules les entraînent au fond de son trou. Quand l'eau se met à tourbillonner à la surface d'un trou bleu, les pêcheurs disent que la Lusca respire : elle aspire l'eau, puis la recrache. Personne ne s'approche alors.",
    fact: "Les trous bleus « respirent » vraiment : avec les marées, l'eau y entre puis en ressort, ce qui crée des tourbillons et des courants très dangereux pour les plongeurs.",
    meaning: "La Lusca donne un visage à un vrai danger : les courants invisibles des trous bleus, qui ont noyé de nombreux nageurs et plongeurs. Comme beaucoup de monstres marins, elle apprend à respecter la mer.",
    origin: "Du folklore des Bahamas, surtout de l'île d'Andros, transmis par les pêcheurs.",
    tip: "Implacable : aucune faute de frappe, sinon ses tentacules t'entraînent au fond." },
  { id: "makara", name: "Makara", from: "Inde", reg: "Asie", rar: "Commun", cond: "always", rules: ["classic"], mode: "both",
    story: "Le Makara est le gardien des eaux de l'Inde, une créature à tête de crocodile ou d'éléphant, avec une trompe recourbée, et un corps de poisson qui finit en une queue de paon. C'est la monture de la déesse Gangā, le fleuve sacré, et de Varuna, le dieu des océans. On le sculpte à l'entrée des temples, sur les arches des portes : il crache des guirlandes de fleurs ou des flots d'eau pour protéger ceux qui entrent. Il garde aussi le seuil entre le monde des hommes et celui des dieux.",
    fact: "En Inde, le signe astrologique du Capricorne s'appelle Makara, et la grande fête de Makar Sankranti, en janvier, célèbre l'entrée du soleil dans son signe.",
    meaning: "Le Makara mêle des animaux de la terre et de l'eau : il représente le passage d'un monde à l'autre et la force fertile des fleuves. C'est un protecteur, pas un monstre à abattre.",
    origin: "De l'Inde ancienne, dans les traditions hindoues et bouddhistes. On le retrouve sculpté dans toute l'Asie du Sud et du Sud-Est, jusqu'au Cambodge et en Indonésie.",
    tip: "Un combat classique : le gardien laisse passer ceux qui restent attentifs." },
  { id: "hippocampe", name: "Hippocampe de Poséidon", from: "Grèce", reg: "Europe", rar: "Commun", cond: "day", rules: ["chrono"], mode: "both",
    story: "Les hippocampes sont les chevaux de la mer, avec l'avant d'un cheval et l'arrière d'un poisson. Ils tirent le char doré de Poséidon, le dieu des océans. Dans l'Iliade d'Homère, quand Poséidon part à la guerre, il attelle ses chevaux aux sabots de bronze et à la crinière d'or, et son char file sur les vagues si vite que l'essieu ne se mouille même pas. Les créatures de la mer sortent de leurs cachettes pour saluer leur roi. Les hippocampes servaient aussi de montures aux nymphes et aux dieux marins.",
    fact: "Le petit poisson appelé hippocampe porte leur nom, tout comme une partie du cerveau qui sert à la mémoire, à cause de sa forme qui rappelle celle d'un hippocampe.",
    meaning: "Le cheval était la fierté des Grecs, et la mer leur grand domaine : l'hippocampe unit les deux. Il exprime la puissance des vagues, qui galopent comme des chevaux sauvages.",
    origin: "De la mythologie grecque, puis romaine. On le voit sur des mosaïques, des vases et des fontaines depuis l'Antiquité, comme la fontaine de Trevi à Rome.",
    tip: "Rapide comme les vagues : 10 secondes par mot." },
  { id: "bakekujira", name: "Bake-kujira", from: "Japon", reg: "Asie", rar: "Nocturne", cond: "night", rules: ["chrono"], mode: "both",
    story: "Par une nuit de pluie, au large de la région d'Izumo, des pêcheurs aperçurent une forme blanche qui nageait près de la côte. Croyant voir une baleine, ils prirent leurs harpons et ramèrent vers elle. En s'approchant, ils virent qu'il s'agissait d'un squelette de baleine, sans chair ni peau, qui nageait comme une baleine vivante. Leurs harpons passaient à travers les os sans rien toucher. Des oiseaux et des poissons étranges tournaient autour d'elle. Puis la baleine fantôme disparut vers le large, et l'on dit qu'elle apporta la maladie et le malheur au village.",
    fact: "Au Japon, les villages de chasseurs de baleines élevaient des tombes et des stèles pour honorer les baleines tuées, et on y priait pour leurs âmes.",
    meaning: "La Bake-kujira serait l'esprit d'une baleine tuée qui revient se venger. Elle exprime le malaise de ceux qui vivaient de la chasse : prendre une vie aussi immense méritait le respect, sous peine de malheur.",
    origin: "Du folklore de la région de Shimane, dans l'ouest du Japon. Elle a été rendue célèbre au XIXe siècle par des livres et des estampes de yōkai.",
    tip: "Elle disparaît vite dans la nuit : 10 secondes par mot." },
  { id: "sirene", name: "Sirène des abysses", from: "Légendes de marins", reg: "Monde entier", rar: "Rare", cond: "night", rules: ["trick"], mode: "e",
    story: "Les marins de tous les pays racontent la même histoire : par une nuit calme, un chant d'une beauté impossible monte de la mer. Ceux qui l'entendent oublient tout, leur route, leur famille, leur propre nom. Ils dirigent le navire vers la voix ou se jettent à l'eau pour la rejoindre. Mais la chanteuse n'est pas la belle jeune femme qu'ils imaginent : c'est une créature des profondeurs, aux dents d'aiguille et aux yeux pâles, qui les attend dans le noir. Ulysse, pour l'entendre sans mourir, se fit attacher au mât de son navire, tandis que ses marins s'étaient bouché les oreilles avec de la cire.",
    fact: "En 1493, Christophe Colomb nota dans son journal avoir vu trois sirènes près de Haïti, « pas aussi belles qu'on les peint » : c'étaient sans doute des lamantins.",
    meaning: "La sirène incarne l'attirance du danger : ce qui est beau peut être mortel. Chez les Grecs, les sirènes étaient des femmes-oiseaux ; ce n'est qu'au Moyen Âge qu'elles reçoivent une queue de poisson. Elles rappellent de garder la tête froide face à ce qui séduit.",
    origin: "De la mythologie grecque (l'Odyssée d'Homère, vers le VIIIe siècle avant J.-C.), puis des légendes de marins du monde entier.",
    tip: "Elle ne se chasse qu'à l'ouïe, et la langue change à chaque mot : ne te laisse pas envoûter." },
  { id: "graoully", name: "Graoully", from: "Metz, France", reg: "Europe", rar: "Légendaire", cond: "always", rules: ["colossus", "rush"], mode: "both",
    story: "Le Graoully est le dragon de Metz. Il vivait avec une armée de serpents dans les ruines de l'amphithéâtre romain de la ville, et son haleine empoisonnait l'air : les habitants tombaient malades ou fuyaient la ville. Saint Clément, le premier évêque de Metz, décida de l'affronter. Il descendit seul dans l'amphithéâtre, fit le signe de croix et passa son étole, une longue écharpe de prêtre, autour du cou du dragon. La bête devint docile comme un chien. Clément la conduisit à travers la ville, devant le peuple stupéfait, jusqu'à la rivière Seille, et lui ordonna de disparaître à jamais.",
    fact: "Un Graoully est suspendu dans la crypte de la cathédrale de Metz, et le dragon est devenu l'un des emblèmes de la ville.",
    meaning: "Le Graoully représente le paganisme et les dangers du passé, chassés par le christianisme qui s'installe dans la ville. On le promenait autrefois dans les rues lors de processions. Il est devenu un symbole de fierté pour les Messins.",
    origin: "Du folklore de Metz, en Lorraine. La légende est racontée au Moyen Âge à propos de saint Clément, évêque de la ville vers le IIIe siècle.",
    tip: "Un colosse pressé : tue-le avant la fin du temps." },
  { id: "melusine", name: "Mélusine", from: "Poitou, France", reg: "Europe", rar: "Rare", cond: "always", rules: ["trick"], mode: "both",
    story: "Un soir, près d'une fontaine de la forêt, le chevalier Raymondin rencontra une jeune femme d'une grande beauté : Mélusine. Elle accepta de l'épouser à une condition : qu'il ne cherche jamais à la voir le samedi. Grâce à elle, Raymondin devint riche et puissant, et Mélusine fit construire en une nuit le château de Lusignan et bien d'autres forteresses. Mais un samedi, Raymondin, rongé par le doute, perça un trou dans la porte de sa chambre. Il la vit dans son bain : sa taille se terminait par une grande queue de serpent. Le secret était brisé. Mélusine se changea en dragon ailé, poussa un cri terrible et s'envola par la fenêtre pour ne jamais revenir.",
    fact: "On disait qu'elle revenait crier autour du château de Lusignan chaque fois qu'un seigneur de la famille allait mourir. On dit encore « pousser des cris de Mélusine » pour des cris perçants.",
    meaning: "Mélusine parle de confiance : la promesse brisée détruit le bonheur du couple. Elle montre aussi qu'une créature surnaturelle peut être bienfaisante, bâtisseuse et mère, tant qu'on respecte son secret. De grandes familles nobles se disaient ses descendantes.",
    origin: "Du Poitou. Son histoire est écrite en 1393 par Jean d'Arras, à la demande du duc de Berry, puis reprise dans toute l'Europe.",
    tip: "Elle change de forme et la langue change avec elle : reste attentif à chaque mot." },
  { id: "ankou", name: "L'Ankou", from: "Bretagne, France", reg: "Europe", rar: "Nocturne", cond: "night", rules: ["chrono"], mode: "both",
    story: "En Bretagne, l'Ankou est l'ouvrier de la mort. Ce n'est pas la mort elle-même : c'est son serviteur, chargé de ramasser les âmes. Chaque année, le dernier mort d'une paroisse devient l'Ankou de l'année suivante. On le décrit comme un homme très grand et très maigre, avec un grand chapeau qui cache son visage, ou comme un squelette. Il tient une faux dont la lame est montée à l'envers, tournée vers l'extérieur. La nuit, il parcourt les chemins sur une charrette grinçante, tirée par un cheval maigre. Celui qui entend le grincement de ses roues sait que quelqu'un va bientôt mourir.",
    fact: "Dans l'ossuaire de La Roche-Maurice, dans le Finistère, une statue de l'Ankou porte cette inscription : « Je vous tue tous ».",
    meaning: "L'Ankou ne punit personne : il rappelle simplement que tout le monde mourra un jour, riche ou pauvre. Ce rappel invitait à bien vivre et à se tenir prêt. Les Bretons le traitaient avec un mélange de crainte et de familiarité.",
    origin: "Du folklore breton, très ancien. L'écrivain Anatole Le Braz a recueilli ses histoires en 1893 dans La Légende de la mort.",
    tip: "Il n'attend pas : 10 secondes par mot." },
  { id: "carcolh", name: "Lou Carcolh", from: "Landes, France", reg: "Europe", rar: "Rare", cond: "always", rules: ["hydra"], mode: "both",
    story: "Sous la colline du village d'Hastingues, dans les Landes, s'étendent des grottes où vit Lou Carcolh. C'est un escargot géant, avec une immense coquille et un long corps visqueux de serpent. De sa tête partent de longs tentacules couverts de poils, si longs qu'ils peuvent atteindre les chemins à plusieurs kilomètres de son repaire. Il laisse derrière lui une trace de bave luisante. Ceux qui s'approchent trop sont attrapés par un tentacule, ramenés au fond de la grotte et engloutis.",
    fact: "Son nom vient du gascon, la langue de la région, où « carcolh » ou « cagarol » veut dire escargot.",
    meaning: "Lou Carcolh donnait une raison de ne pas s'aventurer dans les grottes et les souterrains, où l'on pouvait se perdre. C'est aussi un exemple de monstre très local, connu d'un seul village, comme il en existait des centaines dans les campagnes.",
    origin: "Du folklore des Landes, en Gascogne, autour du village d'Hastingues.",
    tip: "Ses tentacules se multiplient à chaque erreur : reste précis." },
  { id: "coulobre", name: "Le Coulobre", from: "Vaucluse, France", reg: "Europe", rar: "Rare", cond: "day", rules: ["greedy"], mode: "both",
    story: "Le Coulobre était un serpent ailé qui vivait dans le gouffre de la Fontaine-de-Vaucluse, d'où sort la source de la Sorgue. Il terrorisait la région : il dévorait les troupeaux, les voyageurs et même les enfants. Au VIe siècle, saint Véran, évêque de Cavaillon, vint l'affronter. Il fit le signe de croix, et le monstre, vaincu, s'envola au-dessus des collines. Une tradition raconte qu'il alla mourir dans les Alpes, près du village qui porte aujourd'hui le nom de Saint-Véran.",
    fact: "La Fontaine-de-Vaucluse est la source la plus profonde de France : en 1985, un robot est descendu jusqu'à 308 mètres sans en toucher le fond.",
    meaning: "Le Coulobre donne un visage au gouffre mystérieux de la source, dont on ne connaissait pas le fond. Comme le Graoully ou la Tarasque, il raconte comment les saints auraient chassé les dangers et les vieilles croyances de la Provence.",
    origin: "Du folklore provençal, autour de la Fontaine-de-Vaucluse et de la légende de saint Véran, évêque de Cavaillon au VIe siècle.",
    tip: "Vorace : chaque erreur lui rend de la vie." },
  { id: "korrigan", name: "Korrigan", from: "Bretagne, France", reg: "Europe", rar: "Commun", cond: "night", rules: ["classic"], mode: "both",
    story: "Les korrigans sont de petits êtres de Bretagne, pas plus hauts qu'un genou, ridés et malicieux. La nuit, ils dansent en rond autour des menhirs et des dolmens en chantant toujours la même chanson : « Lundi, mardi, mercredi ». Un soir, un pauvre bossu se joignit à leur ronde et ajouta poliment : « Jeudi, vendredi ». Ravis, les korrigans lui retirèrent sa bosse. Un voisin bossu et jaloux voulut en faire autant : il se jeta dans la ronde en criant « Et samedi, et dimanche ! » sans respecter la chanson. Furieux, les korrigans lui collèrent la bosse du premier sur le dos : il repartit avec deux bosses.",
    fact: "La même histoire du bossu existe en Irlande avec les fées, et au Japon avec des démons : c'est l'un des contes les plus répandus au monde.",
    meaning: "Les korrigans récompensent la politesse et punissent l'envie et la grossièreté. Ils gardent aussi les mystérieux mégalithes de Bretagne, dont on ignorait qui les avait dressés.",
    origin: "Du folklore breton, recueilli au XIXe siècle par les collecteurs de contes bretons.",
    tip: "Un combat classique : reste poli avec les mots et tout ira bien." },
  { id: "chevalmallet", name: "Cheval Mallet", from: "Vendée et Poitou, France", reg: "Europe", rar: "Commun", cond: "night", rules: ["chrono"], mode: "both",
    story: "Le Cheval Mallet apparaît la nuit aux voyageurs fatigués, sur les chemins de Vendée et du Poitou. C'est un magnifique cheval, souvent blanc ou gris, déjà sellé et bridé, qui attend au bord de la route comme s'il était là pour eux. Celui qui cède à la tentation et monte sur son dos ne peut plus en descendre. Le cheval part alors au galop à travers la nuit, sans jamais s'arrêter, et son cavalier disparaît à jamais. Certains disent qu'il le jette dans un ravin ou dans un marais, d'autres qu'il l'emporte en enfer.",
    fact: "Le Cheval Mallet a des cousins dans toute l'Europe : en Écosse, le kelpie se présente lui aussi comme un beau cheval qui emporte ceux qui le montent.",
    meaning: "Le Cheval Mallet met en garde contre la facilité : ce qui est offert trop simplement cache souvent un piège. Il conseillait aussi de rentrer chez soi avant la nuit plutôt que de traîner sur les routes.",
    origin: "Du folklore de l'ouest de la France, surtout de Vendée, du Poitou et des Charentes.",
    tip: "Il galope sans s'arrêter : 10 secondes par mot." },
  { id: "bugulnoz", name: "Bugul Noz", from: "Bretagne, France", reg: "Europe", rar: "Nocturne", cond: "night", rules: ["strict"], mode: "e",
    story: "Quand la nuit tombe sur la Bretagne, le Bugul Noz sort des bois. C'est un géant d'ombre, enveloppé d'un grand manteau et coiffé d'un chapeau à large bord, dont on ne voit jamais le visage. Il pousse un long cri qui résonne dans la campagne. Ce cri est un avertissement : il est temps de rentrer. Ceux qui restent dehors après son passage risquent de le croiser, et personne ne sait vraiment ce qu'il fait d'eux. On dit qu'il garde la nuit et les âmes qui y errent, comme un berger garde son troupeau.",
    fact: "Son nom est souvent traduit par « berger de la nuit » : il rassemble ceux qui traînent dehors comme un berger ses moutons.",
    meaning: "Le Bugul Noz n'est pas forcément méchant : il veille à ce que chacun soit chez soi la nuit, quand les chemins devenaient dangereux. C'était une façon de faire rentrer les enfants et les retardataires avant le noir.",
    origin: "Du folklore breton, raconté dans les veillées des campagnes.",
    tip: "Il ne se chasse qu'à l'ouïe et ne tolère aucune faute : écoute bien son cri." },
  { id: "dahu", name: "Dahu", from: "Alpes et Jura, France", reg: "Europe", rar: "Commun", cond: "day", rules: ["classic"], mode: "both",
    story: "Le dahu est un animal des montagnes, proche du chamois, qui a une particularité étonnante : ses pattes sont plus courtes d'un côté que de l'autre. Il peut ainsi marcher très droit sur les pentes raides, mais seulement dans un sens. Pour l'attraper, il faut se placer au-dessus de lui et siffler : le dahu se retourne pour voir d'où vient le bruit, perd l'équilibre à cause de ses pattes mal ajustées et roule jusqu'en bas, où un complice l'attend avec un sac. On envoyait ainsi des débutants passer la nuit dans le froid, un sac ouvert à la main, à attendre un dahu qui ne viendrait jamais.",
    fact: "La chasse au dahu est une farce traditionnelle : on fait croire à un naïf que l'animal existe, puis on le laisse seul à attendre. Les « dahutiers » s'en amusaient dans toutes les montagnes de France et de Suisse.",
    meaning: "Le dahu n'a jamais existé, et c'est tout l'intérêt : c'est un rite pour accueillir les nouveaux venus et se moquer gentiment de leur crédulité. Il rappelle de garder un esprit critique.",
    origin: "Du folklore des Alpes, du Jura et des Vosges, où la farce est racontée depuis au moins le XIXe siècle.",
    tip: "Un combat classique : ne te laisse pas prendre à la farce." },
  { id: "dragonrouge", name: "Le Dragon rouge", from: "Pays de Galles", reg: "Europe", rar: "Légendaire", cond: "always", rules: ["colossus", "regen"], mode: "both",
    story: "Le roi Vortigern voulait bâtir une forteresse sur la colline de Dinas Emrys, au pays de Galles. Mais chaque nuit, les murs construits dans la journée s'effondraient. Ses conseillers lui dirent de sacrifier un enfant sans père et de répandre son sang sur les fondations. On trouva le jeune Merlin. L'enfant se moqua des conseillers et révéla la vérité : sous la colline se cachait un lac, et dans ce lac dormaient deux dragons, un rouge et un blanc. On creusa, et les deux dragons s'éveillèrent pour se livrer un combat furieux. Le blanc eut d'abord le dessus, puis le rouge le chassa. Merlin expliqua : le dragon rouge, c'est le peuple breton, et le blanc, les envahisseurs saxons. Les Bretons finiraient par triompher.",
    fact: "Le Dragon rouge, Y Ddraig Goch, est sur le drapeau officiel du pays de Galles depuis 1959.",
    meaning: "Le Dragon rouge est le symbole d'un peuple qui résiste aux envahisseurs. Sa victoire annonçait aux Bretons, chassés de leurs terres par les Saxons, qu'ils retrouveraient un jour leur grandeur, avec le roi Arthur. Il est resté l'emblème de la fierté galloise.",
    origin: "De l'Histoire des Bretons, un texte gallois écrit vers 830, puis de l'Histoire des rois de Bretagne de Geoffroy de Monmouth, vers 1136, qui fait de l'enfant le célèbre Merlin.",
    tip: "Un colosse qui se régénère : frappe sans relâche." },
  { id: "dragonblanc", name: "Le Dragon blanc", from: "Grande-Bretagne", reg: "Europe", rar: "Rare", cond: "night", rules: ["colossus"], mode: "both",
    story: "Le Dragon blanc est l'éternel rival du Dragon rouge. Une vieille légende galloise raconte qu'au temps du roi Lludd, chaque nuit de mai, un cri terrible traversait l'île de Bretagne : il rendait les terres stériles et glaçait le cœur des gens. C'était le combat du dragon des Bretons contre un dragon étranger. Sur les conseils de son frère, Lludd fit creuser un trou au centre exact de l'île, le remplit d'hydromel et le couvrit d'un drap de soie. Les deux dragons s'y battirent jusqu'à tomber, épuisés, dans la fosse, burent l'hydromel et s'endormirent. Lludd les enferma dans un coffre de pierre sous la colline de Dinas Emrys, où ils dormirent jusqu'au temps de Merlin.",
    fact: "Sur la colline de Dinas Emrys, des archéologues ont réellement trouvé dans les années 1950 un bassin et les restes d'une forteresse du Ve siècle, l'époque de Vortigern.",
    meaning: "Le Dragon blanc représente les Saxons, les envahisseurs venus de Germanie qui ont pris une grande partie de l'île aux Bretons. Il est le visage de la menace venue d'ailleurs, que les Gallois espéraient voir repoussée un jour.",
    origin: "Du conte gallois de Lludd et Llefelys, écrit au Moyen Âge, et de l'Histoire des Bretons, vers 830.",
    tip: "Un colosse glacé : 20 mots et 5 vies, garde ton sang-froid." },
  { id: "glatissante", name: "La Bête glatissante", from: "Légende arthurienne", reg: "Europe", rar: "Rare", cond: "always", rules: ["rush"], mode: "e",
    story: "La Bête glatissante est la créature la plus étrange de la légende du roi Arthur : une tête et un cou de serpent, un corps de léopard, l'arrière d'un lion et des pattes de cerf. De son ventre sort un bruit incroyable, comme si trente couples de chiens de chasse y aboyaient en même temps. Un jour, le jeune Arthur, épuisé, la vit venir boire à une source. Le roi Pellinore arriva juste après : il la poursuivait depuis des années, et c'était sa quête. Après lui, le chevalier Palamède reprit la chasse, sans jamais l'attraper. Personne ne l'a jamais vraiment capturée.",
    fact: "« Glatir » est un vieux mot français qui veut dire aboyer, japper : la Bête glatissante, c'est la bête qui aboie.",
    meaning: "La Bête glatissante est le symbole de la quête impossible, celle qu'on poursuit toute sa vie sans jamais l'atteindre. Elle montre aussi que dans les romans de chevalerie, l'aventure compte souvent plus que le but.",
    origin: "Des romans de la Table ronde écrits en France au XIIIe siècle, puis de La Mort d'Arthur de Thomas Malory, en Angleterre, en 1485.",
    tip: "Elle ne se chasse qu'à l'ouïe, et elle file : tue-la avant la fin du temps." },
  { id: "chevaliervert", name: "Le Chevalier vert", from: "Angleterre", reg: "Europe", rar: "Rare", cond: "always", rules: ["regen"], mode: "both",
    story: "Un jour de Noël, à la cour du roi Arthur, un géant entra à cheval dans la grande salle de Camelot. Il était vert de la tête aux pieds, sa peau, ses cheveux, ses vêtements et même son cheval. Il proposa un jeu : n'importe quel chevalier pouvait lui donner un coup de hache, à condition d'en recevoir un à son tour dans un an et un jour. Le jeune Gauvain accepta et lui trancha la tête d'un seul coup. Mais le Chevalier vert ramassa sa tête, qui se mit à parler, et donna rendez-vous à Gauvain. Un an plus tard, Gauvain tint parole et tendit le cou. Le chevalier leva sa hache trois fois et ne lui fit qu'une petite entaille, pour punir une seule faiblesse : Gauvain avait gardé en secret une ceinture qui devait le protéger.",
    fact: "Le poème n'est connu que par un seul manuscrit, qui a échappé de justesse à l'incendie d'une grande bibliothèque de Londres en 1731.",
    meaning: "Le Chevalier vert met à l'épreuve l'honneur : tenir sa parole, même quand elle peut coûter la vie. Sa couleur verte, celle de la nature qui renaît chaque printemps, explique peut-être qu'il survive à sa propre décapitation.",
    origin: "Du poème anglais Sire Gauvain et le Chevalier vert, écrit à la fin du XIVe siècle par un auteur inconnu.",
    tip: "Il se régénère s'il reste trop longtemps sans être touché : garde la cadence." },
  { id: "cathpalug", name: "Cath Palug", from: "Pays de Galles", reg: "Europe", rar: "Rare", cond: "night", rules: ["strict"], mode: "both",
    story: "Cath Palug est un chat monstrueux, grand comme un cheval. Une légende galloise raconte qu'une truie magique, Henwen, mit bas un petit chaton sur la côte. Le porcher qui la surveillait jeta le chaton à la mer, mais il survécut et fut recueilli sur l'île d'Anglesey. En grandissant, il devint une bête féroce qui dévora, dit-on, cent quatre-vingts guerriers. Le chevalier Keu, compagnon d'Arthur, partit le combattre. Dans les récits français, c'est Arthur lui-même qui affronte un chat géant au bord d'un lac des Alpes, dans un combat si dur qu'il manque d'y laisser la vie.",
    fact: "En Savoie, le mont du Chat, qui domine le lac du Bourget, devrait son nom à ce chat monstrueux qu'Arthur y aurait combattu.",
    meaning: "Cath Palug montre qu'un petit danger négligé peut devenir un fléau : le chaton jeté à la mer revient sous forme de monstre. Il fait partie des grandes épreuves qui prouvent la valeur d'Arthur et de ses chevaliers.",
    origin: "Des Triades galloises et d'un ancien poème gallois, puis des romans arthuriens français du XIIIe siècle.",
    tip: "Implacable : un chat ne pardonne pas la moindre faute de frappe." },
  { id: "twrch", name: "Twrch Trwyth", from: "Pays de Galles", reg: "Europe", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "Twrch Trwyth était un roi, changé en sanglier géant pour punir ses fautes. Entre ses oreilles, il porte trois trésors : un peigne, des ciseaux et un rasoir. Or le jeune Culhwch voulait épouser Olwen, la fille du terrible géant Ysbaddaden, et le géant exigeait ces trois objets pour se coiffer avant le mariage. Arthur et ses chevaliers lancèrent donc la plus grande chasse de tous les temps. Ils poursuivirent le sanglier depuis l'Irlande à travers tout le pays de Galles. Ils lui arrachèrent les ciseaux et le rasoir dans la rivière Severn, puis le peigne en Cornouailles. Le sanglier plongea alors dans la mer et disparut.",
    fact: "De nombreux lieux du pays de Galles portent encore des noms liés à cette chasse, comme si l'on suivait le chemin du sanglier sur la carte.",
    meaning: "Twrch Trwyth est l'une des épreuves impossibles imposées par le géant pour empêcher le mariage. Sa chasse montre la force et la solidarité de la troupe d'Arthur, capable de traverser un pays entier pour aider un seul des siens.",
    origin: "Du conte gallois Culhwch et Olwen, l'un des plus anciens récits sur Arthur, écrit vers l'an 1100.",
    tip: "Un colosse royal : 20 mots et 5 vies, il faudra le poursuivre longtemps." },
  { id: "geantmsm", name: "Le Géant du Mont-Saint-Michel", from: "Normandie, France", reg: "Europe", rar: "Rare", cond: "always", rules: ["greedy"], mode: "both",
    story: "Au temps du roi Arthur, un géant venu d'Espagne s'installa sur le Mont-Saint-Michel. Il dévorait les troupeaux et les habitants de la côte, et il enleva Hélène, la nièce du duc de Bretagne. Arthur, qui passait par là avec son armée, décida de régler l'affaire lui-même. La nuit tombée, il partit en secret avec deux de ses chevaliers, Keu et Bédivère. Sur le mont, il trouva une vieille nourrice en pleurs : Hélène était déjà morte. Arthur affronta seul le géant, qui maniait une énorme massue, et finit par le tuer d'un coup d'épée.",
    fact: "L'îlot voisin de Tombelaine devrait son nom à cette histoire : ce serait la « tombe d'Hélène ».",
    meaning: "Ce combat montre Arthur comme un roi qui protège lui-même son peuple, prêt à risquer sa vie pour lui. Le géant représente la force brute et cruelle que seul un vrai héros peut abattre.",
    origin: "De l'Histoire des rois de Bretagne de Geoffroy de Monmouth, écrite vers 1136.",
    tip: "Vorace : chaque erreur lui rend de la vie. Ne le nourris pas." },
  { id: "afanc", name: "Afanc", from: "Pays de Galles", reg: "Europe", rar: "Commun", cond: "always", rules: ["hydra"], mode: "both",
    story: "L'afanc est un monstre des lacs du pays de Galles, une sorte de crocodile ou de castor géant. Quand il s'agitait, les lacs débordaient et inondaient les vallées, noyant les gens et les troupeaux. Pour s'en débarrasser, les villageois l'attirèrent hors de l'eau, puis l'enchaînèrent et le firent tirer par deux bœufs énormes jusqu'à un lac lointain dans les montagnes, d'où il ne pouvait plus nuire. L'effort fut si grand que l'un des bœufs, dit-on, en perdit un œil. Dans un autre récit, c'est le chevalier Perceval qui tue un afanc, grâce à une pierre qui le rend invisible.",
    fact: "En gallois moderne, le mot « afanc » veut dire tout simplement castor.",
    meaning: "L'afanc explique les crues brutales des lacs et des rivières de montagne. Le récit des bœufs qui le traînent ailleurs raconte comment les hommes ont dompté la nature par l'effort collectif.",
    origin: "Du folklore gallois, et du récit arthurien de Peredur (Perceval), écrit au Moyen Âge.",
    tip: "Chaque erreur ajoute un mot : sois précis." },
  { id: "cerfblanc", name: "Le Cerf blanc", from: "Légende arthurienne", reg: "Europe", rar: "Commun", cond: "day", rules: ["chrono"], mode: "both",
    story: "Le Cerf blanc apparaît souvent au début des aventures de la Table ronde. Le jour du mariage d'Arthur, un cerf blanc entra en courant dans la grande salle, poursuivi par une meute de chiens, et sa venue lança trois chevaliers dans une suite de quêtes. Une autre fois, la cour décida de chasser le cerf blanc : celui qui l'abattrait aurait le droit d'embrasser la plus belle demoiselle de la cour. Il est impossible à rattraper pour la plupart des chevaliers, et il guide ceux qui le suivent vers des forêts enchantées et des épreuves inattendues.",
    fact: "En Angleterre, beaucoup de pubs s'appellent « The White Hart », le Cerf blanc, parce que c'était l'emblème du roi Richard II à la fin du XIVe siècle.",
    meaning: "Le Cerf blanc est un messager de l'autre monde : il annonce que l'aventure commence. Sa blancheur, rare dans la nature, en fait un être pur et magique, qu'on suit plutôt qu'on ne le tue.",
    origin: "Des romans de Chrétien de Troyes, comme Érec et Énide, vers 1170, puis de La Mort d'Arthur de Thomas Malory, en 1485.",
    tip: "Il file entre les arbres : 10 secondes par mot." },
  { id: "gwiber", name: "Gwiber", from: "Pays de Galles", reg: "Europe", rar: "Commun", cond: "always", rules: ["classic"], mode: "both",
    story: "La gwiber est une vipère ailée qui vit dans les montagnes du pays de Galles. On raconte qu'un serpent qui boit du lait de femme ou mange du pain consacré finit par se changer en gwiber. Dans le village de Penmachno, une gwiber dévorait le bétail. Un jeune homme voulut la tuer, mais un devin lui prédit qu'il mourrait de trois façons : mordu par la vipère, le cou brisé et noyé. Tout le monde se moqua d'une prophétie aussi absurde. Pourtant, en affrontant le monstre, il fut mordu, tomba de la falaise en se brisant le cou et roula dans la rivière, où il se noya. La prophétie s'était accomplie.",
    fact: "En gallois, « gwiber » veut tout simplement dire vipère.",
    meaning: "L'histoire de Penmachno montre qu'on n'échappe pas au destin, même quand il paraît impossible. La gwiber représente aussi les vipères bien réelles des collines galloises, dont la morsure pouvait être mortelle.",
    origin: "Du folklore gallois, raconté dans plusieurs villages du nord du pays de Galles.",
    tip: "Un combat classique : méfie-toi, elle mord vite." },
  { id: "zmei", name: "Zmeï Gorynytch", from: "Russie", reg: "Europe", rar: "Légendaire", cond: "always", rules: ["colossus", "regen"], mode: "both",
    story: "Zmeï Gorynytch est le grand dragon des légendes russes, avec trois têtes qui crachent le feu et des griffes de fer. Il vit dans les montagnes, au fond de grottes où il garde ses prisonniers. Il enleva un jour Zabava, la nièce du prince Vladimir de Kiev. Le héros Dobrynia Nikititch partit la délivrer. Il affronta le dragon pendant trois jours et trois nuits, jusqu'à ce que la terre elle-même refuse de boire le sang du monstre. Dobrynia libéra Zabava et tous les prisonniers que le dragon gardait dans ses grottes.",
    fact: "Son nom vient de « gora », la montagne : Gorynytch veut dire à peu près « celui des montagnes ».",
    meaning: "Zmeï Gorynytch représente les ennemis qui menaçaient la Russie ancienne, les peuples des steppes qui lançaient des raids et enlevaient des prisonniers. Le héros qui le terrasse protège la terre russe et son peuple.",
    origin: "Des bylines, de longs chants épiques russes transmis oralement pendant des siècles et recueillis à partir du XVIIIe siècle.",
    tip: "Trois têtes et une santé de fer : il se régénère, ne lui laisse aucun répit." },
  { id: "kochtchei", name: "Kochtcheï l'Immortel", from: "Russie", reg: "Europe", rar: "Rare", cond: "night", rules: ["regen"], mode: "both",
    story: "Kochtcheï est un sorcier maléfique, un vieillard squelettique qui enlève les princesses. Personne ne peut le tuer, car il a caché sa mort loin de son corps. Elle se trouve au bout d'une aiguille, l'aiguille est dans un œuf, l'œuf dans un canard, le canard dans un lièvre, le lièvre dans un coffre de fer, et le coffre est enterré sous un vieux chêne, sur une île perdue au milieu de la mer. Le prince Ivan, qui voulait délivrer sa bien-aimée, découvrit ce secret. Aidé par les animaux qu'il avait épargnés en chemin, il retrouva l'œuf, le brisa et cassa l'aiguille : Kochtcheï tomba mort.",
    fact: "En russe, on appelle encore « Kochtcheï » une personne très maigre, ou un vieil avare qui garde jalousement son trésor.",
    meaning: "Kochtcheï incarne une peur ancienne : celle d'un mal qui semble invincible. Le conte apprend qu'il y a toujours un point faible, même chez le plus puissant, et que la gentillesse envers les plus petits finit par payer.",
    origin: "Des contes russes, recueillis au XIXe siècle par Alexandre Afanassiev. Il est aussi le grand méchant du ballet L'Oiseau de feu de Stravinsky, en 1910.",
    tip: "Il se régénère s'il n'est pas touché : enchaîne les bonnes réponses." },
  { id: "oiseaufeu", name: "L'Oiseau de feu", from: "Russie", reg: "Europe", rar: "Rare", cond: "day", rules: ["rush"], mode: "both",
    story: "Chaque nuit, quelqu'un volait les pommes d'or du jardin du tsar. Ses trois fils montèrent la garde. Les deux aînés s'endormirent, mais le plus jeune, Ivan, resta éveillé. Vers minuit, le jardin s'illumina comme en plein jour : l'Oiseau de feu se posait sur le pommier. Ses plumes brillaient d'or et de flammes, et ses yeux scintillaient comme du cristal. Ivan bondit, mais ne put arracher qu'une seule plume, qui éclairait toute une pièce dans le noir. Le tsar voulut alors l'oiseau tout entier, et Ivan partit pour un long voyage, aidé par un loup gris magique.",
    fact: "Le ballet L'Oiseau de feu, créé à Paris en 1910 sur une musique d'Igor Stravinsky, a rendu la créature célèbre dans le monde entier.",
    meaning: "L'Oiseau de feu est le trésor merveilleux qu'on poursuit au bout du monde : il est à la fois une bénédiction et une source d'ennuis pour celui qui le cherche. Il récompense le plus jeune et le plus patient des frères, pas le plus fort.",
    origin: "Des contes populaires russes, recueillis au XIXe siècle, notamment par Alexandre Afanassiev.",
    tip: "Il s'envole vite : attrape-le avant la fin du temps." },
  { id: "sirine", name: "Sirine", from: "Russie", reg: "Europe", rar: "Rare", cond: "always", rules: ["strict"], mode: "e",
    story: "Sirine est un oiseau merveilleux avec la tête et le visage d'une femme couronnée. Elle vit dans l'Iriy, le paradis des légendes slaves, mais il lui arrive de descendre sur terre. Son chant est si beau que ceux qui l'entendent oublient tout : leur maison, leur faim, leur fatigue. Ils restent là à l'écouter jusqu'à en mourir. Elle a une sœur, Alkonost, l'oiseau de la joie, alors que Sirine est l'oiseau de la tristesse. Pour se protéger d'elle, on faisait sonner les cloches ou tirer le canon, afin de couvrir son chant.",
    fact: "Le peintre Viktor Vasnetsov a représenté les deux sœurs en 1896 dans un célèbre tableau, Sirine et Alkonost, le chant de la joie et de la tristesse.",
    meaning: "Sirine vient des sirènes grecques, arrivées en Russie par Byzance. Elle exprime le pouvoir de la musique, capable de faire oublier le monde, et la mélancolie, cette tristesse douce qui peut engloutir.",
    origin: "Des légendes russes du Moyen Âge, inspirées des sirènes grecques. Elle apparaît souvent dans les manuscrits et sur les objets populaires russes.",
    tip: "Elle ne se chasse qu'à l'ouïe et ne pardonne aucune faute : écoute sans te laisser bercer." },
  { id: "likho", name: "Likho la Borgne", from: "Russie et Ukraine", reg: "Europe", rar: "Rare", cond: "always", rules: ["greedy"], mode: "both",
    story: "Likho, c'est le malheur en personne : une ogresse maigre et géante qui n'a qu'un œil au milieu du front. Un forgeron, qui n'avait jamais connu le malheur, partit le chercher par curiosité avec un tailleur. Ils arrivèrent dans une cabane au fond des bois : c'était chez Likho. Elle dévora le tailleur. Le forgeron, rusé, lui proposa de soigner son œil, puis lui versa du plomb fondu dedans. Aveuglée, elle garda la porte, mais il s'échappa caché sous une toison de mouton, au milieu du troupeau. Elle lui lança alors une hache d'or. Il la toucha, et sa main resta collée : il dut se couper la main pour s'enfuir.",
    fact: "Un proverbe russe dit : « Ne réveille pas Likho tant qu'il dort », c'est-à-dire ne va pas chercher les ennuis.",
    meaning: "Likho rappelle qu'il ne faut pas tenter le malheur : celui qui va le chercher par curiosité le trouve toujours, et il en garde la marque. Son histoire ressemble beaucoup à celle d'Ulysse et du cyclope Polyphème.",
    origin: "Des contes populaires russes et ukrainiens, recueillis au XIXe siècle.",
    tip: "Vorace : chaque erreur lui rend de la vie. Ne réveille pas le malheur." },
  { id: "kikimora", name: "Kikimora", from: "Russie", reg: "Europe", rar: "Nocturne", cond: "night", rules: ["chrono"], mode: "both",
    story: "La kikimora est un petit esprit de la maison, une femme minuscule et maigre, à la tête pas plus grosse qu'un dé à coudre. Elle vit derrière le poêle ou dans le grenier, et ne se montre que la nuit. Si la maison est bien tenue, elle aide parfois aux travaux. Mais si la maîtresse de maison est négligente, la kikimora se venge : elle emmêle la laine, casse la vaisselle, fait du bruit toute la nuit et vient s'asseoir sur la poitrine des dormeurs pour leur donner des cauchemars. Elle passe ses nuits à filer au rouet, et quand on l'entend filer, c'est mauvais signe.",
    fact: "Pour protéger le poulailler de la kikimora, les paysans y suspendaient une pierre percée d'un trou naturel, appelée « dieu des poules ».",
    meaning: "La kikimora donnait une explication aux petits désordres de la maison et aux nuits agitées. Elle encourageait aussi à garder un foyer propre et en ordre.",
    origin: "Du folklore russe et des peuples slaves de l'Est, connu depuis au moins le XVIIe siècle.",
    tip: "Elle s'agite vite la nuit : 10 secondes par mot." },
  { id: "vodianoi", name: "Vodianoï", from: "Russie et pays slaves", reg: "Europe", rar: "Commun", cond: "always", rules: ["hydra"], mode: "both",
    story: "Le Vodianoï est le grand-père des eaux, le maître des rivières, des lacs et des étangs. C'est un vieil homme gros et visqueux, au visage de crapaud, avec une longue barbe verte où pendent des algues. Il aime chevaucher un énorme silure. Il entraîne au fond de l'eau ceux qui se baignent après le coucher du soleil, et les garde comme serviteurs dans son palais sous-marin. L'hiver, il dort sous la glace. Au printemps, il se réveille affamé et de mauvaise humeur, brise la glace et fait déborder les rivières.",
    fact: "Les meuniers, dont les moulins dépendaient de la rivière, passaient pour avoir des accords secrets avec lui, et on leur offrait parfois des présents pour qu'il épargne leur roue.",
    meaning: "Le Vodianoï est le danger des eaux, surtout la nuit : il servait à éloigner les enfants des rivières. Il montre aussi comment les paysans essayaient de négocier avec les forces de la nature dont ils dépendaient.",
    origin: "Du folklore des Slaves, en Russie, en Ukraine, en Pologne et en Tchéquie, où il a de nombreux cousins.",
    tip: "Chaque erreur ajoute un mot : ne te laisse pas entraîner au fond." },
  { id: "psoglav", name: "Psoglav", from: "Serbie et Bosnie", reg: "Europe", rar: "Commun", cond: "night", rules: ["classic"], mode: "both",
    story: "Le Psoglav est un monstre des montagnes des Balkans. Il a un corps d'homme couvert de poils, des pattes de cheval et une tête de chien, avec un seul œil au milieu du front et des dents de fer. Il vit dans des grottes sombres, remplies de pierres précieuses et d'or. La nuit, il sort en meute et rôde autour des villages et des cimetières. Les bergers qui gardent leurs troupeaux en montagne entendent parfois ses grognements dans le noir, et rentrent les bêtes au plus vite.",
    fact: "Son nom est formé de deux mots serbes : « pas », le chien, et « glava », la tête. Psoglav veut donc dire « tête de chien ».",
    meaning: "Le Psoglav ressemble aux hommes à tête de chien que l'on croyait vivre aux confins du monde depuis l'Antiquité. Il donnait un visage aux dangers des montagnes et des grottes, et aux peurs liées aux morts.",
    origin: "Du folklore serbe et bosniaque, dans les Balkans.",
    tip: "Un combat classique : ne te laisse pas impressionner par ses grognements." },
  { id: "tchort", name: "Tchort", from: "Russie et Ukraine", reg: "Europe", rar: "Commun", cond: "always", rules: ["trick"], mode: "both",
    story: "Le tchort est le petit diable des contes slaves : couvert de poils noirs, avec des cornes, des sabots, un groin et une longue queue. Il adore jouer des tours, tenter les gens et passer des marchés malhonnêtes. Mais il se fait souvent avoir. Dans un conte, le valet Balda doit récupérer l'argent que les diables doivent à son maître. Il lance un défi au petit diable : une course contre son « petit frère », en réalité un lièvre, qui le bat aussitôt. Puis Balda le met au défi de porter un cheval sur son dos, et le porte lui-même… entre ses jambes. Le petit diable, humilié, finit par payer.",
    fact: "Dans un conte de Nicolas Gogol, le forgeron Vakula attrape un diable et l'oblige à le porter dans les airs jusqu'à Saint-Pétersbourg, pour rapporter à sa bien-aimée les souliers de l'impératrice.",
    meaning: "Le tchort fait peur, mais il est surtout ridicule : dans les contes, le paysan malin finit presque toujours par le duper. C'est une façon de se moquer du mal et de montrer que l'astuce bat la ruse.",
    origin: "Du folklore slave. Le conte de Balda a été mis en vers par Alexandre Pouchkine en 1830, et Gogol a écrit La Nuit de Noël en 1832.",
    tip: "Trompeur : la langue de réponse change à chaque mot. Ne te fais pas avoir." },
  { id: "domovoi", name: "Domovoï", from: "Russie et pays slaves", reg: "Europe", rar: "Commun", cond: "always", rules: ["classic"], mode: "both",
    story: "Chaque maison slave a son domovoï, un petit vieux tout couvert de poils, avec une grande barbe grise, qui vit derrière le poêle. C'est le gardien de la famille. S'il est content, il protège la maison, s'occupe des chevaux et prévient des malheurs. S'il est vexé, il cache les objets, fait claquer les portes et emmêle la crinière des chevaux. On lui laisse un peu de pain, de sel ou de lait le soir. Quand une famille déménage, elle doit l'inviter à la suivre, en emportant quelques braises du vieux poêle ou une vieille chaussure où il peut monter, sinon il reste seul et devient malheureux.",
    fact: "En Russie, quand on emménage dans une nouvelle maison, la tradition veut qu'on laisse entrer le chat en premier.",
    meaning: "Le domovoï est l'âme de la maison et le lien avec les ancêtres de la famille. Il montre combien le foyer était sacré : on prenait soin de lui comme d'un membre de la famille.",
    origin: "Du folklore des Slaves de l'Est, en Russie, en Ukraine et en Biélorussie, où il est l'un des esprits les plus connus.",
    tip: "Un combat classique : respecte-le et il te laissera passer." },
  { id: "rokh", name: "Rokh", from: "Mille et Une Nuits", reg: "Afrique et Moyen-Orient", rar: "Légendaire", cond: "day", rules: ["colossus", "rush"], mode: "both",
    story: "Le Rokh est un oiseau si gigantesque que ses ailes cachent le soleil et qu'il emporte des éléphants dans ses serres pour les dévorer. Lors de son deuxième voyage, Sinbad le marin fut abandonné sur une île déserte. Il y découvrit un énorme dôme blanc, lisse et sans porte : c'était un œuf de Rokh. Quand l'oiseau revint couver, Sinbad s'attacha à sa patte avec son turban. Le lendemain, le Rokh l'emporta par-dessus les mers et le déposa dans une vallée remplie de diamants. Lors d'un autre voyage, des marins cassèrent un œuf de Rokh pour manger le poussin : les parents les poursuivirent et écrasèrent leur navire sous d'énormes rochers.",
    fact: "À Madagascar vivait un oiseau géant, l'oiseau-éléphant, haut de trois mètres, dont les œufs pouvaient contenir l'équivalent de 150 œufs de poule. Il a peut-être inspiré la légende.",
    meaning: "Le Rokh représente les merveilles et les dangers des pays lointains que découvraient les marchands et les marins de l'océan Indien. Il montre aussi qu'on peut se servir de la force d'un géant, comme Sinbad accroché à sa patte, au lieu de la combattre.",
    origin: "Des contes arabes et persans, surtout des voyages de Sinbad dans les Mille et Une Nuits. Le voyageur Marco Polo en parle aussi au XIIIe siècle.",
    tip: "Un colosse pressé : abats-le avant la fin du temps." },
  { id: "bahamut", name: "Bahamut", from: "Monde arabe", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "Selon une vieille légende arabe, le monde repose sur un empilement de géants. La terre est portée par un ange, l'ange se tient sur un rocher de rubis, le rocher repose sur le dos d'un taureau immense aux milliers d'yeux, et ce taureau se tient sur Bahamut, un poisson si gigantesque qu'aucun regard ne peut l'embrasser. Sous Bahamut, il n'y a plus que l'eau, puis les ténèbres, et au-delà, plus rien que l'on connaisse. On raconte que lorsque Bahamut fut montré au prophète Issa, il fut si saisi par sa taille qu'il perdit connaissance pendant trois jours.",
    fact: "Dans le jeu Donjons et Dragons, puis dans la série Final Fantasy, Bahamut est devenu un puissant dragon, très loin du poisson de la légende.",
    meaning: "Bahamut répond à une grande question : sur quoi repose le monde ? Chaque réponse appelle la suivante, jusqu'au poisson et aux ténèbres. Il rappelle que l'univers est immense et que l'esprit humain ne peut pas tout concevoir.",
    origin: "Des récits cosmologiques arabes du Moyen Âge, repris dans les Mille et Une Nuits et par l'écrivain Jorge Luis Borges dans son Livre des êtres imaginaires.",
    tip: "Un colosse aux dimensions infinies : 20 mots et 5 vies." },
  { id: "ifrit", name: "Ifrit", from: "Monde arabe", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "night", rules: ["regen"], mode: "both",
    story: "Les ifrits sont les plus puissants et les plus redoutables des djinns, faits d'un feu sans fumée. Dans les Mille et Une Nuits, un pauvre pêcheur remonte dans son filet un vase de cuivre scellé du sceau du roi Salomon. Il l'ouvre : une fumée immense en sort et devient un ifrit gigantesque. Enfermé depuis des siècles, l'ifrit avait juré de tuer celui qui le libérerait. Le pêcheur, terrifié, a une idée : il prétend ne pas croire qu'un être aussi grand ait pu tenir dans un si petit vase. Vexé, l'ifrit redevient fumée et rentre dans le vase pour le prouver. Le pêcheur referme aussitôt le couvercle.",
    fact: "Le Coran mentionne un ifrit qui propose au roi Salomon d'aller chercher le trône de la reine de Saba avant même qu'il ait eu le temps de se lever.",
    meaning: "L'ifrit est une puissance immense mais orgueilleuse, et c'est son orgueil qui le perd. Le conte du pêcheur montre que l'intelligence et le sang-froid peuvent vaincre la force la plus terrible.",
    origin: "Des croyances du monde arabe, citées dans le Coran, et des contes des Mille et Une Nuits, rassemblés entre le IXe et le XIVe siècle.",
    tip: "Il se régénère s'il n'est pas touché : garde la cadence." },
  { id: "divblanc", name: "Le Div blanc", from: "Perse (Iran)", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["greedy"], mode: "both",
    story: "Le Div blanc est le roi des démons du Mazandéran, une région de montagnes et de forêts au nord de la Perse. Il est si grand que sa tête touche le plafond de sa caverne. Le roi Kay Kavous, trop orgueilleux, voulut conquérir son pays. Le Div blanc fit tomber sur son armée une pluie de pierres et une nuit magique qui rendit tous les soldats aveugles, puis les enferma. Le héros Rostam partit les délivrer. Après sept épreuves terribles, il trouva le Div blanc endormi dans sa caverne, le réveilla pour l'affronter loyalement, et le terrassa. Le sang du démon, versé dans les yeux du roi, lui rendit la vue.",
    fact: "Dans les miniatures persanes, Rostam porte souvent un casque fait de la tête du Div blanc, comme un trophée.",
    meaning: "Le Div blanc représente les forces sauvages et hostiles aux portes de la Perse, mais aussi l'orgueil du roi qui croit pouvoir tout conquérir. Rostam, le plus grand héros iranien, répare les erreurs de son souverain par son courage.",
    origin: "Du Shâhnâmeh, le Livre des Rois, grande épopée de l'Iran écrite par le poète Ferdowsi vers l'an 1010.",
    tip: "Vorace : chaque erreur lui rend de la vie." },
  { id: "zahhak", name: "Zahhak", from: "Perse (Iran)", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "night", rules: ["hydra"], mode: "both",
    story: "Zahhak était un prince ambitieux. Le démon Ahriman, déguisé en cuisinier, lui servit des plats merveilleux et ne demanda qu'une récompense : embrasser ses épaules. Aussitôt, deux serpents noirs jaillirent de ses épaules. On les coupait, ils repoussaient. Ahriman lui souffla que seule la vie de deux jeunes gens chaque jour pouvait les apaiser. Devenu roi, Zahhak fit régner la terreur pendant mille ans. Un jour, le forgeron Kaveh, qui avait déjà perdu dix-sept fils, se révolta : il accrocha son tablier de cuir au bout d'une lance pour en faire un drapeau, et le peuple le suivit. Le jeune Fereydoun vainquit Zahhak et l'enchaîna au fond d'une caverne du mont Damavand.",
    fact: "Le tablier de Kaveh, devenu le Drapeau de Kaveh, fut pendant des siècles l'étendard sacré des rois de Perse, orné de pierres précieuses.",
    meaning: "Zahhak est l'image du tyran, prêt à sacrifier son peuple pour ses propres intérêts. Sa chute, provoquée par un simple forgeron, montre que le peuple peut renverser l'oppression. Les Kurdes associent la fête du Nouvel An, Newroz, à la victoire de Kaveh.",
    origin: "Du Shâhnâmeh, le Livre des Rois, écrit par Ferdowsi vers l'an 1010, et d'une figure plus ancienne encore, le dragon Azhi Dahaka de la religion zoroastrienne.",
    tip: "Chaque erreur fait pousser un mot de plus, comme ses serpents." },
  { id: "goule", name: "Goule", from: "Monde arabe", reg: "Afrique et Moyen-Orient", rar: "Nocturne", cond: "night", rules: ["strict"], mode: "both",
    story: "La goule est un démon du désert qui peut changer de forme. Elle prend l'apparence d'une hyène, d'un chameau égaré ou d'une belle voyageuse, et attire ceux qui traversent le désert la nuit loin de leur caravane. Elle les égare dans les dunes, puis les dévore. On dit qu'elle rôde aussi dans les cimetières abandonnés. Pour la vaincre, il faut la frapper d'un seul coup : si on frappe une deuxième fois, elle revient à la vie. Dans les Mille et Une Nuits, un homme découvre que sa propre épouse, qui ne mange presque rien le jour, est une goule qui sort la nuit.",
    fact: "L'étoile Algol, dans la constellation de Persée, vient de l'arabe « ra's al-ghoul », la tête de la goule : elle marque la tête de Méduse que tient le héros.",
    meaning: "La goule incarne les dangers du désert, où l'on peut se perdre et mourir, et la peur de ce qui se cache sous une apparence trompeuse. Le mot anglais « ghoul » vient d'elle.",
    origin: "Des croyances arabes d'avant l'islam, puis des contes des Mille et Une Nuits.",
    tip: "Implacable : un seul coup juste, pas une faute de frappe." },
  { id: "karkadann", name: "Karkadann", from: "Perse et Inde", reg: "Afrique et Moyen-Orient", rar: "Rare", cond: "always", rules: ["colossus"], mode: "both",
    story: "Le karkadann est une licorne guerrière, massive et farouche, avec une seule corne noire et courbée. Il est si violent qu'il attaque même les éléphants et les soulève sur sa corne. Aucun animal n'ose approcher de son territoire. Pourtant, une seule créature peut l'apaiser : la tourterelle. Quand elle chante, le karkadann s'arrête, s'assoit et écoute, et il laisse l'oiseau se poser sur sa corne. Les chasseurs, dit-on, profitaient de ce moment de calme pour l'approcher.",
    fact: "Au XIe siècle, le savant persan Al-Biruni décrivit le karkadann en se fondant sur le rhinocéros de l'Inde : la légende vient sans doute de cet animal bien réel.",
    meaning: "Le karkadann montre que la plus grande force peut être désarmée par la douceur. On croyait aussi que sa corne protégeait des poisons, et elle était très recherchée pour fabriquer des manches de couteaux.",
    origin: "Des récits persans, arabes et indiens du Moyen Âge, et des livres de merveilles comme ceux d'Al-Qazwini au XIIIe siècle.",
    tip: "Un colosse : 20 mots et 5 vies, il faudra le calmer." },
  { id: "shadhavar", name: "Shadhavar", from: "Perse", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "day", rules: ["chrono"], mode: "e",
    story: "Le shadhavar ressemble à une gazelle, mais sur son front pousse une longue corne creuse, divisée en quarante-deux branches percées comme des flûtes. Quand le vent souffle à travers elle, la corne joue une musique si douce que les animaux accourent de partout pour l'écouter. Ils restent là, comme ensorcelés, et le shadhavar n'a plus qu'à choisir sa proie. Quand il meurt, sa corne est offerte aux rois : tenue d'un côté, elle joue un air joyeux, et de l'autre, une mélodie si triste qu'elle fait pleurer ceux qui l'entendent.",
    fact: "Sa corne magique était, dit-on, un présent royal, offert aux souverains comme un instrument de musique sans pareil.",
    meaning: "Le shadhavar montre le pouvoir de la musique, capable d'attirer et d'envoûter, pour le meilleur ou pour le pire. Il rappelle aussi qu'une chose belle peut cacher un piège.",
    origin: "Des livres de merveilles persans et arabes du Moyen Âge, comme celui d'Al-Qazwini au XIIIe siècle.",
    tip: "Il ne se chasse qu'à l'ouïe : écoute bien, mais ne te laisse pas envoûter." },
  { id: "almiraj", name: "Al-Mi'raj", from: "Océan Indien", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "always", rules: ["chrono"], mode: "both",
    story: "Sur une île lointaine de l'océan Indien vit l'al-mi'raj, un grand lièvre jaune doté d'une longue corne noire et torsadée au milieu du front. Il a l'air inoffensif, mais tous les animaux le fuient, car il est d'une férocité terrible et embroche tout ce qui l'approche. On raconte qu'Alexandre le Grand passa sur cette île et la délivra d'un dragon qui la terrorisait. Pour le remercier, les habitants lui offrirent un al-mi'raj, le plus précieux et le plus redoutable de leurs animaux.",
    fact: "D'autres lièvres à cornes existent dans les légendes : le jackalope aux États-Unis ou le Wolpertinger en Allemagne. Ils viennent peut-être de vrais lapins atteints d'un virus qui fait pousser des excroissances en forme de cornes.",
    meaning: "L'al-mi'raj montre qu'il ne faut pas juger sur les apparences : le plus petit animal peut être le plus dangereux. C'est aussi un trésor exotique, typique des merveilles que l'on prêtait aux îles lointaines.",
    origin: "Des récits arabes et persans du Moyen Âge, notamment des livres de merveilles sur les îles de l'océan Indien.",
    tip: "Petit mais rapide : 10 secondes par mot." },
  { id: "houma", name: "Houma", from: "Perse", reg: "Afrique et Moyen-Orient", rar: "Commun", cond: "day", rules: ["classic"], mode: "both",
    story: "Le Houma est l'oiseau des rois, un grand oiseau de feu qui vole sans jamais se poser sur le sol. On dit même qu'il n'a pas de pattes. Il passe toute sa vie dans les hauteurs du ciel, et c'est là qu'il meurt et renaît de ses cendres. Mais il a un pouvoir encore plus grand : si son ombre tombe sur quelqu'un, cette personne deviendra roi. Dans certains contes, quand une ville devait choisir un nouveau souverain, on lâchait un oiseau royal et l'on couronnait celui sur qui il se posait.",
    fact: "Le Houma figure sur les armoiries de l'Ouzbékistan, et un oiseau Homa stylisé sert de logo à la compagnie aérienne Iran Air.",
    meaning: "Le Houma est le symbole de la chance et du pouvoir qu'on ne peut pas prendre de force : il se reçoit du ciel. Il rappelait aux rois que leur couronne était un don, pas un dû.",
    origin: "Des légendes de Perse et d'Asie centrale, chantées par les poètes persans du Moyen Âge.",
    tip: "Un combat classique : reste dans son ombre, la chance te sourira." },
  { id: "vaccares", name: "La Bête du Vaccarès", from: "Camargue, France", reg: "Europe", rar: "Rare", cond: "day", rules: ["fragile"], mode: "both",
    story: "Au printemps de l'an 1417, Jaume Roubaud, gardian d'une manade de taureaux sauvages, chevauche seul dans les marais qui bordent l'étang du Vaccarès. Dans les roseaux, il aperçoit une créature qu'aucun homme n'aurait dû voir : un corps de bouc, des cornes, et le visage d'un très vieil homme à la longue barbe blanche. Et la bête parle. Elle lui raconte qu'elle est un dieu ancien, adoré jadis par les païens, et qu'elle vit cachée depuis des siècles, oubliée de tous. Après la peur vient la pitié, puis une étrange amitié : le gardian revient la voir, l'écoute et la protège, jusqu'au jour où la vieille divinité, épuisée, s'éteint au milieu des marais.",
    fact: "La Bête du Vaccarès est un roman de Joseph d'Arbaud publié en 1926, écrit en provençal avec la traduction française en regard. Il se présente comme le journal d'un gardian du XVe siècle.",
    meaning: "La bête est le dernier des faunes, ces dieux mi-hommes mi-boucs de l'Antiquité, qui meurt dans un monde devenu chrétien. Le livre parle de la fin d'un monde ancien et de la tendresse qu'on peut avoir pour ce qui disparaît.",
    origin: "Du roman de Joseph d'Arbaud (1926), devenu un classique de la littérature provençale et de la Camargue.",
    tip: "Une vieille divinité fragile : une seule vie, ne te trompe pas." }
];
// hidden chance of appearing, by rarity (relative weights)
const RATE = { Commun: 5, Rare: 2.5, Nocturne: 4, Saisonnier: 5, Légendaire: 0.6 };
BEASTS.forEach(b => { b.has = true; b.rate = RATE[b.rar]; });
const captured = e => ((e?.wins || 0) + (e?.winsE || 0)) > 0;
const mastered = (be, e) => be.mode === 'both' ? !!(e?.wins && e?.winsE) : captured(e);
const RULES = {
  classic: 'Combat classique : 10 mots, 3 vies.',
  fragile: 'Fragile : une seule vie.',
  chrono: 'Chrono : 10 secondes par mot.',
  colossus: 'Colosse : 20 mots, 5 vies.',
  hydra: 'Hydre : chaque erreur ajoute un mot.',
  greedy: 'Vorace : chaque erreur lui rend un mot de vie.',
  strict: 'Implacable : aucune faute de frappe tolérée.',
  trick: 'Trompeur : la langue de réponse change à chaque mot.',
  rush: 'Contre la montre : tue-le avant la fin du temps.',
  regen: 'Régénération : s\'il reste trop longtemps sans être touché, il récupère un mot de vie.'
};
const REGIONS = ['Europe', 'Asie', 'Amériques', 'Afrique et Moyen-Orient', 'Océanie', 'Monde entier'];
const RARS = ['Commun', 'Rare', 'Nocturne', 'Saisonnier', 'Légendaire'];
const RULE_NAMES = { classic: 'Classique · 10 mots, 3 vies', colossus: 'Colosse · 20 mots, 5 vies', fragile: 'Fragile · 1 vie', chrono: 'Chrono · 10 s par mot', hydra: 'Hydre · gagne des mots', greedy: 'Vorace · récupère de la vie', strict: 'Implacable · aucune faute', trick: 'Trompeur · langue qui change', rush: 'Contre la montre · temps total', regen: 'Régénération · se soigne' };
const RAR_COL = { Commun: '#6b7f72', Rare: '#3b82f6', Nocturne: '#6d3fb0', Saisonnier: '#d97706', Légendaire: '#b91c1c' };
const BOSS_MIN = 20, CHRONO_S = 10;
// rush: total time to kill it, counted only while a question is on screen; a bit more at the ouïe (listening takes time)
// regen: one word of life back after this many seconds without a correct answer (at most REGEN_MAX times)
const RUSH_PER = { w: 4.5, e: 6.5 }, REGEN_S = { w: 8, e: 11 }, REGEN_MAX = 8;
const timedRules = r => r.some(x => x === 'chrono' || x === 'rush' || x === 'regen');
const beast = id => BEASTS.find(x => x.id === id);
// moon age in days (0 = new moon, ~14.8 = full moon), from a known new moon
const moonAge = t => { const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14); return (((t - ref) / DAY) % syn + syn) % syn; };
// if the clock went back in time, special appearances are blocked
const clockOk = () => Date.now() >= (cfg.stats.maxSeen || 0) - 3600000;
function beastCan(b) {
  if (b.mode !== 'both' && b.mode !== (ui.huntTrack || 'w')) return false;
  const now = new Date(), h = now.getHours(), m = now.getMonth(), d = now.getDate();
  if (b.cond === 'always') return true;
  if (b.cond === 'korean') return cfg.filt.on.some(isKorean);
  if (!clockOk()) return false;
  const night = h >= 21 || h < 5, winter = m === 11 || m <= 1;
  if (b.cond === 'night') return night;
  if (b.cond === 'day') return h >= 7 && h < 20;
  if (b.cond === 'fullmoon') return Math.abs(moonAge(Date.now()) - 14.77) <= 1.2;
  if (b.cond === 'winter') return winter;
  if (b.cond === 'winternight') return winter && night;
  if (b.cond === 'halloween') return (m === 9 && d >= 25) || (m === 10 && d <= 1);
  if (b.cond === 'december') return m === 11;
  if (b.cond === 'summer') return m >= 5 && m <= 7;
  if (b.cond === 'lunarny') { const t = midnight(Date.now()); return SEOLLAL.some(x => { const [y, mo, dd] = x.split('-').map(Number); return Math.abs(new Date(y, mo - 1, dd).getTime() - t) <= 3.5 * DAY; }); }
  return false;
}
// weighted draw among the creatures that can appear now, except the one that just fled
function drawBeast() {
  const fled = cfg.stats.fled, c = BEASTS.filter(b => beastCan(b) && b.id !== fled);
  const list = c.length ? c : BEASTS.filter(beastCan);
  let r = Math.random() * list.reduce((n, b) => n + b.rate, 0);
  for (const b of list) { r -= b.rate; if (r <= 0) return b; }
  return list[list.length - 1];
}
function bossPool(n) {
  const ok = askable(), c = [...words.values()].filter(ok);
  const K = w => ST(w).ko || 0, O = w => ST(w).ok || 0;
  const hard = c.filter(w => K(w) > 0).sort((a, b) => (K(b) - O(b) * .3) - (K(a) - O(a) * .3) || lvlOf(a) - lvlOf(b));
  const rest = c.filter(w => !K(w)).sort((a, b) => lvlOf(a) - lvlOf(b) || Math.random() - .5);
  const top = [...hard, ...rest].slice(0, n * 2);
  for (let i = top.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [top[i], top[j]] = [top[j], top[i]]; }
  return { pick: top.slice(0, n), spare: [...hard, ...rest].filter(w => !top.slice(0, n).includes(w)), total: c.length };
}
function bossQ() {
  const b = ui.boss;
  while (b.i < b.ids.length && !words.get(b.ids[b.i])) b.i++;
  const w = words.get(b.ids[b.i]);
  if (!w) return null;
  const S = b.rules.includes('trick') ? uniq(['fr', ...cfg.filt.on]).sort(() => Math.random() - .5) : answerLangs();
  let qs = qsFor(w, S, cpIndex());
  if (b.rules.includes('trick') && qs.length > 1) { const al = qs[Math.floor(Math.random() * qs.length)].al; qs = qs.filter(q => q.al === al); }
  const q = qs.length ? { id: w.id, ...withAlts(qs[Math.floor(Math.random() * qs.length)], w) } : { id: w.id, prompt: w.en, pl: wLang(w), answers: w.fr, al: 'fr' };
  if (b.rules.includes('chrono')) b.deadline = Date.now() + CHRONO_S * 1000;
  return q;
}
let bossTimer = null;
function stopBossTimer() { clearInterval(bossTimer); bossTimer = null; }
function bossTick() {
  const b = ui.boss;
  if (!b || b.state !== 'run' || !timedRules(b.rules) || view !== 'hunt') return stopBossTimer();
  if (b.phase !== 'ask') return;
  const now = Date.now(), cur = now - (b.askStart || now);
  if (b.rules.includes('rush')) {
    const rl = Math.max(0, (b.rushMs - b.askMs - cur) / 1000), t = $('#brush'), bar = $('#rbar');
    if (t) t.textContent = Math.ceil(rl);
    if (bar) { bar.style.width = (rl * 1000 / b.rushMs * 100) + '%'; bar.classList.toggle('low', rl <= 10); }
    if (rl <= 0) { b.askMs += cur; b.timeUp = true; return bossEnd(false); }
  }
  if (b.rules.includes('regen') && b.regens < REGEN_MAX) {
    const per = REGEN_S[ui.huntTrack || 'w'] * 1000, gl = per - b.sinceHit - cur, el = $('#bregen');
    if (el) el.textContent = `Se régénère dans ${Math.max(0, Math.ceil(gl / 1000))} s`;
    if (gl <= 0) {
      b.sinceHit -= per; b.regens++;
      const back = b.spare.length ? b.spare.shift() : b.ids[Math.floor(Math.random() * Math.max(1, b.i))];
      b.ids.push(back);
      const hp = $('.hp'); if (hp) hp.insertAdjacentHTML('beforeend', '<i class="new"></i>');
      const c = $('#bcount'); if (c) c.textContent = b.ids.length;
      const a = $('.arena .beast'); if (a) { a.classList.remove('heal'); void a.offsetWidth; a.classList.add('heal'); }
      if (el && b.regens >= REGEN_MAX) el.textContent = 'Il ne peut plus se régénérer';
    }
  }
  if (b.rules.includes('chrono')) {
    const left = Math.max(0, (b.deadline - now) / 1000), t = $('#btime'), bar = $('#tbar');
    if (t) t.textContent = Math.ceil(left);
    if (bar) { bar.style.width = (left / CHRONO_S * 100) + '%'; bar.classList.toggle('low', left <= 3); }
    if (left <= 0) bossAnswer('', true);
  }
}
function bossStart() {
  const be = drawBeast();
  if (!be) { toast('Aucune créature disponible pour l\'instant.'); return; }
  const rules = be.rules, n = rules.includes('colossus') ? 20 : 10;
  const pool = bossPool(n);
  if (pool.total < BOSS_MIN) { toast(`Il faut au moins ${BOSS_MIN} mots dans ta sélection pour partir en chasse.`); return; }
  const lives = rules.includes('fragile') ? 1 : rules.includes('colossus') ? 5 : 3;
  ui.boss = { state: 'intro', beast: be.id, rules, ids: pool.pick.map(w => w.id), spare: pool.spare.map(w => w.id), i: 0, lives, maxLives: lives, hits: 0, phase: 'ask', askMs: 0, sinceHit: 0, regens: 0, rushMs: Math.round(n * RUSH_PER[ui.huntTrack || 'w'] * 1000) };
  // the creature that fled is only kept away for this one hunt
  cfg.stats.fled = null;
  const bs = { ...(cfg.beasts || {}) }; bs[be.id] = { ...(bs[be.id] || {}), seen: bs[be.id]?.seen || Date.now() }; cfg.beasts = bs; saveCfg();
  document.activeElement?.blur?.();
  render();
}
function bossFight() {
  const b = ui.boss;
  b.state = 'run'; b.cur = bossQ(); b.askStart = Date.now(); ui.toCard = true;
  stopBossTimer(); if (timedRules(b.rules)) bossTimer = setInterval(bossTick, 200);
  render();
}
function bossEnd(win) {
  const b = ui.boss;
  stopBossTimer();
  b.state = 'end'; b.win = win;
  const st = cfg.stats, k = ymd(Date.now());
  const bs = { ...(cfg.beasts || {}) }, e = { ...(bs[b.beast] || {}) };
  if (win) {
    if (st.bossDays === undefined) st.bossDays = st.bossWins || 0;
    st.bossWins = (st.bossWins || 0) + 1;
    if (st.bossDay !== k) { st.bossDay = k; st.bossDays++; }
    if (b.lives === 1 && b.maxLives > 1) award('phenix');
    if (st.bossLost) award('vengeance');
    st.bossLost = false;
    b.newBeast = !captured(e);
    if ((ui.huntTrack || 'w') === 'e') e.winsE = (e.winsE || 0) + 1; else e.wins = (e.wins || 0) + 1;
    if (!e.first) e.first = Date.now();
    confetti();
  } else { st.bossLost = true; st.fled = b.beast; e.lost = (e.lost || 0) + 1; }
  bs[b.beast] = e; cfg.beasts = bs;
  saveCfg();
  document.activeElement?.blur?.();
  render();
  celebrate();
}
function bossAnswer(val, timeout) {
  const b = ui.boss;
  if (!b || b.state !== 'run') return;
  if (b.phase === 'res') {
    if (b.lives <= 0) return bossEnd(false);
    b.i++;
    if (b.i >= b.ids.length) return bossEnd(true);
    b.cur = bossQ();
    if (!b.cur) return bossEnd(true);
    b.phase = 'ask'; b.askStart = Date.now(); ui.toCard = true; render(); return;
  }
  if (!timeout && !val.trim()) return;
  const spent = Date.now() - (b.askStart || Date.now());
  b.askMs = (b.askMs || 0) + spent; b.sinceHit = (b.sinceHit || 0) + spent;
  const q = b.cur, w = words.get(q.id);
  const ok = !timeout && (b.rules.includes('strict') ? q.answers.flatMap(variants).some(t => normT(t, q.al) === normT(val, q.al)) : check(val, q));
  q.given = timeout ? '' : val; q.ok = ok; q.timeout = !!timeout;
  if (ok) { b.hits++; b.sinceHit = 0; }
  else {
    b.lives--;
    // hydra: a new head (one more word); greedy: the missed word comes back at the end
    if (b.rules.includes('hydra') && b.spare.length && b.ids.length < 30) b.ids.push(b.spare.shift());
    if (b.rules.includes('greedy')) b.ids.push(q.id);
  }
  if (w) applyResult(w, ok);
  secretsAfterAnswer({ ok, q });
  b.phase = 'res';
  render();
  celebrate();
}
const beastImg = (be, cls) => `<img class="${cls || 'beast'}" src="boss-${be.id}.webp" alt="${esc(be.name)}">`;
const modeIcon = be => be.mode === 'w' ? ' · vue' : be.mode === 'e' ? ' · ouïe' : '';
const rarChip = be => `<span class="rar" style="--rc:${RAR_COL[be.rar]}">${esc(be.rar)}</span>`;
const hearts = (n, max) => Array.from({ length: max }, (_, i) => `<svg width="20" height="18" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21 2.5 11.5A5.5 5.5 0 0 1 12 4a5.5 5.5 0 0 1 9.5 7.5z" fill="${i < n ? 'var(--red)' : 'none'}" stroke="var(--red)" stroke-width="2"/></svg>`).join('');
// monsters tab: choose to hunt at the plume or at the oreille
function renderHunt() {
  if (!words.size) return `<div class="empty"><h2>Pas encore de mots</h2><p>Ajoute des mots pour partir en chasse.</p><button class="btn" data-a="goadd">Ajouter des mots</button></div>`;
  const t = ui.huntTrack || 'w';
  const bar = `<div class="modes">${[['w', 'Chasse à vue'], ['e', 'Chasse à l\'ouïe']].map(([k, l]) => `<button class="mode" data-a="hunttrack" data-k="${k}" aria-pressed="${t === k}">${l}</button>`).join('')}</div>`;
  return bar + renderFilters() + renderBoss();
}
function renderBoss() {
  const b = ui.boss || (ui.boss = { state: 'ready' });
  const got = BEASTS.filter(x => captured((cfg.beasts || {})[x.id])).length, tot = BEASTS.length;
  const bestBtn = `<button class="btn ghost" data-a="bestiary">Bestiaire ${got}/${tot}</button>`;
  if (b.state === 'ready') {
    const fled = cfg.stats.fled && beast(cfg.stats.fled);
    return `<div class="card done game"><div class="beasts-q">${['?', '?', '?'].map(x => `<i>${x}</i>`).join('')}</div><b class="big">Chasse aux monstres</b><p>Des créatures du folklore du monde entier rôdent. Certaines sont communes, d'autres ne sortent que la nuit, à la pleine lune ou à certaines saisons. Bats-les pour les ajouter à ton bestiaire.</p>${fled ? `<p class="hint">${esc(fled.name)} s'est enfui lors du dernier combat.</p>` : ''}<div class="row center"><button class="btn" data-a="bossgo">Partir en chasse</button>${bestBtn}</div></div>`;
  }
  const be = beast(b.beast);
  if (b.state === 'intro') {
    const known = captured((cfg.beasts || {})[be.id]);
    return `<div class="card done game beastcard">${beastImg(be, 'beast big appear')}<p class="hint" style="margin:0">Une créature apparaît !</p><b class="big">${esc(be.name)}</b><p style="margin:0">${rarChip(be)} <span class="hint">${esc(be.from)}</span></p>${known ? '<p class="hint">Déjà dans ton bestiaire.</p>' : '<p class="hint"><b>Nouvelle créature !</b></p>'}<div class="rules">${b.rules.map(r => `<span>${esc(RULES[r])}</span>`).join('')}</div><div class="row center"><button class="btn" data-a="bossfight">Combattre</button></div></div>`;
  }
  if (b.state === 'end') {
    const msg = b.win ? `${b.newBeast ? `<b>${esc(be.name)}</b> rejoint ton bestiaire !` : `Encore une victoire contre ${esc(be.name)}.`} ${plural(b.hits, 'bonne réponse', 'bonnes réponses')}${b.maxLives > 1 ? `, ${plural(b.lives, 'vie restante', 'vies restantes')}` : ''}.` : `${b.timeUp ? 'Temps écoulé ! ' : ''}${esc(be.name)} s'est enfui. Tu ne le recroiseras pas au prochain combat. Les mots ratés sont repassés en case Nouv. : révise-les avant de repartir en chasse.`;
    return `<div class="card done game beastcard">${beastImg(be, 'beast big' + (b.win ? ' beaten' : ' flee'))}<b class="big">${b.win ? esc(be.name) + ' vaincu !' : 'Il s\'est enfui…'}</b><p>${msg}</p><div class="row center"><button class="btn" data-a="bossgo">Repartir en chasse</button>${bestBtn}</div></div>`;
  }
  const q = b.cur, n = b.ids.length, res = b.phase === 'res', chrono = b.rules.includes('chrono');
  const hp = `<div class="hp" aria-label="Vie de la créature">${b.ids.map((_, i) => `<i class="${i < b.i + (res && q.ok ? 1 : 0) ? 'gone' : ''}"></i>`).join('')}</div>`;
  const left = chrono ? Math.max(0, Math.ceil((b.deadline - Date.now()) / 1000)) : 0;
  if (timedRules(b.rules) && !res && !bossTimer) bossTimer = setInterval(bossTick, 200);
  const rush = b.rules.includes('rush'), regen = b.rules.includes('regen');
  const rl = rush ? Math.max(0, b.rushMs - b.askMs - (res ? 0 : Date.now() - b.askStart)) : 0;
  const rushBox = rush ? `<div class="dir" style="margin-top:8px"><span>Temps pour le vaincre</span><span><b id="brush">${Math.ceil(rl / 1000)}</b> s${res ? ' · en pause' : ''}</span></div><div class="tbar"><i id="rbar" class="${rl <= 10000 ? 'low' : ''}" style="width:${rl / b.rushMs * 100}%"></i></div>` : '';
  const gl = regen ? REGEN_S[ui.huntTrack || 'w'] * 1000 - b.sinceHit : 0;
  const regenBox = regen ? `<p class="hint regen" id="bregen">${b.regens >= REGEN_MAX ? 'Il ne peut plus se régénérer' : res ? (q.ok ? 'Touché : sa régénération repart de zéro' : 'Se régénère dans ' + Math.max(0, Math.ceil(gl / 1000)) + ' s') : 'Se régénère dans ' + Math.max(0, Math.ceil(gl / 1000)) + ' s'}</p>` : '';
  return `<div class="card ${res ? (q.ok ? 'ok' : 'ko') : ''}">
    <div class="arena">${beastImg(be, 'beast mid' + (res && q.ok ? ' hit' : ''))}<div class="arena-top"><b>${esc(be.name)}</b><div class="lives">${hearts(b.lives, b.maxLives)}</div></div>${hp}${regenBox}</div>${rushBox}
    <div class="dir" style="margin-top:10px"><span class="flag">${esc(flagOf(q))}</span><span>Mot ${b.i + 1}/<span id="bcount">${n}</span>${chrono && !res ? ` · <b id="btime">${left}</b> s` : ''}</span></div>
    ${chrono && !res ? `<div class="tbar"><i id="tbar" style="width:${left / CHRONO_S * 100}%"></i></div>` : ''}
    ${promptBox(q, 'b' + b.i + q.id, res)}
    ${res ? (q.timeout ? `<div class="flash ko">Trop lent ! La réponse était <b>${esc(q.answers.join(' ou '))}</b></div>` : resultBox(q, q.ok)) : ''}
    <form id="bf" autocomplete="off" style="margin-top:14px">${answerInput(q, res ? (b.lives <= 0 ? 'Entrée pour voir le résultat' : 'Entrée pour continuer') : 'En ' + langName(q.al) + '…', res ? 'next' : 'done')}<div class="row"><button class="btn grow" type="submit">${res ? (b.lives <= 0 || b.i + 1 >= n ? 'Voir le résultat' : 'Continuer') : 'Attaquer'}</button></div></form>
  </div>`;
}

/* bestiary: every creature, numbered; "?" if never met, silhouette if met but not beaten */
function renderBest() {
  const list = BEASTS.filter(x => x.has), bs = cfg.beasts || {};
  const got = list.filter(x => captured(bs[x.id])).length, mast = list.filter(x => mastered(x, bs[x.id])).length;
  const card = be => {
    const e = bs[be.id] || {}, num = String(list.indexOf(be) + 1).padStart(3, '0');
    if (!e.seen) return `<button class="bcard" data-a="beast" data-k="${be.id}"><span class="num">N° ${num}</span><div class="bq">?</div><b>???</b></button>`;
    const c = captured(e), m = mastered(be, e);
    return `<button class="bcard${c ? ' on' : ''}${m ? ' mast' : ''}" data-a="beast" data-k="${be.id}"><span class="num">N° ${num}${modeIcon(be)}</span>${beastImg(be, 'bimg2' + (c ? '' : ' locked'))}<b>${esc(be.name)}</b>${c ? rarChip(be) : '<span class="hint">Pas encore vaincu</span>'}</button>`;
  };
  // sorting: by number, origin, rarity or type of fight (a creature with two rules is in both groups)
  const sort = ui.bestSort || 'num';
  const groups = sort === 'origin' ? REGIONS.map(r => [r, list.filter(b => b.reg === r)])
    : sort === 'rar' ? RARS.map(r => [r, list.filter(b => b.rar === r)])
    : sort === 'rule' ? Object.keys(RULE_NAMES).map(r => [RULE_NAMES[r], list.filter(b => b.rules.includes(r))])
    : [['', list]];
  const cards = groups.filter(g => g[1].length).map(([t, l]) => `${t ? `<h3 class="bgh">${esc(t)} <span class="note">${l.filter(b => captured(bs[b.id])).length}/${l.length}</span></h3>` : ''}<div class="bgrid">${l.map(card).join('')}</div>`).join('');
  const sorts = [['num', 'Numéro'], ['origin', 'Origine'], ['rar', 'Rareté'], ['rule', 'Type de combat']].map(([k, n]) => `<button class="chip" data-a="bestsort" data-k="${k}" aria-pressed="${sort === k}">${n}</button>`).join('');
  return `<section><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Bestiaire</h2><button class="btn ghost" data-a="bestback">Retour</button></div>
    <div class="bcount"><div><b>${got}/${list.length}</b><span>capturées</span></div><div><b>${mast}/${list.length}</b><span>maîtrisées</span></div></div>
    <p class="note" style="margin-top:0">Une créature est <b>capturée</b> dès ta première victoire, et <b>maîtrisée</b> quand tu l'as battue à vue et à l'ouïe (ou dans son seul mode pour celles qui ne se chassent qu'à vue ou qu'à l'ouïe).</p>
    <p class="note">Chaque créature battue rejoint ton bestiaire. Certaines sont rares, d'autres ne sortent que la nuit, à la pleine lune ou à certaines périodes de l'année.</p>
    <div class="fl" style="margin:8px 0 4px">${sorts}</div>
    ${cards}</section>${renderBeastView()}`;
}
function renderBeastView() {
  const id = ui.beastView, be = id && beast(id);
  if (!be) return '';
  const e = (cfg.beasts || {})[id] || {}, num = String(BEASTS.filter(x => x.has).indexOf(be) + 1).padStart(3, '0');
  const date = t => new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  let body;
  if (!e.seen) body = `<div class="q">?</div><b class="big2">N° ${num} · ???</b><p>Tu n'as pas encore croisé cette créature. Continue la chasse !</p>`;
  else if (!captured(e)) body = `${beastImg(be, 'locked')}<b class="big2">${esc(be.name)}</b><p>N° ${num} · ${esc(be.from)}</p><p>Rencontrée, mais pas encore vaincue.</p>`;
  else {
    const seal = (k, n, on) => `<span class="seal${on ? ' on' : ''}">Vaincu ${n}</span>`;
    const seals = be.mode === 'both' ? seal('w', 'à vue', e.wins) + seal('e', 'à l\'ouïe', e.winsE) : be.mode === 'w' ? seal('w', 'à vue', e.wins) : seal('e', 'à l\'ouïe', e.winsE);
    body = `${beastImg(be, '')}<b class="big2">${esc(be.name)}</b><p>N° ${num} · ${esc(be.from)} · ${rarChip(be)}</p>
      <div class="seals">${seals}</div>${be.mode !== 'both' ? `<p class="hint">Ne se chasse qu'${be.mode === 'w' ? 'à vue' : 'à l\'ouïe'}.</p>` : ''}
      <div class="lore"><h4>La légende</h4><p>${esc(be.story)}</p>${be.meaning ? `<h4>Ce que raconte la légende</h4><p>${esc(be.meaning)}</p>` : ''}<h4>Le savais-tu ?</h4><p>${esc(be.fact)}</p>${be.origin ? `<h4>Origine</h4><p>${esc(be.origin)}</p>` : ''}</div>
      <div class="rules">${be.rules.map(r => `<span>${esc(RULES[r])}</span>`).join('')}</div><p class="hint">${plural((e.wins || 0) + (e.winsE || 0), 'victoire', 'victoires')} · première le ${date(e.first)}</p>`;
  }
  return `<div class="bview bb" data-a="bclose"><button class="xclose" data-a="bclose" aria-label="Fermer">×</button><div>${body}<div class="row center" style="margin-top:10px"><button class="btn" data-a="bclose">Fermer</button></div></div></div>`;
}

/* duel */
function duelStart() {
  const n1 = ($('#d-n1')?.value || '').trim() || cfg.duelNames?.[0] || 'Joueur 1';
  const n2 = ($('#d-n2')?.value || '').trim() || cfg.duelNames?.[1] || 'Joueur 2';
  if (n1 !== cfg.duelNames?.[0] || n2 !== cfg.duelNames?.[1]) { cfg.duelNames = [n1, n2]; saveCfg(); }
  const qs = [], used = [];
  for (let i = 0; i < 10; i++) { const q = pickQ(used); if (!q || used.includes(q.id)) break; used.push(q.id); qs.push(q); }
  if (qs.length < 3) { toast('Il faut au moins 3 mots dans ta sélection pour un duel.'); return; }
  ui.duel = { state: 'turn', p: 0, qs, i: 0, scores: [0, 0], phase: 'ask', names: [n1, n2] };
  document.activeElement?.blur?.();
  render();
}
function duelPlay() { const d = ui.duel; d.state = 'play'; d.i = 0; d.phase = 'ask'; d.given = ''; ui.toCard = true; render(); }
function duelAnswer(val) {
  const d = ui.duel;
  if (!d || d.state !== 'play') return;
  if (d.phase === 'res') {
    d.i++;
    if (d.i >= d.qs.length) {
      if (d.p === 0) { d.p = 1; d.state = 'turn'; }
      else { d.state = 'end'; cfg.stats.duels = (cfg.stats.duels || 0) + 1; if (d.qs.length === 10 && Math.min(...d.scores) === 0 && Math.max(...d.scores) === 10) award('fair-play'); saveCfg(); confetti(); celebrate(); }
      document.activeElement?.blur?.();
      render(); return;
    }
    d.phase = 'ask'; ui.toCard = true; render(); return;
  }
  if (!val.trim()) return;
  const q = d.qs[d.i];
  d.ok = check(val, q); d.given = val;
  if (d.ok) d.scores[d.p]++;
  d.phase = 'res';
  render();
}
function renderDuel() {
  const d = ui.duel || (ui.duel = { state: 'setup' });
  const sword = `<svg width="46" height="46" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="var(--btn)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/></svg>`;
  const names = cfg.duelNames || ['Joueur 1', 'Joueur 2'];
  if (d.state === 'setup') return `<div class="card done game">${sword}<b class="big">Duel</b><p>Les mêmes 10 mots pour chacun, chacun son tour sur ce téléphone. Le meilleur score gagne. Le duel ne change pas ta progression.</p>
    <div class="two" style="text-align:left"><div><label for="d-n1">Joueur 1</label><input id="d-n1" value="${esc(names[0])}"></div><div><label for="d-n2">Joueur 2</label><input id="d-n2" value="${esc(names[1])}"></div></div>
    <div class="row center"><button class="btn" data-a="duelgo">Lancer le duel</button></div></div>`;
  if (d.state === 'turn') return `<div class="card done game">${sword}<p class="hint">${d.p === 0 ? 'Premier joueur' : `Passe le téléphone. ${esc(d.names[0])} a fait ${d.scores[0]}/${d.qs.length}.`}</p><b class="big">À ${esc(d.names[d.p])} de jouer</b><p>${plural(d.qs.length, 'mot', 'mots')} à traduire.</p><div class="row center"><button class="btn" data-a="duelplay">C'est parti</button></div></div>`;
  if (d.state === 'end') {
    const [a, b2] = d.scores, win = a === b2 ? null : a > b2 ? 0 : 1;
    return `<div class="card done game">${sword}<b class="big">${win === null ? 'Égalité !' : `${esc(d.names[win])} gagne !`}</b><div class="duelscore"><div><span>${esc(d.names[0])}</span><b>${a}</b></div><div><span>${esc(d.names[1])}</span><b>${b2}</b></div></div><div class="row center"><button class="btn" data-a="duelgo">Revanche</button><button class="btn ghost" data-a="duelsetup">Changer les joueurs</button></div></div>`;
  }
  const q = d.qs[d.i], res = d.phase === 'res';
  const qq = { ...q, given: d.given };
  return `<div class="card ${res ? (d.ok ? 'ok' : 'ko') : ''}">
    <div class="dir"><span class="flag">${esc(d.names[d.p])} · ${esc(flagOf(q))}</span><span>Mot ${d.i + 1}/${d.qs.length} · <b>${d.scores[d.p]}</b> pt${d.scores[d.p] > 1 ? 's' : ''}</span></div>
    ${promptBox(q, 'd' + d.p + '-' + d.i, res)}
    ${res ? resultBox(qq, d.ok) : ''}
    <form id="df" autocomplete="off" style="margin-top:14px">${answerInput(q, res ? 'Entrée pour continuer' : 'En ' + langName(q.al) + '…', res ? 'next' : 'done')}<div class="row"><button class="btn grow" type="submit">${res ? (d.i + 1 >= d.qs.length ? 'Terminer' : 'Mot suivant') : 'Valider'}</button></div></form>
  </div>`;
}
const trackSeg = () => `<div class="seg" role="group" aria-label="Façon de réviser"><button data-a="revtrack" data-k="w" aria-pressed="${TR === 'w'}">Vue</button><button data-a="revtrack" data-k="e" aria-pressed="${TR === 'e'}">Ouïe</button></div>`;
const modeBar = () => trackSeg() + `<div class="modes">${MODES.map(([k, l]) => `<button class="mode" data-a="mode" data-k="${k}" aria-pressed="${(ui.mode || 'rev') === k}">${l}</button>`).join('')}</div>`;

/* ---------- backup ---------- */
const backupJSON = () => JSON.stringify({ app: 'mon-vocabulaire', v: 1, savedAt: new Date().toISOString(), cfg, words: [...words.values()] });
function readBackup(text) {
  try { const b = JSON.parse(String(text).trim()); if (b && b.app === 'mon-vocabulaire' && Array.isArray(b.words)) return b; } catch (e) {}
  return null;
}
function applyBackup(b) {
  [...words.values()].forEach(w => backend.del(w));
  words = new Map();
  b.words.forEach(w => { if (w && w.id && Array.isArray(w.en) && Array.isArray(w.fr)) { words.set(w.id, w); backend.put(w); } });
  const rev = cfg.rev || 0;
  cfg = mergeCfg(b.cfg || {}); cfg.rev = rev; saveCfg();
  applyTheme(); restartSession();
}
function downloadBackup() {
  const blob = new Blob([backupJSON()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sauvegarde-vocabulaire-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Sauvegarde téléchargée');
}

/* ---------- home: the score band, then one tile per page ---------- */
const HICO = {
  hunt: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6"/><path d="m16 16 4 4"/><path d="m19 21 2-2"/>',
  lib: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  rev: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  prog: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  add: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  best: '<path d="M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M9.5 7.5c1-1 3-1 4 0M9 11h.01M14 11h.01M10 13.5c1 .7 2.5.7 3.5 0"/>',
  set: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>'
};
function renderHome() {
  const ico = k => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HICO[k]}</svg>`;
  const due = [...words.values()].filter(w => cfg.filt.on.includes(wLang(w)) && isDue(w)).length;
  const got = BEASTS.filter(x => captured((cfg.beasts || {})[x.id])).length;
  const t = (v, name, sub) => `<button class="htile" data-a="goview" data-v="${v}"><span class="hic">${ico(v)}</span><b>${name}</b>${sub ? `<small>${sub}</small>` : ''}</button>`;
  return `<section class="home">
    <div class="hgrid">${t('hunt', 'Monstres', 'Chasse et boss')}${t('lib', 'Bibliothèque', plural(words.size, 'mot', 'mots'))}</div>
    ${dailyTile()}
    <button class="hbig" data-a="goview" data-v="rev"><span class="hic">${ico('rev')}</span><span><b>Réviser</b><small>${due ? plural(due, 'mot à revoir', 'mots à revoir') : 'Tout est à jour'}</small></span></button>
    <div class="hgrid">${t('prog', 'Progrès', 'Calendrier et succès')}${t('add', 'Ajouter', 'Nouveaux mots')}${t('best', 'Bestiaire', `${got}/${BEASTS.length} créatures`)}${t('set', 'Réglages', '')}</div>
  </section>`;
}
/* ---------- render ---------- */
function renderHeader() {
  const all = [...words.values()];
  const sc = score();
  $('#sScore').textContent = fmt(sc);
  $('#score').classList.toggle('pop', popScore); popScore = false;
  const st = streakNow(), tc = todayCount(), g = nextTier(tc) || TIERS[TIERS.length - 1], tr = tierOfN(tc);
  const flame = '<svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true"><path d="M7 0c1 3 5 5 5 9.5A5 5 0 0 1 2 9.5C2 7 4 6 4 4c1.5 1 2 2.5 2 3.5C7.5 6 7.5 3 7 0z" fill="var(--accent)"/></svg>';
  $('#sStreak').innerHTML = `${ring(tc / g, 20, 3.5)}<span><b>${fmt(tc)}/${g}</b> aujourd'hui${tr >= 0 ? ` · palier ${tr + 1}` : ''}</span><span class="sep">·</span>${flame}<span>${st ? `<b>${plural(st, 'jour', 'jours')}</b> d'affilée` : 'série à lancer'}</span>`;
  const lb = cfg.lastBadge;
  $('#sBest').textContent = 'points · ' + titleOf(sc);
  $('#sTrack').innerHTML = TR === 'e' ? `Ouïe · <b>${fmt(scoreE())}</b> pts` : `Vue · <b>${fmt(scoreW())}</b> pts`;
  $('#lastBtn').innerHTML = lb ? `<img src="badge-${esc(lb.img)}.webp" alt="">` : '';
  swapDark($('#lastBtn'));
  $('#lastBtn').style.visibility = lb ? '' : 'hidden';
  const counts = INTER.map((_, i) => all.filter(w => lvlOf(w) === i).length);
  const max = Math.max(1, ...counts);
  const crown = '<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 11 2 2l4.5 4L9 0l2.5 6L16 2l1 9z" fill="var(--accent)"/></svg>';
  $('#boxes').innerHTML = counts.map((c, i) => `<div class="bx${i === TOP ? ' trophy' : ''}${i === popBox ? ' pop' : ''}" title="${plural(c, 'mot', 'mots')} · ${PTS[i]} pts chacun"><i style="height:${Math.round(c / max * 100)}%"></i>${i === TOP ? crown : ''}<b>${c}</b><small>${BOXL[i]}</small></div>`).join('');
  popBox = -1;
  document.querySelectorAll('nav.bottom button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === view || (b.dataset.v === 'rev' && view === 'ear') || (b.dataset.v === 'hunt' && view === 'best')));
  $('#gear').setAttribute('aria-pressed', view === 'set');
  document.body.classList.toggle('sub', view !== 'home');
  $('#pTitle').textContent = PAGE_NAMES[view] || '';
  $('#mPts').textContent = fmt(sc) + ' pts';
}
const PAGE_NAMES = { daily: 'Mots du jour', rev: 'Réviser', ear: 'Réviser', hunt: 'Monstres', lib: 'Bibliothèque', add: 'Ajouter', help: 'Les points', prog: 'Progrès', best: 'Bestiaire', coll: 'Succès', set: 'Réglages' };
function ansChips() {
  const f = cfg.filt, act = cfg.langs.filter(l => f.on.includes(l.id)), S = answerLangs();
  const opts = [['fr', 'Français'], ...act.map(l => [l.id, l.name])].map(([v, l]) => [v, l, !f.mix && S.includes(v)]);
  opts.push(['mix', 'Mélange', f.mix]);
  return opts.map(([v, l, p]) => `<button class="chip" data-a="ans" data-val="${v}" aria-pressed="${p}">${esc(l)}</button>`).join('');
}
function renderFilters() {
  const f = cfg.filt, on = f.on;
  const arrow = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  if (f.hide) {
    const th = on.length === 1 && ui.theme !== 'all' ? getLib(ui.theme).name : 'tous les thèmes';
    const S = f.mix ? 'mélange' : answerLangs().map(langName).join(', ');
    const sum = `${cfg.langs.filter(l => on.includes(l.id)).map(l => l.name).join(', ')} · ${th} · réponse en ${S}`;
    return `<button class="fsum" data-a="fold" aria-expanded="false"><span>${esc(sum)}</span>${arrow}</button>`;
  }
  let h = `<div class="filters"><button class="fold" data-a="fold" aria-expanded="true" aria-label="Cacher les choix">${arrow}</button>`;
  if (cfg.langs.length > 1) h += `<div class="fl"><span>Bibliothèques</span>${cfg.langs.map(l => `<button class="chip" data-a="tog" data-l="${l.id}" aria-pressed="${on.includes(l.id)}">${esc(l.name)}</button>`).join('')}</div>`;
  if (on.length === 1 && libsOf(on[0]).length > 1) {
    const tri = `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style="transform:rotate(${ui.themeOpen ? 90 : 0}deg)"><path d="M3 1.5 9.5 6 3 10.5z" fill="currentColor"/></svg>`;
    const all = [['all', 'Tous'], ...libsOf(on[0]).map(l => [l.id, l.name])];
    const shown = ui.themeOpen ? all : all.filter(([v]) => v === ui.theme);
    h += `<div class="fl"><button class="tlab" data-a="topen" aria-expanded="${!!ui.themeOpen}">Thème ${tri}</button>${shown.map(([v, l]) => `<button class="chip" data-a="theme" data-val="${v}" aria-pressed="${ui.theme === v}">${esc(l)}</button>`).join('')}</div>`;
  }
  h += `<div class="fl"><span>Répondre en</span>${ansChips()}</div>`;
  return h + '</div>';
}
function renderRev() {
  if (!words.size) return `<div class="empty"><h2>Ta boîte est vide</h2><p>Ajoute tes premiers mots pour commencer à réviser.</p><button class="btn" data-a="goadd">Ajouter des mots</button></div>`;
  if (!MODES.some(m => m[0] === ui.mode)) ui.mode = 'rev';
  const mode = ui.mode;
  if (mode === 'verbs') return modeBar() + renderVerbMode();
  if (mode !== 'rev') return modeBar() + renderFilters() + (mode === 'sprint' ? renderSprint() : renderDuel());
  const s = session;
  const head = modeBar() + renderFilters();
  if (s && s.focus && s.state === 'done') return head + `<div class="card done"><b class="big">Série terminée !</b>
      <div class="sum"><span>${plural(s.done, 'réponse', 'réponses')}</span><span>${s.good} justes</span><span class="pts">${s.gained >= 0 ? '+' : ''}${s.gained} pts</span></div>
      <div class="row"><button class="btn" data-a="rerev">Reprendre la révision du jour</button>${s.focusLabel === 'Mots du jour' ? '<button class="btn ghost" data-a="goview" data-v="home">Retour à l\'accueil</button>' : '<button class="btn ghost" data-a="goweak">Retour aux points faibles</button>'}</div></div>`;
  if (!s || s.state === 'done') {
    const any = [...words.values()].some(inFilter);
    return head + `<div class="card done"><b class="big">${s && s.done ? 'Bravo !' : 'Tout est à jour'}</b>
      ${s && s.done ? `<div class="sum"><span>${plural(s.done, 'réponse', 'réponses')}</span><span>${s.good} justes</span><span>meilleure série : ${s.bestCombo}</span><span class="pts">${s.gained >= 0 ? '+' : ''}${s.gained} pts</span></div>` : `<p class="hint">${any ? "Aucun mot à revoir aujourd'hui dans cette sélection." : 'Aucun mot dans cette sélection.'}</p>`}
      ${any ? `<p>Les mots du jour sont faits. Continue sur toute ta sélection : les mots les plus fragiles sortent plus souvent.</p>
      <button class="btn" data-a="extra">Continuer l'entraînement</button>` : ''}</div>`;
  }
  const w = words.get(s.cur.id);
  if (!w) { next(); return renderRev(); }
  const q = s.cur, ansName = langName(q.al);
  const prompt = q.prompt.join(' / ');
  const cls = s.state === 'right' ? 'ok' : s.state === 'wrong' ? 'ko' : '';
  const move = q.to !== q.from ? ` · case ${BOXL[q.to]}` : '';
  const flagTxt = flagOf(q);
  let fb = '';
  if (s.state === 'right') fb = `<div class="fb ok">Juste ! <span class="pts">${q.delta > 0 ? '+' + q.delta + ' pts' : ''}</span>${move}${q.to === TOP && q.from !== TOP ? ' · mot maîtrisé !' : ''}${q.altHit ? `<small>« ${esc(q.prompt.join(' / '))} » se dit aussi comme ça, mais ici on attendait <b>${esc(q.answers.join(' ou '))}</b>. Ajoute un indice dans Bibliothèque › À préciser pour lever le doute.</small>` : q.loose ? `<small>Bonne réponse ! Orthographe exacte : ${esc(q.answers.join(' ou '))}</small>` : q.answers.length > 1 ? `<small>Toutes les réponses : ${esc(q.answers.join(' ou '))}</small>` : ''}</div>`;
  if (s.state === 'wrong') fb = `<div class="fb ko">Ta réponse : <span class="yours">${esc(q.given)}</span><span class="right">${esc(q.answers.join(' ou '))}</span>${q.conf ? `<small class="conf">Attention, tu as confondu : « ${esc(q.conf.said)} » veut dire « ${esc(q.conf.is)} ».</small>` : ''}<small>${q.delta < 0 ? `<span class="pts">${q.delta} pts</span> · ` : ''}retour en case Nouv.</small>${mustRetype(q) ? `<small><b>Recopie ${q.answers.flatMap(variants).length > 1 ? 'une de ces réponses' : 'la bonne réponse'} pour continuer.</b></small>` : ''}</div>`;
  const retype = s.state === 'wrong' && mustRetype(q);
  if (s.state === 'ask') autoSay('q' + s.done + q.id, q.prompt[0], q.pl); else autoSay('a' + s.done + q.id, q.answers[0], q.al);
  const ph = s.state === 'ask' ? 'En ' + ansName + '…' : retype ? 'Recopie en ' + ansName + '…' : 'Entrée pour le mot suivant';
  const prog = s.extra ? `Entraînement libre · ${s.done}` : s.focus ? `${esc(s.focusLabel || 'Points faibles')} · encore ${s.queue.length + (s.state === 'ask' ? 1 : 0)}` : `Encore ${s.queue.length + (s.state === 'ask' ? 1 : 0)} à revoir`;
  const party = ui.celebrate ? `<div class="party"><b>Ton premier mot maîtrisé !</b><p>Ça fait au moins 2 mois que tu révises régulièrement. Bravo, continue comme ça.</p>${SUPPORT_URL ? `<p>Si l'appli t'aide à progresser, tu peux soutenir son développement.</p><div class="row"><a class="btn" href="${esc(SUPPORT_URL)}" target="_blank" rel="noopener">Soutenir l'appli</a><button class="btn ghost" type="button" data-a="party">Plus tard</button></div>` : `<div class="row"><button class="btn" type="button" data-a="party">Merci !</button></div>`}</div>` : '';
  return head + party + `<div class="card ${cls}">
    <div class="dir"><span class="flag">${esc(flagTxt)}</span><span>${s.combo >= 3 ? `<span class="combo">Série de ${s.combo}</span> · ` : ''}${prog}</span></div>
    ${TR === 'e' && s.state === 'ask' ? promptBox(q, 'r' + s.done + q.id, false) : `<div class="word" lang="${esc(langCode(q.pl))}">${esc(prompt)}</div>${sayBtn(q.prompt[0], q.pl)}`}
    ${fb}${s.state !== 'ask' ? sayBtn(q.answers[0], q.al, 'Écouter la réponse') : ''}
    <form id="f" autocomplete="off" style="margin-top:14px">
      <input id="ans" lang="${esc(langCode(q.al))}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${s.state === 'ask' || retype ? 'done' : 'next'}" placeholder="${esc(ph)}" aria-label="Ta réponse en ${esc(ansName)}">
      <div class="row">${s.state === 'ask' ? `<button class="btn grow" type="submit">Vérifier</button>` : retype ? `<button class="btn grow" type="submit">Valider</button>` : `<button class="btn grow" type="submit" id="nextBtn">Mot suivant</button>`}</div>
      ${s.state === 'wrong' && q.addTo ? `<div class="row"><button class="btn link" type="button" data-a="mine">Ma réponse était juste aussi : l'ajouter</button></div>` : ''}
    </form>
  </div>`;
}
function libOptions(lang, sel) {
  return libsOf(lang).map(l => `<option value="${l.id}"${l.id === sel ? ' selected' : ''}>${esc(l.name)}</option>`).join('');
}
function renderLibWords() {
  const lang = ui.libLang, L = getLang(lang), q = norm(ui.q);
  const ws = [...words.values()].filter(w => wLang(w) === lang && (!q || [...w.en, ...w.fr].some(x => norm(x).includes(q))));
  const libs = libsOf(lang);
  const orphan = ws.filter(w => !libs.some(l => l.id === wLib(w)));
  const when = w => isDue(w) ? "à revoir aujourd'hui" : (d => d <= 1 ? 'demain' : `dans ${d} jours`)(Math.round((midnight(w.due) - midnight(Date.now())) / DAY));
  const row = w => `<li><button class="item" data-a="open" data-id="${w.id}" aria-expanded="${ui.openId === w.id}"><span class="t" lang="${esc(L.code)}">${esc(w.en.join(' / '))}</span><span class="fr">${esc(w.fr.join(' / '))}</span>
      <span class="lv" aria-label="Case ${BOXL[w.lvl]}">${INTER.slice(1).map((_, i) => `<i class="${i < w.lvl ? 'on' : ''}${i === TOP - 1 && w.lvl === TOP ? ' top' : ''}"></i>`).join('')}</span></button>
      ${ui.openId === w.id ? `<form class="edit" data-id="${w.id}" id="ef">
        <div class="two"><div><label for="e-t">${esc(L.name)}</label><input id="e-t" value="${esc(w.en.join(' / '))}"></div>
        <div><label for="e-fr">Français (sépare par /)</label><input id="e-fr" value="${esc(w.fr.join(' / '))}"></div></div>
        <label for="e-lib">Thème</label><select id="e-lib">${libOptions(lang, wLib(w))}</select>
        <div class="meta">${when(w)} · case ${BOXL[w.lvl]} · ${w.ok} juste(s), ${w.ko} erreur(s)</div>
        <div class="row"><button class="btn" type="submit">Enregistrer</button><button class="btn ghost" type="button" data-a="del" data-id="${w.id}">Supprimer</button></div>
      </form>` : ''}</li>`;
  const libBlock = l => {
    // numbers in increasing order (1, 2, 3… then 1er, 2e…), everything else alphabetical
    const num = w => { const f = w.fr.find(x => /^\s*\d/.test(x)); if (!f) return null; const m = f.replace(/\s/g, '').match(/^(\d+)(er|re|e|ème)?/i); return m ? (m[2] ? 1e12 : 0) + Number(m[1]) : null; };
    const lw = ws.filter(w => wLib(w) === l.id).sort((a, b) => { const x = num(a), y = num(b); if (x !== null && y !== null) return x - y; if (x !== null) return -1; if (y !== null) return 1; return a.en[0].localeCompare(b.en[0]); });
    if (q && !lw.length) return '';
    const n = [...words.values()].filter(w => wLib(w) === l.id).length;
    const editing = ui.editLib === l.id;
    return `<div class="libh"><h3>${esc(l.name)} <small>${n}</small></h3><button class="btn ghost small" data-a="editlib" data-id="${l.id}">${editing ? 'Fermer' : 'Modifier'}</button></div>
      ${editing ? `<form class="panel" id="lf" data-id="${l.id}"><label for="l-n" style="margin-top:0">Nom du thème</label><input id="l-n" value="${esc(l.name)}">
        <div class="row"><button class="btn small" type="submit">Enregistrer</button>${ui.confirm === 'lib:' + l.id ? `<button class="btn danger small" type="button" data-a="dellib" data-id="${l.id}">Confirmer : supprimer ${plural(n, 'mot', 'mots')}</button>` : `<button class="btn ghost small" type="button" data-a="askdel" data-k="lib:${l.id}">Supprimer le thème</button>`}</div></form>` : ''}
      <ul class="list">${lw.map(row).join('')}</ul>`;
  };
  const head = `<input id="q" type="search" placeholder="Chercher un mot…" value="${esc(ui.q)}" aria-label="Chercher">
    ${ui.newLib ? `<form class="panel" id="nl"><label for="n-n" style="margin-top:0">Nouveau thème en ${esc(lower(L.name))}</label><input id="n-n" placeholder="ex. Chantier, Leçon 6, Verbes…"><div class="row"><button class="btn small" type="submit">Créer</button><button class="btn ghost small" type="button" data-a="newlib">Annuler</button></div></form>`
      : `<div class="libtools"><button class="btn ghost small" data-a="newlib">+ Nouveau thème</button><button class="btn ghost small" data-a="autosort">Ranger automatiquement</button></div>
      ${ui.aiSort ? `<div class="panel"><b>Ranger avec une IA</b>
        <p class="hint" style="margin-top:4px">L'IA range tes mots selon leur sens, ce qui marche mieux que le rangement automatique pour les mots à double sens. 1. Copie la demande. 2. Colle-la dans Claude, ChatGPT ou Gemini. 3. Colle sa réponse ci-dessous.</p>
        <div class="row"><button class="btn small" data-a="aisortcopy">Copier la demande</button></div>
        <form id="aisortimp"><textarea id="ais-r" rows="6" placeholder="# Maison&#10;3, 8, 15"></textarea><div class="row"><button class="btn small" type="submit">Ranger mes mots</button><button class="btn ghost small" type="button" data-a="aisort">Fermer</button></div></form></div>`
        : `<button class="linkbtn" data-a="aisort">Ranger avec une IA</button>`}`}`;
  // a search shows the matching words at once, whatever their theme
  if (q) return `<section>${head}
    ${ws.length ? `<ul class="list">${ws.sort((a, b) => a.en[0].localeCompare(b.en[0])).map(row).join('')}</ul>` : '<p class="note">Aucun mot ne correspond.</p>'}</section>`;
  // one theme open: its own page
  const open = ui.libOpen === '_none' ? (orphan.length ? { id: '_none', name: 'Sans thème' } : null) : libs.find(l => l.id === ui.libOpen);
  if (open) {
    const n = open.id === '_none' ? orphan.length : ws.filter(w => wLib(w) === open.id).length;
    return `<section><button class="back" data-a="libclose"><span aria-hidden="true">←</span> Thèmes</button>
      ${open.id === '_none' ? `<div class="libh"><h3>Sans thème <small>${n}</small></h3></div><ul class="list">${orphan.map(row).join('')}</ul>` : libBlock(open)}
      ${n ? `<div class="row"><button class="btn grow" data-a="librev" data-id="${open.id}">Réviser ce thème</button></div>` : '<p class="note">Aucun mot dans ce thème pour l’instant.</p>'}</section>`;
  }
  ui.libOpen = null;
  const tile = (id, name, n) => `<button class="ltile" data-a="libopen" data-id="${id}"><span class="lic" aria-hidden="true">${libIcon(name)}</span><b>${esc(name)}</b><small>${plural(n, 'mot', 'mots')}</small></button>`;
  return `<section>${head}
    ${ws.length ? `<div class="ltiles">${libs.map(l => tile(l.id, l.name, ws.filter(w => wLib(w) === l.id).length)).join('')}${orphan.length ? tile('_none', 'Sans thème', orphan.length) : ''}</div>`
      : `<p class="note">Aucun mot dans cette bibliothèque pour l’instant.</p>${libs.length ? `<div class="ltiles">${libs.map(l => tile(l.id, l.name, 0)).join('')}</div>` : ''}`}
  </section>`;
}
/* sorting the words into themes with an AI: numbered list out, "# Theme" + numbers back */
function sortWordsOf(lang) { return [...words.values()].filter(w => wLang(w) === lang).sort((a, b) => a.en[0].localeCompare(b.en[0])); }
function sortPrompt(lang) {
  const L = getLang(lang), ws = sortWordsOf(lang);
  const mine = libsOf(lang).map(l => l.name).filter(n => !/^(divers|sans th[eè]me)$/i.test(n));
  const base = uniq([...mine, ...THEMES.map(t => t[0]), 'Verbes', 'Adjectifs']);
  return `Range ces ${ws.length} mots de vocabulaire (${L.name} = français) par thèmes, comme dans un manuel scolaire.

Règles :
- Range chaque mot là où un élève irait naturellement le chercher, selon son sens le plus courant. Par exemple « phone number » va avec le téléphone ou les informations personnelles, pas avec les nombres, et « 3D printer » va avec les objets ou la technologie.
- « Chiffres et nombres » ne contient que les vrais nombres (one, twenty, first…).
- Utilise de préférence ces thèmes : ${base.join(', ')}. Tu peux en créer d'autres si c'est vraiment utile (par exemple Animaux, Vêtements, Météo), mais garde des thèmes assez larges : au moins 5 mots par thème.
- Chaque mot va dans un seul thème. N'oublie aucun numéro.

Réponds UNIQUEMENT dans ce format, sans aucun autre texte :
# Nom du thème
numéro, numéro, numéro
# Autre thème
numéro, numéro

Les mots :
${ws.map((w, i) => `${i + 1}. ${w.en.join(' / ')} = ${w.fr.join(' / ')}`).join('\n')}`;
}
function parseSort(text, n) {
  const map = new Map(); let th = null;
  String(text).split('\n').forEach(line => {
    const t = line.replace(/\*\*/g, '').trim(); if (!t) return;
    const h = t.match(/^#+\s*(.+?)\s*:?\s*$/);
    if (h) { th = h[1].replace(/\s*\(\d+\)\s*$/, '').trim(); return; }
    if (!th) return;
    (t.match(/\d+/g) || []).forEach(x => { const i = +x; if (i >= 1 && i <= n && !map.has(i)) map.set(i, th); });
  });
  return map;
}
/* line icons for the theme tiles: chosen from the theme name */
const LIC = {
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  helmet: '<path d="M2 18h20"/><path d="M4 18v-3a8 8 0 0 1 16 0v3"/><path d="M10 7V5h4v2"/><path d="M12 7v4"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.2 12h4.3l1.5-3 3 6 1.5-3h7.3"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.05Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  case: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  tree: '<path d="M12 22v-7"/><path d="M17 15H7l3-4H8l4-6 4 6h-2l3 4z"/>',
  ball: '<circle cx="12" cy="12" r="10"/><path d="M4.9 4.9c3.9 3.9 3.9 10.3 0 14.2M19.1 4.9c-3.9 3.9-3.9 10.3 0 14.2"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  car: '<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  ask: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'
};
const LIC_RULES = [
  [/chiffre|nombre|number|math/, 'hash'], [/temps|calendrier|date|jour|heure|mois|semaine/, 'cal'], [/famille|relation|personne|gens/, 'users'],
  [/chantier|batiment|construction|btp/, 'helmet'], [/outil|bricol|electri|plomb/, 'wrench'], [/travail|bureau|metier|emploi|job|entreprise/, 'case'],
  [/maison|logement|appart|cuisine|chambre|meuble/, 'home'], [/nourriture|boisson|aliment|repas|cuisine|restaurant|fruit|legume/, 'food'],
  [/transport|voyage|vacance|aeroport|avion/, 'plane'], [/voiture|route|conduite|vehicule/, 'car'], [/corps|sante|medecin|hopital|maladie/, 'heart'],
  [/couleur/, 'palette'], [/argent|achat|magasin|course|shopping|banque|prix/, 'bag'], [/pays|langue|nationalit|monde|geograph/, 'globe'],
  [/ville|lieu|endroit|direction/, 'pin'], [/politesse|expression|salutation|phrase|conversation|dialogue/, 'chat'], [/verbe/, 'zap'],
  [/adjectif|description/, 'tag'], [/animal|animaux|bete/, 'paw'], [/meteo|climat|saison/, 'cloud'], [/vetement|habit|mode/, 'shirt'],
  [/lecon|cours|ecole|classe|leçon|etude/, 'cap'], [/nature|plante|jardin|foret|arbre/, 'tree'], [/sport|loisir|jeu/, 'ball'],
  [/informatique|ordinateur|technologie|internet|telephone/, 'screen'], [/musique|chanson/, 'music'], [/emotion|sentiment|caractere|humeur/, 'smile'],
  [/question/, 'ask'], [/demarche|papier|administratif|document/, 'doc'], [/possessif|pronom/, 'user'],
  [/metier|profession/, 'case'], [/societe|actualite/, 'users'],
  [/sans theme|divers|autre/, 'folder']
];
const libIcon = name => {
  const k = deaccent(String(name).toLowerCase());
  const hit = LIC_RULES.find(([re]) => re.test(k));
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${LIC[hit ? hit[1] : 'book']}</svg>`;
};
/* ---------- library: my words, weak points, to clarify, grammar, verbs ---------- */
const LIBTABS = [['mots', 'Mes mots'], ['faibles', 'Points faibles'], ['preciser', 'À préciser'], ['gram', 'Grammaire'], ['verbes', 'Verbes']];
function renderLib() {
  if (!ui.libLang || !cfg.langs.some(l => l.id === ui.libLang)) ui.libLang = cfg.langs[0].id;
  if (!LIBTABS.some(t => t[0] === ui.libTab)) ui.libTab = 'mots';
  const lang = ui.libLang, tab = ui.libTab;
  const head = `<div class="fl" style="margin-bottom:10px">${cfg.langs.map(l => `<button class="chip" data-a="liblang" data-id="${l.id}" aria-pressed="${l.id === lang}">${esc(l.name)}</button>`).join('')}<button class="chip add" data-a="golang">+ Langue</button></div>
    <div class="subtabs" role="tablist">${LIBTABS.map(([k, n]) => `<button class="chip" role="tab" data-a="libtab" data-k="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}</div>`;
  const body = tab === 'faibles' ? renderWeak(lang) : tab === 'preciser' ? renderAmbig(lang) : tab === 'gram' ? renderGram(lang) : tab === 'verbes' ? renderVerbs(lang) : renderLibWords();
  return `<section class="libhead">${head}</section>` + body;
}
const stOf = (w, tr) => tr === 'e' ? (w.e || { lvl: 0, ok: 0, ko: 0 }) : w;
const rateOf = st => { const t = (st.ok || 0) + (st.ko || 0); return t ? (st.ok || 0) / t : 1; };
function weakList(lang, tr) {
  return [...words.values()].filter(w => wLang(w) === lang).map(w => ({ w, st: stOf(w, tr) }))
    .filter(({ st }) => (st.ko || 0) > 0 && (st.lvl || 0) < TOP && rateOf(st) < .8)
    .sort((a, b) => (b.st.ko * (1 - rateOf(b.st))) - (a.st.ko * (1 - rateOf(a.st))) || (b.st.lastKo || 0) - (a.st.lastKo || 0))
    .slice(0, 30);
}
const shortDate = t => { if (!t) return '—'; const d = Math.round((midnight(Date.now()) - midnight(t)) / DAY); return d <= 0 ? "aujourd'hui" : d === 1 ? 'hier' : `il y a ${d} j`; };
function confPairs(lang) {
  return Object.entries(cfg.confus || {}).map(([k, c]) => ({ ...c, a: words.get(c.a), b: words.get(c.b) }))
    .filter(c => c.a && c.b && wLang(c.a) === lang && wLang(c.b) === lang).sort((x, y) => y.n - x.n || y.t - x.t).slice(0, 20);
}
// words that look almost the same (though / through), among the words already missed at least once
function lookAlikes(lang) {
  const all = [...words.values()].filter(w => wLang(w) === lang);
  const key = w => normT(noHint(w.en[0]), lang).replace(/\s+/g, ' ');
  const missed = all.filter(w => (w.ko || 0) + (w.e?.ko || 0) > 0);
  const out = [], seen = new Set();
  for (const a of missed) for (const b of all) {
    if (a === b) continue;
    const ka = key(a), kb = key(b), id = [a.id, b.id].sort().join('|');
    if (seen.has(id) || ka === kb || ka.length < 4 || kb.length < 4 || ka[0] !== kb[0]) continue;
    const d = lev(ka, kb), tol = Math.min(ka.length, kb.length) >= 6 ? 2 : 1;
    if (d <= tol) { seen.add(id); out.push({ a, b, d }); }
    if (out.length >= 15) return out;
  }
  return out;
}
function renderWeak(lang) {
  const tr = ui.weakTr || 'w', L = getLang(lang), list = weakList(lang, tr);
  const seg = `<div class="seg" role="group" aria-label="Parcours"><button data-a="weaktr" data-k="w" aria-pressed="${tr === 'w'}">Vue</button><button data-a="weaktr" data-k="e" aria-pressed="${tr === 'e'}">Ouïe</button></div>`;
  const table = list.length ? `<div class="tscroll"><table class="wtab"><thead><tr><th>${esc(L.name)}</th><th>Français</th><th>Erreurs</th><th>Réussite</th><th>Dernière erreur</th></tr></thead><tbody>
    ${list.map(({ w, st }) => `<tr><td lang="${esc(L.code)}"><b>${esc(w.en.join(' / '))}</b></td><td>${esc(w.fr.join(' / '))}</td><td>${st.ko}</td><td>${Math.round(rateOf(st) * 100)} %</td><td>${shortDate(st.lastKo)}</td></tr>`).join('')}</tbody></table></div>
    <div class="row"><button class="btn grow" data-a="weakrev">Réviser ces ${list.length} mots</button></div>`
    : `<p class="note">Aucun point faible ${tr === 'e' ? "à l'ouïe" : 'à la vue'} pour l'instant. Les mots que tu rates souvent apparaîtront ici.</p>`;
  const cp = confPairs(lang), la = lookAlikes(lang);
  const pair = (a, b, extra) => `<li class="cpair"><span><b lang="${esc(L.code)}">${esc(a.en.join(' / '))}</b> = ${esc(a.fr.join(' / '))}</span><span class="vs">↔</span><span><b lang="${esc(L.code)}">${esc(b.en.join(' / '))}</b> = ${esc(b.fr.join(' / '))}</span>${extra ? `<small>${extra}</small>` : ''}</li>`;
  return `<section><h2>Les mots que tu rates le plus</h2>${seg}${table}</section>
  <section><h2>Les mots que tu confonds</h2>
    ${cp.length ? `<ul class="cpairs">${cp.map(c => pair(c.a, c.b, `confondus ${c.n} fois · ${shortDate(c.t)}`)).join('')}</ul><div class="row"><button class="btn ghost grow" data-a="confrev">Réviser ces paires</button></div>`
      : '<p class="note" style="margin-top:0">Quand ta réponse fausse est en fait la traduction d\'un autre de tes mots, l\'appli le note ici.</p>'}
    <h3 style="margin-top:18px">Des mots qui se ressemblent</h3>
    ${la.length ? `<ul class="cpairs">${la.map(c => pair(c.a, c.b)).join('')}</ul><div class="row"><button class="btn ghost grow" data-a="likerev">Réviser ces mots</button></div>`
      : '<p class="note" style="margin-top:0">Aucun mot presque identique parmi ceux que tu as déjà ratés.</p>'}
  </section>`;
}
// words sharing the same translation, at least one without a hint in brackets
function ambigGroups(lang) {
  const all = [...words.values()].filter(w => wLang(w) === lang), groups = [];
  const by = (side, keyf) => {
    const m = new Map();
    all.forEach(w => uniq(w[side].map(keyf)).forEach(k => { if (!k) return; if (!m.has(k)) m.set(k, []); m.get(k).push(w); }));
    m.forEach((ws, k) => { if (ws.length > 1 && ws.some(w => !hasHint(w[side]))) groups.push({ side, k, ws, label: noHint(ws[0][side].find(x => keyf(x) === k) || k).trim() }); });
  };
  by('fr', frBase);
  by('en', x => normT(noHint(x), lang));
  return groups.slice(0, 40);
}
function renderAmbig(lang) {
  const L = getLang(lang), gs = ambigGroups(lang);
  if (!gs.length) return `<section><h2>À préciser</h2><p class="note" style="margin-top:0">Rien à préciser : aucun de tes mots ne partage la même traduction sans indice.</p></section>`;
  const other = side => side === 'fr' ? 'en' : 'fr';
  return `<section><h2>À préciser</h2>
    <p class="note" style="margin-top:0">Ces mots ont la même traduction. Ajoute un petit indice entre parenthèses pour savoir lequel est attendu, par exemple « géographie » pour Map et « à jouer » pour Card.</p>
    ${gs.map(g => `<div class="ambig"><b class="amk">${esc(g.label)}</b>
      ${g.ws.map(w => `<form class="amrow" data-id="${w.id}" data-side="${g.side}" data-k="${esc(g.k)}"><span class="amw"${g.side === 'fr' ? ` lang="${esc(L.code)}"` : ''}>${esc(w[other(g.side)].join(' / '))}</span><span class="amcur">${esc(w[g.side].filter(x => (g.side === 'fr' ? frBase(x) : normT(noHint(x), lang)) === g.k).join(' / '))}</span>
        <input class="amin" placeholder="Indice" aria-label="Indice pour ${esc(w[other(g.side)][0])}" value="${esc(((w[g.side].find(x => /\(.+\)/.test(x)) || '').match(/\(([^)]*)\)/) || [])[1] || '')}"><button class="btn small" type="submit">OK</button></form>`).join('')}</div>`).join('')}
  </section>`;
}
/* grammar */
const userRules = lang => (cfg.gram || {})[lang] || [];
function gramCard(r, mine) {
  const open = ui.gramOpen === r.id;
  return `<li class="gcard${open ? ' open' : ''}"><button class="gtitle" data-a="gramopen" data-id="${esc(r.id)}" aria-expanded="${open}">${esc(r.title)}<span aria-hidden="true">${open ? '−' : '+'}</span></button>
    ${open ? `<div class="gbody"><p>${esc(r.rule)}</p>
      ${r.ex && r.ex.length ? `<ul class="gex">${r.ex.map(([a, b]) => `<li><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ''}</li>`).join('')}</ul>` : ''}
      ${r.trap ? `<p class="gtrap"><b>Le piège</b> ${esc(r.trap)}</p>` : ''}
      ${r.ai ? '<p class="note">Fiche créée avec une IA, à vérifier en cas de doute.</p>' : ''}
      ${mine ? `<div class="row"><button class="btn ghost small" data-a="gramedit" data-id="${esc(r.id)}">Modifier</button>${ui.confirm === 'gram:' + r.id ? `<button class="btn danger small" data-a="gramdel" data-id="${esc(r.id)}">Confirmer la suppression</button>` : `<button class="btn ghost small" data-a="askdel" data-k="gram:${esc(r.id)}">Supprimer</button>`}</div>` : ''}</div>` : ''}</li>`;
}
function gramPrompt(lang, topic) {
  const name = lower(getLang(lang).name), t = (topic || '').trim();
  return `${t ? `Écris une fiche de grammaire ${name} sur « ${t} »` : `Écris les 20 fiches de grammaire de base de la langue ${name}`}, pour un francophone débutant.

Réponds uniquement avec ${t ? 'la fiche' : 'les fiches'}, sans introduction ni conclusion, exactement sous cette forme :
## Titre de la fiche
Règle : la règle expliquée en 2 ou 3 phrases simples, sans jargon.
Exemple : phrase en ${name} = traduction en français
Exemple : phrase en ${name} = traduction en français
Exemple : phrase en ${name} = traduction en français
Piège : l'erreur la plus fréquente d'un francophone, en une phrase.

Règles :
- 3 ou 4 exemples courts par fiche.
- Pas de gras, pas de listes à puces, pas de numéros.`;
}
function parseGram(text) {
  const out = [];
  String(text).split(/^\s*#{1,3}\s*/m).map(x => x.trim()).filter(Boolean).forEach(block => {
    const lines = block.split('\n').map(x => x.trim()).filter(Boolean);
    const title = lines.shift().replace(/[*_]/g, '').trim();
    const r = { id: uid(), title, rule: '', ex: [], trap: '', ai: true };
    lines.forEach(l => {
      const m = l.replace(/^[-*•]\s*/, '').replace(/\*\*/g, '').match(/^(règle|exemple|piège)\s*:\s*(.*)$/i);
      if (!m) { if (!r.ex.length && !r.trap) r.rule = (r.rule + ' ' + l).trim(); return; }
      const k = m[1].toLowerCase(), v = m[2].trim();
      if (k.startsWith('r')) r.rule = v; else if (k.startsWith('p')) r.trap = v; else { const [a, b] = v.split(/\s+=\s+/); r.ex.push([a || v, b || '']); }
    });
    if (title && r.rule) out.push(r);
  });
  return out;
}
function renderGram(lang) {
  const L = getLang(lang), base = L.code === 'en' ? GRAM_EN : [], mine = userRules(lang);
  const cats = uniq(base.map(r => r.cat));
  const ed = ui.gramEdit ? mine.find(r => r.id === ui.gramEdit) : null;
  const form = ui.gramForm ? `<form class="panel" id="gramf"><label for="gr-t" style="margin-top:0">Titre</label><input id="gr-t" value="${esc(ed?.title || '')}" placeholder="ex. Les verbes en -ing">
      <label for="gr-r">La règle</label><textarea id="gr-r" rows="3">${esc(ed?.rule || '')}</textarea>
      <label for="gr-e">Exemples (un par ligne : phrase = traduction)</label><textarea id="gr-e" rows="4" placeholder="I'm working. = Je travaille.">${esc((ed?.ex || []).map(([a, b]) => b ? `${a} = ${b}` : a).join('\n'))}</textarea>
      <label for="gr-p">Le piège (facultatif)</label><input id="gr-p" value="${esc(ed?.trap || '')}">
      <div class="row"><button class="btn" type="submit">Enregistrer</button><button class="btn ghost" type="button" data-a="gramcancel">Annuler</button></div></form>` : '';
  const ai = ui.gramAi ? `<div class="panel"><label for="gai-t" style="margin-top:0">Sujet (laisse vide pour les fiches de base)</label><input id="gai-t" value="${esc(ui.gramTopic || '')}" placeholder="ex. le passé composé">
      <div class="row"><button class="btn small" data-a="gramcopy">Copier la demande</button></div>
      <p class="hint">Colle-la dans Claude, ChatGPT ou Gemini, puis colle sa réponse ci-dessous.</p>
      <form id="gramimp"><textarea id="gai-r" rows="6" placeholder="## Titre de la fiche&#10;Règle : …"></textarea><div class="row"><button class="btn small" type="submit">Créer les fiches</button><button class="btn ghost small" type="button" data-a="gramai">Fermer</button></div></form></div>` : '';
  return `<section><h2>Grammaire ${esc(lower(L.name))}</h2>
    ${base.length ? cats.map(c => `<h3>${esc(c)}</h3><ul class="glist">${base.filter(r => r.cat === c).map(r => gramCard(r, false)).join('')}</ul>`).join('')
      : `<p class="note" style="margin-top:0">Pas encore de fiches pour cette langue. Crée les fiches de base avec une IA en un instant.</p>`}
  </section>
  <section><h2>Mes règles</h2>
    ${mine.length ? `<ul class="glist">${mine.map(r => gramCard(r, true)).join('')}</ul>` : '<p class="note" style="margin-top:0">Ajoute tes propres règles, par exemple celles vues en cours.</p>'}
    ${form}${ai}
    ${!ui.gramForm && !ui.gramAi ? `<div class="row"><button class="btn ghost" data-a="gramadd">+ Ajouter une règle</button><button class="btn ghost" data-a="gramai">Créer avec une IA</button></div>` : ''}
  </section>`;
}
/* irregular verbs */
const verbsOf = lang => { const L = getLang(lang); const own = (cfg.verbs || {})[lang]; return own?.list?.length ? own.list : L.code === 'en' ? VERBS_EN : []; };
const verbLabels = lang => { const own = (cfg.verbs || {})[lang]; return own?.list?.length ? own.labels : VLAB_EN; };
const vst = (lang, b) => ((cfg.vstat || {})[lang] || {})[b] || { ok: 0, ko: 0 };
function verbPrompt(lang) {
  const name = lower(getLang(lang).name);
  return `Donne-moi la liste des 60 verbes irréguliers les plus courants en ${name}, pour un francophone.

Réponds uniquement avec la liste, sans introduction ni numéros. La première ligne indique les deux formes à apprendre, par exemple :
# Formes : Passé | Participe passé
Puis une ligne par verbe, exactement sous cette forme :
infinitif = traduction en français | forme 1 | forme 2

Règles :
- Choisis les deux formes les plus utiles à apprendre par cœur pour cette langue.
- Chaque verbe et chaque traduction commencent par une majuscule.
- Si une forme a deux variantes, sépare-les par « / ».`;
}
function parseVerbs(text) {
  let labels = ['Forme 1', 'Forme 2'];
  const list = [];
  String(text).split('\n').map(x => x.trim()).filter(Boolean).forEach(l => {
    const h = l.match(/^#+\s*formes?\s*:\s*(.+)$/i);
    if (h) { const p = h[1].split('|').map(x => x.trim()).filter(Boolean); if (p.length) labels = p; return; }
    const m = l.replace(/^[-*•]\s*/, '').match(/^(.+?)\s*=\s*(.+?)\s*\|\s*(.+)$/);
    if (!m) return;
    const f = m[3].split('|').map(x => x.trim()).filter(Boolean);
    if (f.length) list.push({ b: m[1].trim(), fr: cap(m[2].trim()), f });
  });
  return { labels: labels.slice(0, Math.max(1, ...list.map(v => v.f.length))), list };
}
function renderVerbs(lang) {
  const L = getLang(lang), list = verbsOf(lang), lab = verbLabels(lang), own = !!(cfg.verbs || {})[lang]?.list?.length;
  const ai = ui.verbAi ? `<div class="panel"><div class="row" style="margin-top:0"><button class="btn small" data-a="verbcopy">Copier la demande</button></div>
      <p class="hint">Colle-la dans Claude, ChatGPT ou Gemini, puis colle sa réponse ci-dessous.</p>
      <form id="verbimp"><textarea id="vai-r" rows="6" placeholder="# Formes : Passé | Participe passé&#10;Andare = Aller | andai | andato"></textarea><div class="row"><button class="btn small" type="submit">Créer la liste</button><button class="btn ghost small" type="button" data-a="verbai">Fermer</button></div></form></div>` : '';
  if (!list.length) return `<section><h2>Verbes irréguliers</h2><p class="note" style="margin-top:0">Pas encore de liste pour cette langue. Crée-la avec une IA : l'appli prépare la demande.</p>${ai || '<div class="row"><button class="btn" data-a="verbai">Créer la liste avec une IA</button></div>'}</section>`;
  return `<section><h2>Verbes irréguliers <small class="note">${list.length}</small></h2>
    <div class="row" style="margin-top:0"><button class="btn grow" data-a="verbtrain">S'entraîner</button></div>
    <div class="tscroll"><table class="wtab vtab"><thead><tr><th>${esc(L.name)}</th>${lab.map(x => `<th>${esc(x)}</th>`).join('')}<th>Français</th></tr></thead><tbody>
    ${list.map(v => { const st = vst(lang, v.b); return `<tr class="${st.ko > st.ok ? 'hard' : ''}"><td lang="${esc(L.code)}"><b>${esc(v.b)}</b></td>${lab.map((_, i) => `<td lang="${esc(L.code)}">${esc(v.f[i] || '')}</td>`).join('')}<td>${esc(v.fr)}</td></tr>`; }).join('')}</tbody></table></div>
    ${own ? '<p class="note">Liste créée avec une IA, à vérifier en cas de doute.</p>' : ''}
    ${ai || `<div class="row"><button class="btn ghost small" data-a="verbai">${own ? 'Remplacer la liste avec une IA' : 'Créer une autre liste avec une IA'}</button></div>`}
  </section>`;
}
// Verbes mode in Réviser: one verb, its forms asked one after the other
function verbPool() { return cfg.filt.on.flatMap(lang => verbsOf(lang).map(v => ({ lang, v }))); }
function nextVerb() {
  const pool = verbPool();
  if (!pool.length) { ui.vq = null; return; }
  const last = ui.vq?.v?.b;
  const cands = pool.length > 1 ? pool.filter(x => x.v.b !== last) : pool;
  const wt = x => { const st = vst(x.lang, x.v.b); return (st.ko + 1) / (st.ok + 1); };
  let r = Math.random() * cands.reduce((s, x) => s + wt(x), 0), pick = cands[0];
  for (const x of cands) { r -= wt(x); if (r <= 0) { pick = x; break; } }
  ui.vq = { ...pick, step: 0, res: [], state: 'ask' };
}
function verbAnswer(val) {
  const q = ui.vq; if (!q) return;
  if (q.state === 'done') { nextVerb(); render(); return; }
  if (!val.trim()) return;
  const want = q.v.f[q.step], ok = want.split('/').map(x => normT(x.trim(), q.lang)).includes(normT(val, q.lang));
  q.res.push({ given: val, ok });
  q.step++;
  if (q.step >= q.v.f.length) {
    q.state = 'done';
    const all = q.res.every(x => x.ok), vs = cfg.vstat || (cfg.vstat = {}), m = vs[q.lang] || (vs[q.lang] = {}), st = m[q.v.b] || { ok: 0, ko: 0 };
    m[q.v.b] = { ok: st.ok + (all ? 1 : 0), ko: st.ko + (all ? 0 : 1), t: Date.now() };
    ui.vcount = (ui.vcount || 0) + 1; if (all) { ui.vgood = (ui.vgood || 0) + 1; addDay(); }
    saveCfg();
  }
  render(); if (q.state === 'done') celebrate();
}
function renderVerbMode() {
  if (!ui.vq) nextVerb();
  const q = ui.vq;
  if (!q) return `<div class="card done"><b class="big">Pas de verbes irréguliers</b><p>Aucune liste pour les langues choisies. L'anglais en a une toute prête ; pour une autre langue, crée-la dans Bibliothèque › Verbes.</p><button class="btn" data-a="goverbs">Ouvrir la liste des verbes</button></div>`;
  const lab = verbLabels(q.lang), L = getLang(q.lang);
  const rows = q.v.f.map((f, i) => { const r = q.res[i]; return `<div class="vrow${r ? (r.ok ? ' ok' : ' ko') : i === q.step ? ' cur' : ''}"><span>${esc(lab[i] || 'Forme ' + (i + 1))}</span><b lang="${esc(L.code)}">${r ? (r.ok ? esc(r.given) : `<s>${esc(r.given)}</s> ${esc(f)}`) : i === q.step && q.state !== 'done' ? '?' : '…'}</b></div>`; }).join('');
  const done = q.state === 'done', all = done && q.res.every(x => x.ok);
  return `<div class="card ${done ? (all ? 'ok' : 'ko') : ''}">
    <div class="dir"><span class="flag">Verbes irréguliers · ${esc(L.name)}</span><span>${ui.vcount ? `${ui.vgood || 0} / ${ui.vcount} justes` : ''}</span></div>
    <div class="word" lang="${esc(L.code)}">${esc(q.v.b)}</div><p class="note" style="margin:0">${esc(q.v.fr)}</p>
    <div class="vrows">${rows}</div>
    ${done ? `<div class="fb ${all ? 'ok' : 'ko'}">${all ? 'Juste !' : 'Pas tout à fait : regarde bien la bonne forme.'}</div>` : ''}
    <form id="vf" autocomplete="off" style="margin-top:14px">
      ${done ? '' : `<input id="ans" lang="${esc(L.code)}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(lab[q.step] || 'Forme')}…" aria-label="${esc(lab[q.step] || 'Forme')}">`}
      <div class="row"><button class="btn grow" type="submit" ${done ? 'id="nextBtn"' : ''}>${done ? 'Verbe suivant' : 'Vérifier'}</button></div>
    </form></div>`;
}
function renderAdd() {
  if (!cfg.langs.some(l => l.id === ui.addLang)) ui.addLang = cfg.langs[0].id;
  if (ui.addLib !== '__auto' && !libsOf(ui.addLang).some(l => l.id === ui.addLib)) ui.addLib = '__auto';
  const L = getLang(ui.addLang);
  const enCount = [...words.values()].filter(w => wLang(w) === 'en').length;
  return `<section><h2>Où ajouter ?</h2>
    <div class="two"><div><label for="a-lang">Bibliothèque</label><select id="a-lang">${cfg.langs.map(l => `<option value="${l.id}"${l.id === ui.addLang ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></div>
    <div><label for="a-lib">Thème</label><select id="a-lib"><option value="__auto"${ui.addLib === '__auto' ? ' selected' : ''}>Automatique</option>${libOptions(ui.addLang, ui.addLib)}<option value="__new">+ Nouveau thème…</option></select></div></div>
    ${ui.addLib === '__auto' ? '<p class="hint">L’appli range chaque mot dans un thème selon sa traduction. Tu pourras le déplacer dans « Mes mots ».</p>' : ''}
    ${ui.addNew ? `<form id="at" class="row"><input id="at-n" placeholder="Nom du nouveau thème" style="flex:1"><button class="btn" type="submit">Créer</button></form>` : ''}
  </section>
  <section><h2>Ajouter un mot</h2>
    <form id="af" autocomplete="off">
      <div class="two"><div><label for="a-t">${esc(L.name)}</label><input id="a-t" lang="${esc(L.code)}" autocapitalize="sentences" spellcheck="false"></div>
      <div><label for="a-fr">Français</label><input id="a-fr" autocapitalize="sentences" placeholder="ex. En fait / En réalité"></div></div>
      <p class="hint">Plusieurs traductions possibles ? Sépare-les par « / ».</p>
      <div class="row"><button class="btn" type="submit">Ajouter</button></div>
    </form></section>
  ${renderGen()}
  <section><h2>Importer une liste</h2>
    <p class="note" style="margin-top:0">Colle la liste que je te donne à la fin d'un cours. Un mot par ligne : <b>${esc(lower(L.name))} = français</b>. Une ligne <b># Chantier</b> range les mots qui suivent dans ce thème.</p>
    <form id="if"><textarea id="imp" rows="8" placeholder="To drive = Conduire&#10;Truck = Camion">${esc(ui.importText)}</textarea>
    <div class="row"><button class="btn" type="submit">Importer</button>${L.code === 'en' && enCount < 5 ? `<button class="btn ghost" type="button" data-a="starter">Mots de mes premières leçons</button>` : ''}</div></form>
  </section>`;
}
function renderProg() {
  const sc = score(), nt = nextTitle(sc), tc = todayCount(), tr = tierOfN(tc), g = nextTier(tc) || TIERS[TIERS.length - 1], st = streakNow(), S = cfg.stats, days = S.days || {};
  const prevT = [...TITLES].reverse().find(x => x[0] <= sc);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dow = (today.getDay() + 6) % 7, WEEKS = 18;
  const start = new Date(today); start.setDate(start.getDate() - dow - 7 * (WEEKS - 1));
  let cells = '';
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    if (d > today) { cells += '<i class="c future"></i>'; continue; }
    const k = ymd(d), n = days[k] || 0, dg = dayGoal(k), t = n >= dg ? Math.max(0, tierOfN(n)) : 0, lv = !n ? 0 : n < dg / 2 ? 1 : n < dg ? 2 : 3;
    cells += `<i class="c l${lv}" style="--gc:${tierCol(t)}" title="${d.toLocaleDateString('fr-FR')} : ${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}${n >= dg ? ` · palier ${t + 1}` : ''}"></i>`;
  }
  const vals = achValues();
  const nGot = ACH.reduce((n, a) => n + tierOf(a, vals[a.id]), 0);
  const achCard = a => {
    const v = vals[a.id], t = tierOf(a, v), nx = a.steps[t];
    const from = t ? a.steps[t - 1] : 0;
    const pic = `<button class="bpic" data-a="bview" data-k="${a.id}" data-t="${Math.max(1, t)}" aria-label="Voir le badge">${t ? `<img class="bimg" src="badge-${a.img}-${t}.webp" alt="" loading="lazy">` : '<span class="qbox">?</span>'}</button>`;
    return `<div class="badge${t ? ' on' : ''}${t === a.steps.length ? ' maxed' : ''}">${pic}<b>${t ? esc(a.names[t - 1]) : esc(a.label)}</b><span>${t ? esc(a.label) : `${fmt(a.steps[0])} ${esc(a.unit)}`}</span>
      ${nx ? `<div class="bar3"><i style="width:${Math.min(100, Math.round((v - from) / (nx - from) * 100))}%"></i></div><span>${fmt(Math.min(v, nx))} / ${fmt(nx)}</span>` : '<span><b>Niveau maximum !</b></span>'}</div>`;
  };
  const sec = cfg.secrets || {}, nSec = SECRETS.filter(x => sec[x[0]]).length;
  const secGrid = SECRETS.map(([id, name]) => sec[id] ? `<button class="on" data-a="bview" data-k="secret" data-t="${id}" aria-label="${esc(name)}"><img src="badge-secret-${id}.webp" alt="" loading="lazy"></button>` : `<button data-a="bview" data-k="secret" data-t="${id}" aria-label="Badge secret">?</button>`).join('');
  const lb = cfg.lastBadge;
  const last = lb ? `<button class="lastb" data-a="bview" data-k="last"><img src="badge-${esc(lb.img)}.webp" alt=""><span>Dernier badge gagné<b>${esc(lb.name)}</b></span></button>` : '';
  const topMsg = nt ? `encore ${fmt(nt[0] - sc)} points pour devenir <b>${esc(nt[1])}</b>` : sc >= 20000 ? 'Titre secret débloqué. Bienvenue chez les immortels !' : 'Tu as atteint le plus haut titre… officiel.';
  return `<section class="prog">
    <div class="ptitle"><div><span class="note">Ton titre</span><b class="tname">${esc(titleOf(sc))}</b><span class="note">${topMsg}</span></div>
      ${nt ? `<div class="bar2"><i style="width:${Math.round((sc - prevT[0]) / (nt[0] - prevT[0]) * 100)}%"></i></div>` : ''}${last}</div>
    <div class="pgoal">${ring(tc / g, 96, 10, 'var(--btn)')}<div><b class="big2">${fmt(tc)}</b><p style="margin:2px 0 8px">${tc < TIERS[0] ? `bonnes réponses aujourd'hui, encore ${TIERS[0] - tc} pour réussir le défi du jour` : nextTier(tc) ? `bonnes réponses · palier ${tr + 1} atteint, encore ${nextTier(tc) - tc} pour le palier ${tr + 2}` : `bonnes réponses · palier maximum atteint, bravo !`}</p>
      <div class="tiers">${TIERS.map((v, i) => `<span class="${i <= tr ? 'on' : ''}" style="--gc:${tierCol(i)}"><i></i>${v}</span>`).join('')}</div></div></div>
  </section>
  <section><h2>${st ? `${plural(st, 'jour', 'jours')} d'affilée` : 'Ta série'}</h2>
    <p class="note" style="margin-top:0">Un jour compte dès 20 bonnes réponses. Plus tu vas loin, plus la case est foncée.${S.best ? ` Record : ${plural(S.best, 'jour', 'jours')}.` : ''}</p>
    <div class="cal">${cells}</div>
    <div class="legend"><span>Moins de 20</span><i class="c l0"></i><i class="c l1" style="--gc:${tierCol(0)}"></i><i class="c l2" style="--gc:${tierCol(0)}"></i></div>
    <div class="legend"><span>Paliers</span>${TIERS.map((v, i) => `<i class="c l3" style="--gc:${tierCol(i)}"></i><span>${v}</span>`).join('')}</div>
  </section>
  <section><h2>Records</h2>
    <div class="recs"><div><b>${S.sprintBest || 0}</b><span>meilleur sprint</span></div><div><b>${S.bestCombo || 0}</b><span>meilleure série de bonnes réponses</span></div><div><b>${S.bossWins || 0}</b><span>${(S.bossWins || 0) > 1 ? 'boss battus' : 'boss battu'}</span></div><div><b>${fmt(S.bestScore || 0)}</b><span>meilleur score</span></div></div>
  </section>
  <section><h2>Succès <span class="note">${nGot}/${ACH.reduce((n, a) => n + a.steps.length, 0)}</span></h2>
    <p class="note" style="margin-top:0">Touche un badge pour le voir en grand.</p>
    <div class="row" style="margin-bottom:12px"><button class="btn ghost grow" data-a="coll">Voir toute la collection</button></div>
    <div class="badges">${ACH.map(achCard).join('')}</div>
  </section>
  <section><h2>Badges secrets <span class="note">${nSec}/${SECRETS.length}</span></h2>
    <p class="note" style="margin-top:0">Ils se débloquent en faisant des choses inattendues. À toi de les trouver !</p>
    <div class="secrets">${secGrid}</div>
  </section>${renderBview()}`;
}
// the whole collection: one row of 6 boxes per family, then every secret; missing ones are empty "?" boxes
function renderColl() {
  const vals = achValues(), sec = cfg.secrets || {};
  const nGot = ACH.reduce((n, a) => n + tierOf(a, vals[a.id]), 0) + SECRETS.filter(x => sec[x[0]]).length;
  const nAll = ACH.reduce((n, a) => n + a.steps.length, 0) + SECRETS.length;
  const rows = ACH.map(a => { const t = tierOf(a, vals[a.id]); return `<div class="crow"><b>${esc(a.label)}</b><div class="cgrid">${a.steps.map((_, i) => `<button data-a="bview" data-k="${a.id}" data-t="${i + 1}" class="${i < t ? 'on' : ''}" aria-label="${esc(i < t ? a.names[i] : 'Badge à découvrir')}">${i < t ? `<img src="badge-${a.img}-${i + 1}.webp" alt="" loading="lazy">` : '?'}</button>`).join('')}</div></div>`; }).join('');
  const secs = SECRETS.map(([id, name]) => sec[id] ? `<button class="on" data-a="bview" data-k="secret" data-t="${id}" aria-label="${esc(name)}"><img src="badge-secret-${id}.webp" alt="" loading="lazy"></button>` : `<button data-a="bview" data-k="secret" data-t="${id}" aria-label="Badge secret">?</button>`).join('');
  return `<section><div class="row" style="justify-content:space-between;align-items:center"><h2 style="margin:0">Collection <span class="note">${nGot}/${nAll}</span></h2><button class="btn ghost" data-a="collback">Retour</button></div>
    <div class="bar2" style="margin:12px 0"><i style="width:${Math.round(nGot / nAll * 100)}%"></i></div>
    ${rows}
    <div class="crow"><b>Badges secrets</b><div class="cgrid">${secs}</div></div>
  </section>${renderBview()}`;
}
// big view of one badge (family tier, secret, or the last one won)
function renderBview() {
  const bv = ui.bview;
  if (!bv) return '';
  let img = '', name = '', sub = '', info = '', locked = false, q = false;
  const when = t => t ? 'Obtenu le ' + new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  let k = bv.k, t = bv.t;
  if (k === 'last') { const lb = cfg.lastBadge; if (!lb) return ''; const m = lb.img.match(/^secret-(.+)$/); if (m) { k = 'secret'; t = m[1]; } else { const a = ACH.find(x => lb.img.startsWith(x.img + '-')); if (!a) return ''; k = a.id; t = Number(lb.img.split('-').pop()); } }
  if (k === 'secret') {
    const x = secretOf(t), got = (cfg.secrets || {})[t];
    if (!x) return '';
    if (got) { img = 'secret-' + t; name = x[1]; sub = 'Badge secret'; info = `<p>${esc(x[2])}</p><p>${when(got)}</p>`; }
    else { q = true; name = 'Badge secret'; info = '<p>Celui-là se cache encore. Continue de réviser, tu finiras par tomber dessus.</p>'; }
  } else {
    const a = ACH.find(x => x.id === k); if (!a) return '';
    const v = achValues()[a.id], cur = tierOf(a, v); t = Number(t);
    locked = t > cur; img = a.img + '-' + t; name = locked ? 'Niveau ' + t + ' · ???' : a.names[t - 1]; sub = a.label;
    info = `<p>${fmt(a.steps[t - 1])} ${esc(a.unit)}</p>${a.hint ? `<p>${esc(a.hint)}</p>` : ''}<p>${locked ? `Encore ${fmt(a.steps[t - 1] - v)} pour l'obtenir.` : (when((cfg.tierDates || {})[a.id + '-' + t]) || 'Obtenu')}</p>`;
  }
  return `<div class="bview" data-a="bclose"><button class="xclose" data-a="bclose" aria-label="Fermer">×</button><div>${q || locked ? '<div class="q">?</div>' : `<img src="badge-${img}.webp" alt="">`}<b class="big2">${esc(name)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}${info}<div class="row center" style="margin-top:10px"><button class="btn" data-a="bclose">Fermer</button></div></div></div>`;
}
function renderHelp() {
  const arrowR = c => `<svg width="120" height="22" viewBox="0 0 120 22" aria-hidden="true"><path d="M4 11h104" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M104 4l10 7-10 7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const arrowL = c => `<svg width="120" height="22" viewBox="0 0 120 22" aria-hidden="true"><path d="M116 11H12" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M16 4 6 11l10 7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `<section><h2>Comment marchent les points ?</h2>
    <p style="margin:0">Chaque mot est rangé dans une case. Plus il avance, plus il revient tard, et plus il rapporte de points.</p>
    <div class="hbox">${BOXL.map((l, i) => `<div class="hb${i === TOP ? ' crown' : ''}"><small>${l}</small><b>${PTS[i]}</b><small>pt${PTS[i] > 1 ? 's' : ''}</small></div>`).join('')}</div>
    <div class="harrow hok">${arrowR('var(--green)')}<span><b>Juste</b> : le mot avance d'une case</span></div>
    <div class="harrow hko">${arrowL('var(--red)')}<span><b>Raté</b> : retour en case Nouv.</span></div>
    <ul class="hlist">
      <li>Ton <b>score</b>, c'est la somme des points de tous tes mots.</li>
      <li>Un mot raté perd tous ses points, mais il revient vite pour que tu le rattrapes.</li>
      <li>La case <b>3 mois</b> (avec la couronne) vaut 40 points : un mot qui y arrive est <b>maîtrisé</b>.</li>
      <li>Il faut au moins 2 mois de bonnes réponses (1, 3, 7, 16 puis 35 jours) pour qu'un mot arrive dans la case 3 mois.</li>
      <li>Le <b>défi du jour</b> (le petit cercle sous le titre) : la journée compte dès 20 bonnes réponses, puis tu peux atteindre les paliers 40, 70, 100 et 150. La <b>série</b> compte les jours d'affilée où tu fais au moins 20 bonnes réponses.</li>
      <li>Ton <b>titre</b> (Débutant, Apprenti, Lecteur…) évolue avec ton score. La case <b>Progrès</b> de l'accueil montre ta progression, ton calendrier et tes succès.</li>
    </ul>
    <div class="row"><button class="btn" data-a="gorev">Réviser</button></div>
  </section>`;
}
function renderSet() {
  const t = cfg.theme;
  const p = t.preset === 'custom' ? t : (PRESETS[t.preset] || PRESETS.foret);
  const avail = LANG_PRESETS.filter(([n, c]) => !cfg.langs.some(l => l.code === c));
  return `<section><h2>Couleurs</h2>
    <div class="sw">${Object.entries(PRESETS).map(([k, v]) => `<button class="swb" data-a="preset" data-k="${k}" aria-pressed="${t.preset === k}"><div class="c" style="background:${v.main}"><i style="background:${v.accent}"></i></div><span>${v.name}</span></button>`).join('')}
    <button class="swb" data-a="preset" data-k="custom" aria-pressed="${t.preset === 'custom'}"><div class="c" style="background:${t.main}"><i style="background:${t.accent}"></i></div><span>Perso</span></button></div>
    <h3 style="margin-top:20px">Personnaliser</h3>
    <div class="row"><label style="margin:0;display:flex;gap:10px;align-items:center"><input type="color" id="c-main" value="${p.main}"> Couleur principale</label>
    <label style="margin:0;display:flex;gap:10px;align-items:center"><input type="color" id="c-acc" value="${p.accent}"> Couleur du score</label></div>
    <h3 style="margin-top:20px">Affichage</h3>
    <div class="fl" style="margin-top:8px">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([v, l]) => `<button class="chip" data-a="scheme" data-k="${v}" aria-pressed="${t.mode === v}">${l}</button>`).join('')}</div>
    <h3 style="margin-top:20px">Écoute des mots</h3>
    ${canSpeak() ? `<p class="note" style="margin-top:0">Le bouton haut-parleur lit le mot avec la voix du téléphone. La qualité dépend des voix installées (surtout pour le coréen).</p><div class="fl"><button class="chip" data-a="ttsauto" aria-pressed="${!!cfg.ttsAuto}">Lecture automatique</button>${cfg.langs.map(l => `<button class="chip" data-a="say" data-t="${esc(l.code === 'ko' ? '안녕하세요' : l.code === 'en' ? 'Hello, how are you?' : l.name)}" data-l="${l.id}">Tester : ${esc(l.name)}</button>`).join('')}</div>` : '<p class="note" style="margin-top:0">Ce navigateur ne sait pas lire les mots à voix haute.</p>'}
    ${renderDailySet()}
    <h3 style="margin-top:20px">Présentation</h3>
    <div class="row"><button class="btn ghost" data-a="welcome">Revoir l'écran d'accueil</button>${!framed && !isStandalone() ? '<button class="btn ghost" data-a="install">Installer sur l\'écran d\'accueil</button>' : ''}</div>
    <h3 style="margin-top:20px">Couleurs du calendrier</h3>
    <p class="note" style="margin-top:0">Une couleur par palier du défi : 20, 40, 70, 100 et 150 bonnes réponses.</p>
    <div class="caltheme">${Object.entries(CAL_THEMES).map(([k, [n, c]]) => `<button data-a="caltheme" data-k="${k}" aria-pressed="${(cfg.calTheme || 'feu') === k}"><span>${c.map(x => `<i style="background:${x}"></i>`).join('')}</span>${n}</button>`).join('')}</div>
  </section>
  <section id="langs"><h2>Langues</h2>
    <ul class="langs">${cfg.langs.map(l => { const n = [...words.values()].filter(w => wLang(w) === l.id).length; return `<li><span><b>${esc(l.name)}</b> <span class="note">${plural(n, 'mot', 'mots')} · ${plural(libsOf(l.id).length, 'thème', 'thèmes')}</span></span>
      ${cfg.langs.length > 1 ? (ui.confirm === 'lang:' + l.id ? `<button class="btn danger small" data-a="dellang" data-id="${l.id}">Confirmer : tout supprimer</button>` : `<button class="btn ghost small" data-a="askdel" data-k="lang:${l.id}">Supprimer</button>`) : ''}</li>`; }).join('')}</ul>
    <h3 style="margin-top:18px">Ajouter une langue</h3>
    <div class="fl" style="margin-top:8px">${avail.map(([n, c]) => `<button class="chip" data-a="addlang" data-n="${n}" data-c="${c}">+ ${n}</button>`).join('')}</div>
    <form id="nlang" class="row"><input id="nl-n" placeholder="Autre langue (ex. Thaï)" style="flex:1"><button class="btn" type="submit">Ajouter</button></form>
  </section>
  ${canUpdate() ? `<section><h2>Mise à jour</h2><p class="note" style="margin-top:0">Version installée : ${APP_VERSION}</p><div class="row"><button class="btn ghost" data-a="checkupd">Vérifier les mises à jour</button><button class="btn ghost" data-a="update">Forcer la mise à jour</button></div></section>` : ''}
  ${SUPPORT_URL ? `<section><h2>Soutenir l'appli</h2><p class="note" style="margin-top:0">L'appli t'aide à progresser ? Tu peux soutenir son développement avec un petit don.</p><div class="row"><a class="btn" href="${esc(SUPPORT_URL)}" target="_blank" rel="noopener">Soutenir l'appli</a></div></section>` : ''}
  <section><h2>Sauvegarde</h2>
    <p class="note" style="margin-top:0">${backend && !framed ? "Tes mots sont enregistrés sur cet appareil. Fais une sauvegarde de temps en temps : elle te permet de tout récupérer sur un autre téléphone." : "Tes mots, ton score et tes réglages sont enregistrés dans ton compte. Si tu partages l'appli, chaque personne a sa propre boîte. La sauvegarde te permet de les transférer vers la version installée sur ton téléphone."}</p>
    <div class="row">${!framed ? '<button class="btn" data-a="backup">Sauvegarder (fichier)</button>' : ''}<button class="btn ghost" data-a="backuptext">Copier la sauvegarde (texte)</button>
    <span class="btn ghost filebtn">Restaurer un fichier<input type="file" id="restorefile" accept=".json,application/json,text/plain"></span></div>
    ${ui.backupText ? `<label for="bt">Sélectionne et copie ce texte :</label><textarea id="bt" rows="4" readonly>${esc(ui.backupText)}</textarea>` : ''}
    <details style="margin-top:12px"><summary class="note" style="cursor:pointer">Restaurer une sauvegarde copiée (texte)</summary><textarea id="restore" rows="4" placeholder="Colle ici ta sauvegarde" style="margin-top:8px"></textarea><div class="row"><button class="btn ghost" data-a="restoretext">Restaurer ce texte</button></div></details>
    ${ui.restore ? `<div class="panel"><p style="margin-top:0">Cette sauvegarde va <b>remplacer</b> tous tes mots actuels (${plural(ui.restore.words.length, 'mot', 'mots')} dans la sauvegarde).</p><div class="row"><button class="btn danger" data-a="restoreok">Oui, restaurer</button><button class="btn ghost" data-a="restorecancel">Annuler</button></div></div>` : ''}
  </section>`;
}
function render(fromSnap) {
  document.body.classList.toggle('noscroll', !!(ui.bview || ui.beastView || ui.install));
  renderHeader();
  const ae = document.activeElement, keep = ae?.id;
  if (fromSnap && ae && /INPUT|TEXTAREA|SELECT/.test(ae.tagName) && ae.id !== 'ans') return;
  const ansVal = fromSnap ? $('#ans')?.value : null;
  if (!isPlay()) $('#main').style.paddingBottom = '';
  const banner = !ui.newVersion ? '' : ui.updFailed
    ? `<div class="upd"><span>La version ${esc(ui.newVersion)} ne s'installe pas : sur GitHub, <b>app.js</b> ou <b>style.css</b> n'ont pas été remplacés (version installée : ${APP_VERSION}). Renvoie tous les fichiers, attends la coche verte, puis réessaie.</span><button class="btn small" data-a="update">Réessayer</button></div>`
    : `<div class="upd"><span>Nouvelle version disponible (${esc(ui.newVersion)})</span><button class="btn small" data-a="update">Mettre à jour</button></div>`;
  $('#main').innerHTML = banner + (view === 'home' ? renderHome() : view === 'rev' || view === 'ear' ? renderRev() : view === 'hunt' ? renderHunt() : view === 'lib' ? renderLib() : view === 'add' ? renderAdd() : view === 'help' ? renderHelp() : view === 'prog' ? renderProg() : view === 'best' ? renderBest() : view === 'coll' ? renderColl() : view === 'daily' ? renderDaily() : renderSet()) + (renderInstall() || renderWelcome() || renderDailyPop());
  if (isPlay()) {
    const a = $('#ans');
    const card = document.querySelector('.card');
    // enough room below the card so it can always sit at the top of the screen, above the keyboard
    $('#main').style.paddingBottom = card ? Math.max(90, innerHeight - card.offsetHeight - 20) + 'px' : '';
    if (ui.toCard && card) { ui.toCard = false; card.scrollIntoView({ block: 'start' }); }
    if (a) { if (ansVal && session?.state === 'ask') a.value = ansVal; a.focus({ preventScroll: true }); }
  } else if (keep === 'q' && $('#q')) { const q = $('#q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  swapDark(document);
  syncBars();
}

/* ---------- listening (speech synthesis of the phone, works offline) ---------- */
const SPEAK = { fr: 'fr-FR', en: 'en-GB', ko: 'ko-KR', es: 'es-ES', de: 'de-DE', it: 'it-IT', ja: 'ja-JP', zh: 'zh-CN', pt: 'pt-PT', ru: 'ru-RU', ar: 'ar-SA', nl: 'nl-NL' };
const canSpeak = () => 'speechSynthesis' in window;
function say(text, langId, rate) {
  if (!canSpeak() || !text) return;
  const code = langCode(langId), tag = SPEAK[code] || code;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/\([^)]*\)/g, '').split(/[\/;]/)[0].trim());
  u.lang = tag; u.rate = rate || .9;
  const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(code.toLowerCase()));
  try { if (v) u.voice = v; } catch (e) { /* keep the default voice */ }
  speechSynthesis.speak(u);
}
// the question: shown at the plume, only heard at the oreille (until the answer is revealed)
function promptBox(q, key, shown) {
  if (TR !== 'e' || shown) return `<div class="word" lang="${esc(langCode(q.pl))}">${esc(q.prompt.join(' / '))}</div>${sayBtn(q.prompt[0], q.pl)}`;
  if (ui.earKey !== key) { ui.earKey = key; setTimeout(() => say(q.prompt[0], q.pl), 120); }
  return `<div class="earq"><button type="button" class="earbig" data-a="say" data-t="${esc(q.prompt[0])}" data-l="${esc(q.pl)}" aria-label="Réécouter"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg><span>Réécouter</span></button><button type="button" class="btn ghost small" data-a="say" data-t="${esc(q.prompt[0])}" data-l="${esc(q.pl)}" data-r=".55">Plus lentement</button></div>`;
}
const sayBtn = (text, langId, label) => langId === 'fr' || !canSpeak() ? '' : `<button type="button" class="say" data-a="say" data-t="${esc(text)}" data-l="${esc(langId)}" aria-label="${esc(label || 'Écouter')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>${label ? `<span>${esc(label)}</span>` : ''}</button>`;
// automatic reading: the foreign word when it appears, the foreign answer once revealed
function autoSay(key, text, langId) {
  if (TR === 'e' || !cfg.ttsAuto || langId === 'fr' || ui.saidKey === key) return;
  ui.saidKey = key; setTimeout(() => say(text, langId), 60);
}

/* ---------- welcome screen for a new user ---------- */
const WELCOME = [
  ['Bienvenue !', 'Plume &amp; Croc t\'aide à retenir les mots de tes cours. Commence par ajouter tes mots avec la case <b>Ajouter</b> de l\'accueil : un par un, en collant une liste, ou en demandant une liste toute prête à une IA (l\'appli te prépare la demande).'],
  ['Réviser au bon moment', 'Traduis chaque mot en écrivant ta réponse. Juste : le mot monte d\'une case et revient plus tard (1 jour, 3 jours, 1 semaine… jusqu\'à 3 mois). Raté : il revient vite. Plus un mot monte, plus il rapporte de points.'],
  ['Réviser, Bibliothèque et Monstres', 'Dans <b>Réviser</b>, choisis <b>Vue</b> (tu lis le mot) ou <b>Ouïe</b> (tu l\'entends seulement), puis Révision, Sprint, Duel ou Verbes irréguliers. La <b>Bibliothèque</b> range tes mots, tes points faibles et des fiches de grammaire. Dans <b>Monstres</b>, bats les créatures du folklore pour remplir ton bestiaire.'],
  ['Progresser', 'Chaque jour, un défi : dès 20 bonnes réponses, la journée compte. Va plus loin pour atteindre les paliers 40, 70, 100 et 150. Enchaîne les jours, gagne des titres, des badges… et trouve les badges secrets. Tout est dans l\'onglet Progrès.']
];
/* ---------- first visit in a browser: how to put the app on the home screen ---------- */
const isStandalone = () => { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } };
const platform = () => { const u = navigator.userAgent || ''; if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return /CriOS|FxiOS|EdgiOS/.test(u) ? 'ios-other' : 'ios'; if (/Android/.test(u)) return 'android'; return 'desktop'; };
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (ui.install) render(); });
window.addEventListener('appinstalled', () => { installEvt = null; ui.install = false; render(); });
function installCheck() {
  if (framed || isStandalone()) return;
  let seen = null; try { seen = localStorage.getItem('vocab-install-seen'); } catch (e) {}
  if (!seen) ui.install = true;
}
const shareIco = '<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true" style="vertical-align:-4px"><path d="M10 1v13M5.5 5.5 10 1l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 9H3v12h14V9h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const dotsIco = '<svg width="6" height="20" viewBox="0 0 6 20" aria-hidden="true" style="vertical-align:-4px"><circle cx="3" cy="3" r="2.2" fill="currentColor"/><circle cx="3" cy="10" r="2.2" fill="currentColor"/><circle cx="3" cy="17" r="2.2" fill="currentColor"/></svg>';
function renderInstall() {
  if (!ui.install) return '';
  const pf = platform();
  const steps = pf === 'ios' ? [`Touche le bouton <b>Partager</b> ${shareIco} en bas de l'écran (en haut sur iPad).`, 'Fais défiler et choisis <b>Sur l\'écran d\'accueil</b>.', 'Touche <b>Ajouter</b> en haut à droite.', 'Ouvre ensuite l\'appli depuis la nouvelle icône.']
    : pf === 'ios-other' ? ['Sur iPhone, le plus simple est d\'ouvrir ce lien dans <b>Safari</b>.', `Touche alors <b>Partager</b> ${shareIco}, puis <b>Sur l'écran d'accueil</b>.`, 'Touche <b>Ajouter</b>, puis ouvre l\'appli depuis la nouvelle icône.']
    : pf === 'android' ? [`Touche le menu ${dotsIco} en haut à droite de Chrome.`, 'Choisis <b>Installer l\'application</b> (ou <b>Ajouter à l\'écran d\'accueil</b>).', 'Confirme, puis ouvre l\'appli depuis la nouvelle icône.']
    : ['Dans Chrome ou Edge, clique sur l\'icône d\'installation à droite de la barre d\'adresse.', 'Confirme avec <b>Installer</b> : l\'appli s\'ouvre dans sa propre fenêtre.', 'Sur téléphone, ouvre ce même lien pour l\'installer aussi.'];
  return `<div class="bview install"><div>
    <img src="icon-192.png" alt="" class="appico"><b class="big2">Installe l'appli</b>
    <p class="ltxt">Mets Plume &amp; Croc sur ton écran d'accueil : elle s'ouvre en plein écran comme une vraie appli, marche sans connexion et garde tes mots sur ton appareil.</p>
    ${installEvt ? '<div class="row center"><button class="btn" data-a="doinstall">Installer maintenant</button></div><p class="note" style="margin:4px 0 0">Ou à la main :</p>' : ''}
    <ol class="isteps">${steps.map(t => `<li>${t}</li>`).join('')}</ol>
    ${pf.startsWith('ios') ? '<p class="note">Important : installe-la <b>avant</b> d\'ajouter tes mots. Sur iPhone, l\'appli installée et Safari ne partagent pas leurs données.</p>' : ''}
    <div class="row center" style="margin-top:8px"><button class="btn ghost" data-a="noinstall">Continuer dans le navigateur</button></div>
  </div></div>`;
}
function renderWelcome() {
  if (ui.welcome == null) return '';
  const i = ui.welcome, [t, p] = WELCOME[i], last = i === WELCOME.length - 1;
  return `<div class="bview welcome"><div><span class="note">${i + 1} / ${WELCOME.length}</span><b class="big2">${t}</b><p class="ltxt">${p}</p><div class="dots">${WELCOME.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><div class="row center" style="margin-top:10px">${last ? '' : '<button class="btn ghost" data-a="wskip">Passer</button>'}<button class="btn" data-a="${last ? 'wskip' : 'wnext'}">${last ? 'C\'est parti !' : 'Suivant'}</button></div></div></div>`;
}
function firstRun() {
  if (cfg.welcomed !== undefined) return;
  cfg.welcomed = words.size > 0;
  if (!cfg.welcomed) ui.welcome = 0;
  saveCfg();
}

/* ---------- mots du jour: one shared list of English words, one theme of everyday life per day ---------- */
// the list is complete at this size: reaching its end then shows the congratulations
const DAILY_FULL = 6000;
const DAILY_LVL = ['', 'Niveau 1 · les indispensables', 'Niveau 2 · le quotidien', 'Niveau 3 · pour aller plus loin'];
let DAILY = null;
const enKey = s => norm(s).replace(/^(a|an|the) /, '');
function dailyList() {
  if (DAILY) return DAILY;
  const blocks = [], byKey = new Map();
  let cur = null, lvl = 1;
  DAILY_EN.split('\n').forEach(l => {
    l = l.trim(); if (!l) return;
    let m = l.match(/^!(\d)$/); if (m) { lvl = +m[1]; return; }
    m = l.match(/^@(.+?)>(.+)$/); if (m) { cur = { title: m[1].trim(), lib: m[2].trim(), lvl, words: [] }; blocks.push(cur); return; }
    m = l.match(/^(.+?)=(.+?)(?:>(.+))?$/); if (!m || !cur) return;
    const en = split(m[1]).map(stripArt), fr = split(m[2]), k = enKey(en[0]);
    if (!k || byKey.has(k)) return;
    const w = { en, fr, lib: (m[3] || cur.lib).trim(), k, b: cur };
    cur.words.push(w); byKey.set(k, w);
  });
  return DAILY = { blocks, byKey, total: byKey.size };
}
// theme of a word of the list in the library (used by the automatic sorting too)
const dailyLib = t => dailyList().byKey.get(enKey(t))?.lib || null;
const enLang = () => cfg.langs.find(l => l.code === 'en');
function knownEn(L) {
  const s = new Set();
  [...words.values()].forEach(w => { if (wLang(w) === L.id) w.en.forEach(t => s.add(enKey(t))); });
  return s;
}
// next words of the list: not in the library, not refused before; a theme that runs out is completed by the next one
function dailyPick(n) {
  const L = enLang(), known = knownEn(L), skip = new Set(cfg.daily?.skip || []), out = [];
  for (const b of dailyList().blocks) {
    for (const w of b.words) { if (!known.has(w.k) && !skip.has(w.k)) out.push(w); if (out.length >= n) return out; }
  }
  return out;
}
const dailyN = () => cfg.daily?.n || 20;
const dailyToday = () => { const d = cfg.daily; return d && d.day === ymd(Date.now()) ? d : null; };
const dailyItems = () => (dailyToday()?.keys || []).map(k => dailyList().byKey.get(k)).filter(Boolean);
// at the first opening of a new day: prepare the words of the day (once a day, nothing to catch up)
function dailyCheck() {
  const L = enLang(), d = cfg.daily || (cfg.daily = {});
  if (!L || d.off || ui.welcome != null || dailyToday()) return false;
  const n = dailyN(), due = [...words.values()].filter(w => wLang(w) === L.id && isDue(w)).length;
  // guard: many words already waiting in review → half as many new words
  const lim = due >= n * 5 ? Math.max(5, Math.round(n / 2)) : n;
  const pick = dailyPick(lim);
  Object.assign(d, { day: ymd(Date.now()), keys: pick.map(w => w.k), state: pick.length ? 'new' : 'none', due: lim < n ? due : 0, lim, removed: [], ids: [] });
  if (pick.length) ui.dailyPop = 'new';
  else if (d.end !== dailyList().total) { d.end = dailyList().total; ui.dailyPop = dailyList().total >= DAILY_FULL ? 'end' : 'wait'; }
  saveCfg();
  return true;
}
const SUN = '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const dailyTitle = items => uniq(items.map(w => w.b.title)).slice(0, 2).join(' · ');
const dayName = () => { const s = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); return s.charAt(0).toUpperCase() + s.slice(1); };
function renderDailyPop() {
  const p = ui.dailyPop; if (!p) return '';
  if (p === 'end') return `<div class="bview dpop"><div><span class="dsun">${SUN}</span><b class="big2">Bravo, tu as fini les mots du jour !</b><p>Tu as vu les ${fmt(DAILY_FULL)} mots les plus utiles de l'anglais : de quoi te débrouiller au quotidien. Continue à les réviser pour les garder en tête.</p><button class="btn" data-a="dailyclose" style="margin-top:10px">Super !</button></div></div>`;
  if (p === 'wait') return `<div class="bview dpop"><div><span class="dsun">${SUN}</span><b class="big2">Pas de nouveaux mots pour l'instant</b><p>Tu as vu tous les mots du jour disponibles. La suite arrive bientôt avec une mise à jour.</p><button class="btn" data-a="dailyclose" style="margin-top:10px">D'accord</button></div></div>`;
  const d = dailyToday(), items = dailyItems(); if (!d || !items.length) return '';
  return `<div class="bview dpop"><div><span class="dsun">${SUN}</span><b class="big2">Tes mots du jour</b>
    <p>${esc(dayName())} · <b>${esc(dailyTitle(items))}</b></p>
    <p class="dinfo">${plural(items.length, "nouveau mot d'anglais", "nouveaux mots d'anglais")} que tu n'as pas encore.</p>
    ${d.due ? `<p class="dnote">Tu as ${fmt(d.due)} mots qui t'attendent en révision : aujourd'hui, on prend ${d.lim} nouveaux mots au lieu de ${dailyN()}.</p>` : ''}
    ${items.length < d.lim ? `<p class="dnote">Ce sont les derniers mots de la liste${dailyList().total >= DAILY_FULL ? '' : " pour l'instant"}.</p>` : ''}
    <button class="btn" data-a="dailyopen" style="margin-top:8px;width:100%">Voir les mots</button>
    <button class="btn ghost" data-a="dailyclose" style="width:100%">Plus tard</button></div></div>`;
}
// home: a tile until midnight while the words of the day are waiting (or just added)
function dailyTile() {
  const d = dailyToday(); if (!d) return '';
  if (d.state === 'added' && d.ids?.length) return `<button class="hday done" data-a="dailyrev"><span class="hic">${SUN}</span><span><b>Mots du jour ajoutés</b><small>Réviser les ${plural(d.ids.length, 'mot', 'mots')}</small></span></button>`;
  const items = dailyItems();
  if ((d.state !== 'new' && d.state !== 'seen') || !items.length) return '';
  return `<button class="hday" data-a="dailyopen"><span class="hic">${SUN}</span><span><b>Mots du jour</b><small>${esc(dailyTitle(items))} · ${plural(items.length, 'mot', 'mots')}</small></span></button>`;
}
function renderDaily() {
  const d = dailyToday(), L = enLang();
  if (d && d.state === 'added') {
    const ws = (d.ids || []).map(id => words.get(id)).filter(Boolean), libs = uniq(ws.map(w => getLib(wLib(w)).name));
    return `<section class="dday center"><span class="dsun">${SUN}</span><b class="big2">${plural(ws.length, 'mot ajouté', 'mots ajoutés')}</b>
      <p class="note">${libs.length ? `Rangés dans ta bibliothèque Anglais : ${esc(libs.join(', '))}.` : 'Ces mots étaient déjà dans ta bibliothèque.'}</p>
      ${ws.length ? '<button class="btn" data-a="dailyrev" style="width:100%">Réviser les mots du jour</button>' : ''}
      <button class="btn ghost" data-a="goview" data-v="home" style="width:100%">Retour à l'accueil</button></section>`;
  }
  const items = dailyItems();
  if (!d || !L || !items.length || d.state === 'skipped') return `<section class="dday center"><span class="dsun">${SUN}</span><b class="big2">Pas de mots du jour</b><p class="note">${d?.state === 'skipped' ? 'Tu as passé les mots du jour. Les prochains arrivent demain.' : 'Les prochains mots arrivent demain.'}</p><button class="btn ghost" data-a="goview" data-v="home">Retour à l'accueil</button></section>`;
  const rm = new Set(d.removed || []), keep = items.filter(w => !rm.has(w.k)).length;
  return `<section class="dday"><h2 style="margin-bottom:2px">${esc(dailyTitle(items))}</h2>
    <p class="note" style="margin-top:0">${esc(DAILY_LVL[items[0].b.lvl] || '')} · ${esc(dayName())}</p>
    <p class="note">Lis-les, écoute-les, puis ajoute-les à ta bibliothèque pour les réviser. Touche un mot pour le retirer.</p>
    <div class="dlist">${items.map(w => `<div class="drow${rm.has(w.k) ? ' off' : ''}" data-a="dtog" data-k="${esc(w.k)}" role="button" tabindex="0" aria-pressed="${!rm.has(w.k)}">${sayBtn(w.en[0], L.id)}<b lang="en">${esc(w.en.join(' / '))}</b><span>${esc(w.fr.join(' / '))}</span></div>`).join('')}</div>
    <button class="btn" data-a="dailyadd" style="width:100%;margin-top:12px"${keep ? '' : ' disabled'}>${keep ? `Ajouter ${keep === 1 ? 'le mot' : `les ${keep} mots`} à ma bibliothèque` : 'Aucun mot choisi'}</button>
    <button class="btn ghost" data-a="dailyskip" style="width:100%;margin-top:8px">Ne pas les ajouter</button>
    <p class="note center">Si tu ne les ajoutes pas, ces mots ne reviendront pas dans les mots du jour.</p></section>`;
}
function dailyAction(a, b) {
  const d = cfg.daily || (cfg.daily = {});
  if (a === 'dailyclose') { ui.dailyPop = null; render(); return true; }
  if (a === 'dailyopen') { ui.dailyPop = null; if (dailyToday() && d.state === 'new') { d.state = 'seen'; saveCfg(); } go('daily'); window.scrollTo(0, 0); return true; }
  if (a === 'dtog') { const k = b.dataset.k, r = new Set(d.removed || []); r.has(k) ? r.delete(k) : r.add(k); d.removed = [...r]; saveCfg(); render(); return true; }
  if (a === 'dailyadd') {
    const L = enLang(); if (!L || !dailyToday()) return true;
    const rm = new Set(d.removed || []), items = dailyItems(), keep = items.filter(w => !rm.has(w.k));
    const before = new Set(words.keys());
    const pairs = keep.map(w => [w.en.slice(), w.fr.slice()]), learned = cfg.learn || {};
    pairs.themes = new Map();
    pairs.forEach(([en, fr], i) => pairs.themes.set(en, fr.map(f => learned[frKey(f)]).find(Boolean) || (/^to\s/i.test(en[0]) ? 'Verbes' : keep[i].lib)));
    addWords(pairs, L.id, '__auto');
    d.ids = [...words.keys()].filter(id => !before.has(id));
    d.skip = uniq([...(d.skip || []), ...items.filter(w => rm.has(w.k)).map(w => w.k)]);
    d.state = 'added'; saveCfg(); checkBadges?.(); render(); window.scrollTo(0, 0);
    return true;
  }
  if (a === 'dailyskip') { d.skip = uniq([...(d.skip || []), ...(d.keys || [])]); d.state = 'skipped'; saveCfg(); go('home'); toast('Mots du jour passés. À demain !'); return true; }
  if (a === 'dailyrev') { const ids = (d.ids || []).filter(id => words.has(id)); if (ids.length) startFocus(ids, 'w', 'Mots du jour'); return true; }
  if (a === 'dailyn') { const k = b.dataset.k; if (k === 'off') d.off = true; else { d.off = false; d.n = Number(k); } saveCfg(); render(); return true; }
  return false;
}
function renderDailySet() {
  const d = cfg.daily || {}, cur = d.off ? 'off' : String(dailyN());
  return `<h3 style="margin-top:20px">Mots du jour</h3>
    <p class="note" style="margin-top:0">À la première ouverture de chaque journée, l'appli te propose de nouveaux mots d'anglais sur un thème de la vie courante. Le changement compte à partir de demain.</p>
    <div class="fl" style="margin-top:8px">${[['10', '10'], ['15', '15'], ['20', '20'], ['30', '30'], ['off', 'Désactivés']].map(([v, l]) => `<button class="chip" data-a="dailyn" data-k="${v}" aria-pressed="${cur === v}">${l}</button>`).join('')}</div>
    ${enLang() ? `<p class="note">${fmt(dailyList().total)} mots dans la liste, dont ${fmt(Math.max(0, dailyPick(1e9).length))} que tu n'as pas encore vus.</p>` : '<p class="note">Ajoute la langue Anglais pour recevoir les mots du jour.</p>'}`;
}

/* @@DAILY_EN@@ */
// the list: !n = level, @Title of the day>library theme, then word = translation (>other library theme)
const DAILY_EN = `
!1
@Se présenter>Politesse et expressions
Hello=Bonjour / Salut
Hi=Salut
Good morning=Bonjour (le matin)
Good afternoon=Bonjour (l'après-midi)
Good evening=Bonsoir
Good night=Bonne nuit
Goodbye=Au revoir
Bye=Salut (pour partir) / Au revoir
See you later=À plus tard
See you soon=À bientôt
See you tomorrow=À demain
Please=S'il te plaît / S'il vous plaît
Thank you=Merci
Thanks=Merci
Thank you very much=Merci beaucoup
You're welcome=De rien
Sorry=Pardon / Désolé
Excuse me=Excusez-moi
Yes=Oui
No=Non
Okay=D'accord
Of course=Bien sûr
My name is=Je m'appelle
What's your name?=Comment tu t'appelles ?
Nice to meet you=Enchanté
How are you?=Comment ça va ?
I'm fine=Je vais bien
Not bad=Pas mal
And you?=Et toi ?
I'm from=Je viens de
Where are you from?=D'où viens-tu ?
How old are you?=Quel âge as-tu ?
I'm 30 years old=J'ai 30 ans
I live in=J'habite à
I don't understand=Je ne comprends pas
Can you repeat?=Tu peux répéter ?
Slowly=Lentement
I speak a little English=Je parle un peu anglais
Do you speak French?=Tu parles français ?
Welcome=Bienvenue
Have a nice day=Bonne journée
Good luck=Bonne chance
Congratulations=Félicitations
Happy birthday=Joyeux anniversaire
Cheers=Santé ! / Merci (familier)
Mister=Monsieur
Missus=Madame
Miss=Mademoiselle
Friend=Ami / Amie>Famille et relations
Neighbour=Voisin / Voisine>Famille et relations

@Les nombres>Chiffres et nombres
Zero=0
One=1
Two=2
Three=3
Four=4
Five=5
Six=6
Seven=7
Eight=8
Nine=9
Ten=10
Eleven=11
Twelve=12
Thirteen=13
Fourteen=14
Fifteen=15
Sixteen=16
Seventeen=17
Eighteen=18
Nineteen=19
Twenty=20
Twenty-one=21
Thirty=30
Forty=40
Fifty=50
Sixty=60
Seventy=70
Eighty=80
Ninety=90
One hundred=100
Two hundred=200
One thousand=1000
Ten thousand=10000
One million=1000000
First=1er / Premier
Second=2e / Deuxième
Third=3e / Troisième
Fourth=4e / Quatrième
Fifth=5e / Cinquième
Tenth=10e / Dixième
Half=Moitié / Demi>Mots utiles
Number=Nombre / Numéro>Mots utiles
Dozen=Douzaine>Mots utiles
Once=Une fois>Mots utiles
Twice=Deux fois>Mots utiles

@Les jours et les mois>Temps et calendrier
Monday=Lundi
Tuesday=Mardi
Wednesday=Mercredi
Thursday=Jeudi
Friday=Vendredi
Saturday=Samedi
Sunday=Dimanche
January=Janvier
February=Février
March=Mars
April=Avril
May=Mai
June=Juin
July=Juillet
August=Août
September=Septembre
October=Octobre
November=Novembre
December=Décembre
Day=Jour
Week=Semaine
Month=Mois
Year=Année / An
Weekend=Week-end
Today=Aujourd'hui
Tomorrow=Demain
Yesterday=Hier
Morning=Matin
Afternoon=Après-midi
Evening=Soir / Soirée
Night=Nuit
Midday=Midi
Midnight=Minuit
Date=Date
Calendar=Calendrier
Birthday=Anniversaire
Holiday=Vacances / Jour férié
Christmas=Noël
New Year=Nouvel An
Spring=Printemps
Summer=Été
Autumn=Automne
Winter=Hiver
Season=Saison
Last week=La semaine dernière
Next week=La semaine prochaine
Every day=Tous les jours

@La famille>Famille et relations
Family=Famille
Mother=Mère
Father=Père
Mum=Maman
Dad=Papa
Parents=Parents
Son=Fils
Daughter=Fille (enfant de)
Brother=Frère
Sister=Sœur
Child=Enfant
Children=Enfants
Baby=Bébé
Grandmother=Grand-mère
Grandfather=Grand-père
Grandparents=Grands-parents
Grandson=Petit-fils
Granddaughter=Petite-fille
Uncle=Oncle
Aunt=Tante
Cousin=Cousin / Cousine
Nephew=Neveu
Niece=Nièce
Husband=Mari
Wife=Femme (épouse)
Boyfriend=Petit ami / Copain
Girlfriend=Petite amie / Copine
Partner=Partenaire / Conjoint
Wedding=Mariage
Married=Marié
Single=Célibataire
Divorced=Divorcé
Man=Homme
Woman=Femme
Boy=Garçon
Girl=Fille
People=Gens
Person=Personne
Twins=Jumeaux
Relatives=Proches / Famille
In-laws=Belle-famille
Mother-in-law=Belle-mère
Father-in-law=Beau-père
Only child=Enfant unique
Adult=Adulte
Teenager=Adolescent
Kid=Gamin / Enfant
Name=Nom / Prénom
Surname=Nom de famille
Age=Âge

@Au supermarché>Nourriture et boissons
Supermarket=Supermarché>Ville et lieux
Shop=Magasin / Boutique>Ville et lieux
Bread=Pain
Milk=Lait
Water=Eau
Egg=Œuf
Cheese=Fromage
Butter=Beurre
Meat=Viande
Chicken=Poulet
Beef=Bœuf
Pork=Porc
Ham=Jambon
Fish=Poisson
Rice=Riz
Pasta=Pâtes
Sugar=Sucre
Salt=Sel
Pepper=Poivre
Oil=Huile
Flour=Farine
Coffee=Café (boisson)
Tea=Thé
Juice=Jus
Beer=Bière
Wine=Vin
Yoghurt=Yaourt
Cake=Gâteau
Biscuit=Biscuit
Chocolate=Chocolat
Jam=Confiture
Honey=Miel
Soup=Soupe
Sandwich=Sandwich
Chips=Frites (au Royaume-Uni)
Crisps=Chips
Sauce=Sauce
Cereal=Céréales
Food=Nourriture
Drink=Boisson
Bottle=Bouteille
Can=Canette / Boîte de conserve
Bag=Sac
Basket=Panier
Trolley=Caddie / Chariot
Checkout=Caisse
Receipt=Ticket de caisse / Reçu>Argent et achats
Price=Prix>Argent et achats
Cheap=Pas cher / Bon marché>Argent et achats
Expensive=Cher>Argent et achats
Fresh=Frais

@Fruits et légumes>Nourriture et boissons
Fruit=Fruit
Vegetable=Légume
Apple=Pomme
Banana=Banane
Orange=Orange (fruit)
Lemon=Citron
Strawberry=Fraise
Cherry=Cerise
Grape=Raisin
Pear=Poire
Peach=Pêche (fruit)
Pineapple=Ananas
Watermelon=Pastèque
Melon=Melon
Raspberry=Framboise
Apricot=Abricot
Plum=Prune
Potato=Pomme de terre
Tomato=Tomate
Carrot=Carotte
Onion=Oignon
Garlic=Ail
Salad=Salade
Lettuce=Laitue
Cucumber=Concombre
Bell pepper=Poivron
Mushroom=Champignon
Bean=Haricot
Pea=Petit pois
Corn=Maïs
Cabbage=Chou
Spinach=Épinards
Courgette=Courgette
Aubergine=Aubergine
Pumpkin=Citrouille
Leek=Poireau
Avocado=Avocat (fruit)
Nut=Noix / Fruit à coque
Peanut=Cacahuète
Almond=Amande
Olive=Olive
Herbs=Herbes aromatiques
Ripe=Mûr
Juicy=Juteux
Sweet=Sucré / Doux
Sour=Acide
Bitter=Amer
Spicy=Épicé
Salty=Salé
Raw=Cru

@À la maison>Maison
House=Maison
Home=Chez soi / Maison
Flat=Appartement
Room=Pièce / Chambre
Bedroom=Chambre
Bathroom=Salle de bain
Kitchen=Cuisine (pièce)
Living room=Salon
Dining room=Salle à manger
Toilet=Toilettes
Garden=Jardin
Garage=Garage
Door=Porte
Window=Fenêtre
Wall=Mur
Floor=Sol / Étage
Ceiling=Plafond
Roof=Toit
Stairs=Escalier
Key=Clé
Table=Table
Chair=Chaise
Bed=Lit
Sofa=Canapé
Armchair=Fauteuil
Wardrobe=Armoire
Shelf=Étagère
Drawer=Tiroir
Lamp=Lampe
Light=Lumière
Mirror=Miroir
Carpet=Tapis / Moquette
Curtain=Rideau
Fridge=Frigo / Réfrigérateur
Oven=Four
Cooker=Cuisinière
Microwave=Micro-ondes
Sink=Évier / Lavabo
Shower=Douche
Bath=Baignoire / Bain
Towel=Serviette (de bain)
Pillow=Oreiller
Blanket=Couverture
Sheet=Drap / Feuille
Washing machine=Machine à laver
Dishwasher=Lave-vaisselle
Rubbish=Déchets / Poubelle
Bin=Poubelle
Heating=Chauffage
Neighbourhood=Quartier>Ville et lieux

@Dans la cuisine>Maison
Plate=Assiette
Bowl=Bol
Cup=Tasse
Mug=Mug / Grande tasse
Glass=Verre
Fork=Fourchette
Knife=Couteau
Spoon=Cuillère
Teaspoon=Petite cuillère
Pan=Poêle
Pot=Casserole / Pot
Saucepan=Casserole
Lid=Couvercle
Kettle=Bouilloire
Toaster=Grille-pain
Napkin=Serviette (de table)
Tablecloth=Nappe
Tray=Plateau
Jar=Bocal / Pot
Box=Boîte
Breakfast=Petit-déjeuner>Nourriture et boissons
Lunch=Déjeuner>Nourriture et boissons
Dinner=Dîner>Nourriture et boissons
Meal=Repas>Nourriture et boissons
Snack=En-cas / Goûter>Nourriture et boissons
Recipe=Recette>Nourriture et boissons
Dish=Plat
Dishes=Vaisselle
Hungry=Affamé / Qui a faim>Nourriture et boissons
Thirsty=Assoiffé / Qui a soif>Nourriture et boissons
Delicious=Délicieux>Nourriture et boissons
Hot=Chaud / Épicé>Adjectifs
Cold=Froid>Adjectifs
Warm=Tiède / Chaud>Adjectifs
Empty=Vide>Adjectifs
Full=Plein>Adjectifs
To cook=Cuisiner
To eat=Manger
To drink=Boire
To cut=Couper
To wash=Laver
To boil=Bouillir / Faire bouillir
To fry=Frire / Faire frire
To bake=Cuire au four
To mix=Mélanger
To pour=Verser
To taste=Goûter
To peel=Éplucher
To set the table=Mettre la table
To clear the table=Débarrasser la table
To do the washing-up=Faire la vaisselle
@Le corps>Corps et santé
Body=Corps
Head=Tête
Face=Visage
Hair=Cheveux
Eye=Œil
Eyes=Yeux
Ear=Oreille
Nose=Nez
Mouth=Bouche
Tooth=Dent
Teeth=Dents
Tongue=Langue (bouche)
Lip=Lèvre
Neck=Cou
Shoulder=Épaule
Arm=Bras
Elbow=Coude
Hand=Main
Finger=Doigt
Thumb=Pouce
Nail=Ongle
Chest=Poitrine / Torse
Stomach=Ventre / Estomac
Back=Dos
Leg=Jambe
Knee=Genou
Foot=Pied
Feet=Pieds
Toe=Orteil
Ankle=Cheville
Skin=Peau
Heart=Cœur
Blood=Sang
Bone=Os
Brain=Cerveau
Beard=Barbe
Moustache=Moustache
Cheek=Joue
Chin=Menton
Forehead=Front (visage)
Eyebrow=Sourcil
Wrist=Poignet
Hip=Hanche
Muscle=Muscle
Lungs=Poumons
Throat=Gorge
To see=Voir
To hear=Entendre
To smell=Sentir (odeur)
To touch=Toucher
To breathe=Respirer

@Chez le médecin>Corps et santé
Doctor=Médecin / Docteur
Nurse=Infirmier / Infirmière
Hospital=Hôpital
Pharmacy=Pharmacie
Medicine=Médicament / Médecine
Pill=Pilule / Comprimé
Prescription=Ordonnance
Appointment=Rendez-vous
Ill=Malade
Sick=Malade
Healthy=En bonne santé
Health=Santé
Pain=Douleur
It hurts=Ça fait mal
Headache=Mal de tête
Toothache=Mal de dents
Stomach ache=Mal au ventre
Fever=Fièvre
Common cold=Rhume
Flu=Grippe
Cough=Toux
Sore throat=Mal de gorge
Allergy=Allergie
Injury=Blessure
Wound=Plaie / Blessure
Blood test=Prise de sang
Emergency=Urgence
Ambulance=Ambulance
Dentist=Dentiste
Tired=Fatigué>Adjectifs
Dizzy=Pris de vertiges
Better=Mieux
Worse=Pire
Plaster=Pansement
Bandage=Bandage
Cream=Crème
Drops=Gouttes
Temperature=Température
Patient=Patient (malade)
Waiting room=Salle d'attente
Treatment=Traitement
Diet=Régime alimentaire
To be ill=Être malade
To feel better=Se sentir mieux
To rest=Se reposer
To cough=Tousser
To sneeze=Éternuer
To bleed=Saigner
To hurt=Faire mal / Blesser
To break=Casser
To heal=Guérir
To take medicine=Prendre un médicament

@Les couleurs et les formes>Couleurs
Colour=Couleur
Red=Rouge
Blue=Bleu
Green=Vert
Yellow=Jaune
Black=Noir
White=Blanc
Grey=Gris
Brown=Marron
Pink=Rose (couleur)
Purple=Violet
Orange (colour)=Orange (couleur)
Light blue=Bleu clair
Dark blue=Bleu foncé
Gold=Or / Doré
Silver=Argent (métal) / Argenté
Beige=Beige
Navy blue=Bleu marine
Bright=Vif / Lumineux
Dark=Foncé / Sombre
Light=Clair / Léger
Shape=Forme>Mots utiles
Circle=Cercle>Mots utiles
Square=Carré>Mots utiles
Triangle=Triangle>Mots utiles
Rectangle=Rectangle>Mots utiles
Line=Ligne>Mots utiles
Point=Point>Mots utiles
Round=Rond>Adjectifs
Flat (shape)=Plat>Adjectifs
Striped=Rayé>Vêtements
Spotted=À pois / Tacheté>Vêtements
Plain=Uni / Simple
Size=Taille>Mots utiles
Big=Grand / Gros>Adjectifs
Small=Petit>Adjectifs
Long=Long>Adjectifs
Short=Court / Petit (taille)>Adjectifs
Wide=Large>Adjectifs
Narrow=Étroit>Adjectifs
Thick=Épais>Adjectifs
Thin=Mince / Fin>Adjectifs
Heavy=Lourd>Adjectifs
High=Haut>Adjectifs
Low=Bas>Adjectifs
Deep=Profond>Adjectifs

@Les vêtements>Vêtements
Clothes=Vêtements
Shirt=Chemise
T-shirt=T-shirt
Trousers=Pantalon
Jeans=Jean
Shorts=Short
Skirt=Jupe
Dress=Robe
Jacket=Veste
Coat=Manteau
Jumper=Pull
Hoodie=Sweat à capuche
Suit=Costume / Tailleur
Tie=Cravate
Shoes=Chaussures
Trainers=Baskets
Boots=Bottes
Sandals=Sandales
Socks=Chaussettes
Underwear=Sous-vêtements
Pyjamas=Pyjama
Hat=Chapeau
Cap=Casquette
Scarf=Écharpe
Gloves=Gants
Belt=Ceinture
Pocket=Poche
Button=Bouton
Zip=Fermeture éclair
Sleeve=Manche
Collar=Col
Umbrella=Parapluie
Glasses=Lunettes
Sunglasses=Lunettes de soleil
Watch=Montre
Ring=Bague
Necklace=Collier
Earrings=Boucles d'oreilles
Handbag=Sac à main
Wallet=Portefeuille
Backpack=Sac à dos
Uniform=Uniforme
Fashion=Mode
Tight=Serré
Loose=Ample / Large
Comfortable=Confortable
Elegant=Élégant
Casual=Décontracté
To wear=Porter (vêtement)
To put on=Mettre (vêtement)
To take off=Enlever
To try on=Essayer (vêtement)
To get dressed=S'habiller

@En ville>Ville et lieux
City=Ville
Town=Ville / Petite ville
Village=Village
Street=Rue
Road=Route
Avenue=Avenue
Town square=Place
Park=Parc
Bridge=Pont
River=Rivière / Fleuve>Nature et météo
Building=Bâtiment / Immeuble
Church=Église
Museum=Musée
Library=Bibliothèque
Bank=Banque>Argent et achats
Post office=Bureau de poste
Police station=Commissariat
Town hall=Mairie
School=École>École et études
Restaurant=Restaurant
Bar=Bar
Café=Café (lieu)
Hotel=Hôtel>Transports et voyage
Market=Marché
Bakery=Boulangerie
Butcher's=Boucherie
Chemist's=Pharmacie
Cinema=Cinéma
Theatre=Théâtre
Stadium=Stade
Swimming pool=Piscine
Car park=Parking
Pavement=Trottoir
Traffic lights=Feux tricolores
Crossroads=Carrefour
Roundabout=Rond-point
Corner=Coin
Centre=Centre
Shopping centre=Centre commercial
Factory=Usine
Office=Bureau (lieu)
Tower=Tour
Castle=Château
Cemetery=Cimetière
Fountain=Fontaine
Bench=Banc
Statue=Statue
Crowd=Foule
Noise=Bruit
Busy=Animé / Occupé
Quiet=Calme / Silencieux
Dirty=Sale>Adjectifs
Clean=Propre>Adjectifs

@Demander son chemin>Directions
Where is…?=Où est… ?
Left=Gauche
Right=Droite
Straight on=Tout droit
Turn left=Tournez à gauche
Turn right=Tournez à droite
Here=Ici
There=Là / Là-bas
Near=Près
Far=Loin
Next to=À côté de
Opposite=En face de
Behind=Derrière
In front of=Devant
Between=Entre
Around=Autour
Inside=Dedans / À l'intérieur
Outside=Dehors / À l'extérieur
Up=En haut
Down=En bas
Above=Au-dessus
Below=En dessous
North=Nord
South=Sud
East=Est
West=Ouest
Map=Carte (géographie) / Plan
Way=Chemin / Façon
Direction=Direction
Distance=Distance
Metre=Mètre
Kilometre=Kilomètre
Mile=Mile
Minutes away=À quelques minutes
On foot=À pied
Is it far?=C'est loin ?
I'm lost=Je suis perdu
Over there=Là-bas
Along=Le long de
Across=De l'autre côté / À travers
Through=À travers / Par
Past=Après (en passant devant)
End of the street=Bout de la rue
First on the left=La première à gauche
Second on the right=La deuxième à droite
To turn=Tourner
To cross=Traverser
To follow=Suivre
To go straight on=Aller tout droit
To get lost=Se perdre
To find=Trouver
@Les transports>Transports et voyage
Car=Voiture
Bus=Bus
Coach=Car (autocar)
Train=Train
Underground=Métro
Tram=Tramway
Plane=Avion
Boat=Bateau
Ship=Navire / Bateau
Ferry=Ferry
Bike=Vélo
Motorbike=Moto
Scooter=Scooter / Trottinette
Taxi=Taxi
Lorry=Camion
Van=Camionnette
Station=Gare / Station
Bus stop=Arrêt de bus
Airport=Aéroport
Platform=Quai
Ticket=Billet / Ticket
Return ticket=Aller-retour
Single ticket=Aller simple
Timetable=Horaires
Journey=Trajet / Voyage
Trip=Voyage / Sortie
Passenger=Passager
Driver=Conducteur / Chauffeur
Seat=Siège / Place
Luggage=Bagages
Suitcase=Valise
Delay=Retard
Late=En retard
Early=En avance / Tôt
On time=À l'heure
Traffic=Circulation
Traffic jam=Embouteillage
Motorway=Autoroute
Petrol=Essence
Petrol station=Station-service
Speed=Vitesse
Wheel=Roue / Volant
Engine=Moteur
Driving licence=Permis de conduire>Démarches et papiers
Accident=Accident
Parking space=Place de parking
Fast=Rapide>Adjectifs
Slow=Lent>Adjectifs
To drive=Conduire
To ride=Faire (du vélo, de la moto) / Monter (à cheval)
To take the bus=Prendre le bus
To get on=Monter (dans un véhicule)
To get off=Descendre (d'un véhicule)
To miss=Rater / Manquer
To park=Se garer
To fly=Voler (en avion)
To travel=Voyager
To arrive=Arriver
To leave=Partir / Quitter

@Au restaurant et au café>Nourriture et boissons
Menu=Menu / Carte
Waiter=Serveur
Waitress=Serveuse
Table for two=Table pour deux
Starter=Entrée (repas)
Main course=Plat principal
Dessert=Dessert
Bill=Addition / Facture>Argent et achats
Tip=Pourboire / Astuce>Argent et achats
Order=Commande
Steak=Steak
Rare=Saignant
Medium=À point
Well done=Bien cuit / Bravo
Burger=Hamburger
Pizza=Pizza
Fries=Frites
Ice cream=Glace (dessert)
Pancake=Crêpe
Toast=Pain grillé
Omelette=Omelette
Sausage=Saucisse
Bacon=Bacon / Lard
Seafood=Fruits de mer
Prawn=Crevette
Salmon=Saumon
Tuna=Thon
Lamb=Agneau (viande)
Vegetarian=Végétarien
Vegan=Végan
Still water=Eau plate
Sparkling water=Eau gazeuse
Soft drink=Boisson sans alcool / Soda
Ice=Glace (glaçon)
Sugar-free=Sans sucre
Takeaway=À emporter
Reservation=Réservation
Fork and knife=Couverts
I would like=Je voudrais
Can I have…?=Est-ce que je peux avoir… ?
The bill, please=L'addition, s'il vous plaît
Enjoy your meal=Bon appétit
Is service included?=Le service est compris ?
Anything else?=Autre chose ?
That's all=C'est tout
To order=Commander
To book=Réserver
To pay=Payer
To share=Partager
To choose=Choisir
To recommend=Recommander

@Les verbes du quotidien>Verbes
To be=Être
To have=Avoir
To do=Faire
To make=Faire / Fabriquer
To go=Aller
To come=Venir
To get=Obtenir / Recevoir / Devenir
To give=Donner
To take=Prendre
To put=Mettre / Poser
To say=Dire
To tell=Dire / Raconter
To speak=Parler
To talk=Parler / Discuter
To ask=Demander
To answer=Répondre
To know=Savoir / Connaître
To think=Penser / Croire
To want=Vouloir
To need=Avoir besoin de
To like=Aimer (bien)
To love=Aimer / Adorer
To hate=Détester
To prefer=Préférer
To look=Regarder
To look for=Chercher
To watch=Regarder (un écran, un spectacle)
To listen=Écouter
To read=Lire
To write=Écrire
To work=Travailler
To live=Vivre / Habiter
To sleep=Dormir
To wake up=Se réveiller
To get up=Se lever
To sit down=S'asseoir
To stand up=Se lever (debout)
To walk=Marcher
To run=Courir
To open=Ouvrir
To close=Fermer
To start=Commencer
To finish=Finir
To stop=Arrêter / S'arrêter
To wait=Attendre
To help=Aider
To use=Utiliser
To try=Essayer
To buy=Acheter
To sell=Vendre
To bring=Apporter / Amener
To carry=Porter (transporter)
To send=Envoyer
To call=Appeler
To meet=Rencontrer / Retrouver
To understand=Comprendre
To learn=Apprendre
To remember=Se souvenir
To forget=Oublier
To play=Jouer
To keep=Garder
To change=Changer
To show=Montrer
To feel=Ressentir / Se sentir
To become=Devenir
To leave something=Laisser quelque chose
To lose=Perdre
To win=Gagner
To move=Bouger / Déménager
To clean=Nettoyer
To lie down=S'allonger

@Décrire les choses>Adjectifs
Good=Bon / Bien
Bad=Mauvais
Nice=Gentil / Agréable
Beautiful=Beau / Belle
Pretty=Joli
Ugly=Laid / Moche
New=Nouveau / Neuf
Old=Vieux / Ancien
Young=Jeune
Easy=Facile
Difficult=Difficile
Hard=Dur / Difficile
Soft=Doux / Mou
Strong=Fort
Weak=Faible
Rich=Riche
Poor=Pauvre
Happy=Heureux / Content
Sad=Triste
Right (correct)=Juste / Exact
Wrong=Faux / Mauvais (erreur)
True=Vrai
False=Faux (pas vrai)
Same=Même / Pareil
Different=Différent
Important=Important
Interesting=Intéressant
Boring=Ennuyeux
Funny=Drôle
Great=Génial / Super
Terrible=Terrible / Affreux
Perfect=Parfait
Simple=Simple
Possible=Possible
Impossible=Impossible
Free=Libre / Gratuit
Open=Ouvert
Closed=Fermé
Ready=Prêt
Dangerous=Dangereux
Safe=Sûr / En sécurité
Real=Vrai / Réel
Famous=Célèbre
Normal=Normal
Strange=Bizarre / Étrange
Quick=Rapide
Lovely=Charmant / Adorable
Wonderful=Merveilleux
Huge=Énorme
Tiny=Minuscule
Main=Principal
Whole=Entier
Only=Seul / Unique
Own=Propre (à soi)
Wet=Mouillé
Dry=Sec
Broken=Cassé
Busy (person)=Occupé
Alone=Seul
Last=Dernier
Next=Prochain / Suivant
@Le temps qu'il fait>Nature et météo
Weather=Météo / Temps (qu'il fait)
Sun=Soleil
Sunny=Ensoleillé
Rain=Pluie
Rainy=Pluvieux
It's raining=Il pleut
Snow=Neige
It's snowing=Il neige
Wind=Vent
Windy=Venteux / Il y a du vent
Cloud=Nuage
Cloudy=Nuageux
Fog=Brouillard
Foggy=Brumeux
Storm=Orage / Tempête
Thunder=Tonnerre
Lightning=Éclair (orage)
Rainbow=Arc-en-ciel
Sky=Ciel
Heat=Chaleur
Degree=Degré
Forecast=Prévisions
Shower (rain)=Averse
Frost=Gel / Givre
Hail=Grêle
Ice (road)=Verglas
Humid=Humide
Mild=Doux (temps)
Freezing=Glacial
Boiling=Brûlant
Cool=Frais / Cool
Puddle=Flaque
Drought=Sécheresse
Flood=Inondation
Rainy season=Saison des pluies
Nature=Nature
Tree=Arbre
Flower=Fleur
Grass=Herbe
Leaf=Feuille (arbre)
Forest=Forêt
Mountain=Montagne
Hill=Colline
Lake=Lac
Sea=Mer
Beach=Plage
Island=Île
Sand=Sable
Stone=Pierre
Rock=Rocher / Roche
Field=Champ
Countryside=Campagne
Moon=Lune
Star=Étoile
Earth=Terre (planète)
Air=Air
Fire=Feu
To rain=Pleuvoir
To snow=Neiger
To shine=Briller

@Les animaux>Animaux
Animal=Animal
Dog=Chien
Cat=Chat
Bird=Oiseau
Horse=Cheval
Cow=Vache
Pig=Cochon
Sheep=Mouton
Goat=Chèvre
Hen=Poule
Duck=Canard
Rabbit=Lapin
Mouse=Souris
Rat=Rat
Lion=Lion
Tiger=Tigre
Elephant=Éléphant
Monkey=Singe
Bear=Ours
Wolf=Loup
Fox=Renard
Deer=Cerf / Biche
Snake=Serpent
Frog=Grenouille
Turtle=Tortue
Shark=Requin
Whale=Baleine
Dolphin=Dauphin
Insect=Insecte
Fly=Mouche
Bee=Abeille
Spider=Araignée
Butterfly=Papillon
Ant=Fourmi
Mosquito=Moustique
Giraffe=Girafe
Zebra=Zèbre
Camel=Chameau
Squirrel=Écureuil
Owl=Hibou / Chouette
Eagle=Aigle
Pet=Animal de compagnie
Puppy=Chiot
Kitten=Chaton
Tail=Queue (animal)
Wing=Aile
Feather=Plume
Fur=Fourrure / Poils
Paw=Patte
Zoo=Zoo
Farm=Ferme
Wild=Sauvage
To bark=Aboyer
To bite=Mordre
To feed=Nourrir

@Au travail>Travail et chantier
Work=Travail
Job=Emploi / Boulot
Boss=Patron / Chef
Colleague=Collègue
Team=Équipe
Company=Entreprise / Société
Meeting=Réunion
Desk=Bureau (meuble)
Computer=Ordinateur>Technologie
Email=E-mail / Courriel>Technologie
Phone=Téléphone>Technologie
Salary=Salaire>Argent et achats
Pay=Paie>Argent et achats
Contract=Contrat>Démarches et papiers
Interview=Entretien
Project=Projet
Task=Tâche
Break=Pause
Day off=Jour de congé
Overtime=Heures supplémentaires
Shift=Poste / Équipe (horaires)
Full-time=Temps plein
Part-time=Temps partiel
Employee=Employé / Salarié
Employer=Employeur
Customer=Client
Manager=Responsable / Directeur
Tool=Outil
Machine=Machine
Safety=Sécurité
Helmet=Casque
Ladder=Échelle
Hammer=Marteau
Screwdriver=Tournevis
Drill=Perceuse
Nail (metal)=Clou
Screw=Vis
Wood=Bois
Metal=Métal
Brick=Brique
Concrete=Béton
Site=Chantier / Site
Deadline=Date limite / Échéance
Experience=Expérience
Skill=Compétence
Holidays=Congés / Vacances
Retired=Retraité
Unemployed=Au chômage / Sans emploi
To hire=Embaucher
To fire=Licencier / Virer
To earn=Gagner (de l'argent)
To build=Construire
To fix=Réparer
To repair=Réparer
To manage=Gérer
To be in charge of=Être responsable de

@Les petits mots indispensables>Mots utiles
And=Et
Or=Ou
But=Mais
Because=Parce que
So=Donc / Alors / Tellement
If=Si
With=Avec
Without=Sans
For=Pour
From=De / Depuis (provenance)
Of=De
In=Dans / En
On=Sur
At=À
Under=Sous
Very=Très
Too=Trop / Aussi
Also=Aussi
Only (adverb)=Seulement
Just=Juste / Seulement / Venir de
Already=Déjà
Still=Encore / Toujours
Yet=Encore / Déjà (question)
Again=Encore / De nouveau
Always=Toujours
Never=Jamais
Often=Souvent
Sometimes=Parfois
Usually=D'habitude
Rarely=Rarement
Now=Maintenant
Then=Puis / Ensuite / Alors
Later=Plus tard
Soon=Bientôt
Before=Avant
After=Après
During=Pendant
Until=Jusqu'à
Since=Depuis
Ago=Il y a (temps)
Maybe=Peut-être
Perhaps=Peut-être
Really=Vraiment
Quite=Assez / Plutôt
A lot=Beaucoup
A little=Un peu
Enough=Assez / Suffisamment
More=Plus / Davantage
Less=Moins
Most=La plupart / Le plus
All=Tout / Tous
Some=Quelques / Du / De la
Any=N'importe quel / Du (question)
None=Aucun
Each=Chaque
Every=Chaque / Tous les
Other=Autre
Another=Un autre
Both=Les deux
Almost=Presque
Together=Ensemble
Something=Quelque chose
Nothing=Rien
Everything=Tout
Someone=Quelqu'un
Nobody=Personne (aucune)
Everybody=Tout le monde
Somewhere=Quelque part
Everywhere=Partout
Nowhere=Nulle part
@Poser des questions>Questions
What?=Quoi ? / Quel ?
Who?=Qui ?
Where?=Où ?
When?=Quand ?
Why?=Pourquoi ?
How?=Comment ?
Which?=Lequel ? / Quel ?
Whose?=À qui ?
How much?=Combien ? (quantité, prix)
How many?=Combien ? (nombre)
How long?=Combien de temps ?
How far?=À quelle distance ?
How often?=Tous les combien ?
What time is it?=Quelle heure est-il ?
What's this?=Qu'est-ce que c'est ?
What does it mean?=Qu'est-ce que ça veut dire ?
How do you say…?=Comment on dit… ?
How much is it?=Combien ça coûte ?
Can you help me?=Tu peux m'aider ?
Is there…?=Est-ce qu'il y a… ?
Are you sure?=Tu es sûr ?
What's wrong?=Qu'est-ce qui ne va pas ?
What happened?=Que s'est-il passé ?
Why not?=Pourquoi pas ?
What about you?=Et toi ?
Really?=Vraiment ?
Can I…?=Est-ce que je peux… ?
Could you…?=Pourriez-vous… ?
Do you know…?=Est-ce que tu sais… ?
Do you like…?=Est-ce que tu aimes… ?
What do you do?=Qu'est-ce que tu fais (comme métier) ?
Where do you live?=Où habites-tu ?
Question=Question
Answer=Réponse
Problem=Problème
Idea=Idée

@Moi, toi et les autres>Possessifs
I=Je
You=Tu / Vous
He=Il
She=Elle
It=Il / Elle / Ça (chose)
We=Nous
They=Ils / Elles
Me=Moi / Me
Him=Lui / Le
Her=Elle / La / Son (à elle)
Us=Nous (complément)
Them=Eux / Les
My=Mon / Ma / Mes
Your=Ton / Ta / Tes / Votre
His=Son / Sa / Ses (à lui)
Its=Son / Sa (chose, animal)
Our=Notre / Nos
Their=Leur / Leurs
Mine=Le mien / La mienne
Yours=Le tien / Le vôtre
Hers=Le sien (à elle)
Ours=Le nôtre
Theirs=Le leur
Myself=Moi-même
Yourself=Toi-même
This=Ce / Cette / Ceci
That=Ce / Cette / Cela
These=Ces (ici)
Those=Ces (là-bas)
Here you are=Voilà / Tenez

@L'heure et le temps qui passe>Temps et calendrier
Time=Temps / Heure
Hour=Heure
Minute=Minute
Second (time)=Seconde
Clock=Horloge
Alarm clock=Réveil
O'clock=Heure pile
Half past=Et demie
Quarter past=Et quart
Quarter to=Moins le quart
In the morning=Le matin
At night=La nuit
Tonight=Ce soir
This morning=Ce matin
Now and then=De temps en temps
Right now=Tout de suite / En ce moment
Moment=Moment
Future=Futur / Avenir
Past=Passé
Present=Présent / Cadeau
Century=Siècle
Decade=Décennie
Daily=Quotidien
Weekly=Hebdomadaire
Monthly=Mensuel
Long time=Longtemps
The day after tomorrow=Après-demain
The day before yesterday=Avant-hier
A week ago=Il y a une semaine
In two days=Dans deux jours
Recently=Récemment
Lately=Ces derniers temps
At the same time=En même temps
Finally=Enfin / Finalement
At first=Au début
Then (next)=Ensuite
Meanwhile=Pendant ce temps
Late at night=Tard le soir
To be late=Être en retard
To hurry=Se dépêcher
To spend time=Passer du temps
To last=Durer

@Les émotions>Émotions et caractère
Feeling=Sentiment
Love=Amour
Joy=Joie
Fear=Peur
Anger=Colère
Glad=Content / Ravi
Angry=En colère / Fâché
Afraid=Qui a peur / Effrayé
Scared=Effrayé
Worried=Inquiet
Nervous=Nerveux
Calm=Calme
Relaxed=Détendu
Stressed=Stressé
Excited=Excité / Impatient (joie)
Surprised=Surpris
Bored=Qui s'ennuie
Lonely=Seul / Qui se sent seul
Proud=Fier
Ashamed=Honteux
Jealous=Jaloux
Shy=Timide
Kind=Gentil
Friendly=Sympa / Amical
Polite=Poli
Rude=Impoli / Grossier
Funny (person)=Marrant
Serious=Sérieux
Lazy=Paresseux
Hard-working=Travailleur
Clever=Intelligent / Malin
Stupid=Bête / Stupide
Brave=Courageux
Honest=Honnête
Patient=Patient (caractère)
Generous=Généreux
Selfish=Égoïste
Upset=Contrarié / Bouleversé
Disappointed=Déçu
Grateful=Reconnaissant
Hope=Espoir
Smile=Sourire
Tears=Larmes
To laugh=Rire
To cry=Pleurer
To smile=Sourire
To worry=S'inquiéter
To miss someone=Manquer (quelqu'un me manque)
To enjoy=Apprécier / Profiter de
To hope=Espérer

@L'argent>Argent et achats
Money=Argent
Cash=Espèces / Liquide
Coin=Pièce (de monnaie)
Note (money)=Billet (de banque)
Change=Monnaie (rendue) / Changement
Credit card=Carte bancaire / Carte de crédit
Card=Carte (bancaire, à jouer)
Euro=Euro
Pound=Livre (monnaie)
Dollar=Dollar
Cent=Centime
Cost=Coût
Discount=Réduction / Remise
Sale=Soldes / Vente
Offer=Offre / Promotion
Free (no cost)=Gratuit
Account=Compte
Cash machine=Distributeur de billets
Bank card=Carte bancaire
Loan=Prêt / Crédit
Debt=Dette
Savings=Économies
Budget=Budget
Tax=Impôt / Taxe
Rent=Loyer
Bill (to pay)=Facture
Payment=Paiement
Refund=Remboursement
Customer service=Service client
Size (clothes)=Taille (vêtement)
Shopping=Courses / Shopping
Shopping list=Liste de courses
Queue=File d'attente / Queue
Fitting room=Cabine d'essayage
Total=Total
How much does it cost?=Combien ça coûte ?
It's too expensive=C'est trop cher
To cost=Coûter
To spend=Dépenser
To save=Économiser / Sauvegarder
To borrow=Emprunter
To lend=Prêter
To owe=Devoir (de l'argent)
To pay by card=Payer par carte
To pay cash=Payer en liquide
To afford=Avoir les moyens de
To exchange=Échanger
To give back=Rendre
To go shopping=Faire les courses / Faire du shopping
@Téléphone et internet>Technologie
Mobile phone=Téléphone portable
Smartphone=Smartphone
Phone number=Numéro de téléphone
Message=Message
Text message=SMS / Texto
Call=Appel
Missed call=Appel manqué
Voicemail=Messagerie vocale
Battery=Batterie / Pile
Charger=Chargeur
Screen=Écran
Keyboard=Clavier
Mouse (computer)=Souris (ordinateur)
Laptop=Ordinateur portable
Tablet=Tablette
Internet=Internet
Website=Site internet
App=Application
Password=Mot de passe
Username=Nom d'utilisateur
Wi-Fi=Wi-Fi
Network=Réseau
Signal=Réseau / Signal
Photo=Photo
Video=Vidéo
Camera=Appareil photo / Caméra
File=Fichier
Folder=Dossier
Link=Lien
Social media=Réseaux sociaux
Account (online)=Compte (en ligne)
Online=En ligne
Offline=Hors ligne
Download=Téléchargement
Update=Mise à jour
Settings=Réglages / Paramètres
Speaker=Haut-parleur / Enceinte
Headphones=Casque audio / Écouteurs
Printer=Imprimante
Hello? (on the phone)=Allô ?
Hold on=Ne quittez pas / Attends
Wrong number=Faux numéro
To call back=Rappeler
To hang up=Raccrocher
To text=Envoyer un SMS
To charge=Charger / Facturer
To download=Télécharger
To click=Cliquer
To type=Taper (au clavier)
To search=Chercher / Rechercher
To log in=Se connecter
To delete=Supprimer
To print=Imprimer
To post=Publier / Poster

@Les loisirs>Loisirs et sports
Hobby=Loisir / Passe-temps
Free time=Temps libre
Sport=Sport
Football=Football
Basketball=Basket
Tennis=Tennis
Swimming=Natation
Running=Course à pied
Cycling=Vélo / Cyclisme
Walk=Promenade / Balade
Hiking=Randonnée
Fishing=Pêche (loisir)
Game=Jeu / Match
Video game=Jeu vidéo
Match=Match
Player=Joueur
Ball=Ballon / Balle
Music=Musique
Song=Chanson
Singer=Chanteur
Band=Groupe (musique)
Concert=Concert
Guitar=Guitare
Piano=Piano
Film=Film
Series=Série
Book=Livre
Novel=Roman
Story=Histoire (récit)
Picture=Image / Photo / Tableau
Painting=Peinture (tableau)
Drawing=Dessin
Dance=Danse
Party=Fête / Soirée
Gym=Salle de sport
Team (sport)=Équipe (sport)
Holiday (trip)=Vacances (voyage)
Camping=Camping
Tent=Tente
Garden (hobby)=Jardinage
Cards=Cartes (jeu)
Toy=Jouet
Fun=Amusement / Amusant
Favourite=Préféré
To swim=Nager
To dance=Danser
To sing=Chanter
To draw=Dessiner
To paint=Peindre
To relax=Se détendre
To have fun=S'amuser
To go out=Sortir
To visit=Visiter / Rendre visite

@À l'école>École et études
Teacher=Professeur / Enseignant
Student=Étudiant / Élève
Pupil=Élève
Class=Classe / Cours
Lesson=Leçon / Cours
Classroom=Salle de classe
Homework=Devoirs
Exam=Examen
Test=Test / Contrôle
Mark=Note (scolaire)
Pen=Stylo
Pencil=Crayon
Rubber=Gomme
Ruler=Règle (objet)
Notebook=Cahier / Carnet
Paper=Papier
Page=Page
Word=Mot
Sentence=Phrase
Letter=Lettre
Dictionary=Dictionnaire
Language=Langue (parlée)
English=Anglais
French=Français
Maths=Maths
History=Histoire (matière)
Geography=Géographie
Science=Sciences
Art=Art / Dessin (matière)
University=Université
College=Lycée / Établissement d'études supérieures
Degree (diploma)=Diplôme universitaire
Course=Cours / Formation
Mistake=Erreur / Faute
Example=Exemple
Exercise=Exercice
Board=Tableau (classe)
Bag (school)=Cartable
Timetable (school)=Emploi du temps
Break time=Récréation
Knowledge=Connaissance / Savoir
To study=Étudier
To teach=Enseigner / Apprendre à
To spell=Épeler
To translate=Traduire
To explain=Expliquer
To count=Compter
To revise=Réviser
To pass an exam=Réussir un examen
To fail=Échouer / Rater
To practise=S'entraîner / Pratiquer
To correct=Corriger

@Les métiers>Personnes et métiers
Profession=Profession / Métier
Worker=Ouvrier / Travailleur
Builder=Maçon / Ouvrier du bâtiment
Electrician=Électricien
Plumber=Plombier
Carpenter=Charpentier / Menuisier
Painter=Peintre
Mechanic=Mécanicien
Engineer=Ingénieur
Architect=Architecte
Farmer=Agriculteur / Fermier
Cook=Cuisinier
Chef=Chef cuisinier
Baker=Boulanger
Butcher=Boucher
Shop assistant=Vendeur / Vendeuse
Cashier=Caissier / Caissière
Hairdresser=Coiffeur / Coiffeuse
Police officer=Policier
Firefighter=Pompier
Soldier=Soldat
Lawyer=Avocat
Judge=Juge
Journalist=Journaliste
Writer=Écrivain
Artist=Artiste
Musician=Musicien
Actor=Acteur
Pilot=Pilote
Postman=Facteur
Cleaner=Agent d'entretien / Femme de ménage
Secretary=Secrétaire
Accountant=Comptable
Businessman=Homme d'affaires
Scientist=Scientifique
Vet=Vétérinaire
Pharmacist=Pharmacien
Gardener=Jardinier
Taxi driver=Chauffeur de taxi
Lorry driver=Chauffeur routier
Receptionist=Réceptionniste
Guide=Guide
Boss (owner)=Patron (propriétaire)
Self-employed=Indépendant / À son compte
Apprentice=Apprenti
Intern=Stagiaire
To work as=Travailler comme
@Les pays et les langues>Pays et langues
Country=Pays
World=Monde
France=France
England=Angleterre
Great Britain=Grande-Bretagne
United Kingdom=Royaume-Uni
Scotland=Écosse
Ireland=Irlande
Wales=Pays de Galles
United States=États-Unis
Canada=Canada
Australia=Australie
Germany=Allemagne
Spain=Espagne
Italy=Italie
Portugal=Portugal
Belgium=Belgique
Switzerland=Suisse
Netherlands=Pays-Bas
Greece=Grèce
China=Chine
Japan=Japon
Korea=Corée
India=Inde
Russia=Russie
Brazil=Brésil
Mexico=Mexique
Africa=Afrique
Europe=Europe
Asia=Asie
America=Amérique
English (person)=Anglais (personne)
British=Britannique
American=Américain
German=Allemand
Spanish=Espagnol
Italian=Italien
Chinese=Chinois
Japanese=Japonais
Korean=Coréen
Foreigner=Étranger (personne)
Abroad=À l'étranger
Capital=Capitale
Border=Frontière
Flag=Drapeau
Nationality=Nationalité
Accent=Accent
Native language=Langue maternelle

@À l'hôtel et en voyage>Transports et voyage
Holiday (abroad)=Séjour à l'étranger
Tourist=Touriste
Passport=Passeport>Démarches et papiers
Visa=Visa>Démarches et papiers
Booking=Réservation
Room (hotel)=Chambre (d'hôtel)
Single room=Chambre simple
Double room=Chambre double
Reception=Réception / Accueil
Key card=Carte-clé
Lift=Ascenseur
Floor (level)=Étage
Breakfast included=Petit-déjeuner compris
Check-in=Enregistrement / Arrivée
Check-out=Départ (hôtel)
Guest=Client (hôtel) / Invité
Night (hotel)=Nuit (d'hôtel)
Campsite=Camping (lieu)
Youth hostel=Auberge de jeunesse
Guidebook=Guide touristique
Souvenir=Souvenir (objet)
Sightseeing=Visite touristique
View=Vue
Postcard=Carte postale
Flight=Vol (avion)
Gate=Porte (embarquement)
Boarding pass=Carte d'embarquement
Hand luggage=Bagage à main
Customs=Douane
Arrival=Arrivée
Departure=Départ
Window seat=Place côté hublot
Aisle seat=Place côté couloir
Jet lag=Décalage horaire
Map of the city=Plan de la ville
Tourist office=Office de tourisme
Do you have a room?=Vous avez une chambre ?
For how many nights?=Pour combien de nuits ?
To stay=Rester / Séjourner
To check in=S'enregistrer
To check out=Libérer la chambre
To pack=Faire ses valises
To unpack=Défaire ses valises
To land=Atterrir
To take off (plane)=Décoller
To book a room=Réserver une chambre
To go on holiday=Partir en vacances
To get to=Arriver à / Se rendre à

@Les sentiments et les petites phrases>Politesse et expressions
I agree=Je suis d'accord
I don't agree=Je ne suis pas d'accord
I don't know=Je ne sais pas
I think so=Je pense que oui
I don't think so=Je ne pense pas
No problem=Pas de problème
Never mind=Ce n'est pas grave
It doesn't matter=Ça n'a pas d'importance
Don't worry=Ne t'inquiète pas
Be careful=Fais attention
Watch out!=Attention !
Help!=Au secours !
Wait a minute=Attends une minute
Come on!=Allez !
Let's go=Allons-y
Hurry up=Dépêche-toi
Take care=Prends soin de toi
That's right=C'est ça / C'est exact
Exactly=Exactement
Good idea=Bonne idée
What a pity=Quel dommage
Too bad=Tant pis
I'm sorry=Je suis désolé
Bless you=À tes souhaits
Of course not=Bien sûr que non
I'm hungry=J'ai faim
I'm thirsty=J'ai soif
I'm tired=Je suis fatigué
I'm cold=J'ai froid
I'm hot=J'ai chaud
I'm busy=Je suis occupé
I'm ready=Je suis prêt
It's up to you=C'est toi qui vois
Same to you=Toi aussi / Pareillement
All right=D'accord / Ça va
Well done!=Bravo !
Have fun=Amuse-toi bien
Sleep well=Dors bien
Get well soon=Bon rétablissement
Merry Christmas=Joyeux Noël
Happy New Year=Bonne année
!2
@Faire les courses>Nourriture et boissons
Grocery store=Épicerie
Groceries=Courses / Provisions
Aisle=Rayon / Allée
Frozen food=Surgelés
Tin=Boîte de conserve
Packet=Paquet
Carton=Brique (lait, jus)
Loaf=Pain (miche)
Slice=Tranche
Piece=Morceau
Kilo=Kilo
Gram=Gramme
Litre=Litre
Dairy products=Produits laitiers
Cream (food)=Crème fraîche
Mustard=Moutarde
Ketchup=Ketchup
Mayonnaise=Mayonnaise
Vinegar=Vinaigre
Spices=Épices
Cinnamon=Cannelle
Ginger=Gingembre
Basil=Basilic
Parsley=Persil
Mint=Menthe
Bread roll=Petit pain
Croissant=Croissant
Baguette=Baguette (pain)
Flour tortilla=Galette de blé
Noodles=Nouilles
Oats=Flocons d'avoine
Popcorn=Pop-corn
Sweets=Bonbons
Chewing gum=Chewing-gum
Peanut butter=Beurre de cacahuète
Sparkling wine=Vin pétillant
Spirits=Alcools forts
Mineral water=Eau minérale
Organic=Bio
Out of date=Périmé
Best before=À consommer de préférence avant
Brand=Marque
Special offer=Promotion
Two for one=Deux pour le prix d'un
Bag for life=Sac réutilisable
Self-checkout=Caisse automatique
Loyalty card=Carte de fidélité
Delivery=Livraison
To weigh=Peser
To queue=Faire la queue
To run out of=Ne plus avoir de / Être à court de
To pick up=Ramasser / Aller chercher
To deliver=Livrer

@Viandes, poissons et plats>Nourriture et boissons
Turkey=Dinde
Duck (meat)=Canard (viande)
Veal=Veau
Mince=Viande hachée
Chop=Côtelette
Roast=Rôti
Stew=Ragoût
Meatball=Boulette de viande
Fillet=Filet (viande, poisson)
Cod=Cabillaud / Morue
Trout=Truite
Sardine=Sardine
Mussels=Moules
Oyster=Huître
Crab=Crabe
Lobster=Homard
Squid=Calmar
Chicken breast=Blanc de poulet
Chicken wing=Aile de poulet
Pie=Tourte / Tarte
Tart=Tarte
Quiche=Quiche
Curry=Curry
Stir-fry=Sauté (plat)
Barbecue=Barbecue
Grilled=Grillé
Fried=Frit
Boiled=Bouilli / À l'eau
Roasted=Rôti (cuit au four)
Baked=Cuit au four
Steamed=À la vapeur
Homemade=Fait maison
Leftovers=Restes
Portion=Portion
Side dish=Accompagnement
Gravy=Sauce (au jus de viande)
Dressing=Vinaigrette
Whipped cream=Chantilly
Custard=Crème anglaise
Pudding=Dessert / Pudding
Muffin=Muffin
Doughnut=Beignet
Waffle=Gaufre
Biscuit tin=Boîte à biscuits
Crumbs=Miettes
Tasty=Savoureux / Bon
Disgusting=Dégoûtant
Tasteless=Fade / Sans goût
Greasy=Gras
Crunchy=Croquant
Tender=Tendre
Overcooked=Trop cuit
Undercooked=Pas assez cuit

@Le ménage>Maison
Housework=Tâches ménagères
Vacuum cleaner=Aspirateur
Broom=Balai
Mop=Serpillière
Bucket=Seau
Sponge=Éponge
Cloth=Chiffon / Tissu
Duster=Plumeau / Chiffon à poussière
Dust=Poussière
Washing powder=Lessive
Washing-up liquid=Liquide vaisselle
Bleach=Eau de Javel
Rubbish bag=Sac poubelle
Recycling=Recyclage
Laundry=Linge / Lessive
Iron=Fer à repasser
Ironing board=Planche à repasser
Clothes peg=Pince à linge
Dryer=Sèche-linge
Stain=Tache
Mess=Désordre / Bazar
Tidy=Rangé / Ordonné
Messy=En désordre
Smell=Odeur
Mould=Moisissure
Gloves (rubber)=Gants en caoutchouc
To tidy up=Ranger
To vacuum=Passer l'aspirateur
To sweep=Balayer
To mop=Passer la serpillière
To dust=Faire la poussière
To do the laundry=Faire la lessive
To iron=Repasser
To hang out the washing=Étendre le linge
To fold=Plier
To take out the rubbish=Sortir la poubelle
To make the bed=Faire le lit
To scrub=Frotter / Récurer
To wipe=Essuyer
To rinse=Rincer
To dry=Sécher
To throw away=Jeter
To recycle=Recycler
To spill=Renverser (un liquide)
To tidy=Ranger

@Bricolage et réparations>Travail et chantier
DIY=Bricolage
Toolbox=Boîte à outils
Saw=Scie
Pliers=Pince
Spanner=Clé (outil)
Tape measure=Mètre ruban
Level=Niveau (outil)
Paintbrush=Pinceau
Paint=Peinture
Roller=Rouleau (peinture)
Glue=Colle
Tape=Ruban adhésif / Scotch
Rope=Corde
Wire=Fil / Câble
Plug=Prise (mâle) / Bouchon
Socket=Prise (murale)
Switch=Interrupteur
Bulb=Ampoule
Fuse=Fusible
Pipe=Tuyau
Tap=Robinet
Leak=Fuite
Crack=Fissure
Hole=Trou
Plank=Planche
Tile=Carreau / Tuile
Plaster (wall)=Plâtre
Cement=Ciment
Sand paper=Papier de verre
Bolt=Boulon / Verrou
Nut (metal)=Écrou
Hinge=Charnière
Handle=Poignée / Manche
Lock=Serrure / Cadenas
Workshop=Atelier
Spare part=Pièce de rechange
Broken down=En panne
Out of order=Hors service
Works=Travaux
To drill=Percer
To screw=Visser
To unscrew=Dévisser
To hammer=Marteler / Clouer
To glue=Coller
To measure=Mesurer
To install=Installer
To replace=Remplacer
To paint a wall=Peindre un mur
To plug in=Brancher
To unplug=Débrancher
To switch on=Allumer
To switch off=Éteindre
To turn on=Allumer / Ouvrir (robinet)
To turn off=Éteindre / Fermer (robinet)
To check=Vérifier
To tighten=Serrer
To loosen=Desserrer
@Sur le chantier>Travail et chantier
Building site=Chantier
Construction=Construction
Foreman=Chef de chantier / Contremaître
Crane=Grue
Digger=Pelleteuse
Wheelbarrow=Brouette
Scaffolding=Échafaudage
Shovel=Pelle
Pickaxe=Pioche
Trowel=Truelle
Mortar=Mortier
Gravel=Gravier
Steel=Acier
Beam=Poutre
Column=Pilier / Colonne
Foundations=Fondations
Floor plan=Plan (bâtiment)
Insulation=Isolation
Plasterboard=Plaque de plâtre
Partition wall=Cloison
Hard hat=Casque de chantier
Safety boots=Chaussures de sécurité
High-visibility vest=Gilet fluo
Ear protection=Protection auditive
Goggles=Lunettes de protection
Dust mask=Masque anti-poussière
Harness=Harnais
First aid kit=Trousse de secours
Measurement=Mesure
Height=Hauteur
Width=Largeur
Length=Longueur
Depth=Profondeur
Weight=Poids
Square metre=Mètre carré
Load=Charge
Delivery note=Bon de livraison
Quote=Devis
Invoice=Facture
Supplier=Fournisseur
Subcontractor=Sous-traitant
Health and safety=Hygiène et sécurité
Risk=Risque
Careful=Prudent / Attentif
Level (flat)=De niveau / Plat
Straight=Droit (pas tordu)
Crooked=Tordu / De travers
Solid=Solide
To dig=Creuser
To lift=Soulever
To pour concrete=Couler du béton
To lay bricks=Poser des briques
To demolish=Démolir
To knock down=Abattre / Démolir
To load=Charger
To unload=Décharger
To weld=Souder
To mark out=Tracer
To be careful=Faire attention
To wear a helmet=Porter un casque

@Au bureau>Travail et chantier
Workplace=Lieu de travail
Head office=Siège social
Department=Service / Département
Staff=Personnel
Director=Directeur
Assistant=Assistant
Trainee=Stagiaire / En formation
Training=Formation
Schedule=Planning / Emploi du temps
Agenda=Ordre du jour
Report=Rapport
Document=Document
Form=Formulaire
Signature=Signature
Stamp=Tampon / Timbre
Printer paper=Papier d'imprimante
Photocopier=Photocopieuse
Stapler=Agrafeuse
Paper clip=Trombone
Envelope=Enveloppe
Calculator=Calculatrice
Whiteboard=Tableau blanc
Conference call=Conférence téléphonique
Presentation=Présentation
Goal=Objectif / But
Result=Résultat
Success=Succès / Réussite
Failure=Échec
Promotion (job)=Promotion (poste)
Raise=Augmentation (salaire)
Pay slip=Fiche de paie
Sick leave=Arrêt maladie
Annual leave=Congés payés
Notice=Préavis / Avis
Resignation=Démission
Strike=Grève
Union=Syndicat
Busy period=Période chargée
Working hours=Horaires de travail
Lunch break=Pause déjeuner
Colleagues=Collègues
Business=Affaires / Entreprise
Market (business)=Marché (économie)
Client=Client
Deal=Accord / Affaire
To apply for=Postuler à / Faire une demande de
To resign=Démissionner
To retire=Prendre sa retraite
To be promoted=Être promu
To sign=Signer
To fill in=Remplir (formulaire)
To organise=Organiser
To plan=Planifier / Prévoir
To arrange=Organiser / Arranger
To attend=Assister à
To deal with=S'occuper de / Gérer
To handle=Gérer / Manier
To solve=Résoudre
To discuss=Discuter de
To decide=Décider
To agree=Être d'accord
To disagree=Ne pas être d'accord
To complain=Se plaindre
To be on strike=Être en grève

@Démarches et papiers>Démarches et papiers
Paperwork=Paperasse / Papiers
Identity card=Carte d'identité
ID=Pièce d'identité
Birth certificate=Acte de naissance
Address=Adresse
Postcode=Code postal
Date of birth=Date de naissance
Place of birth=Lieu de naissance
First name=Prénom
Last name=Nom de famille
Signature (form)=Signature (formulaire)
Application=Demande / Candidature
Application form=Formulaire de demande
Copy=Copie
Proof of address=Justificatif de domicile
Certificate=Certificat / Attestation
Permit=Permis / Autorisation
Residence permit=Titre de séjour
Work permit=Permis de travail
Insurance=Assurance
Health insurance=Assurance maladie
Social security=Sécurité sociale
Tax return=Déclaration d'impôts
Embassy=Ambassade
Consulate=Consulat
Office (public)=Administration
Counter=Guichet / Comptoir
Queue number=Ticket d'attente
Deadline (form)=Date limite
Fee=Frais
Fine=Amende
Rules=Règles / Règlement
Law=Loi
Rights=Droits
Duty=Devoir / Obligation
Valid=Valide / Valable
Expired=Expiré
Required=Obligatoire / Requis
Official=Officiel
Approved=Approuvé / Accepté
Refused=Refusé
Pending=En attente
To register=S'inscrire / Déclarer
To renew=Renouveler
To apply=Faire une demande
To submit=Soumettre / Déposer
To prove=Prouver
To confirm=Confirmer
To cancel=Annuler
To complete=Compléter / Terminer
To print out=Imprimer
To scan=Scanner
To attach=Joindre
To post a letter=Poster une lettre

@La banque et la poste>Argent et achats
Bank account=Compte bancaire
Current account=Compte courant
Savings account=Compte épargne
Bank statement=Relevé bancaire
Balance=Solde
Transfer=Virement
Direct debit=Prélèvement automatique
Overdraft=Découvert
Interest=Intérêts
Cheque=Chèque
PIN=Code secret (carte)
Contactless=Sans contact
Exchange rate=Taux de change
Currency=Devise / Monnaie
Withdrawal=Retrait
Deposit=Dépôt / Caution
Mortgage=Prêt immobilier
Bank clerk=Employé de banque
Post office counter=Guichet de la poste
Parcel=Colis
Letter (post)=Lettre (courrier)
Postage=Affranchissement
Stamp (post)=Timbre
Postbox=Boîte aux lettres (rue)
Letterbox=Boîte aux lettres (maison)
Mail=Courrier
Registered letter=Lettre recommandée
Tracking number=Numéro de suivi
Sender=Expéditeur
Recipient=Destinataire
To open an account=Ouvrir un compte
To withdraw=Retirer (de l'argent)
To deposit=Déposer (de l'argent)
To transfer=Virer / Transférer
To send a parcel=Envoyer un colis
To receive=Recevoir
To collect=Récupérer / Collectionner
To track=Suivre (un colis)
@La santé au quotidien>Corps et santé
GP=Médecin généraliste
Specialist=Spécialiste
Surgeon=Chirurgien
Operation=Opération (chirurgie)
Check-up=Bilan de santé
Vaccine=Vaccin
Injection=Piqûre / Injection
Scan=Scanner / Échographie
X-ray=Radio (radiographie)
Symptom=Symptôme
Illness=Maladie
Disease=Maladie
Infection=Infection
Virus=Virus
Rash=Éruption cutanée / Boutons
Bruise=Bleu / Ecchymose
Burn=Brûlure
Cut=Coupure
Sprain=Entorse
Swelling=Gonflement
Scar=Cicatrice
Itch=Démangeaison
Backache=Mal de dos
Earache=Mal d'oreille
Sunburn=Coup de soleil
Nausea=Nausée
Diarrhoea=Diarrhée
Constipation=Constipation
Asthma=Asthme
Diabetes=Diabète
Pregnant=Enceinte
Blood pressure=Tension artérielle
Heart attack=Crise cardiaque
Painkiller=Antidouleur
Antibiotics=Antibiotiques
Side effects=Effets secondaires
Dose=Dose
Syrup=Sirop
Tablet (medicine)=Comprimé
Crutches=Béquilles
Wheelchair=Fauteuil roulant
Stretcher=Brancard
Sick note=Arrêt de travail (certificat)
Recovery=Guérison / Rétablissement
Pain (sharp)=Douleur vive
Weak (ill)=Faible (malade)
Swollen=Gonflé
Itchy=Qui démange
Painful=Douloureux
Serious (illness)=Grave
Fit=En forme
Unwell=Souffrant
To faint=S'évanouir
To vomit=Vomir
To swallow=Avaler
To recover=Se rétablir
To examine=Examiner
To prescribe=Prescrire
To lose weight=Maigrir
To put on weight=Grossir
To feel sick=Avoir la nausée
To twist an ankle=Se tordre la cheville
To make an appointment=Prendre rendez-vous

@Prendre soin de soi>Corps et santé
Hygiene=Hygiène
Soap=Savon
Shampoo=Shampooing
Shower gel=Gel douche
Toothbrush=Brosse à dents
Toothpaste=Dentifrice
Comb=Peigne
Hairbrush=Brosse à cheveux
Razor=Rasoir
Deodorant=Déodorant
Perfume=Parfum
Make-up=Maquillage
Lipstick=Rouge à lèvres
Nail clippers=Coupe-ongles
Tissue=Mouchoir en papier
Toilet paper=Papier toilette
Hairdryer=Sèche-cheveux
Haircut=Coupe de cheveux
Sleep=Sommeil
Nap=Sieste
Dream=Rêve
Nightmare=Cauchemar
Exercise (sport)=Exercice physique
Stress=Stress
Energy=Énergie
Vitamin=Vitamine
Habit=Habitude
Routine=Routine
Bald=Chauve
Curly=Frisé / Bouclé
Blond=Blond
Tall=Grand (taille)
Slim=Mince
Fat=Gros
Overweight=En surpoids
Pale=Pâle
Tanned=Bronzé
Wrinkle=Ride
Freckles=Taches de rousseur
To brush your teeth=Se brosser les dents
To have a shower=Prendre une douche
To have a bath=Prendre un bain
To shave=Se raser
To comb=Se peigner
To wash your hands=Se laver les mains
To fall asleep=S'endormir
To dream=Rêver
To snore=Ronfler
To yawn=Bâiller
To exercise=Faire de l'exercice
To stretch=S'étirer
To look after=S'occuper de / Prendre soin de
To get dressed up=S'habiller élégamment

@La voiture>Transports et voyage
Steering wheel=Volant
Brake=Frein
Accelerator=Accélérateur
Clutch=Embrayage
Gear=Vitesse (boîte)
Gearbox=Boîte de vitesses
Seat belt=Ceinture de sécurité
Mirror (car)=Rétroviseur
Windscreen=Pare-brise
Windscreen wipers=Essuie-glaces
Headlights=Phares
Indicator=Clignotant
Horn=Klaxon
Bonnet=Capot
Boot=Coffre (voiture)
Tyre=Pneu
Flat tyre=Pneu crevé
Spare wheel=Roue de secours
Number plate=Plaque d'immatriculation
Dashboard=Tableau de bord
Fuel=Carburant
Diesel=Diesel / Gazole
Electric car=Voiture électrique
Charging point=Borne de recharge
Garage (repair)=Garage (réparations)
Breakdown=Panne
Tow truck=Dépanneuse
Car insurance=Assurance auto
Speed limit=Limitation de vitesse
Speed camera=Radar
Road sign=Panneau routier
Lane=Voie / File
One-way street=Sens unique
Toll=Péage
Junction=Intersection / Sortie (autoroute)
Bend=Virage
Parking ticket=Contravention (stationnement)
Car hire=Location de voiture
Driving test=Examen du permis
Learner driver=Apprenti conducteur
Passenger seat=Siège passager
Back seat=Siège arrière
To brake=Freiner
To accelerate=Accélérer
To overtake=Dépasser / Doubler
To reverse=Faire marche arrière
To slow down=Ralentir
To speed up=Accélérer
To fill up=Faire le plein
To break down=Tomber en panne
To crash=Avoir un accident / Percuter
To give way=Céder le passage
To pick someone up=Aller chercher quelqu'un
To drop someone off=Déposer quelqu'un
To rent a car=Louer une voiture
To fasten=Attacher (ceinture)

@Train, bus et avion>Transports et voyage
Railway=Chemin de fer
Railway station=Gare (ferroviaire)
Coach station=Gare routière
Carriage=Wagon / Voiture (train)
First class=Première classe
Second class=Deuxième classe
Ticket office=Guichet (billets)
Ticket machine=Distributeur de billets (transport)
Fare=Prix du billet / Tarif
Season ticket=Abonnement
Connection=Correspondance
Change (train)=Changement (de train)
Terminal=Terminal
Destination=Destination
Direct=Direct
Stop=Arrêt
Last stop=Terminus
Route=Itinéraire / Ligne
Line=Ligne (transport)
Rush hour=Heure de pointe
Cancelled=Annulé
Delayed=Retardé
Strike (transport)=Grève (transports)
Inspector=Contrôleur
Conductor=Contrôleur / Chef d'orchestre
Pilot (plane)=Pilote (avion)
Flight attendant=Hôtesse de l'air / Steward
Seatbelt sign=Signal ceinture
Security check=Contrôle de sécurité
Baggage reclaim=Retrait des bagages
Lost property=Objets trouvés
Delay (flight)=Retard (vol)
Domestic flight=Vol intérieur
International=International
Runway=Piste (aéroport)
Window (plane)=Hublot
Duty-free=Hors taxes
Cabin=Cabine
Crew=Équipage
Life jacket=Gilet de sauvetage
Port=Port
Crossing=Traversée
Seasick=Qui a le mal de mer
To board=Embarquer / Monter à bord
To change trains=Changer de train
To catch=Attraper / Prendre (transport)
To validate=Composter / Valider
To get lost (travel)=S'égarer
To be delayed=Être en retard (transport)
To take a taxi=Prendre un taxi
@Les verbes de tous les jours>Verbes
To add=Ajouter
To allow=Permettre / Autoriser
To appear=Apparaître / Sembler
To avoid=Éviter
To believe=Croire
To belong=Appartenir
To borrow money=Emprunter de l'argent
To catch a cold=Attraper un rhume
To choose a gift=Choisir un cadeau
To climb=Grimper / Escalader
To compare=Comparer
To continue=Continuer
To cover=Couvrir
To create=Créer
To describe=Décrire
To destroy=Détruire
To die=Mourir
To drop=Laisser tomber
To end=Finir / Se terminer
To expect=S'attendre à / Attendre
To fall=Tomber
To fight=Se battre
To fill=Remplir
To grow=Grandir / Pousser / Cultiver
To guess=Deviner
To happen=Arriver / Se passer
To hide=Cacher / Se cacher
To hit=Frapper
To hold=Tenir
To imagine=Imaginer
To include=Inclure
To invite=Inviter
To join=Rejoindre / S'inscrire à
To jump=Sauter
To kill=Tuer
To kiss=Embrasser
To knock=Frapper (à la porte)
To lead=Mener / Diriger
To let=Laisser / Permettre
To lie=Mentir
To mean=Signifier / Vouloir dire
To mind=Déranger / Faire attention à
To notice=Remarquer
To offer=Offrir / Proposer
To pass=Passer / Réussir
To pick=Choisir / Cueillir
To promise=Promettre
To protect=Protéger
To pull=Tirer
To push=Pousser
To reach=Atteindre
To realise=Se rendre compte
To refuse=Refuser
To remove=Enlever / Retirer
To rent=Louer
To return=Revenir / Rendre
To seem=Sembler
To shout=Crier
To sit=Être assis / S'asseoir
To smoke=Fumer
To steal=Voler (dérober)
To suggest=Suggérer
To throw=Lancer / Jeter
To thank=Remercier
To wish=Souhaiter
To wonder=Se demander
To worry about=S'inquiéter pour
To write down=Noter
To agree with=Être d'accord avec
To look like=Ressembler à
To find out=Découvrir / Apprendre
To give up=Abandonner / Renoncer
To go back=Retourner
To come back=Revenir
To turn around=Se retourner
To grow up=Grandir
To set up=Installer / Mettre en place
To sort out=Régler / Trier
To look forward to=Avoir hâte de
To get married=Se marier
To get better=S'améliorer / Aller mieux
To get worse=Empirer
To get ready=Se préparer
To get back=Rentrer / Récupérer
To carry on=Continuer
To break up=Rompre / Se séparer

@Décrire les gens>Adjectifs
Good-looking=Beau / Séduisant
Handsome=Beau (homme)
Attractive=Attirant
Cute=Mignon
Smart=Intelligent / Élégant
Intelligent=Intelligent
Wise=Sage
Silly=Bête / Idiot
Crazy=Fou
Strict=Strict / Sévère
Gentle=Doux / Délicat
Quiet (person)=Calme / Discret
Loud=Bruyant / Fort (son)
Cheerful=Joyeux / Gai
Moody=Lunatique
Grumpy=Grincheux / Ronchon
Confident=Sûr de soi
Shy (adjective)=Réservé
Curious=Curieux
Careless=Négligent / Imprudent
Reliable=Fiable
Sensible=Raisonnable / Sensé
Sensitive=Sensible
Mean=Méchant / Radin
Nasty=Méchant / Désagréable
Sweet (person)=Adorable / Gentil
Charming=Charmant
Annoying=Énervant / Agaçant
Helpful=Serviable / Utile
Hopeless=Nul / Désespéré
Fair=Juste / Équitable / Clair (cheveux)
Unfair=Injuste
Brilliant=Génial / Brillant
Awful=Affreux / Horrible
Amazing=Incroyable / Génial
Fantastic=Fantastique
Excellent=Excellent
Fine=Bien / Fin / Beau (temps)
Pleased=Content / Satisfait
Sure=Sûr
Certain=Certain
Lucky=Chanceux
Unlucky=Malchanceux
Successful=Qui réussit / Réussi
Popular=Populaire
Talented=Doué / Talentueux
Skilled=Qualifié / Habile
Experienced=Expérimenté
Elderly=Âgé
Middle-aged=D'âge mûr
Healthy (person)=En forme / En bonne santé
Strong-willed=Volontaire / Têtu
Stubborn=Têtu
Modest=Modeste
Ambitious=Ambitieux
Romantic=Romantique

@Décrire les choses (suite)>Adjectifs
Useful=Utile
Useless=Inutile
Necessary=Nécessaire
Available=Disponible
Ready-made=Tout fait
Light (weight)=Léger
Smooth=Lisse
Rough=Rugueux / Approximatif
Sharp=Tranchant / Pointu
Blunt=Émoussé
Hard (solid)=Dur (solide)
Shiny=Brillant
Fake=Faux / Contrefait
Genuine=Authentique / Vrai
Natural=Naturel
Modern=Moderne
Ancient=Ancien / Antique
Traditional=Traditionnel
Common=Courant / Commun
Rare (unusual)=Rare
Unusual=Inhabituel
Typical=Typique
Special=Spécial
Ordinary=Ordinaire
Basic=De base / Simple
Complicated=Compliqué
Clear=Clair / Évident
Obvious=Évident
Correct=Correct
Exact=Exact
Similar=Semblable / Similaire
Equal=Égal
Separate=Séparé
Public=Public
Private=Privé
Personal=Personnel
Local=Local
General=Général
Whole (entire)=Tout entier
Complete=Complet
Missing=Manquant / Disparu
Spare=De rechange / En trop
Extra=Supplémentaire
Total (whole)=Total
Final=Final
Previous=Précédent
Following=Suivant
Recent=Récent
Current=Actuel
Latest=Le plus récent / Dernier
Early (adjective)=Précoce / Matinal
Quick (fast)=Rapide (vite fait)
Noisy=Bruyant
Silent=Silencieux
Comfortable (thing)=Confortable
Uncomfortable=Inconfortable / Mal à l'aise
Cosy=Douillet / Confortable
Spacious=Spacieux
Crowded=Bondé
Empty (place)=Désert / Vide
@Trouver un logement>Maison
Accommodation=Logement
Landlord=Propriétaire (bailleur)
Tenant=Locataire
Owner=Propriétaire
Flatmate=Colocataire
Lease=Bail
Rental=Location
For rent=À louer
For sale=À vendre
Estate agent=Agent immobilier
Studio=Studio
Detached house=Maison individuelle
Semi-detached house=Maison jumelée
Ground floor=Rez-de-chaussée
First floor=Premier étage
Basement=Sous-sol
Cellar=Cave
Attic=Grenier
Balcony=Balcon
Terrace=Terrasse
Lawn=Pelouse
Fence=Clôture
Gate (garden)=Portail
Driveway=Allée (garage)
Hallway=Couloir / Entrée
Doorbell=Sonnette
Intercom=Interphone
Letterbox (door)=Fente à courrier
Furnished=Meublé
Unfurnished=Non meublé
Bills included=Charges comprises
Electricity=Électricité
Gas=Gaz
Water bill=Facture d'eau
Central heating=Chauffage central
Air conditioning=Climatisation
Radiator=Radiateur
Boiler=Chaudière
Fireplace=Cheminée
Smoke alarm=Détecteur de fumée
Inventory=État des lieux / Inventaire
Moving day=Jour du déménagement
Removal van=Camion de déménagement
Cardboard box=Carton
Damp=Humide (logement)
Bright (room)=Lumineux
Cramped=Exigu
To move in=Emménager
To move out=Déménager (quitter)
To move house=Déménager
To rent out=Louer (en tant que propriétaire)
To share a flat=Partager un appartement
To decorate=Décorer / Refaire la déco
To ring the bell=Sonner
To lock=Fermer à clé
To unlock=Ouvrir (avec une clé)

@Les meubles et objets de la maison>Maison
Furniture=Meubles
Cupboard=Placard
Bookcase=Bibliothèque (meuble)
Chest of drawers=Commode
Bedside table=Table de chevet
Desk lamp=Lampe de bureau
Coffee table=Table basse
Stool=Tabouret
Cushion=Coussin
Duvet=Couette
Mattress=Matelas
Bunk bed=Lits superposés
Cot=Lit de bébé
Rug=Tapis
Blinds=Store
Shutters=Volets
Coat hook=Patère
Hanger=Cintre
Clock (wall)=Pendule
Vase=Vase
Candle=Bougie
Frame=Cadre
Poster=Affiche
Plant=Plante
Pot plant=Plante en pot
Bin bag=Sac poubelle
Extension lead=Rallonge électrique
Remote control=Télécommande
Television=Télévision
Radio=Radio
Fan=Ventilateur / Fan
Heater=Radiateur d'appoint
Freezer=Congélateur
Hob=Plaque de cuisson
Extractor fan=Hotte
Coffee machine=Machine à café
Blender=Mixeur
Scales=Balance
Torch=Lampe de poche
Matches=Allumettes
Lighter=Briquet
Batteries=Piles
Ladder (home)=Escabeau
Shelf (wall)=Étagère murale
Doormat=Paillasson
Laundry basket=Panier à linge
Bathroom cabinet=Armoire de toilette
Toilet seat=Lunette des toilettes
Plug (sink)=Bonde
Shower curtain=Rideau de douche

@Les relations>Famille et relations
Relationship=Relation
Couple=Couple
Fiancé=Fiancé
Bride=Mariée
Groom=Marié
Engagement=Fiançailles
Honeymoon=Lune de miel
Anniversary=Anniversaire (de mariage)
Ex=Ex
Stepmother=Belle-mère (remariage)
Stepfather=Beau-père (remariage)
Stepson=Beau-fils
Stepdaughter=Belle-fille
Brother-in-law=Beau-frère
Sister-in-law=Belle-sœur
Son-in-law=Gendre
Daughter-in-law=Belle-fille (épouse du fils)
Godfather=Parrain
Godmother=Marraine
Generation=Génération
Ancestor=Ancêtre
Best friend=Meilleur ami
Acquaintance=Connaissance (personne)
Classmate=Camarade de classe
Guest (party)=Invité
Host=Hôte
Stranger=Inconnu
Childhood=Enfance
Youth=Jeunesse
Old age=Vieillesse
Birth=Naissance
Death=Mort / Décès
Funeral=Enterrement / Obsèques
Pregnancy=Grossesse
Upbringing=Éducation (des enfants)
Argument=Dispute / Argument
Date (romantic)=Rendez-vous (amoureux)
Kiss=Bisou / Baiser
Hug=Câlin
Trust=Confiance
Respect=Respect
Support=Soutien
Close (friend)=Proche
To fall in love=Tomber amoureux
To go out with=Sortir avec
To get engaged=Se fiancer
To get divorced=Divorcer
To have a baby=Avoir un bébé
To give birth=Accoucher
To bring up=Élever (des enfants)
To take care of=S'occuper de
To get on well=Bien s'entendre
To argue=Se disputer
To apologise=S'excuser
To forgive=Pardonner
To hug=Faire un câlin
To trust=Faire confiance
To keep in touch=Garder le contact
To introduce=Présenter (quelqu'un)
To celebrate=Fêter / Célébrer

@Sports et activités>Loisirs et sports
Rugby=Rugby
Golf=Golf
Volleyball=Volley
Handball=Handball
Boxing=Boxe
Judo=Judo
Karate=Karaté
Skiing=Ski
Snowboarding=Snowboard
Surfing=Surf
Sailing=Voile (sport)
Climbing=Escalade
Horse riding=Équitation
Skateboarding=Skateboard
Yoga=Yoga
Athletics=Athlétisme
Marathon=Marathon
Race=Course (compétition)
Competition=Compétition
Championship=Championnat
Tournament=Tournoi
Cup=Coupe (trophée)
Medal=Médaille
Winner=Gagnant / Vainqueur
Loser=Perdant
Score=Score
Goal (sport)=But (sport)
Draw=Match nul / Tirage
Referee=Arbitre
Coach (sport)=Entraîneur
Fan (sport)=Supporter
Pitch=Terrain (foot, rugby)
Court=Court / Terrain (tennis, basket) / Tribunal
Track=Piste
Net=Filet
Racket=Raquette
Bat (sport)=Batte
Helmet (bike)=Casque (vélo)
Changing room=Vestiaire
Training (sport)=Entraînement
Warm-up=Échauffement
Half-time=Mi-temps
Extra time=Prolongations
Penalty=Penalty / Pénalité
Team spirit=Esprit d'équipe
Fit (sport)=En forme
To score=Marquer
To kick=Donner un coup de pied
To throw a ball=Lancer un ballon
To catch a ball=Attraper un ballon
To train=S'entraîner
To beat=Battre (vaincre)
To lose a match=Perdre un match
To go for a run=Aller courir
To go skiing=Aller skier
To go swimming=Aller nager
To cheer=Encourager / Acclamer
To take part=Participer
@Sorties et culture>Loisirs et sports
Exhibition=Exposition
Gallery=Galerie
Show=Spectacle / Émission
Play=Pièce de théâtre
Opera=Opéra
Festival=Festival
Fair=Foire / Fête foraine
Circus=Cirque
Nightclub=Boîte de nuit
Pub=Pub / Bar
Picnic=Pique-nique
Barbecue (party)=Barbecue (fête)
Event=Événement
Ticket (show)=Place (spectacle)
Audience=Public / Spectateurs
Stage=Scène
Seat (show)=Place assise
Interval=Entracte
Queue (show)=File d'attente (spectacle)
Actress=Actrice
Director (film)=Réalisateur
Star=Star / Vedette
Trailer=Bande-annonce
Subtitles=Sous-titres
Horror film=Film d'horreur
Comedy=Comédie
Cartoon=Dessin animé
Documentary=Documentaire
News=Informations / Nouvelles
Channel=Chaîne
Programme=Émission / Programme
Album=Album
Lyrics=Paroles (chanson)
Hit=Tube / Succès
Drums=Batterie (instrument)
Violin=Violon
Instrument=Instrument
Photography=Photographie
Reading=Lecture
Knitting=Tricot
Board game=Jeu de société
Chess=Échecs
Puzzle=Puzzle / Casse-tête
Collection=Collection
Club=Club
Member=Membre
Entrance fee=Prix d'entrée
Opening hours=Horaires d'ouverture
Guided tour=Visite guidée
To go to the cinema=Aller au cinéma
To book tickets=Réserver des places
To clap=Applaudir
To perform=Jouer / Se produire
To take photos=Prendre des photos
To stream=Regarder en streaming
To record=Enregistrer
To hang out=Traîner / Passer du temps
To invite friends=Inviter des amis
To throw a party=Organiser une fête

@La nature>Nature et météo
Environment=Environnement
Landscape=Paysage
Valley=Vallée
Cliff=Falaise
Cave=Grotte
Waterfall=Cascade
Stream=Ruisseau
Pond=Étang / Mare
Coast=Côte
Shore=Rivage / Bord
Wave=Vague
Tide=Marée
Desert=Désert
Jungle=Jungle
Volcano=Volcan
Peak=Sommet / Pic
Path=Chemin / Sentier
Wood (forest)=Bois (petite forêt)
Bush=Buisson
Branch=Branche
Root=Racine
Trunk=Tronc
Seed=Graine
Rose=Rose (fleur)
Daisy=Pâquerette / Marguerite
Tulip=Tulipe
Sunflower=Tournesol
Oak=Chêne
Pine=Pin
Palm tree=Palmier
Moss=Mousse (plante)
Mud=Boue
Soil=Terre (sol)
Dust (outdoor)=Poussière
Planet=Planète
Space=Espace
Sunrise=Lever du soleil
Sunset=Coucher du soleil
Shade=Ombre (abri du soleil)
Shadow=Ombre (forme)
Climate=Climat
Global warming=Réchauffement climatique
Pollution=Pollution
Wildlife=Faune
Earthquake=Tremblement de terre
Pollution (air)=Pollution de l'air
Natural=Naturel (nature)
Peaceful=Paisible
Beautiful view=Belle vue
To grow plants=Faire pousser des plantes
To water=Arroser
To plant=Planter
To pick flowers=Cueillir des fleurs
To melt=Fondre
To freeze=Geler / Congeler
To blow=Souffler
To protect nature=Protéger la nature

@La météo (suite)>Nature et météo
Weather forecast=Bulletin météo
Temperature (weather)=Température extérieure
Below zero=En dessous de zéro
Heatwave=Canicule
Cold snap=Vague de froid
Breeze=Brise
Gale=Coup de vent
Hurricane=Ouragan
Tornado=Tornade
Thunderstorm=Orage
Downpour=Averse violente
Drizzle=Bruine
Sleet=Neige fondue
Snowflake=Flocon de neige
Snowman=Bonhomme de neige
Icicle=Stalactite de glace
Mist=Brume
Humidity=Humidité
Dry weather=Temps sec
Wet weather=Temps humide
Clear sky=Ciel dégagé
Overcast=Couvert (ciel)
Grey sky=Ciel gris
Sunshine=Soleil (lumière)
Warm weather=Temps chaud
Lovely weather=Beau temps
Bad weather=Mauvais temps
Stormy=Orageux
Chilly=Frisquet
Scorching=Torride
Damp (weather)=Humide
It's cold=Il fait froid
It's hot=Il fait chaud
It's windy=Il y a du vent
It's sunny=Il fait soleil
It's cloudy=C'est nuageux
It's pouring=Il pleut à verse
What's the weather like?=Quel temps fait-il ?
To clear up=S'éclaircir / Se dégager
To get warmer=Se réchauffer
To get colder=Se refroidir
To pour with rain=Pleuvoir à verse

@Les animaux (suite)>Animaux
Parrot=Perroquet
Pigeon=Pigeon
Seagull=Mouette
Swan=Cygne
Goose=Oie
Chicken (animal)=Poule / Poulet (animal)
Cockerel=Coq
Donkey=Âne
Bull=Taureau
Calf=Veau (animal)
Lamb (animal)=Agneau
Foal=Poulain
Hamster=Hamster
Guinea pig=Cochon d'Inde
Goldfish=Poisson rouge
Hedgehog=Hérisson
Bat=Chauve-souris
Mole=Taupe / Grain de beauté
Badger=Blaireau
Otter=Loutre
Beaver=Castor
Kangaroo=Kangourou
Koala=Koala
Panda=Panda
Gorilla=Gorille
Leopard=Léopard
Cheetah=Guépard
Hippo=Hippopotame
Rhino=Rhinocéros
Crocodile=Crocodile
Lizard=Lézard
Snail=Escargot
Worm=Ver
Wasp=Guêpe
Beetle=Scarabée / Coléoptère
Ladybird=Coccinelle
Grasshopper=Sauterelle
Octopus=Pieuvre
Jellyfish=Méduse
Seal=Phoque
Penguin=Pingouin / Manchot
Crow=Corbeau
Sparrow=Moineau
Nest=Nid
Beak=Bec
Claw=Griffe
Horn (animal)=Corne
Shell=Coquille / Carapace
Cage=Cage
Lead (dog)=Laisse
Vet's=Clinique vétérinaire
Herd=Troupeau
To walk the dog=Promener le chien
To purr=Ronronner
To scratch=Gratter / Griffer
To sting=Piquer (insecte)
To hunt=Chasser
@Les sentiments (suite)>Émotions et caractère
Mood=Humeur
Happiness=Bonheur
Sadness=Tristesse
Pride=Fierté
Shame=Honte
Jealousy=Jalousie
Anxiety=Anxiété
Panic=Panique
Relief=Soulagement
Surprise=Surprise
Pleasure=Plaisir
Pain (emotional)=Peine
Loneliness=Solitude
Boredom=Ennui
Excitement=Enthousiasme / Excitation
Confidence=Confiance en soi
Doubt=Doute
Regret=Regret
Patience=Patience
Courage=Courage
Kindness=Gentillesse
Delighted=Ravi
Thrilled=Aux anges
Fed up=Qui en a marre
Annoyed=Agacé
Furious=Furieux
Frightened=Effrayé
Terrified=Terrifié
Embarrassed=Gêné
Confused=Perdu / Confus
Amazed=Stupéfait / Émerveillé
Shocked=Choqué
Homesick=Qui a le mal du pays
Hopeful=Plein d'espoir
Depressed=Déprimé
Exhausted=Épuisé
Satisfied=Satisfait
Comfortable (person)=À l'aise
Curious (feeling)=Intrigué
Moved=Ému
Touched=Touché
In a good mood=De bonne humeur
In a bad mood=De mauvaise humeur
I'm fed up=J'en ai marre
I can't wait=J'ai hâte
I'm worried about it=Ça m'inquiète
To get angry=Se mettre en colère
To calm down=Se calmer
To cheer up=Remonter le moral / Se remettre
To feel like=Avoir envie de
To be scared of=Avoir peur de
To be proud of=Être fier de
To be interested in=S'intéresser à
To be good at=Être doué pour
To be bad at=Être mauvais en
To be keen on=Être passionné de
To care=Se soucier
To blame=Reprocher / Accuser
To scream=Hurler
To sigh=Soupirer
To panic=Paniquer
To admire=Admirer
To regret=Regretter

@Les mots pour relier>Mots utiles
However=Cependant
Although=Bien que
Even though=Même si
Unless=À moins que
Whether=Si (alternative)
While=Pendant que / Alors que
As=Comme / Alors que
As soon as=Dès que
As long as=Tant que
In order to=Afin de
So that=Pour que
Instead of=Au lieu de
Except=Sauf
Apart from=À part
Besides=En plus / D'ailleurs
Anyway=De toute façon / Bref
Otherwise=Sinon
Therefore=Donc / Par conséquent
Actually=En fait
Of course (sure)=Évidemment
Especially=Surtout / Particulièrement
Probably=Probablement
Certainly=Certainement
Definitely=Absolument / Sans aucun doute
Obviously=Évidemment
Unfortunately=Malheureusement
Fortunately=Heureusement
Suddenly=Soudain / Tout à coup
Quickly=Rapidement / Vite
Slowly (adverb)=Doucement
Carefully=Avec soin / Prudemment
Easily=Facilement
Well=Bien
Badly=Mal
Hardly=À peine
Nearly=Presque
Exactly (adverb)=Pile / Exactement
Completely=Complètement
Totally=Totalement
Fairly=Assez / Plutôt
Pretty (quite)=Plutôt / Assez
Even=Même
Either=L'un ou l'autre / Non plus
Neither=Ni l'un ni l'autre
Such=Tel / Tellement
Like=Comme
Unlike=Contrairement à
According to=Selon / D'après
Thanks to=Grâce à
Because of=À cause de
Due to=En raison de
In spite of=Malgré
Despite=Malgré
Towards=Vers
Against=Contre
Among=Parmi
Within=En moins de / À l'intérieur de
Beyond=Au-delà de
Per=Par
Whatever=Quoi que / N'importe quoi
Whoever=Qui que ce soit
Wherever=Partout où
Whenever=Chaque fois que
First of all=Tout d'abord
In the end=Finalement / Au final
At least=Au moins
At last=Enfin
By the way=Au fait
For example=Par exemple
In fact=En fait
On the other hand=D'un autre côté
At the moment=En ce moment
So far=Jusqu'ici
From time to time=De temps en temps
Little by little=Petit à petit
In general=En général
On purpose=Exprès
By chance=Par hasard
For sure=C'est sûr
Of course not (no)=Pas du tout
Not at all=Pas du tout
No longer=Ne… plus

@Expressions du quotidien>Politesse et expressions
What's up?=Quoi de neuf ?
Long time no see=Ça fait longtemps
How's it going?=Comment ça va ?
Not too bad=Pas trop mal
So-so=Comme ci comme ça
Pretty good=Plutôt bien
Same here=Moi aussi / Pareil
Me too=Moi aussi
Me neither=Moi non plus
It depends=Ça dépend
Let me see=Voyons voir
Just a moment=Un instant
I'll be right back=Je reviens tout de suite
I'm on my way=J'arrive / Je suis en route
Make yourself at home=Fais comme chez toi
Help yourself=Sers-toi
After you=Après toi
Go ahead=Vas-y
Keep the change=Gardez la monnaie
Enjoy!=Profite bien !
My pleasure=Avec plaisir
Sounds good=Ça me va / Bonne idée
That's a good point=C'est vrai / Bonne remarque
I see=Je vois
I get it=Je comprends / J'ai compris
I have no idea=Je n'en ai aucune idée
I changed my mind=J'ai changé d'avis
I'm not sure=Je ne suis pas sûr
I don't mind=Ça m'est égal
I don't care=Je m'en fiche
Fair enough=C'est normal / D'accord
It's not my fault=Ce n'est pas ma faute
What a shame=Quel dommage
How kind of you=C'est gentil de ta part
Excuse me, please=Pardon, s'il vous plaît
No way!=Pas question ! / C'est pas vrai !
You're kidding!=Tu plaisantes !
Good for you=Tant mieux pour toi
Keep going=Continue
It's worth it=Ça vaut le coup
It's not worth it=Ça ne vaut pas le coup
It's a deal=Marché conclu
Just in case=Au cas où
As usual=Comme d'habitude
That's life=C'est la vie
Shut up=Tais-toi
Calm down=Calme-toi
Leave me alone=Laisse-moi tranquille
Mind your head=Attention à la tête
Speak up=Parle plus fort
Cheer up!=Courage ! / Haut les cœurs !
See you then=À tout à l'heure
Talk to you soon=À bientôt (au téléphone)
Have a good weekend=Bon week-end
Have a safe trip=Bon voyage
@Les vêtements (suite)>Vêtements
Blouse=Chemisier
Vest=Débardeur / Gilet (sans manches)
Waistcoat=Gilet (costume)
Cardigan=Gilet (tricot)
Sweatshirt=Sweat
Raincoat=Imperméable
Overalls=Salopette / Combinaison de travail
Tracksuit=Survêtement
Swimsuit=Maillot de bain (femme)
Swimming trunks=Maillot de bain (homme)
Bra=Soutien-gorge
Knickers=Culotte
Boxer shorts=Caleçon
Tights=Collants
Leggings=Legging
Slippers=Chaussons
High heels=Talons hauts
Flip-flops=Tongs
Laces=Lacets
Sole=Semelle
Heel=Talon
Hood=Capuche
Bracelet=Bracelet
Jewellery=Bijoux
Fabric=Tissu
Cotton=Coton
Wool=Laine
Silk=Soie
Leather=Cuir
Denim=Jean (tissu)
Pattern=Motif
Checked=À carreaux
Size small=Taille S
Size large=Taille L
Second-hand=D'occasion
Brand new=Tout neuf
Trendy=À la mode / Tendance
Old-fashioned=Démodé
Smart (clothes)=Habillé / Chic
Scruffy=Négligé / Débraillé
Waterproof=Imperméable (adjectif)
Too small=Trop petit
Too big=Trop grand
It suits you=Ça te va bien
It fits=C'est à ma taille
To fit=Aller (taille)
To suit=Aller bien (style)
To change clothes=Se changer
To do up=Boutonner / Fermer
To undo=Défaire / Déboutonner
To tie=Nouer / Attacher
To sew=Coudre
To knit=Tricoter
To shrink=Rétrécir

@En ville (suite)>Ville et lieux
Suburbs=Banlieue
Outskirts=Périphérie
City centre=Centre-ville
Old town=Vieille ville
District=Quartier / District
Block of flats=Immeuble
Skyscraper=Gratte-ciel
Cathedral=Cathédrale
Mosque=Mosquée
Temple=Temple
Synagogue=Synagogue
Monument=Monument
Palace=Palais
Harbour=Port (abri)
Lighthouse=Phare
Zebra crossing=Passage piéton
Subway (passage)=Passage souterrain
Underground station=Station de métro
Taxi rank=Station de taxis
Cycle lane=Piste cyclable
Pedestrian=Piéton
Pedestrian area=Zone piétonne
Bus lane=Voie de bus
Signpost=Panneau indicateur
Street light=Lampadaire
Rubbish bin (street)=Poubelle publique
Public toilets=Toilettes publiques
Playground=Aire de jeux
Sports centre=Centre sportif
Leisure centre=Centre de loisirs
Hairdresser's=Salon de coiffure
Newsagent's=Marchand de journaux
Bookshop=Librairie
Clothes shop=Magasin de vêtements
Shoe shop=Magasin de chaussures
Hardware shop=Quincaillerie
Florist's=Fleuriste
Greengrocer's=Primeur
Fishmonger's=Poissonnerie
Department store=Grand magasin
Launderette=Laverie
Dry cleaner's=Pressing
Petrol station (city)=Station-service
Hospital (city)=Centre hospitalier
Fire station=Caserne de pompiers
Prison=Prison
Court (law)=Tribunal
Embassy (city)=Ambassade
Inhabitant=Habitant
Resident=Résident
Population=Population
Rush hour (city)=Heure de pointe
Nightlife=Vie nocturne
Lively=Animé / Vivant
Polluted=Pollué
Safe (place)=Sûr
To live in the city=Vivre en ville
To walk around=Se promener
To get around=Se déplacer

@Le temps et le calendrier (suite)>Temps et calendrier
Timetable (day)=Emploi du temps
Diary=Agenda / Journal intime
Bank holiday=Jour férié
Public holiday=Jour férié
Easter=Pâques
Halloween=Halloween
Valentine's Day=Saint-Valentin
New Year's Eve=Réveillon du Nouvel An
Christmas Eve=Réveillon de Noël
Day off (holiday)=Jour de repos
Leap year=Année bissextile
Fortnight=Quinze jours
Term=Trimestre / Période
Semester=Semestre
Deadline (time)=Délai
Schedule (plan)=Programme
Period=Période
Era=Époque / Ère
Age (era)=Époque
Dawn=Aube
Dusk=Crépuscule
Noon=Midi
Afterwards=Après / Ensuite
Beforehand=Avant / À l'avance
Nowadays=De nos jours
In the past=Autrefois
Formerly=Autrefois / Anciennement
Forever=Pour toujours
Temporary=Temporaire
Permanent=Permanent
Early morning=Tôt le matin
Late afternoon=Fin d'après-midi
All day=Toute la journée
All night=Toute la nuit
Every other day=Un jour sur deux
On Mondays=Le lundi (chaque lundi)
At the weekend=Le week-end
In time=À temps
Ahead of time=En avance
On the dot=Pile (heure)
In a hurry=Pressé
Overnight=Pendant la nuit
Up to date=À jour
Out of date (old)=Dépassé
To set an alarm=Mettre un réveil
To postpone=Reporter
To put off=Remettre à plus tard
To be on time=Être à l'heure
To take time=Prendre du temps
To waste time=Perdre du temps
To kill time=Tuer le temps
To save time=Gagner du temps
To run late=Avoir du retard
@L'informatique>Technologie
Device=Appareil
Hard drive=Disque dur
Memory=Mémoire
USB stick=Clé USB
Cable=Câble
Router=Box internet / Routeur
Software=Logiciel
Program=Programme (informatique)
Browser=Navigateur
Search engine=Moteur de recherche
Homepage=Page d'accueil
Tab=Onglet
Window (computer)=Fenêtre (ordinateur)
Icon=Icône
Menu (computer)=Menu
Cursor=Curseur
Click=Clic
Inbox=Boîte de réception
Attachment=Pièce jointe
Spam=Courrier indésirable
Contact=Contact
Profile=Profil
Comment=Commentaire
Like (online)=J'aime (réseaux)
Follower=Abonné
Chat=Discussion / Chat
Video call=Appel vidéo
Notification=Notification
Storage=Stockage
Cloud=Cloud / Nuage
Backup=Sauvegarde
Virus (computer)=Virus informatique
Hacker=Pirate informatique
Security (online)=Sécurité en ligne
Data=Données
Code=Code
Bug=Bug / Insecte
Artificial intelligence=Intelligence artificielle
Robot=Robot
Smartwatch=Montre connectée
Touchscreen=Écran tactile
QR code=QR code
Bluetooth=Bluetooth
Charger cable=Câble de recharge
Low battery=Batterie faible
Fully charged=Complètement chargé
Wireless=Sans fil
Digital=Numérique
To log out=Se déconnecter
To sign up=S'inscrire
To upload=Mettre en ligne / Envoyer
To share a link=Partager un lien
To install an app=Installer une application
To update=Mettre à jour
To restart=Redémarrer
To crash (computer)=Planter
To copy=Copier
To paste=Coller (texte)
To save a file=Enregistrer un fichier
To forward=Transférer (message)
To reply=Répondre (message)
To scroll=Faire défiler
To swipe=Glisser (écran)
To zoom in=Zoomer
To connect=Connecter / Se connecter
To browse=Naviguer / Parcourir
To chat=Discuter

@L'actualité et la société>Société et actualité
Newspaper=Journal
Magazine=Magazine
Article=Article
Headline=Gros titre
Journalist (news)=Reporter
Government=Gouvernement
President=Président
Prime Minister=Premier ministre
Minister=Ministre
Politics=Politique
Politician=Homme ou femme politique
Party (politics)=Parti politique
Election=Élection
Vote=Vote
Citizen=Citoyen
Society=Société
Economy=Économie
Crisis=Crise
Unemployment=Chômage
Poverty=Pauvreté
Wealth=Richesse
Price rise=Hausse des prix
Inflation=Inflation
War=Guerre
Peace=Paix
Army=Armée
Police=Police
Crime=Crime / Délinquance
Criminal=Criminel
Thief=Voleur
Victim=Victime
Witness=Témoin
Justice=Justice
Protest=Manifestation
Demonstration=Manifestation (rue)
Refugee=Réfugié
Immigration=Immigration
Religion=Religion
Charity=Association caritative / Charité
Volunteer=Bénévole
Community=Communauté
Public transport=Transports en commun
Education=Éducation
Health system=Système de santé
Equality=Égalité
Freedom=Liberté
Environment (society)=Environnement
Climate change=Changement climatique
Energy (power)=Énergie
Nuclear=Nucléaire
Solar panel=Panneau solaire
Current events=Actualités
Breaking news=Dernière minute
Rumour=Rumeur
Fake news=Fausses informations
To vote=Voter
To elect=Élire
To protest=Manifester / Protester
To steal (crime)=Cambrioler / Voler
To arrest=Arrêter (police)
To report=Signaler / Faire un reportage
To support=Soutenir
To announce=Annoncer
To happen (news)=Avoir lieu

@L'école et les études (suite)>École et études
Nursery=Crèche / Maternelle
Primary school=École primaire
Secondary school=Collège / Lycée
Headteacher=Directeur d'école
Classmates=Camarades de classe
Subject=Matière / Sujet
Biology=Biologie
Chemistry=Chimie
Physics=Physique
Literature=Littérature
Philosophy=Philosophie
Music lesson=Cours de musique
Physical education=Éducation physique
Foreign language=Langue étrangère
Grammar=Grammaire
Vocabulary=Vocabulaire
Spelling=Orthographe
Pronunciation=Prononciation
Reading (school)=Lecture
Writing=Écriture
Essay=Rédaction / Dissertation
Text=Texte
Chapter=Chapitre
Summary=Résumé
Translation=Traduction
Level=Niveau
Beginner=Débutant
Advanced=Avancé
Fluent=Courant (langue)
Scholarship=Bourse d'études
Tuition fees=Frais de scolarité
Diploma=Diplôme
Graduate=Diplômé
Campus=Campus
Lecture=Cours magistral / Conférence
Research=Recherche
Thesis=Thèse / Mémoire
Library card=Carte de bibliothèque
Pencil case=Trousse
Scissors=Ciseaux
Highlighter=Surligneur
Folder (school)=Classeur
Calculator (school)=Calculatrice
Answer sheet=Feuille de réponses
Results=Résultats
Good mark=Bonne note
To take an exam=Passer un examen
To learn by heart=Apprendre par cœur
To make a mistake=Faire une erreur
To look up a word=Chercher un mot
To raise your hand=Lever la main
To pay attention=Faire attention
To improve=Améliorer / Progresser
To graduate=Obtenir son diplôme
To enrol=S'inscrire (école)
To skip class=Sécher un cours
!3
@Les verbes à particule>Verbes
To get along=Bien s'entendre
To get over=Se remettre de
To get rid of=Se débarrasser de
To get away=S'échapper / Partir
To get in=Entrer / Monter (voiture)
To get out=Sortir
To get through=Réussir à passer / Joindre (téléphone)
To give in=Céder
To give away=Donner / Offrir / Trahir
To go on=Continuer / Se passer
To go off=Sonner (alarme) / Exploser / Tourner (aliment)
To go out with friends=Sortir avec des amis
To go over=Revoir / Examiner
To go through=Traverser (épreuve) / Parcourir
To go up=Monter / Augmenter
To go down=Descendre / Baisser
To come across=Tomber sur
To come up with=Trouver (une idée)
To come in=Entrer
To come on=Avancer / Commencer
To bring back=Rapporter / Ramener
To bring up a subject=Aborder un sujet
To call off=Annuler
To check out (look)=Jeter un œil
To cut down on=Réduire (consommation)
To fill out=Remplir (formulaire)
To find a way=Trouver un moyen
To hang on=Patienter / S'accrocher
To hold on=Patienter / Tenir bon
To keep up=Suivre le rythme / Maintenir
To keep on=Continuer à
To let down=Décevoir / Laisser tomber
To look after children=Garder des enfants
To look into=Examiner / Étudier
To look up to=Admirer
To make up=Inventer / Se réconcilier / Se maquiller
To make out=Distinguer / Comprendre
To pass away=Décéder
To pass out=S'évanouir
To pay back=Rembourser
To point out=Faire remarquer / Signaler
To put away=Ranger
To put up with=Supporter / Tolérer
To run into=Croiser (quelqu'un) / Heurter
To run away=S'enfuir
To set off=Partir / Se mettre en route
To show up=Arriver / Se pointer
To show off=Frimer
To sit back=Se détendre
To slow up=Ralentir
To take after=Ressembler à (parent)
To take back=Reprendre / Retirer (paroles)
To take over=Prendre le relais / Racheter
To take up=Commencer (activité) / Occuper
To think over=Réfléchir à
To throw up=Vomir
To try out=Essayer / Tester
To turn down=Baisser (le son) / Refuser
To turn up=Monter (le son) / Arriver
To turn into=Se transformer en
To wake someone up=Réveiller quelqu'un
To watch out=Faire attention
To work out=Faire du sport / Résoudre / Calculer
To write off=Considérer comme perdu
To fall apart=S'effondrer / Tomber en morceaux
To fall behind=Prendre du retard
To figure out=Comprendre / Trouver
To end up=Finir par
To check in on=Prendre des nouvelles de
To drop by=Passer (voir)
To eat out=Manger au restaurant
To stay up=Veiller / Rester debout
To sleep in=Faire la grasse matinée
To calm someone down=Calmer quelqu'un
To clean up=Nettoyer / Ranger
To speak out=S'exprimer / Prendre la parole
To hand in=Rendre (devoir) / Remettre
To hand out=Distribuer
To back up=Soutenir / Sauvegarder
To break into=Cambrioler
To break out=Éclater (guerre, feu)
To catch up=Rattraper
To cheer someone up=Remonter le moral à quelqu'un
To count on=Compter sur
To deal with a problem=Gérer un problème
To fit in=S'intégrer
To grow out of=Devenir trop grand pour
To hang up a coat=Accrocher un manteau
To lock up=Tout fermer à clé
To mix up=Confondre / Mélanger
To pick out=Choisir / Repérer
To run out=S'épuiser / Manquer
To shut down=Fermer / Éteindre (ordinateur)
To sign in=Se connecter / Signer à l'arrivée
To stand out=Se démarquer
To sum up=Résumer
To tell off=Gronder / Réprimander
To use up=Épuiser / Finir

@Les verbes pour aller plus loin>Verbes
To achieve=Réaliser / Atteindre
To admit=Admettre / Avouer
To advise=Conseiller
To afford a house=Pouvoir s'offrir une maison
To aim=Viser
To announce news=Annoncer une nouvelle
To approve=Approuver
To argue about=Se disputer à propos de
To assume=Supposer
To attack=Attaquer
To attract=Attirer
To bear=Supporter
To beg=Supplier / Mendier
To behave=Se comporter
To bend=Plier / Se pencher
To bet=Parier
To blow up=Exploser / Gonfler
To boast=Se vanter
To bother=Déranger / Embêter
To burn=Brûler
To burst=Éclater
To calculate=Calculer
To challenge=Défier / Remettre en question
To claim=Affirmer / Réclamer
To collapse=S'effondrer
To combine=Combiner
To commit=S'engager / Commettre
To communicate=Communiquer
To concentrate=Se concentrer
To consider=Envisager / Considérer
To contain=Contenir
To convince=Convaincre
To cope=Faire face / Se débrouiller
To crawl=Ramper
To criticise=Critiquer
To dare=Oser
To deserve=Mériter
To develop=Développer
To disappear=Disparaître
To discover=Découvrir
To doubt=Douter
To earn a living=Gagner sa vie
To encourage=Encourager
To escape=S'échapper
To exist=Exister
To expand=S'agrandir / Développer
To experience=Vivre (une expérience)
To express=Exprimer
To fail an exam=Rater un examen
To float=Flotter
To force=Forcer
To gain=Gagner / Prendre (poids)
To greet=Saluer / Accueillir
To ignore=Ignorer
To improve a skill=Améliorer une compétence
To increase=Augmenter
To decrease=Diminuer
To inform=Informer
To insist=Insister
To interrupt=Interrompre
To involve=Impliquer
To judge=Juger
To mention=Mentionner
To obey=Obéir
To obtain=Obtenir
To occur=Se produire
To own=Posséder
To persuade=Persuader
To predict=Prédire
To prepare=Préparer
To pretend=Faire semblant
To prevent=Empêcher / Prévenir
To produce=Produire
To provide=Fournir
To publish=Publier
To punish=Punir
To react=Réagir
To recognise=Reconnaître
To reduce=Réduire
To reject=Rejeter
To relate=Raconter / Se rapporter à
To rely on=Compter sur / Dépendre de
To remind=Rappeler (à quelqu'un)
To require=Exiger / Nécessiter
To rescue=Secourir / Sauver
To respect=Respecter
To risk=Risquer
To satisfy=Satisfaire
To shake=Secouer / Trembler
To shoot=Tirer (arme) / Tourner (film)
To sink=Couler / Sombrer
To spread=Répandre / Étaler
To succeed=Réussir
To suffer=Souffrir
To surround=Entourer
To survive=Survivre
To swear=Jurer
To tear=Déchirer
To threaten=Menacer
To tremble=Trembler
To warn=Avertir / Prévenir
To whisper=Chuchoter
To wrap=Emballer
To yell=Hurler
@Les nuances pour décrire>Adjectifs
Accurate=Précis / Exact
Actual=Réel / Véritable
Aware=Conscient
Awkward=Gênant / Maladroit
Brief=Bref
Calm (sea)=Calme (mer)
Capable=Capable
Cautious=Prudent
Cruel=Cruel
Delicate=Délicat
Dull=Terne / Ennuyeux
Eager=Impatient / Désireux
Efficient=Efficace
Enormous=Énorme
Entire=Entier
Essential=Essentiel
Excessive=Excessif
Familiar=Familier / Connu
Fierce=Féroce
Firm=Ferme
Flexible=Flexible / Souple
Fragile=Fragile
Frequent=Fréquent
Furious (angry)=Hors de soi
Gradual=Progressif
Grateful (thankful)=Reconnaissant
Guilty=Coupable
Harmful=Nocif
Harmless=Inoffensif
Helpless=Impuissant / Sans défense
Ideal=Idéal
Immediate=Immédiat
Independent=Indépendant
Innocent=Innocent
Intense=Intense
Jealous (envious)=Envieux
Legal=Légal
Illegal=Illégal
Likely=Probable
Unlikely=Peu probable
Mad=Fou / En colère
Major=Majeur / Important
Minor=Mineur / Secondaire
Narrow-minded=Borné
Open-minded=Ouvert d'esprit
Negative=Négatif
Positive=Positif
Obvious (clear)=Flagrant
Odd=Bizarre / Impair
Precious=Précieux
Precise=Précis
Pure=Pur
Rapid=Rapide
Relevant=Pertinent
Reasonable=Raisonnable
Responsible=Responsable
Ridiculous=Ridicule
Rude (impolite)=Mal élevé
Secret=Secret
Severe=Sévère / Grave
Silly (stupid)=Idiot
Sincere=Sincère
Smooth (easy)=Sans accroc
Solid (strong)=Robuste
Steady=Stable / Régulier
Sticky=Collant
Strange (odd)=Étrange
Sudden=Soudain
Suitable=Approprié / Adapté
Sufficient=Suffisant
Tough=Dur / Coriace / Difficile
Ugly (thing)=Moche
Upright=Droit / Vertical
Urgent=Urgent
Vague=Vague / Flou
Valuable=Précieux / De valeur
Various=Divers / Différents
Violent=Violent
Visible=Visible
Vital=Vital
Weird=Bizarre
Worth=Qui vaut
Worthless=Sans valeur
Wealthy=Riche / Aisé
Wide awake=Bien réveillé
Fast asleep=Profondément endormi
Upside down=À l'envers (sens dessus dessous)
Inside out=À l'envers (vêtement)
Brand-new (shiny)=Flambant neuf
Well-known=Bien connu
Well-paid=Bien payé
Badly paid=Mal payé
Old-fashioned (person)=Vieux jeu
Up-to-date=À jour / Moderne
Second-rate=De second ordre
First-class=De première classe / Excellent
Short-term=À court terme
Long-term=À long terme
Full-time job=Emploi à plein temps
Worldwide=Mondial
Nationwide=National
Handmade=Fait main

@Quantités et mesures>Mots utiles
Amount=Quantité / Montant
Quantity=Quantité
Average=Moyenne / Moyen
Percentage=Pourcentage
Per cent=Pour cent
Majority=Majorité
Minority=Minorité
Part=Partie
Quarter=Quart / Trimestre
Third (fraction)=Tiers
Double=Double
Triple=Triple
Pair=Paire
Couple of=Deux ou trois / Quelques
Plenty of=Beaucoup de / Plein de
Lots of=Beaucoup de
A few=Quelques
Several=Plusieurs
Many=Beaucoup (de), nombreux
Much=Beaucoup (indénombrable)
Little (amount)=Peu de
Few=Peu de (dénombrable)
Whole number=Nombre entier
Minus=Moins (calcul)
Plus=Plus (calcul)
Times (multiply)=Fois (multiplication)
Divided by=Divisé par
Equals=Égale
Sum=Somme
Size (measure)=Dimension
Volume=Volume
Centimetre=Centimètre
Millimetre=Millimètre
Inch=Pouce (mesure)
Foot (measure)=Pied (mesure)
Ton=Tonne
Pint=Pinte
Gallon=Gallon
Tablespoon=Cuillère à soupe
Handful=Poignée (quantité)
Pinch=Pincée
Drop=Goutte
Bit=Morceau / Peu
Lump=Morceau / Bosse
Heap=Tas
Pile=Pile / Tas
Bunch=Bouquet / Grappe / Groupe
Row=Rang / Rangée
Edge=Bord
Surface=Surface
Middle=Milieu
Side=Côté
Top=Haut / Sommet
Bottom=Bas / Fond
Front=Devant / Avant
Rear=Arrière
Tip (end)=Pointe / Bout
Approximately=Environ / Approximativement
Roughly=À peu près
About (approximately)=Environ
Exactly half=Pile la moitié
Increase=Augmentation
Decrease=Baisse / Diminution
Maximum=Maximum
Minimum=Minimum
Limit=Limite
Range=Gamme / Éventail
Rate=Taux / Tarif
Ratio=Rapport / Proportion
Figure=Chiffre / Silhouette
Digit=Chiffre (0 à 9)
Odd number=Nombre impair
Even number=Nombre pair
Hundreds of=Des centaines de
Thousands of=Des milliers de
Millions of=Des millions de
Billion=Milliard

@Les matières et les objets>Mots utiles
Material=Matière / Matériau
Plastic=Plastique
Glass (material)=Verre (matière)
Paper (material)=Papier (matière)
Cardboard=Carton (matière)
Rubber=Caoutchouc
Iron (metal)=Fer
Copper=Cuivre
Aluminium=Aluminium
Gold (metal)=Or (métal)
Marble=Marbre
Clay=Argile
Wax=Cire
Liquid=Liquide
Steam=Vapeur
Smoke=Fumée
Gas (substance)=Gaz (substance)
Powder=Poudre
Thread=Fil (couture)
String=Ficelle / Corde (instrument)
Chain=Chaîne
Needle=Aiguille
Pin=Épingle
Bag (plastic)=Sac en plastique
Container=Récipient / Conteneur
Tube=Tube
Lid (jar)=Couvercle (bocal)
Label=Étiquette
Sticker=Autocollant
Object=Objet
Thing=Chose / Truc
Stuff=Trucs / Affaires
Gadget=Gadget
Device (object)=Dispositif
Equipment=Équipement / Matériel
Item=Article / Objet
Gift=Cadeau
Present (gift)=Cadeau
Parcel (package)=Paquet
Package=Colis / Forfait
Key ring=Porte-clés
Coin purse=Porte-monnaie
Umbrella stand=Porte-parapluies
Sign=Panneau / Signe
Notice (sign)=Avis / Affiche
Flag (object)=Drapeau
Pattern (design)=Motif
Mark (stain)=Marque / Trace
Spot=Tache / Endroit / Bouton
Layer=Couche
Piece of paper=Bout de papier
Sheet of paper=Feuille de papier
Plastic bottle=Bouteille en plastique
Wooden=En bois
Metallic=Métallique
Woollen=En laine
Golden=Doré
Transparent=Transparent
Waterproof (object)=Étanche
Fireproof=Ignifugé
Recyclable=Recyclable
Disposable=Jetable
@Cuisiner comme un chef>Nourriture et boissons
Ingredient=Ingrédient
Cookbook=Livre de cuisine
Chopping board=Planche à découper
Grater=Râpe
Whisk=Fouet
Peeler=Économe / Éplucheur
Rolling pin=Rouleau à pâtisserie
Sieve=Tamis / Passoire fine
Colander=Passoire
Ladle=Louche
Spatula=Spatule
Baking tray=Plaque de cuisson
Cake tin=Moule à gâteau
Oven gloves=Gants de cuisine
Apron=Tablier
Dough=Pâte (à pain)
Pastry=Pâte / Pâtisserie
Batter=Pâte (à crêpes)
Yeast=Levure
Baking powder=Levure chimique
Brown sugar=Sucre roux
Icing sugar=Sucre glace
Olive oil=Huile d'olive
Sunflower oil=Huile de tournesol
Stock=Bouillon
Broth=Bouillon / Potage
Seasoning=Assaisonnement
Thyme=Thym
Rosemary=Romarin
Bay leaf=Laurier
Chilli=Piment
Paprika=Paprika
Nutmeg=Muscade
Vanilla=Vanille
Saffron=Safran
Raisin=Raisin sec
Coconut=Noix de coco
Hazelnut=Noisette
Walnut=Noix
Chestnut=Châtaigne / Marron
Lentils=Lentilles
Chickpeas=Pois chiches
Tofu=Tofu
Grain=Grain / Céréale
Wheat=Blé
Whole wheat=Complet (farine)
Gluten-free=Sans gluten
Lactose-free=Sans lactose
Low-fat=Allégé
Calorie=Calorie
Protein=Protéine
Fibre=Fibres
Taste=Goût
Flavour=Saveur / Parfum
Smell (food)=Odeur
Bland=Fade
Rich (food)=Riche / Copieux
Light (food)=Léger
Medium rare=Rosé (viande)
Al dente=Al dente
Crispy=Croustillant
Creamy=Crémeux
Mashed potatoes=Purée de pommes de terre
Roast chicken=Poulet rôti
Scrambled eggs=Œufs brouillés
Boiled egg=Œuf à la coque / Œuf dur
Fried egg=Œuf au plat
To chop=Hacher / Couper en morceaux
To slice=Trancher
To dice=Couper en dés
To grate=Râper
To whisk=Fouetter
To stir=Remuer
To melt butter=Faire fondre du beurre
To simmer=Mijoter
To roast=Rôtir
To grill=Griller
To steam=Cuire à la vapeur
To season=Assaisonner
To marinate=Mariner
To knead=Pétrir
To defrost=Décongeler
To heat up=Faire chauffer / Réchauffer
To cool down=Refroidir
To serve=Servir
To spread butter=Tartiner du beurre
To sprinkle=Saupoudrer
To drain=Égoutter
To burn the food=Faire brûler

@Les boissons et le café>Nourriture et boissons
Hot chocolate=Chocolat chaud
Espresso=Expresso
Latte=Café au lait / Latte
Decaf=Déca
Herbal tea=Tisane
Iced tea=Thé glacé
Lemonade=Limonade
Smoothie=Smoothie
Milkshake=Milk-shake
Orange juice=Jus d'orange
Tap water=Eau du robinet
Red wine=Vin rouge
White wine=Vin blanc
Rosé=Rosé
Champagne=Champagne
Cider=Cidre
Lager=Bière blonde
Cocktail=Cocktail
Whisky=Whisky
Vodka=Vodka
Glass of wine=Verre de vin
Pint of beer=Pinte de bière
Ice cube=Glaçon
Straw=Paille
Flask=Thermos / Gourde
Teapot=Théière
Coffee bean=Grain de café
Coffee shop=Café (salon)
Barista=Barista
Refill=Recharge / Resservir
Alcohol=Alcool
Alcohol-free=Sans alcool
Drunk=Ivre / Saoul
Sober=Sobre
Hangover=Gueule de bois
Round (drinks)=Tournée
Cheers! (toast)=Santé !
To have a drink=Prendre un verre
To get drunk=Se saouler
To make coffee=Faire du café
To make tea=Faire du thé
To sip=Siroter

@La maison (pour aller plus loin)>Maison
Property=Propriété / Bien
Apartment building=Immeuble d'habitation
Floor area=Surface habitable
Layout=Disposition / Agencement
Renovation=Rénovation
Extension=Agrandissement
Conservatory=Véranda
Shed=Abri de jardin / Cabane
Greenhouse=Serre
Patio=Patio / Terrasse
Hedge=Haie
Flowerbed=Parterre de fleurs
Vegetable garden=Potager
Lawnmower=Tondeuse
Hose=Tuyau d'arrosage
Watering can=Arrosoir
Rake=Râteau
Wheelie bin=Poubelle à roulettes
Compost=Compost
Chimney=Cheminée (toit)
Gutter=Gouttière
Drainpipe=Tuyau d'évacuation
Brick wall=Mur de briques
Wallpaper=Papier peint
Skirting board=Plinthe
Doorframe=Encadrement de porte
Doorknob=Poignée de porte
Keyhole=Trou de serrure
Alarm=Alarme
Burglar=Cambrioleur
Burglary=Cambriolage
Plumbing=Plomberie
Wiring=Installation électrique
Power cut=Coupure de courant
Meter=Compteur
Thermostat=Thermostat
Double glazing=Double vitrage
Draught=Courant d'air
Condensation=Condensation
Pest=Nuisible
Cockroach=Cafard
Termite=Termite
Neighbourly=Bon voisin
Homeowner=Propriétaire (maison)
Rent increase=Hausse de loyer
Deposit (rent)=Caution (loyer)
Notice period=Préavis
Housing=Logement (en général)
Homeless=Sans-abri
To renovate=Rénover
To paint the house=Repeindre la maison
To mow the lawn=Tondre la pelouse
To water the plants=Arroser les plantes
To garden=Jardiner
To break in=Entrer par effraction
To heat=Chauffer
To insulate=Isoler
To redecorate=Refaire la décoration
@Le monde du travail>Travail et chantier
Career=Carrière
Occupation=Profession / Occupation
Position=Poste / Position
Vacancy=Poste vacant
Job offer=Offre d'emploi
CV=CV
Cover letter=Lettre de motivation
Candidate=Candidat
Recruitment=Recrutement
Probation period=Période d'essai
Permanent contract=CDI
Fixed-term contract=CDD
Freelance=Indépendant / Freelance
Wage=Salaire (horaire)
Minimum wage=Salaire minimum
Bonus=Prime
Benefits=Avantages / Allocations
Pension=Retraite (pension)
Income=Revenu
Expenses=Frais / Dépenses
Profit=Bénéfice
Loss=Perte
Turnover=Chiffre d'affaires
Shareholder=Actionnaire
Partner (business)=Associé
Headquarters=Siège
Branch (company)=Agence / Succursale
Warehouse=Entrepôt
Stock (goods)=Stock
Product=Produit
Service=Service
Quality=Qualité
Price list=Liste de prix
Order form=Bon de commande
Agreement=Accord
Negotiation=Négociation
Meeting room=Salle de réunion
Video conference=Visioconférence
Workload=Charge de travail
Burnout=Épuisement professionnel
Team leader=Chef d'équipe
Supervisor=Superviseur / Responsable
Colleague (work)=Collègue de travail
Workmate=Collègue
Duty (work)=Tâche / Fonction
Responsibility=Responsabilité
Skills=Compétences
Qualification=Qualification / Diplôme
Ability=Capacité
Opportunity=Occasion / Opportunité
Challenge=Défi
Feedback=Retour / Avis
Performance=Performance / Rendement
Productive=Productif
Professional=Professionnel
Experienced worker=Ouvrier expérimenté
Unskilled=Non qualifié
Self-employed worker=Travailleur indépendant
Night shift=Équipe de nuit
Day shift=Équipe de jour
Commute=Trajet domicile-travail
Remote work=Télétravail
To work from home=Travailler à domicile / Télétravailler
To commute=Faire la navette
To employ=Employer
To recruit=Recruter
To train staff=Former le personnel
To negotiate=Négocier
To earn money=Gagner de l'argent
To invest=Investir
To launch=Lancer
To run a business=Diriger une entreprise
To be self-employed=Être à son compte
To make a profit=Faire du bénéfice
To go bankrupt=Faire faillite
To lose your job=Perdre son emploi
To look for a job=Chercher du travail
To get a job=Trouver un travail
To quit=Quitter / Arrêter
To work overtime=Faire des heures supplémentaires
To take a day off=Prendre un jour de congé
To meet a deadline=Respecter un délai
To be in a meeting=Être en réunion
To give a presentation=Faire une présentation
To take notes=Prendre des notes
To send an email=Envoyer un e-mail

@Les finances>Argent et achats
Finance=Finance
Bank loan=Prêt bancaire
Interest rate=Taux d'intérêt
Credit=Crédit
Investment=Investissement
Shares=Actions (bourse)
Stock market=Bourse
Insurance policy=Contrat d'assurance
Premium=Prime (assurance)
Claim=Réclamation / Déclaration de sinistre
Receipt (proof)=Justificatif
Instalment=Versement / Mensualité
Monthly payment=Mensualité
Bank charges=Frais bancaires
Cashback=Remboursement / Cashback
Voucher=Bon d'achat
Gift card=Carte cadeau
Coupon=Coupon de réduction
Bargain=Bonne affaire
Rip-off=Arnaque (prix)
Scam=Arnaque
Fraud=Fraude
Wealth (money)=Fortune
Wealthy person=Personne riche
Millionaire=Millionnaire
Pocket money=Argent de poche
Allowance=Allocation / Argent de poche
Benefit (state)=Aide sociale
Inheritance=Héritage
Will=Testament / Volonté
Purchase=Achat
Purchase price=Prix d'achat
Value=Valeur
Worth (value)=Valeur
Cost of living=Coût de la vie
Price tag=Étiquette de prix
VAT=TVA
Income tax=Impôt sur le revenu
Financial year=Exercice / Année fiscale
Broke=Fauché
Well-off=Aisé
Affordable=Abordable
Overpriced=Trop cher
Priceless=Inestimable
Valuable (money)=De grande valeur
To earn interest=Rapporter des intérêts
To pay off=Rembourser (en totalité)
To pay in=Verser / Déposer
To save up=Mettre de côté
To waste money=Gaspiller de l'argent
To be in debt=Être endetté
To get a refund=Se faire rembourser
To bargain=Marchander
To charge (price)=Faire payer
To invest money=Placer de l'argent
To insure=Assurer
To sign a contract=Signer un contrat

@Faire des achats (suite)>Argent et achats
Customer (shop)=Client (magasin)
Shopkeeper=Commerçant
Salesperson=Vendeur
Shop window=Vitrine
Counter (shop)=Comptoir
Till=Caisse (enregistreuse)
Shelf (shop)=Rayon / Étagère
Stockroom=Réserve (magasin)
Opening time=Heure d'ouverture
Closing time=Heure de fermeture
Open all day=Ouvert toute la journée
Online shopping=Achats en ligne
Shopping basket (online)=Panier (en ligne)
Order number=Numéro de commande
Home delivery=Livraison à domicile
Free delivery=Livraison gratuite
Return (goods)=Retour (article)
Exchange (goods)=Échange
Guarantee=Garantie
Warranty=Garantie (fabricant)
Complaint=Réclamation / Plainte
Faulty=Défectueux
Damaged=Abîmé / Endommagé
Sold out=Épuisé (stock)
In stock=En stock
Out of stock=En rupture de stock
Window shopping=Lèche-vitrine
Price comparison=Comparaison des prix
Second-hand shop=Boutique d'occasion
Charity shop=Boutique solidaire
Market stall=Étal (marché)
Flea market=Marché aux puces
Can I help you?=Je peux vous aider ?
I'm just looking=Je regarde seulement
Do you have this in blue?=Vous l'avez en bleu ?
Can I pay by card?=Je peux payer par carte ?
Where can I find…?=Où est-ce que je peux trouver… ?
I'd like a refund=Je voudrais être remboursé
To return an item=Retourner un article
To complain about=Se plaindre de
To shop around=Comparer les prix
To order online=Commander en ligne
To wrap a present=Emballer un cadeau
@Parler et discuter>Politesse et expressions
Conversation=Conversation
Discussion=Discussion
Chat (talk)=Bavardage / Brin de causette
Opinion=Opinion / Avis
Point of view=Point de vue
Advice=Conseil(s)
Suggestion=Suggestion
Request=Demande
Offer (proposal)=Proposition
Invitation=Invitation
Promise=Promesse
Excuse=Excuse
Apology=Excuses (pardon)
Compliment=Compliment
Criticism=Critique
Complaint (talk)=Plainte
Explanation=Explication
Description=Description
Information=Informations
Detail=Détail
Fact=Fait
Truth=Vérité
Lie=Mensonge
Joke=Blague
Secret (talk)=Secret
Gossip=Ragots / Commérages
Silence=Silence
Voice=Voix
Whisper=Murmure
Shout=Cri
Speech=Discours / Parole
Topic=Sujet
Meaning=Sens / Signification
Misunderstanding=Malentendu
Language barrier=Barrière de la langue
Body language=Langage corporel
Gesture=Geste
Eye contact=Contact visuel
Polite request=Demande polie
Formal=Formel / Soutenu
Informal=Familier / Informel
Slang=Argot
Talkative=Bavard
Persuasive=Convaincant
In my opinion=À mon avis
I believe that=Je crois que
As far as I know=Pour autant que je sache
To be honest=Pour être honnête
What I mean is=Ce que je veux dire, c'est
In other words=En d'autres termes
That reminds me=Ça me fait penser
Let me explain=Laisse-moi t'expliquer
Could you say that again?=Tu peux redire ça ?
What do you mean?=Qu'est-ce que tu veux dire ?
How do you spell it?=Comment ça s'écrit ?
Could you speak more slowly?=Tu peux parler plus lentement ?
I didn't catch that=Je n'ai pas saisi
Sorry to interrupt=Désolé de t'interrompre
To have a chat=Discuter un peu
To make a joke=Faire une blague
To tell a joke=Raconter une blague
To tell the truth=Dire la vérité
To tell a lie=Mentir
To give advice=Donner des conseils
To make a suggestion=Faire une suggestion
To keep a secret=Garder un secret
To change the subject=Changer de sujet
To get to the point=En venir au fait
To make sense=Avoir du sens
To mean it=Le penser vraiment
To pronounce=Prononcer
To repeat=Répéter
To chat with=Bavarder avec
To mumble=Marmonner
To convince someone=Convaincre quelqu'un
To deny=Nier
To object=Objecter / S'opposer

@Petites expressions imagées>Politesse et expressions
Piece of cake=Du gâteau (très facile)
Break a leg=Merde ! (bonne chance)
It's raining cats and dogs=Il pleut des cordes
Once in a blue moon=Tous les trente-six du mois
Under the weather=Patraque
Cost an arm and a leg=Coûter les yeux de la tête
Hit the road=Prendre la route
Call it a day=S'arrêter là pour aujourd'hui
Better late than never=Mieux vaut tard que jamais
Easy peasy=Simple comme bonjour
No big deal=Pas de souci / Rien de grave
Out of the blue=À l'improviste
On the same page=Sur la même longueur d'onde
Hit the sack=Aller se coucher
In the same boat=Dans la même galère
Keep an eye on=Garder un œil sur
Let it go=Laisse tomber
Take it easy=Vas-y doucement / Détends-toi
Time flies=Le temps passe vite
Up to you=À toi de voir
By heart=Par cœur
Get the hang of it=Prendre le coup de main
Make up your mind=Décide-toi
On second thoughts=Réflexion faite
Over the moon=Aux anges
Spill the beans=Vendre la mèche
The last straw=La goutte d'eau qui fait déborder le vase
When pigs fly=Quand les poules auront des dents
A blessing in disguise=Un mal pour un bien
Beat around the bush=Tourner autour du pot
Bite the bullet=Serrer les dents
Cut corners=Bâcler
Feel blue=Avoir le cafard
Get cold feet=Se dégonfler
Go the extra mile=Faire un effort supplémentaire
Hang in there=Tiens bon
Have a word with=Toucher deux mots à
It's not rocket science=Ce n'est pas sorcier
Kill two birds with one stone=Faire d'une pierre deux coups
Learn the ropes=Apprendre les ficelles
Miss the boat=Rater le coche
No pain, no gain=On n'a rien sans rien
Pull someone's leg=Faire marcher quelqu'un
So far so good=Jusqu'ici tout va bien
Speak of the devil=Quand on parle du loup
Take a rain check=Remettre à une autre fois
The ball is in your court=La balle est dans ton camp
Through thick and thin=Contre vents et marées
Under pressure=Sous pression
Word of mouth=Bouche-à-oreille

@Le corps (pour aller plus loin)>Corps et santé
Skeleton=Squelette
Skull=Crâne
Spine=Colonne vertébrale
Rib=Côte (os)
Joint=Articulation
Nerve=Nerf
Vein=Veine
Liver=Foie
Kidney=Rein
Bladder=Vessie
Gut=Intestin / Ventre
Waist=Taille (corps)
Belly=Ventre
Belly button=Nombril
Bottom (body)=Fesses
Thigh=Cuisse
Calf (leg)=Mollet
Shin=Tibia
Palm=Paume
Fist=Poing
Fingernail=Ongle (de la main)
Eyelash=Cil
Eyelid=Paupière
Pupil (eye)=Pupille
Gum=Gencive / Chewing-gum
Jaw=Mâchoire
Temple (head)=Tempe
Sweat=Sueur / Transpiration
Breath=Souffle / Haleine
Heartbeat=Battement de cœur
Pulse=Pouls
Sight=Vue (sens)
Hearing=Ouïe
Touch=Toucher (sens)
Sense of smell=Odorat
Height (person)=Taille (personne)
Left-handed=Gaucher
Right-handed=Droitier
Short-sighted=Myope
Deaf=Sourd
Blind=Aveugle
Disabled=Handicapé
Hairy=Poilu
Muscular=Musclé
Skinny=Maigre
Shoulder-length=Mi-long (cheveux)
Ponytail=Queue de cheval
Fringe=Frange
To sweat=Transpirer
To shiver=Frissonner
To blink=Cligner des yeux
To wink=Faire un clin d'œil
To nod=Hocher la tête
To shake hands=Se serrer la main
To kneel=S'agenouiller
To lean=Se pencher / S'appuyer
To point=Montrer du doigt
To wave=Faire signe de la main
To frown=Froncer les sourcils
To stare=Fixer du regard
To glance=Jeter un coup d'œil
To chew=Mâcher
To lick=Lécher
To blow your nose=Se moucher
To scratch an itch=Se gratter
@Santé et urgences>Corps et santé
Emergency number=Numéro d'urgence
Emergency room=Urgences (hôpital)
Ward=Service (hôpital)
Waiting list=Liste d'attente
Medical record=Dossier médical
Diagnosis=Diagnostic
Blood type=Groupe sanguin
Heart rate=Fréquence cardiaque
Stroke=AVC / Coup
Cancer=Cancer
Disease (chronic)=Maladie chronique
Depression=Dépression
Mental health=Santé mentale
Therapy=Thérapie
Therapist=Thérapeute
Physiotherapist=Kinésithérapeute
Optician=Opticien
Contact lenses=Lentilles de contact
Hearing aid=Appareil auditif
Filling=Plombage
Brace=Appareil dentaire / Attelle
Stitches=Points de suture
Cast=Plâtre (bras, jambe)
Sling=Écharpe (bras)
Fracture=Fracture
Concussion=Commotion cérébrale
Bleeding=Saignement
Unconscious=Inconscient
Choking=Étouffement
Poisoning=Intoxication
Food poisoning=Intoxication alimentaire
Allergic reaction=Réaction allergique
Bee sting=Piqûre d'abeille
Insect bite=Piqûre d'insecte
Painful back=Dos douloureux
Migraine=Migraine
Runny nose=Nez qui coule
Blocked nose=Nez bouché
Cold sweat=Sueurs froides
Thermometer=Thermomètre
Ointment=Pommade
Antiseptic=Antiseptique
Cotton wool=Coton
Dressing (wound)=Pansement
Health check=Visite médicale
Healthy diet=Alimentation saine
Smoking=Tabagisme / Fumer
Non-smoker=Non-fumeur
Addiction=Dépendance / Addiction
Drug=Drogue / Médicament
Overdose=Overdose
Lifeguard=Maître-nageur
First aid=Premiers secours
Rescue=Secours / Sauvetage
CPR=Massage cardiaque
Call an ambulance!=Appelez une ambulance !
I need a doctor=J'ai besoin d'un médecin
I feel dizzy=J'ai la tête qui tourne
I've cut myself=Je me suis coupé
To call for help=Appeler à l'aide
To give first aid=Porter les premiers secours
To be admitted=Être hospitalisé
To have an operation=Se faire opérer
To get vaccinated=Se faire vacciner
To catch a disease=Attraper une maladie
To get hurt=Se blesser
To break your arm=Se casser le bras
To pass out (faint)=Tomber dans les pommes
To quit smoking=Arrêter de fumer

@Voyager loin>Transports et voyage
Adventure=Aventure
Backpacker=Routard
Road trip=Voyage en voiture
Cruise=Croisière
Package holiday=Voyage organisé
Travel agency=Agence de voyage
Itinerary=Itinéraire / Programme du voyage
Accommodation (travel)=Hébergement
Bed and breakfast=Chambre d'hôte
Hostel=Auberge
Resort=Station balnéaire / Lieu de séjour
Seaside=Bord de mer
Mountains=Montagne (région)
Ski resort=Station de ski
Sunbed=Transat
Sunscreen=Crème solaire
Beach towel=Serviette de plage
Swimming costume=Maillot de bain
Snorkel=Tuba
Excursion=Excursion
Day trip=Excursion d'une journée
Local food=Cuisine locale
Phrasebook=Guide de conversation
Currency exchange=Bureau de change
Travel insurance=Assurance voyage
Vaccination=Vaccination
Time difference=Décalage horaire
Time zone=Fuseau horaire
Departure lounge=Salle d'embarquement
Arrivals=Arrivées
Departures=Départs
Passport control=Contrôle des passeports
Overweight luggage=Excédent de bagages
Luggage trolley=Chariot à bagages
Lost luggage=Bagages perdus
Stopover=Escale
Round trip=Aller-retour (voyage)
One-way ticket=Aller simple (voyage)
Low-cost airline=Compagnie à bas prix
Economy class=Classe économique
Business class=Classe affaires
Window blind=Rideau (hublot)
Tray table=Tablette
Overhead locker=Coffre à bagages
Seatbelt=Ceinture
Turbulence=Turbulences
Landing=Atterrissage
Take-off=Décollage
Homesickness=Mal du pays
Culture shock=Choc culturel
Local people=Habitants
Tourist trap=Piège à touristes
Off the beaten track=Hors des sentiers battus
Breathtaking=À couper le souffle
To go sightseeing=Faire du tourisme
To go abroad=Partir à l'étranger
To explore=Explorer
To discover a city=Découvrir une ville
To sunbathe=Bronzer / Prendre le soleil
To go camping=Faire du camping
To hitchhike=Faire du stop
To get a visa=Obtenir un visa
To exchange money=Changer de l'argent
To miss a flight=Rater un vol
To be jet-lagged=Souffrir du décalage horaire
To extend a stay=Prolonger un séjour

@L'environnement>Nature et météo
Ecology=Écologie
Nature reserve=Réserve naturelle
National park=Parc national
Species=Espèce
Endangered species=Espèce menacée
Biodiversity=Biodiversité
Habitat=Habitat
Ecosystem=Écosystème
Greenhouse effect=Effet de serre
Carbon footprint=Empreinte carbone
Emissions=Émissions
Fossil fuels=Énergies fossiles
Renewable energy=Énergie renouvelable
Wind turbine=Éolienne
Solar energy=Énergie solaire
Waste=Déchets / Gaspillage
Landfill=Décharge
Plastic waste=Déchets plastiques
Deforestation=Déforestation
Drought (climate)=Sécheresse
Wildfire=Feu de forêt
Sea level=Niveau de la mer
Ice cap=Calotte glaciaire
Glacier=Glacier
Ocean=Océan
Coral reef=Récif de corail
Rainforest=Forêt tropicale
Organic food=Produits bio
Eco-friendly=Écologique
Sustainable=Durable
Harmful (nature)=Nocif pour l'environnement
Polluting=Polluant
Recycled=Recyclé
Reusable=Réutilisable
Green (ecology)=Vert / Écolo
To pollute=Polluer
To waste water=Gaspiller l'eau
To save energy=Économiser l'énergie
To reduce waste=Réduire les déchets
To reuse=Réutiliser
To sort rubbish=Trier les déchets
To cut down trees=Abattre des arbres
To become extinct=Disparaître (espèce)
To warm up (climate)=Se réchauffer
@La loi et la justice>Société et actualité
Lawyer (court)=Avocat (tribunal)
Solicitor=Notaire / Avocat-conseil
Trial=Procès
Case=Affaire / Cas
Jury=Jury
Verdict=Verdict
Sentence (court)=Peine / Condamnation
Evidence=Preuve(s)
Proof=Preuve
Suspect=Suspect
Accused=Accusé
Defendant=Prévenu
Police car=Voiture de police
Handcuffs=Menottes
Arrest=Arrestation
Investigation=Enquête
Detective=Inspecteur / Détective
Robbery=Vol (à main armée)
Theft=Vol
Pickpocket=Pickpocket
Shoplifting=Vol à l'étalage
Murder=Meurtre
Violence=Violence
Weapon=Arme
Gun=Pistolet / Arme à feu
Knife crime=Agression au couteau
Drug dealer=Dealer
Gang=Bande / Gang
Prisoner=Prisonnier
Fine (penalty)=Amende (pénalité)
Speeding ticket=Amende pour excès de vitesse
Lawsuit=Procès (civil)
Compensation=Indemnisation
Agreement (legal)=Accord / Convention
Contract (legal)=Contrat
Clause=Clause
Legal advice=Conseil juridique
Human rights=Droits de l'homme
Against the law=Illégal / Contre la loi
Guilty (court)=Coupable
Not guilty=Non coupable
Innocent (court)=Innocent
Fair trial=Procès équitable
To sue=Poursuivre en justice
To accuse=Accuser
To charge (police)=Inculper
To commit a crime=Commettre un crime
To rob=Voler (quelqu'un) / Braquer
To break the law=Enfreindre la loi
To obey the law=Respecter la loi
To report a crime=Signaler un crime
To investigate=Enquêter
To sentence=Condamner
To release=Libérer
To witness=Être témoin de
To defend=Défendre

@La politique et l'économie>Société et actualité
Democracy=Démocratie
Republic=République
Kingdom=Royaume
King=Roi
Queen=Reine
Prince=Prince
Princess=Princesse
Parliament=Parlement
Senate=Sénat
Mayor=Maire
Council=Conseil (municipal)
Ministry=Ministère
State=État
Region=Région
Nation=Nation
Campaign=Campagne
Candidate (election)=Candidat
Majority (vote)=Majorité
Opposition=Opposition
Left wing=Gauche (politique)
Right wing=Droite (politique)
Policy=Politique (mesure)
Reform=Réforme
Budget (state)=Budget de l'État
Debt (state)=Dette publique
Taxes=Impôts
Public services=Services publics
Welfare=Protection sociale
Growth=Croissance
Recession=Récession
Trade=Commerce
Export=Exportation
Import=Importation
Industry=Industrie
Agriculture=Agriculture
Tourism=Tourisme
Company (firm)=Société / Firme
Bank (finance)=Banque
Bankruptcy=Faillite
Strike (work)=Grève
Minimum age=Âge minimum
Population growth=Croissance démographique
Treaty=Traité
Agreement (countries)=Accord
Border control=Contrôle aux frontières
Conflict=Conflit
Enemy=Ennemi
Ally=Allié
Soldier (army)=Soldat
Terrorism=Terrorisme
Attack=Attaque / Attentat
Disaster=Catastrophe
Aid=Aide
Debate=Débat
Speech (politics)=Discours
Public opinion=Opinion publique
Survey=Sondage / Enquête
Poll=Sondage
Statistics=Statistiques
Power=Pouvoir / Puissance / Courant
Rule=Règle / Règne
To govern=Gouverner
To rule=Régner / Gouverner
To run for election=Se présenter aux élections
To win an election=Gagner une élection
To debate=Débattre
To reform=Réformer
To ban=Interdire
To raise taxes=Augmenter les impôts
To cut costs=Réduire les coûts
To export=Exporter
To import=Importer
To declare war=Déclarer la guerre
To sign a treaty=Signer un traité

@Les médias>Société et actualité
Media=Médias
Press=Presse
Television news=Journal télévisé
Radio station=Station de radio
Broadcast=Émission / Diffusion
Live=En direct
Episode=Épisode
Season (series)=Saison (série)
Presenter=Présentateur
Reporter (TV)=Reporter
Interview (media)=Interview
Advertisement=Publicité
Advert=Pub (annonce)
Commercial=Publicité (télé)
Front page=Une (journal)
Editor=Rédacteur en chef
Column=Chronique / Rubrique
Review=Critique / Avis
Weather report=Météo (bulletin)
Podcast=Podcast
Blog=Blog
Influencer=Influenceur
Post (online)=Publication
Hashtag=Hashtag
Viral=Viral
Censorship=Censure
Freedom of speech=Liberté d'expression
Source=Source
Reliable source=Source fiable
Subscription=Abonnement
Audience (TV)=Audience
Viewer=Téléspectateur
Listener=Auditeur
Reader=Lecteur
To broadcast=Diffuser
To advertise=Faire de la publicité
To interview=Interviewer
To subscribe=S'abonner
To unsubscribe=Se désabonner
To go viral=Faire le buzz
To read the news=Lire les infos
To watch the news=Regarder les infos
To keep informed=Se tenir informé
@Les mots abstraits du quotidien>Mots utiles
Reason=Raison
Cause=Cause
Effect=Effet
Result (outcome)=Résultat
Consequence=Conséquence
Purpose=But / Objectif
Aim=But / Objectif
Choice=Choix
Decision=Décision
Option=Option / Choix
Chance=Chance / Occasion
Luck=Chance (sort)
Risk (danger)=Risque
Danger=Danger
Safety (general)=Sécurité
Security=Sécurité / Sûreté
Situation=Situation
Condition=Condition / État
State (condition)=État
Change (difference)=Changement
Difference=Différence
Similarity=Ressemblance
Advantage=Avantage
Disadvantage=Inconvénient
Benefit=Avantage / Bienfait
Drawback=Inconvénient
Solution=Solution
Method=Méthode
System=Système
Process=Processus / Procédé
Stage=Étape / Stade
Step=Étape / Pas / Marche
Progress=Progrès
Development=Développement
Improvement=Amélioration
Effort=Effort
Attempt=Tentative / Essai
Success (achievement)=Réussite
Mistake (error)=Erreur
Error=Erreur
Fault=Faute / Défaut
Damage=Dégâts / Dommages
Lack=Manque
Need=Besoin
Demand=Demande
Supply=Offre / Approvisionnement
Use=Usage / Utilisation
Purpose (use)=Utilité
Importance=Importance
Influence=Influence
Pressure=Pression
Force=Force
Strength=Force / Point fort
Weakness=Faiblesse / Point faible
Ability (skill)=Aptitude
Talent=Talent
Imagination=Imagination
Memory (mind)=Souvenir / Mémoire
Thought=Pensée
Mind=Esprit
Attention=Attention
Concentration=Concentration
Interest=Intérêt
Curiosity=Curiosité
Belief=Croyance
Dream (goal)=Rêve (ambition)
Wish=Souhait / Vœu
Desire=Désir / Envie
Plan=Plan / Projet
Intention=Intention
Experience (life)=Expérience (vécu)
Habit (custom)=Coutume
Custom=Coutume / Tradition
Tradition=Tradition
Culture=Culture
Life=Vie
Lifestyle=Mode de vie
Way of life=Façon de vivre
Space (room)=Place / Espace
Place=Endroit / Lieu / Place
Area=Zone / Région / Surface
Position (place)=Emplacement
Order (sequence)=Ordre
Rest (remainder)=Reste
Matter=Question / Affaire / Matière
Issue=Problème / Question
Trouble=Ennuis / Problèmes
Kind (type)=Sorte / Genre
Sort=Sorte / Genre
Type=Type / Genre
Sign (signal)=Signe
Signal=Signal
Message (meaning)=Message
Shape (form)=Forme
Version=Version
Copy (version)=Exemplaire
Model=Modèle
Example (model)=Modèle à suivre

@L'esprit et la mémoire>Émotions et caractère
Brain (mind)=Cerveau (intelligence)
Intelligence=Intelligence
Common sense=Bon sens
Wisdom=Sagesse
Opinion (view)=Avis
Knowledge (general)=Connaissances
Skill (ability)=Savoir-faire
Learning=Apprentissage
Understanding=Compréhension
Logic=Logique
Reasoning=Raisonnement
Argument (reason)=Argument
Theory=Théorie
Practice=Pratique / Entraînement
Experiment=Expérience (scientifique)
Discovery=Découverte
Invention=Invention
Creativity=Créativité
Inspiration=Inspiration
Point (idea)=Remarque / Point
Detail (small point)=Petit détail
Problem solving=Résolution de problèmes
Brainstorming=Remue-méninges
Forgetful=Distrait / Tête en l'air
Absent-minded=Distrait
Focused=Concentré
Thoughtful=Attentionné / Réfléchi
Smart (clever)=Futé
Gifted=Doué
Knowledgeable=Qui en sait beaucoup
Ignorant=Ignorant
Logical=Logique
Creative=Créatif
Imaginative=Imaginatif
Practical=Pratique
Realistic=Réaliste
Optimistic=Optimiste
Pessimistic=Pessimiste
Mature=Mûr / Mature
Immature=Immature
Easy-going=Facile à vivre
Hot-tempered=Colérique / Soupe au lait
Bad-tempered=De mauvais caractère
Self-confident=Sûr de lui
Insecure=Peu sûr de soi
Determined=Déterminé
Motivated=Motivé
Organised=Organisé
Disorganised=Désorganisé
Punctual=Ponctuel
Loyal=Fidèle / Loyal
Faithful=Fidèle
Jealous person=Personne jalouse
Arrogant=Arrogant
Humble=Humble
Bossy=Autoritaire
Caring=Attentionné / Bienveillant
Considerate=Prévenant
Tolerant=Tolérant
Respectful=Respectueux
Trustworthy=Digne de confiance
Hard-headed=Têtu / Obstiné
Shy person=Personne timide
To memorise=Mémoriser
To recall=Se rappeler
To remind someone=Rappeler à quelqu'un
To concentrate on=Se concentrer sur
To pay attention to=Prêter attention à
To change your mind=Changer d'avis
To make up your mind=Se décider
To have an idea=Avoir une idée
To come to a conclusion=Arriver à une conclusion
To get confused=S'embrouiller
To lose your temper=S'emporter
To keep calm=Garder son calme
To be in a hurry=Être pressé
To be right=Avoir raison
To be wrong=Avoir tort
To make sure=S'assurer
To find something out=Découvrir quelque chose
To think about=Penser à / Réfléchir à
To dream of=Rêver de
To believe in=Croire en
To be used to=Avoir l'habitude de
To get used to=S'habituer à

@Les grands moments de la vie>Famille et relations
Life event=Événement de la vie
Baby shower=Fête de naissance
Christening=Baptême
First day at school=Rentrée (premier jour)
Graduation=Remise des diplômes
First job=Premier emploi
Driving lessons=Leçons de conduite
Moving out=Départ de chez les parents
Proposal=Demande en mariage
Engagement ring=Bague de fiançailles
Wedding ring=Alliance
Wedding dress=Robe de mariée
Best man=Témoin (du marié)
Bridesmaid=Demoiselle d'honneur
Reception (wedding)=Réception
Speech (wedding)=Discours
Newlyweds=Jeunes mariés
Housewarming party=Pendaison de crémaillère
Retirement=Retraite
Golden wedding=Noces d'or
Separation=Séparation
Divorce=Divorce
Custody=Garde (des enfants)
Widow=Veuve
Widower=Veuf
Orphan=Orphelin
Grave=Tombe
Coffin=Cercueil
Mourning=Deuil
Condolences=Condoléances
Memory (moment)=Souvenir
Party (celebration)=Fête
Celebration=Célébration / Fête
Surprise party=Fête surprise
Birthday cake=Gâteau d'anniversaire
Candles=Bougies
Card (greeting)=Carte de vœux
Invitation card=Carton d'invitation
Present (birthday)=Cadeau d'anniversaire
Toast (drink)=Toast (discours)
Tradition (family)=Tradition familiale
Family reunion=Réunion de famille
Family tree=Arbre généalogique
To be born=Naître
To grow old=Vieillir
To get a job=Décrocher un emploi
To leave home=Quitter la maison
To propose=Demander en mariage
To marry=Épouser
To settle down=Se poser / S'installer
To have children=Avoir des enfants
To raise a family=Élever une famille
To retire from work=Partir à la retraite
To pass away (die)=Nous quitter (décéder)
To mourn=Pleurer (un défunt)
To blow out the candles=Souffler les bougies
To make a toast=Porter un toast
To make a wish=Faire un vœu
To give a present=Offrir un cadeau
To unwrap=Déballer
To throw a surprise party=Organiser une fête surprise
@Les métiers (pour aller plus loin)>Personnes et métiers
Bricklayer=Maçon (briques)
Plasterer=Plâtrier
Roofer=Couvreur
Tiler=Carreleur
Welder=Soudeur
Glazier=Vitrier
Locksmith=Serrurier
Decorator=Peintre décorateur
Labourer=Manœuvre
Site manager=Conducteur de travaux
Surveyor=Géomètre / Expert
Crane operator=Grutier
Delivery driver=Livreur
Courier=Coursier
Warehouse worker=Magasinier
Factory worker=Ouvrier d'usine
Technician=Technicien
Programmer=Programmeur
Web designer=Concepteur de sites web
Designer=Designer / Créateur
Photographer=Photographe
Translator=Traducteur
Interpreter=Interprète
Teacher (school)=Instituteur / Professeur des écoles
Lecturer=Maître de conférences
Researcher=Chercheur
Librarian=Bibliothécaire
Social worker=Assistant social
Carer=Aide-soignant / Auxiliaire de vie
Babysitter=Baby-sitter
Nanny=Nounou
Midwife=Sage-femme
Paramedic=Ambulancier / Secouriste
Psychologist=Psychologue
Optometrist=Optométriste
Banker=Banquier
Estate agent (job)=Agent immobilier
Salesman=Commercial / Vendeur
Sales manager=Directeur commercial
Entrepreneur=Entrepreneur
Consultant=Consultant
Civil servant=Fonctionnaire
Politician (job)=Politicien
Diplomat=Diplomate
Customs officer=Douanier
Security guard=Agent de sécurité
Bodyguard=Garde du corps
Detective (job)=Détective
Mechanic (car)=Garagiste
Fisherman=Pêcheur
Hunter=Chasseur
Miner=Mineur
Butler=Majordome
Waiter (job)=Serveur
Kitchen porter=Plongeur
Bartender=Barman
Tour guide=Guide touristique
Flight attendant (job)=Personnel de bord
Air traffic controller=Contrôleur aérien
Sailor=Marin
Captain=Capitaine
Priest=Prêtre
Monk=Moine
Nun=Religieuse
Athlete=Athlète
Coach (job)=Coach / Entraîneur
Dancer=Danseur
Singer (job)=Chanteur
Comedian=Humoriste
Author=Auteur
Poet=Poète
Sculptor=Sculpteur
Jeweller=Bijoutier
Tailor=Tailleur
Shoemaker=Cordonnier
Hair stylist=Coiffeur styliste
Beautician=Esthéticienne
Volunteer (job)=Bénévole
Job seeker=Demandeur d'emploi
Boss (manager)=Supérieur

@La musique et les arts>Loisirs et sports
Artwork=Œuvre d'art
Masterpiece=Chef-d'œuvre
Portrait=Portrait
Landscape (painting)=Paysage (tableau)
Sculpture=Sculpture
Sketch=Croquis / Sketch
Canvas=Toile
Brush=Pinceau / Brosse
Colour pencil=Crayon de couleur
Exhibition hall=Salle d'exposition
Museum ticket=Billet de musée
Orchestra=Orchestre
Choir=Chorale
Composer=Compositeur
Note (music)=Note (musique)
Melody=Mélodie
Rhythm=Rythme
Beat=Rythme / Battement
Tune=Air / Mélodie
Chorus=Refrain
Verse=Couplet
Rehearsal=Répétition
Performance (show)=Représentation
Concert hall=Salle de concert
Classical music=Musique classique
Jazz=Jazz
Rock music=Musique rock
Pop music=Musique pop
Folk music=Musique folk
Saxophone=Saxophone
Trumpet=Trompette
Flute=Flûte
Keyboard (music)=Clavier (musique)
Microphone=Micro
Loudspeaker=Haut-parleur
Playlist=Playlist
Ticket price=Prix du billet
Poem=Poème
Poetry=Poésie
Fiction=Fiction
Science fiction=Science-fiction
Fairy tale=Conte de fées
Legend=Légende
Myth=Mythe
Character=Personnage / Caractère
Hero=Héros
Villain=Méchant
Plot=Intrigue
Ending=Fin
Happy ending=Fin heureuse
Bestseller=Best-seller
Author (book)=Auteur
Cover=Couverture
Title=Titre
To compose=Composer
To rehearse=Répéter
To play the guitar=Jouer de la guitare
To play the piano=Jouer du piano
To sing along=Chanter en chœur
To listen to music=Écouter de la musique
To draw a picture=Faire un dessin
To exhibit=Exposer
To admire a painting=Admirer un tableau
To publish a book=Publier un livre

@Le jardin et la campagne>Nature et météo
Gardening=Jardinage
Garden centre=Jardinerie
Seeds=Graines
Bulb (plant)=Bulbe
Pot=Pot (de fleurs)
Fertiliser=Engrais
Weeds=Mauvaises herbes
Pesticide=Pesticide
Spade=Bêche
Pruning shears=Sécateur
Sprinkler=Arroseur
Orchard=Verger
Vineyard=Vignoble
Harvest=Récolte
Crop=Culture / Récolte
Barn=Grange
Tractor=Tracteur
Hay=Foin
Straw (farm)=Paille
Meadow=Prairie
Hedge (countryside)=Haie
Gate (field)=Barrière
Farmhouse=Ferme (maison)
Countryside life=Vie à la campagne
Farmer (field)=Cultivateur
Village square=Place du village
Well (water)=Puits
Mill=Moulin
Fresh air=Air frais
Rural=Rural
Urban=Urbain
To dig the garden=Bêcher le jardin
To pull up weeds=Arracher les mauvaises herbes
To prune=Tailler
To harvest=Récolter
To grow vegetables=Cultiver des légumes
To pick fruit=Cueillir des fruits
To bloom=Fleurir
To wither=Faner / Se flétrir
To rot=Pourrir
@Sciences et univers>École et études
Science (field)=Science
Scientist (research)=Chercheur scientifique
Laboratory=Laboratoire
Microscope=Microscope
Telescope=Télescope
Atom=Atome
Molecule=Molécule
Cell=Cellule
Gene=Gène
DNA=ADN
Evolution=Évolution
Gravity=Gravité / Pesanteur
Electricity (science)=Électricité
Energy (science)=Énergie
Heat (science)=Chaleur
Light (science)=Lumière
Sound=Son
Speed of light=Vitesse de la lumière
Magnet=Aimant
Oxygen=Oxygène
Carbon=Carbone
Hydrogen=Hydrogène
Formula=Formule
Equation=Équation
Calculation=Calcul
Measurement (science)=Mesure
Data (science)=Données
Hypothesis=Hypothèse
Universe=Univers
Galaxy=Galaxie
Solar system=Système solaire
Sun (star)=Soleil (étoile)
Mars=Mars (planète)
Satellite=Satellite
Rocket=Fusée
Astronaut=Astronaute
Spaceship=Vaisseau spatial
Orbit=Orbite
Comet=Comète
Eclipse=Éclipse
Dinosaur=Dinosaure
Fossil=Fossile
Geology=Géologie
Medicine (science)=Médecine
Technology (science)=Technologie
Engineering=Ingénierie
Mathematics=Mathématiques
Geometry=Géométrie
Angle=Angle
Diameter=Diamètre
Continent=Continent
Equator=Équateur
North Pole=Pôle Nord
South Pole=Pôle Sud
Latitude=Latitude
Altitude=Altitude
Population (country)=Population
Map of the world=Carte du monde
Globe=Globe
To discover (science)=Faire une découverte
To invent=Inventer
To prove a theory=Prouver une théorie
To observe=Observer
To measure (science)=Mesurer
To test=Tester
To analyse=Analyser
To calculate a sum=Calculer une somme
To orbit=Graviter autour

@Organiser son quotidien>Temps et calendrier
Daily routine=Routine quotidienne
To-do list=Liste de choses à faire
Reminder=Rappel
Appointment (meeting)=Rendez-vous
Planning=Organisation / Planification
Free day=Journée libre
Busy day=Journée chargée
Spare time=Temps libre
Errand=Course (commission)
Chores=Corvées / Tâches
Priority=Priorité
Timetable (personal)=Planning
Arrangement=Arrangement / Disposition
Plan B=Plan B
Last minute=Dernière minute
In advance=À l'avance
At the latest=Au plus tard
At the earliest=Au plus tôt
Sooner or later=Tôt ou tard
For now=Pour l'instant
Until further notice=Jusqu'à nouvel ordre
Right away=Tout de suite
Straight away=Immédiatement
Some other time=Une autre fois
Next time=La prochaine fois
Last time=La dernière fois
This time=Cette fois
Every time=Chaque fois
Over and over=Encore et encore
For ages=Depuis une éternité
Ever since=Depuis lors
Lately (recently)=Dernièrement
Is it free?=C'est libre ?
Are you free tomorrow?=Tu es libre demain ?
What time shall we meet?=À quelle heure on se retrouve ?
Let's meet at six=Retrouvons-nous à six heures
I'm running late=Je suis en retard
Something came up=J'ai eu un empêchement
Can we reschedule?=On peut décaler ?
To run errands=Faire des courses (commissions)
To get organised=S'organiser
To make plans=Faire des projets
To fix a date=Fixer une date
To arrange a meeting=Organiser une réunion
To reschedule=Reprogrammer
To call off a meeting=Annuler une réunion
To be busy with=Être occupé à
To have time for=Avoir le temps de
To find time=Trouver le temps
To make time=Prendre le temps
To keep track of=Suivre / Garder une trace de
To set a reminder=Mettre un rappel
To be on schedule=Être dans les temps
To fall behind schedule=Prendre du retard
To catch up on=Rattraper (son retard)

@Les enfants>Famille et relations
Toddler=Tout-petit
Newborn=Nouveau-né
Nappy=Couche (bébé)
Bottle (baby)=Biberon
Dummy=Tétine
Pram=Landau
Pushchair=Poussette
High chair=Chaise haute
Bib=Bavoir
Teddy bear=Ours en peluche
Doll=Poupée
Building blocks=Cubes (jeu)
Crayon=Crayon de couleur (cire)
Colouring book=Cahier de coloriage
Swing=Balançoire
Slide=Toboggan
Sandpit=Bac à sable
Hide and seek=Cache-cache
Bedtime=Heure du coucher
Bedtime story=Histoire du soir
Lullaby=Berceuse
Tantrum=Caprice / Crise de colère
Naughty=Vilain / Désobéissant
Well-behaved=Sage
Spoilt=Gâté
Childcare=Garde d'enfants
Day nursery=Crèche
Childminder=Assistante maternelle
School run=Trajet de l'école
Packed lunch=Panier-repas
Parents' evening=Réunion parents-professeurs
Pocket money (kids)=Argent de poche
Grounded=Puni (privé de sortie)
To babysit=Faire du baby-sitting
To feed the baby=Nourrir le bébé
To change a nappy=Changer une couche
To put to bed=Coucher (un enfant)
To tell a story=Raconter une histoire
To play with=Jouer avec
To behave yourself=Être sage
To spoil=Gâter
To tell someone off=Gronder quelqu'un
To pick up from school=Aller chercher à l'école
To grow fast=Grandir vite
@Problèmes et dépannages>Maison
Problem (issue)=Souci
Breakdown (machine)=Panne (appareil)
Fault (machine)=Défaut / Panne
Repair=Réparation
Repairman=Réparateur
Technician (repair)=Dépanneur
Spare key=Double de clé
Locked out=Enfermé dehors
Blocked=Bouché
Blocked sink=Évier bouché
Burst pipe=Tuyau éclaté
Flooding=Inondation (maison)
No hot water=Pas d'eau chaude
Short circuit=Court-circuit
Gas leak=Fuite de gaz
Smoke detector=Détecteur de fumée
Fire extinguisher=Extincteur
Emergency exit=Sortie de secours
Fire alarm=Alarme incendie
Insurance claim=Déclaration de sinistre
Damage (house)=Dégâts
Out of service=Hors service
Under repair=En réparation
Not working=Qui ne marche pas
It doesn't work=Ça ne marche pas
It's broken=C'est cassé
Something is wrong with=Il y a un problème avec
Can you fix it?=Tu peux le réparer ?
How long will it take?=Ça va prendre combien de temps ?
To be stuck=Être coincé / Bloqué
To get stuck=Rester coincé
To leak=Fuir
To overflow=Déborder
To unblock=Déboucher
To call a plumber=Appeler un plombier
To call out=Faire venir (un dépanneur)
To go wrong=Mal tourner / Tomber en panne
To stop working=Ne plus marcher
To reset=Réinitialiser
To replace a battery=Changer une pile
To lose your keys=Perdre ses clés
To be locked out=Être enfermé dehors
To put out a fire=Éteindre un feu
To fix a leak=Réparer une fuite

@Vivre avec les autres>Société et actualité
Neighbours=Voisins
Building manager=Gardien d'immeuble
Caretaker=Concierge / Gardien
Residents' meeting=Réunion de copropriété
Rules of the building=Règlement intérieur
Shared garden=Jardin commun
Noise complaint=Plainte pour bruit
Party wall=Mur mitoyen
Privacy=Vie privée / Intimité
Manners=Bonnes manières
Good manners=Politesse
Bad manners=Impolitesse
Behaviour=Comportement
Attitude=Attitude
Favour=Service (rendre)
Help (assistance)=Aide
Kindness (act)=Gentillesse
Generosity=Générosité
Solidarity=Solidarité
Tolerance=Tolérance
Diversity=Diversité
Racism=Racisme
Discrimination=Discrimination
Equality (people)=Égalité
Respect (others)=Respect d'autrui
Social life=Vie sociale
Network (people)=Réseau
Association=Association
Club member=Membre d'un club
Group=Groupe
Crowd (people)=Foule
Gathering=Rassemblement
Meeting point=Point de rencontre
Local shop=Commerce de proximité
Village life=Vie de village
Public space=Espace public
Do you mind if…?=Ça vous dérange si… ?
Could you do me a favour?=Tu peux me rendre un service ?
Sorry to bother you=Désolé de te déranger
Would you mind…?=Ça t'embêterait de… ?
To do a favour=Rendre un service
To ask a favour=Demander un service
To get to know=Faire connaissance avec
To make friends=Se faire des amis
To lend a hand=Donner un coup de main
To bother someone=Déranger quelqu'un
To complain to=Se plaindre auprès de
To behave well=Bien se comporter
To respect others=Respecter les autres
To share with=Partager avec
To belong to=Faire partie de
To fit in (group)=Trouver sa place
To get involved=S'impliquer
To volunteer=Faire du bénévolat
To say hello=Dire bonjour
To wave goodbye=Faire au revoir de la main

@Les religions et les fêtes>Société et actualité
Christian=Chrétien
Catholic=Catholique
Protestant=Protestant
Muslim=Musulman
Jewish=Juif
Buddhist=Bouddhiste
Hindu=Hindou
Atheist=Athée
God=Dieu
Prayer=Prière
Faith=Foi
Bible=Bible
Mass=Messe
Ramadan=Ramadan
Holy=Saint / Sacré
Sacred=Sacré
Saint=Saint (personne)
Angel=Ange
Heaven=Paradis / Ciel
Hell=Enfer
Soul=Âme
Spirit=Esprit / Âme
Festival (religion)=Fête religieuse
Carnival=Carnaval
Fireworks=Feux d'artifice
Parade=Défilé
Decorations=Décorations
Christmas tree=Sapin de Noël
Father Christmas=Père Noël
Easter egg=Œuf de Pâques
Costume=Déguisement / Costume
Mask=Masque
Lantern=Lanterne
Bonfire=Feu de joie
Feast=Festin
Fast (religion)=Jeûne
National holiday=Fête nationale
Independence day=Fête de l'indépendance
Lunar New Year=Nouvel An lunaire
To pray=Prier
To believe in God=Croire en Dieu
To fast=Jeûner
To decorate the tree=Décorer le sapin
To dress up=Se déguiser
To wish a happy new year=Souhaiter la bonne année
@Au téléphone et au service client>Technologie
Customer service (phone)=Service clientèle
Helpline=Assistance téléphonique
Switchboard=Standard (téléphonique)
Extension (phone)=Poste (téléphone)
Operator=Opérateur / Standardiste
Caller=Appelant
Ringtone=Sonnerie
Landline=Téléphone fixe
Phone bill=Facture de téléphone
Phone call=Coup de fil
Phone contract=Forfait (téléphone)
Mobile data=Données mobiles
Top-up=Recharge (crédit)
SIM card=Carte SIM
Reception (phone)=Réseau (téléphone)
Bad line=Mauvaise ligne
Engaged=Occupé (ligne)
Hold music=Musique d'attente
Reference number=Numéro de référence
Customer number=Numéro client
Complaint form=Formulaire de réclamation
Who's calling?=C'est de la part de qui ?
Can I speak to…?=Est-ce que je peux parler à… ?
Please hold=Veuillez patienter
I'll put you through=Je vous le passe
Can I take a message?=Je peux prendre un message ?
Could you call me back?=Tu peux me rappeler ?
The line is busy=La ligne est occupée
You're breaking up=Ça coupe
I can't hear you=Je ne t'entends pas
Speak louder, please=Parle plus fort, s'il te plaît
I'm calling about=J'appelle au sujet de
I'd like to make a complaint=Je voudrais faire une réclamation
To leave a message=Laisser un message
To take a call=Prendre un appel
To answer the phone=Répondre au téléphone
To ring=Sonner / Appeler
To put on hold=Mettre en attente
To be cut off=Être coupé
To top up=Recharger (crédit)
To dial=Composer (un numéro)

@Se déplacer en ville>Transports et voyage
Bike lane=Voie cyclable
Bike rental=Location de vélos
Electric bike=Vélo électrique
Electric scooter=Trottinette électrique
Helmet (scooter)=Casque
Bike lock=Antivol
Saddle=Selle
Handlebars=Guidon
Pedal=Pédale
Puncture=Crevaison
Pump=Pompe
Travel card=Carte de transport
Bus pass=Carte de bus
Night bus=Bus de nuit
Bus driver=Chauffeur de bus
Bus route=Ligne de bus
Shuttle=Navette
Cab=Taxi
Ride (car)=Trajet (voiture)
Carpooling=Covoiturage
Lift (car ride)=Trajet en voiture (on te dépose)
Traffic warden=Contractuel (stationnement)
Car park ticket=Ticket de parking
Multi-storey car park=Parking à étages
Disabled parking=Place handicapé
Road works=Travaux (route)
Diversion=Déviation
Pothole=Nid-de-poule
Walk (distance)=Trajet à pied
Five-minute walk=À cinq minutes à pied
Short cut=Raccourci
Rush=Précipitation / Ruée
Can you give me a lift?=Tu peux me déposer ?
Which bus goes to…?=Quel bus va à… ?
Where do I get off?=Où dois-je descendre ?
Is this seat free?=Cette place est libre ?
To ride a bike=Faire du vélo
To give someone a lift=Déposer quelqu'un
To share a ride=Faire du covoiturage
To lock a bike=Attacher un vélo
To hail a taxi=Héler un taxi
To walk home=Rentrer à pied
To take a short cut=Prendre un raccourci

@Les adverbes pour nuancer>Mots utiles
Absolutely=Absolument
Apparently=Apparemment
Basically=En gros / En fait
Briefly=Brièvement
Clearly=Clairement
Constantly=Constamment
Directly=Directement
Eventually=Finalement / À la longue
Exactly right=Tout à fait juste
Extremely=Extrêmement
Frankly=Franchement
Generally=Généralement
Gently=Doucement / Délicatement
Gradually=Progressivement
Happily=Joyeusement / Heureusement
Highly=Hautement / Très
Honestly=Honnêtement
Immediately=Immédiatement
Incredibly=Incroyablement
Instantly=Instantanément
Largely=En grande partie
Literally=Littéralement
Loudly=Fort / Bruyamment
Mainly=Principalement
Mostly=Surtout / La plupart du temps
Naturally=Naturellement
Necessarily=Forcément
Normally=Normalement
Occasionally=De temps à autre
Originally=À l'origine
Partly=En partie
Perfectly=Parfaitement
Personally=Personnellement
Possibly=Peut-être / Éventuellement
Previously=Auparavant
Properly=Correctement / Comme il faut
Quietly=Calmement / Sans bruit
Rather=Plutôt
Recently (adverb)=Récemment
Regularly=Régulièrement
Seriously=Sérieusement
Shortly=Sous peu / Bientôt
Simply=Simplement
Slightly=Légèrement
Somehow=D'une manière ou d'une autre
Somewhat=Quelque peu
Strongly=Fortement
Surely=Sûrement
Terribly=Terriblement
Thankfully=Heureusement
Truly=Vraiment / Sincèrement
Typically=Typiquement / En général
Ultimately=En fin de compte
Usually (often)=Habituellement
Utterly=Complètement
Warmly=Chaleureusement
Wrongly=À tort
Abroad (adverb)=À l'étranger
Ahead=Devant / En avance
Alright=Bien / D'accord
Anyhow=Bref / De toute manière
Anytime=N'importe quand
Anywhere=N'importe où
Apart=Séparés / À part
Aside=De côté
Away=Loin / Absent
Back (adverb)=En arrière / De retour
Elsewhere=Ailleurs
Forward=En avant
Indoors=À l'intérieur
Outdoors=En plein air / Dehors
Overseas=Outre-mer / À l'étranger
Upstairs=En haut / À l'étage
Downstairs=En bas / Au rez-de-chaussée
Nearby=À proximité / Tout près
Worldwide (adverb)=Dans le monde entier
Altogether=En tout / Complètement
Indeed=En effet
Instead=À la place
Likewise=De même
Meanwhile (adverb)=Entre-temps
Moreover=De plus
Nevertheless=Néanmoins
Nonetheless=Pourtant
Thus=Ainsi
Whereas=Tandis que
Hence=D'où / Par conséquent
Furthermore=En outre
Firstly=Premièrement
Secondly=Deuxièmement
Lastly=Enfin / Pour finir

@Plage, montagne et vacances actives>Loisirs et sports
Seaside resort=Station balnéaire
Beach umbrella=Parasol
Deckchair=Chaise longue
Sandcastle=Château de sable
Bucket and spade=Seau et pelle
Lifebelt=Bouée de sauvetage
Inflatable=Gonflable
Pier=Jetée
Sunglasses (beach)=Lunettes de soleil
Sun cream=Crème solaire
Diving=Plongée
Kayak=Kayak
Canoe=Canoë
Paddleboard=Paddle
Jet ski=Jet-ski
Ski lift=Remontée mécanique
Chairlift=Télésiège
Cable car=Téléphérique
Ski slope=Piste de ski
Skis=Skis
Ski boots=Chaussures de ski
Sledge=Luge
Ski instructor=Moniteur de ski
Mountain hut=Refuge de montagne
Hiking boots=Chaussures de randonnée
Trail=Sentier
Summit=Sommet
Viewpoint=Point de vue
Campfire=Feu de camp
Sleeping bag=Sac de couchage
Torch (camping)=Lampe torche
Compass=Boussole
Mosquito repellent=Anti-moustique
To dive=Plonger
To sunbathe (beach)=Lézarder au soleil
To build a sandcastle=Faire un château de sable
To go hiking=Faire de la randonnée
To reach the top=Atteindre le sommet
To set up a tent=Monter une tente
To light a fire=Allumer un feu
To go for a swim=Aller se baigner
@Les verbes du mouvement>Verbes
To step=Faire un pas / Marcher
To march=Défiler / Marcher au pas
To wander=Errer / Flâner
To stroll=Se balader
To rush=Se précipiter
To dash=Foncer
To chase=Poursuivre
To hurry up=Se dépêcher
To slip=Glisser
To trip=Trébucher
To stumble=Trébucher
To bump into=Se cogner contre / Tomber sur
To roll=Rouler
To spin=Tourner sur soi
To swing=Se balancer
To bounce=Rebondir
To slide=Glisser (sur une surface)
To sneak=Se faufiler
To creep=Ramper / Avancer doucement
To approach=S'approcher
To enter=Entrer
To exit=Sortir
To rise=Se lever / Monter
To sink down=S'enfoncer
To lower=Baisser
To raise=Lever / Élever
To hang=Pendre / Accrocher
To shake hands with=Serrer la main de
To stretch out=S'étendre
To turn back=Faire demi-tour
To go ahead=Avancer / Aller de l'avant
To move forward=Avancer
To move back=Reculer
To pass by=Passer devant
To come over=Venir (chez quelqu'un)
To go away=S'en aller
To head for=Se diriger vers
To wave at=Faire signe à
To hop=Sauter à cloche-pied
To skip=Sautiller / Sauter (une étape)
To tiptoe=Marcher sur la pointe des pieds
To kick off=Commencer / Donner le coup d'envoi
To land on=Atterrir sur
To fall over=Tomber par terre
To get up early=Se lever tôt

@Les sens et les sensations>Corps et santé
Senses=Sens
Feeling (body)=Sensation
Taste (sense)=Goût (sens)
Noise (sound)=Bruit
Echo=Écho
Silence (quiet)=Calme
Brightness=Luminosité
Darkness=Obscurité
Colourful=Coloré
Blurry=Flou
Sharp (image)=Net
Loud noise=Bruit fort
Soft voice=Voix douce
Sweet smell=Bonne odeur
Bad smell=Mauvaise odeur
Stinky=Puant
Fragrant=Parfumé
Smooth skin=Peau douce
Rough skin=Peau rugueuse
Soft to the touch=Doux au toucher
Sticky hands=Mains collantes
Hot to the touch=Brûlant au toucher
Freezing cold=Glacé
Burning=Brûlant
Tickle=Chatouille
Shiver=Frisson
Goosebumps=Chair de poule
Hunger=Faim
Thirst=Soif
Tiredness=Fatigue
Comfort=Confort
Discomfort=Gêne / Inconfort
It smells good=Ça sent bon
It tastes great=C'est très bon
It feels soft=C'est doux
It sounds good=Ça a l'air bien
It looks nice=Ça a l'air joli
To notice a smell=Sentir une odeur
To taste good=Avoir bon goût
To sound like=Ressembler à (son)
To look at=Regarder
To stare at=Fixer
To listen carefully=Écouter attentivement
To feel cold=Avoir froid
To feel hot=Avoir chaud
To tickle=Chatouiller

@Quelques mots en plus>Mots utiles
Anybody=N'importe qui / Quelqu'un
Anything=N'importe quoi / Quelque chose
Nobody else=Personne d'autre
Someone else=Quelqu'un d'autre
Something else=Autre chose
Each other=L'un l'autre
One another=Les uns les autres
Whichever=N'importe lequel
Several times=Plusieurs fois
Half an hour=Une demi-heure
A quarter of an hour=Un quart d'heure
Up to=Jusqu'à
Out of=Hors de / Parmi
Next door=À côté (maison voisine)
All over=Partout
All the time=Tout le temps
Just in time=Juste à temps
For a while=Pendant un moment
A long way=Loin
On the way=En chemin
By the time=Le temps que / Quand
As well=Aussi / Également
As well as=Ainsi que
Rather than=Plutôt que
More or less=Plus ou moins
Sort of=En quelque sorte
Kind of=Plutôt / Un peu
No matter what=Quoi qu'il arrive
In case=Au cas où
Even if=Même si
Only if=Seulement si
So much=Tellement
So many=Tant de
Too much=Trop (quantité)
Too many=Trop (nombre)
Not yet=Pas encore
Not really=Pas vraiment
Not anymore=Plus maintenant
Of all=De tous
Above all=Surtout
After all=Après tout
All in all=Tout compte fait
On average=En moyenne
On time (punctual)=Ponctuel
On my own=Tout seul
By myself=Moi-même / Tout seul
In a way=D'une certaine façon
Face to face=Face à face
Step by step=Étape par étape
Day by day=Jour après jour
One by one=Un par un
Side by side=Côte à côte
`;
/* @@END@@ */

/* ---------- list generator: a ready-made request to paste into an AI ---------- */
function aiPrompt() {
  const L = getLang(ui.addLang), g = ui.gen || {}, n = g.n || 30, lvl = g.lvl || 'débutant', theme = (g.theme || '').trim() || 'la vie quotidienne';
  const name = lower(L.name), extra = [];
  const ART = { es: 'El perro = Chien', it: 'Il cane = Chien', pt: 'O cão = Chien', de: 'Der Hund = Chien' };
  if (L.code === 'en') {
    extra.push('- Les noms sans article : jamais « a », « an » ni « the » devant (ex. « Bat = Chauve-souris », pas « A bat »). Garde l\'article seulement s\'il fait partie d\'une expression (ex. « A lot = Beaucoup »).');
    extra.push('- Les verbes toujours avec « To » devant (ex. « To drive = Conduire »).');
  } else if (ART[L.code]) {
    extra.push(`- Les noms toujours avec leur article défini, pour connaître leur genre (ex. « ${ART[L.code]} »).`);
    extra.push('- Les verbes à l\'infinitif.');
  } else extra.push('- Les verbes à l\'infinitif.');
  if (L.code === 'ko') extra.push('- Les mots coréens en hangeul uniquement, sans romanisation.');
  return `Donne-moi une liste de ${n} mots de vocabulaire en ${name} sur le thème « ${theme} », niveau ${lvl}, pour un francophone.

Réponds uniquement avec la liste, sans introduction, sans numéros et sans mise en forme. Une ligne par mot, exactement sous cette forme :
mot en ${name} = traduction en français

Règles :
- Commence par une ligne « # ${theme.charAt(0).toUpperCase() + theme.slice(1)} ».
- Chaque mot et chaque traduction commencent par une majuscule (ex. « ${L.code === 'en' ? 'To drive = Conduire' : 'Mot = Traduction'} »)${L.code === 'ko' ? ', sauf le coréen qui n\'a pas de majuscules' : ''}.
- S'il y a plusieurs traductions françaises, sépare-les par « / ».
${extra.length ? extra.join('\n') + '\n' : ''}- Côté français, pas d'article : « Chauve-souris », pas « La chauve-souris ».
- Si un mot a plusieurs sens, ajoute un indice entre parenthèses du côté français pour qu'il n'y ait aucun doute, ex. « Map = Carte (géographie) » et « Card = Carte (à jouer) ».
- Pas deux fois le même mot dans la liste.
- Les nombres en chiffres du côté français.
- Seulement des mots ou des expressions courtes, pas de phrases.`;
}
function renderGen() {
  const g = ui.gen || (ui.gen = {}), L = getLang(ui.addLang);
  return `<section><h2>Créer une liste avec une IA</h2>
    <p class="note" style="margin-top:0">Pas de liste sous la main ? L'appli prépare une demande toute faite pour Claude, ChatGPT ou Gemini.</p>
    <ol class="steps"><li>Choisis un thème, un nombre de mots et un niveau.</li><li>Appuie sur <b>Copier la demande</b>.</li><li>Colle-la dans l'IA de ton choix et envoie.</li><li>Copie sa réponse et colle-la ci-dessous dans <b>Importer une liste</b>.</li></ol>
    <label for="g-lang">Langue</label><select id="g-lang">${cfg.langs.map(l => `<option value="${l.id}"${l.id === L.id ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}${(() => { const av = LANG_PRESETS.filter(([n, c]) => !cfg.langs.some(l => l.code === c)); return av.length ? `<optgroup label="Nouvelle langue">${av.map(([n, c]) => `<option value="new:${c}">${esc(n)}</option>`).join('')}</optgroup>` : ''; })()}</select>
    <label for="g-theme">Thème</label><input id="g-theme" placeholder="ex. la cuisine, le chantier, les voyages" value="${esc(g.theme || '')}">
    <div class="two"><div><label for="g-n">Nombre de mots</label><select id="g-n">${[10, 20, 30, 50].map(v => `<option${(g.n || 30) === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
    <div><label for="g-lvl">Niveau</label><select id="g-lvl">${['débutant', 'intermédiaire', 'avancé'].map(v => `<option${(g.lvl || 'débutant') === v ? ' selected' : ''}>${v}</option>`).join('')}</select></div></div>
    <div class="row"><button class="btn" type="button" data-a="gencopy">Copier la demande</button><button class="btn ghost" type="button" data-a="genshow">${g.show ? 'Masquer' : 'Voir'} la demande</button></div>
    ${g.show ? `<textarea rows="10" readonly id="g-out">${esc(aiPrompt())}</textarea>` : ''}
  </section>`;
}

function readGen() { const g = ui.gen || (ui.gen = {}); if ($('#g-theme')) { g.theme = $('#g-theme').value; g.n = Number($('#g-n').value); g.lvl = $('#g-lvl').value; } }
/* ---------- toast ---------- */
let toastTimer, toastUndo;
function toast(t, undo) {
  $('#toastT').textContent = t; toastUndo = undo;
  $('#toastB').style.display = undo ? '' : 'none';
  $('#toast').style.display = 'flex';
  clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').style.display = 'none', 5000);
}
$('#toastB').addEventListener('click', () => { toastUndo?.(); $('#toast').style.display = 'none'; });

/* ---------- events ---------- */
const go = v => { if (v === 'lib') { ui.libOpen = null; ui.aiSort = false; } view = v; ui.bview = null; ui.beastView = null; if (v !== 'hunt') stopBossTimer(); if (v === 'rev') { setTrack('w'); ui.revTrack = 'w'; } if (v === 'ear') { setTrack('e'); ui.revTrack = 'e'; } if (v === 'hunt') setTrack(ui.huntTrack || 'w'); ui.openId = null; ui.editLib = null; ui.confirm = null; ui.newLib = false; ui.addNew = false; ui.restore = null; ui.backupText = ''; if (v === 'rev' || v === 'ear') startSessionIfNeeded(); render(); };
document.querySelector('nav.bottom').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; go(b.dataset.v === 'rev' && ui.revTrack === 'e' ? 'ear' : b.dataset.v); window.scrollTo(0, 0); });
document.querySelector('header h1').addEventListener('click', () => { if (view !== 'home') { go('home'); window.scrollTo(0, 0); } });
$('#gear').addEventListener('click', () => go(view === 'set' ? 'home' : 'set'));
$('#score').addEventListener('click', () => go(view === 'help' ? 'home' : 'help'));
$('#bestBtn').addEventListener('click', () => go(view === 'best' ? 'home' : 'best'));
$('#lastBtn').addEventListener('click', () => { go('prog'); ui.bview = { k: 'last' }; render(); });
$('#sStreak').addEventListener('click', () => go(view === 'prog' ? 'home' : 'prog'));

$('#main').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'f') submit($('#ans')?.value || '');
  if (f.id === 'vf') verbAnswer($('#ans')?.value || '');
  if (f.classList.contains('amrow')) {
    const w = words.get(f.dataset.id), side = f.dataset.side, k = f.dataset.k, hint = f.querySelector('.amin').value.trim();
    if (!w) return;
    const keyf = side === 'fr' ? frBase : x => normT(noHint(x), wLang(w));
    const vals = w[side].map(x => keyf(x) === k ? (noHint(x).trim().replace(/\s+/g, ' ') + (hint ? ` (${hint})` : '')) : x);
    update(w, { [side]: vals }); toast(hint ? 'Indice ajouté' : 'Indice retiré'); render();
  }
  if (f.id === 'gramf') {
    const title = $('#gr-t').value.trim(), rule = $('#gr-r').value.trim();
    if (!title || !rule) { toast('Écris au moins un titre et la règle.'); return; }
    const ex = $('#gr-e').value.split('\n').map(x => x.trim()).filter(Boolean).map(x => { const [a, b] = x.split(/\s+=\s+/); return [a, b || '']; });
    const lang = ui.libLang, g = cfg.gram || (cfg.gram = {}), list = g[lang] || (g[lang] = []);
    const r = { id: ui.gramEdit || uid(), title, rule, ex, trap: $('#gr-p').value.trim() };
    const i = list.findIndex(x => x.id === r.id); if (i >= 0) list[i] = r; else list.push(r);
    ui.gramForm = false; ui.gramEdit = null; ui.gramOpen = r.id; saveCfg(); toast('Règle enregistrée'); render();
  }
  if (f.id === 'aisortimp') {
    const lang = ui.libLang, ws = sortWordsOf(lang), map = parseSort($('#ais-r').value, ws.length);
    if (!map.size) { toast('Aucun rangement reconnu : la réponse doit contenir « # Thème » puis des numéros.'); return; }
    const before = ws.map(w => [w.id, wLib(w)]), learnBefore = { ...(cfg.learn || {}) };
    let moved = 0; cfg.learn = { ...(cfg.learn || {}) };
    map.forEach((th, i) => {
      const w = ws[i - 1], id = themeId(lang, th);
      w.fr.forEach(f => cfg.learn[frKey(f)] = getLib(id).name);
      if (id !== wLib(w)) { update(w, { lib: id }); moved++; }
    });
    const used = new Set([...words.values()].map(wLib));
    const removed = cfg.libs.filter(l => l.lang === lang && !used.has(l.id) && before.some(([, lib]) => lib === l.id));
    cfg.libs = cfg.libs.filter(l => !removed.includes(l));
    delete cfg._dirty; saveCfg(); ui.aiSort = false; ui.libOpen = null; render();
    const miss = ws.length - map.size;
    toast(`${plural(moved, 'mot rangé', 'mots rangés')}${miss ? ` · ${plural(miss, 'mot oublié', 'mots oubliés')} par l'IA, restés à leur place` : ''}`, () => {
      cfg.libs.push(...removed); cfg.learn = learnBefore; before.forEach(([id, lib]) => { const w = words.get(id); if (w) update(w, { lib }); }); saveCfg(); render();
    });
  }
  if (f.id === 'gramimp') {
    const rs = parseGram($('#gai-r').value);
    if (!rs.length) { toast('Aucune fiche reconnue : vérifie que la réponse commence par « ## Titre ».'); return; }
    const g = cfg.gram || (cfg.gram = {}); g[ui.libLang] = [...(g[ui.libLang] || []), ...rs];
    ui.gramAi = false; saveCfg(); toast(`${plural(rs.length, 'fiche créée', 'fiches créées')}`); render();
  }
  if (f.id === 'verbimp') {
    const r = parseVerbs($('#vai-r').value);
    if (!r.list.length) { toast('Aucun verbe reconnu : chaque ligne doit être « infinitif = traduction | forme 1 | forme 2 ».'); return; }
    const v = cfg.verbs || (cfg.verbs = {}); v[ui.libLang] = r;
    ui.verbAi = false; saveCfg(); toast(`${plural(r.list.length, 'verbe ajouté', 'verbes ajoutés')}`); render();
  }
  if (f.id === 'sf') sprintAnswer($('#ans')?.value || '');
  if (f.id === 'bf') bossAnswer($('#ans')?.value || '');
  if (f.id === 'df') duelAnswer($('#ans')?.value || '');
  if (f.id === 'af') {
    const t = split($('#a-t').value), fr = split($('#a-fr').value);
    if (!t.length || !fr.length) { toast('Remplis les deux champs.'); return; }
    const r = addWords([[t, fr]], ui.addLang, ui.addLib);
    toast(r.added ? `« ${t[0]} » ajouté` : `« ${t[0]} » existait déjà : traductions fusionnées`);
    $('#a-t').value = ''; $('#a-fr').value = ''; $('#a-t').focus(); renderHeader();
    if (!session || session.state === 'done') restartSession();
    celebrate();
  }
  if (f.id === 'at') {
    const name = $('#at-n').value.trim(); if (!name) { toast('Donne un nom au thème.'); return; }
    const l = { id: uid(), lang: ui.addLang, name };
    cfg.libs.push(l); saveCfg(); ui.addLib = l.id; ui.addNew = false; toast(`Thème « ${name} » créé`); render();
  }
  if (f.id === 'if') {
    const { pairs, bad } = parseImport($('#imp').value);
    if (!pairs.length) { toast('Aucune ligne « mot = traduction » trouvée.'); return; }
    const r = addWords(pairs, ui.addLang, ui.addLib);
    ui.importText = bad.join('\n');
    toast(`${plural(r.added, 'mot ajouté', 'mots ajoutés')}${r.merged ? `, ${r.merged} complété(s)` : ''}${bad.length ? `, ${bad.length} ligne(s) non comprise(s)` : ''}`);
    if (!session || session.state === 'done') restartSession();
    render();
    celebrate();
  }
  if (f.id === 'ef') {
    const w = words.get(f.dataset.id);
    const t = split($('#e-t').value), fr = split($('#e-fr').value);
    if (!t.length || !fr.length) { toast('Il faut au moins un mot de chaque côté.'); return; }
    const nl = $('#e-lib').value;
    if (nl !== wLib(w)) { cfg.learn = { ...(cfg.learn || {}) }; fr.forEach(f => cfg.learn[frKey(f)] = getLib(nl).name); saveCfg(); }
    update(w, { en: t, fr, lib: nl }); ui.openId = null; toast('Modifié'); render();
  }
  if (f.id === 'lf') {
    const l = cfg.libs.find(x => x.id === f.dataset.id);
    l.name = $('#l-n').value.trim() || l.name;
    saveCfg(); ui.editLib = null; render();
  }
  if (f.id === 'nl') {
    const name = $('#n-n').value.trim(); if (!name) { toast('Donne un nom au thème.'); return; }
    const l = { id: uid(), lang: ui.libLang, name };
    cfg.libs.push(l); saveCfg(); ui.newLib = false; ui.addLang = l.lang; ui.addLib = l.id; toast(`Thème « ${name} » créé`); render();
  }
  if (f.id === 'nlang') {
    const name = $('#nl-n').value.trim();
    if (!name) { toast('Écris le nom de la langue.'); return; }
    if (cfg.langs.some(l => norm(l.name) === norm(name))) { toast(`${name} existe déjà.`); return; }
    const p = LANG_PRESETS.find(x => norm(x[0]) === norm(name));
    addLanguage(p ? p[0] : name, p ? p[1] : '');
    toast(`Bibliothèque « ${name} » créée`); render();
  }
});
$('#main').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const a = b.dataset.a;
  if (a.startsWith('daily') || a === 'dtog') { if (dailyAction(a, b)) return; }
  if (a === 'next') { next(); render(); }
  if (a === 'mine') acceptMine();
  if (a === 'extra') { session = newSession(true); next(); render(); }
  if (a === 'goadd') go('add');
  if (a === 'gorev') go('rev');
  if (a === 'goview') { const v = b.dataset.v; go(v === 'rev' && ui.revTrack === 'e' ? 'ear' : v); window.scrollTo(0, 0); return; }
  if (a === 'mode') { stopSprint(); stopBossTimer(); ui.mode = b.dataset.k; ui.sprint = null; ui.boss = null; ui.duel = null; if (ui.mode === 'rev') startSessionIfNeeded(); render(); }
  if (a === 'sprintgo') sprintStart();
  if (a === 'bossgo') bossStart();
  if (a === 'bossfight') bossFight();
  if (a === 'coll') go('coll');
  if (a === 'collback') go('prog');
  if (a === 'bestiary') go('best');
  if (a === 'bestback') { go('hunt'); }
  if (a === 'revtrack') { go(b.dataset.k === 'e' ? 'ear' : 'rev'); return; }
  if (a === 'hunttrack') { stopBossTimer(); ui.huntTrack = b.dataset.k; ui.boss = null; setTrack(ui.huntTrack); render(); }
  if (a === 'bestsort') { ui.bestSort = b.dataset.k; render(); }
  if (a === 'beast') { ui.beastView = b.dataset.k; render(); }
  if (a === 'duelgo') duelStart();
  if (a === 'duelplay') duelPlay();
  if (a === 'duelsetup') { ui.duel = { state: 'setup' }; render(); }
  if (a === 'goal-old') { cfg.stats.goal = Number(b.dataset.val); cfg.stats.goals = { ...(cfg.stats.goals || {}), [ymd(Date.now())]: cfg.stats.goal }; if (todayCount() >= cfg.stats.goal && (cfg.stats.days || {})[ymd(Date.now())]) ui.goalDone = false; saveCfg(); render(); celebrate(); }
  if (a === 'party') { ui.celebrate = false; render(); }
  if (a === 'bview') { ui.bview = { k: b.dataset.k, t: b.dataset.t }; render(); }
  if (a === 'bclose' && (e.target === b || e.target.closest('button[data-a="bclose"]'))) { ui.bview = null; ui.beastView = null; render(); }
  if (a === 'golang') { go('set'); document.getElementById('langs')?.scrollIntoView(); }
  if (a === 'starter') { ui.importText = STARTER; render(); }
  if (a === 'tog') {
    const id = b.dataset.l, on = cfg.filt.on;
    if (on.includes(id)) { if (on.length === 1) { toast('Garde au moins une bibliothèque active.'); return; } cfg.filt.on = on.filter(x => x !== id); }
    else cfg.filt.on = cfg.langs.map(l => l.id).filter(x => x === id || on.includes(x));
    ui.theme = 'all';
    if (!cfg.filt.to.some(x => x === 'fr' || cfg.filt.on.includes(x))) cfg.filt.to = ['fr'];
    saveCfg(); restartSession(); render();
  }
  if (a === 'fold') { cfg.filt.hide = !cfg.filt.hide; saveCfg(); render(); }
  if (a === 'topen') { ui.themeOpen = !ui.themeOpen; render(); }
  if (a === 'theme') { if (!ui.themeOpen) { ui.themeOpen = true; render(); return; } ui.theme = b.dataset.val; ui.themeOpen = false; restartSession(); render(); }
  if (a === 'ans') {
    const v = b.dataset.val, f = cfg.filt;
    if (v === 'mix') { f.mix = true; }
    else if (f.mix) { f.mix = false; f.to = [v]; }
    else {
      const cur = answerLangs();
      if (cur.includes(v)) { if (cur.length === 1) { toast('Garde au moins une langue de réponse.'); return; } f.to = cur.filter(x => x !== v); }
      else f.to = [...cur, v];
    }
    saveCfg(); restartSession(); render();
  }
  if (a === 'open') { ui.openId = ui.openId === b.dataset.id ? null : b.dataset.id; render(); }
  if (a === 'del') {
    const w = words.get(b.dataset.id); words.delete(w.id); backend.del(w); ui.openId = null; render();
    toast(`« ${w.en[0]} » supprimé`, () => { words.set(w.id, w); backend.put(w); render(); });
  }
  if (a === 'autosort') {
    const r = autoSort(ui.libLang); ui.editLib = null; render();
    toast(r.moved ? `${plural(r.moved, 'mot rangé', 'mots rangés')} par thème` : 'Tout est déjà rangé', r.moved ? () => { r.undo(); render(); } : null);
  }
  if (a === 'liblang') { ui.libLang = b.dataset.id; ui.libOpen = null; ui.aiSort = false; ui.editLib = null; ui.newLib = false; render(); }
  if (a === 'libopen') { ui.libOpen = b.dataset.id; ui.editLib = null; ui.openId = null; render(); window.scrollTo(0, 0); }
  if (a === 'libclose') { ui.libOpen = null; ui.editLib = null; ui.openId = null; render(); }
  if (a === 'librev') {
    const id = b.dataset.id, ws = [...words.values()].filter(w => wLang(w) === ui.libLang && (id === '_none' ? !libsOf(ui.libLang).some(l => l.id === wLib(w)) : wLib(w) === id));
    startFocus(ws.map(w => w.id), TR, id === '_none' ? 'Sans thème' : getLib(id).name);
  }
  if (a === 'aisort') { ui.aiSort = !ui.aiSort; render(); }
  if (a === 'aisortcopy') copyPrompt(sortPrompt(ui.libLang));
  if (a === 'newlib') { ui.newLib = !ui.newLib; render(); if (ui.newLib) $('#n-n')?.focus(); }
  if (a === 'editlib') { ui.editLib = ui.editLib === b.dataset.id ? null : b.dataset.id; ui.confirm = null; render(); }
  if (a === 'askdel') { ui.confirm = b.dataset.k; render(); }
  if (a === 'libtab') { ui.libTab = b.dataset.k; ui.gramForm = false; ui.gramAi = false; ui.verbAi = false; ui.confirm = null; render(); }
  if (a === 'weaktr') { ui.weakTr = b.dataset.k; render(); }
  if (a === 'weakrev' || a === 'confrev' || a === 'likerev') {
    const lang = ui.libLang, tr = ui.weakTr || 'w';
    const ids = a === 'weakrev' ? weakList(lang, tr).map(x => x.w.id) : uniq((a === 'confrev' ? confPairs(lang) : lookAlikes(lang)).flatMap(c => [c.a.id, c.b.id]));
    startFocus(ids, a === 'weakrev' ? tr : TR);
  }
  if (a === 'rerev') { session = null; ui.mode = 'rev'; startSessionIfNeeded(); render(); }
  if (a === 'goweak') { ui.libTab = 'faibles'; go('lib'); }
  if (a === 'gramopen') { ui.gramOpen = ui.gramOpen === b.dataset.id ? null : b.dataset.id; render(); }
  if (a === 'gramadd') { ui.gramForm = true; ui.gramEdit = null; ui.gramAi = false; render(); $('#gr-t')?.focus(); }
  if (a === 'gramedit') { ui.gramForm = true; ui.gramEdit = b.dataset.id; render(); $('#gramf')?.scrollIntoView({ block: 'center' }); }
  if (a === 'gramcancel') { ui.gramForm = false; ui.gramEdit = null; render(); }
  if (a === 'gramdel') { const g = cfg.gram || {}; g[ui.libLang] = (g[ui.libLang] || []).filter(r => r.id !== b.dataset.id); ui.confirm = null; saveCfg(); toast('Règle supprimée'); render(); }
  if (a === 'gramai') { ui.gramAi = !ui.gramAi; ui.gramForm = false; render(); }
  if (a === 'gramcopy') { ui.gramTopic = $('#gai-t')?.value || ''; copyPrompt(gramPrompt(ui.libLang, ui.gramTopic)); }
  if (a === 'verbai') { ui.verbAi = !ui.verbAi; render(); }
  if (a === 'verbcopy') copyPrompt(verbPrompt(ui.libLang));
  if (a === 'verbtrain') { if (!cfg.filt.on.includes(ui.libLang)) { cfg.filt.on = [...cfg.filt.on, ui.libLang]; saveCfg(); } ui.mode = 'verbs'; ui.vq = null; go('rev'); }
  if (a === 'goverbs') { ui.libTab = 'verbes'; go('lib'); }
  if (a === 'addlang') { addLanguage(b.dataset.n, b.dataset.c); toast(`Bibliothèque « ${b.dataset.n} » créée`); render(); }
  if (a === 'dellib' || a === 'dellang') {
    const id = b.dataset.id;
    const gone = [...words.values()].filter(w => a === 'dellib' ? wLib(w) === id : wLang(w) === id);
    gone.forEach(w => { words.delete(w.id); backend.del(w); });
    if (a === 'dellib') cfg.libs = cfg.libs.filter(l => l.id !== id);
    else {
      cfg.langs = cfg.langs.filter(l => l.id !== id); cfg.libs = cfg.libs.filter(l => l.lang !== id);
      cfg.filt.on = cfg.filt.on.filter(x => x !== id); if (!cfg.filt.on.length) cfg.filt.on = [cfg.langs[0].id];
      cfg.filt.to = cfg.filt.to.filter(x => x !== id); if (!cfg.filt.to.length) cfg.filt.to = ['fr'];
    }
    if (ui.theme === id) ui.theme = 'all';
    ui.confirm = null; ui.editLib = null; saveCfg(); restartSession(); render();
    toast(plural(gone.length, 'mot supprimé', 'mots supprimés'));
  }
  if (a === 'preset') {
    const k = b.dataset.k;
    if (k !== 'custom' && PRESETS[k]) { cfg.theme.main = PRESETS[k].main; cfg.theme.accent = PRESETS[k].accent; }
    cfg.theme.preset = k; applyTheme(); saveCfg(); render();
  }
  if (a === 'say') { say(b.dataset.t, b.dataset.l, Number(b.dataset.r) || 0); return; }
  if (a === 'ttsauto') { cfg.ttsAuto = !cfg.ttsAuto; saveCfg(); render(); }
  if (a === 'welcome') { ui.welcome = 0; render(); }
  if (a === 'install') { ui.install = true; render(); }
  if (a === 'noinstall') { ui.install = false; try { localStorage.setItem('vocab-install-seen', '1'); } catch (e) {} render(); }
  if (a === 'doinstall' && installEvt) { const ev = installEvt; installEvt = null; ev.prompt(); ev.userChoice.then(r => { if (r.outcome === 'accepted') { ui.install = false; try { localStorage.setItem('vocab-install-seen', '1'); } catch (e) {} } render(); }).catch(() => {}); }
  if (a === 'wnext') { ui.welcome++; render(); }
  if (a === 'wskip') { ui.welcome = null; cfg.welcomed = true; saveCfg(); dailyCheck(); render(); }
  if (a === 'genshow') { readGen(); ui.gen.show = !ui.gen.show; render(); }
  if (a === 'gencopy') { readGen(); const t = aiPrompt(); (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('Demande copiée : colle-la dans ton IA.'), () => { ui.gen.show = true; render(); toast('Copie impossible : sélectionne le texte et copie-le.'); }); }
  if (a === 'caltheme') { cfg.calTheme = b.dataset.k; saveCfg(); render(); }
  if (a === 'scheme') { cfg.theme.mode = b.dataset.k; applyTheme(); saveCfg(); render(); }
  if (a === 'backup') downloadBackup();
  if (a === 'update') hardUpdate();
  if (a === 'checkupd') checkUpdate(true);
  if (a === 'backuptext') {
    const txt = backupJSON();
    const p = navigator.clipboard?.writeText(txt);
    if (p) p.then(() => toast('Sauvegarde copiée : colle-la dans tes notes'), () => { ui.backupText = txt; render(); });
    else { ui.backupText = txt; render(); }
  }
  if (a === 'restoretext') { const bk = readBackup($('#restore').value); if (!bk) { toast("Ce texte n'est pas une sauvegarde valide."); return; } ui.restore = bk; render(); }
  if (a === 'restoreok') { applyBackup(ui.restore); capExisting(); ui.restore = null; toast('Sauvegarde restaurée'); render(); }
  if (a === 'restorecancel') { ui.restore = null; render(); }
});
$('#main').addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'q') { ui.q = e.target.value; render(); }
  if (id === 'imp') ui.importText = e.target.value;
  if (id === 'c-main' || id === 'c-acc') {
    cfg.theme.preset = 'custom';
    cfg.theme[id === 'c-main' ? 'main' : 'accent'] = e.target.value;
    applyTheme();
  }
});
$('#main').addEventListener('change', e => {
  const id = e.target.id;
  if (id === 'c-main' || id === 'c-acc') { saveCfg(); render(); }
  if (id === 'g-lang' && e.target.value.startsWith('new:')) { readGen(); const pr = LANG_PRESETS.find(x => x[1] === e.target.value.slice(4)); const nl = addLanguage(pr[0], pr[1]); ui.addLang = nl.id; ui.addLib = '__auto'; toast(`Bibliothèque « ${pr[0]} » créée`); render(); return; }
  if (id === 'a-lang' || id === 'g-lang') { readGen(); ui.addLang = e.target.value; ui.addLib = '__auto'; ui.addNew = false; render(); }
  if (id === 'a-lib') {
    if (e.target.value === '__new') { ui.addNew = true; render(); $('#at-n')?.focus(); }
    else { ui.addLib = e.target.value; ui.addNew = false; render(); }
  }
  if (id === 'restorefile' && e.target.files[0]) {
    const rd = new FileReader();
    rd.onload = () => { const bk = readBackup(rd.result); if (!bk) { toast("Ce fichier n'est pas une sauvegarde valide."); return; } ui.restore = bk; render(); };
    rd.readAsText(e.target.files[0]);
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && (ui.bview || ui.beastView)) { ui.bview = null; ui.beastView = null; render(); return; }
  if (e.key === 'Enter' && (view === 'rev' || view === 'ear') && (ui.mode || 'rev') === 'rev' && (session?.state === 'right' || (session?.state === 'wrong' && !mustRetype(session.cur))) && !/BUTTON|INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) { e.preventDefault(); next(); render(); }
});

applyTheme();
render();
boot();
}
