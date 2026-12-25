/* Lotería — shared data, card rendering, win rules, and realtime transport. */

/* The 54 traditional cards and cantos. Artwork: the family's own illustrated set (cards/NN.webp). */
const CARDS = [
  [1,"El Gallo","🐓","El que le cantó a San Pedro no le volverá a cantar."],
  [2,"El Diablito","😈","Pórtate bien, cuatito, si no te lleva el coloradito."],
  [3,"La Dama","💃","Puliendo el paso por toda la calle real."],
  [4,"El Catrín","🎩","Don Ferruco en la alameda, su bastón quería tirar."],
  [5,"El Paraguas","☂️","Para el sol y para el agua."],
  [6,"La Sirena","🧜‍♀️","Con los cantos de sirena, no te vayas a marear."],
  [7,"La Escalera","🪜","Súbeme paso a pasito, no quieras pegar brinquitos."],
  [8,"La Botella","🍾","La herramienta del borracho."],
  [9,"El Barril","🛢️","Tanto bebió el albañil, que quedó como barril."],
  [10,"El Árbol","🌳","El que a buen árbol se arrima, buena sombra le cobija."],
  [11,"El Melón","🍈","Me lo das o me lo quitas."],
  [12,"El Valiente","🗡️","¿Por qué le corres, cobarde, trayendo tan buen puñal?"],
  [13,"El Gorrito","👒","Ponle su gorrito al nene, no se nos vaya a resfriar."],
  [14,"La Muerte","💀","La muerte tilica y flaca."],
  [15,"La Pera","🍐","El que espera, desespera."],
  [16,"La Bandera","🇲🇽","Verde, blanco y colorado, la bandera del soldado."],
  [17,"El Bandolón","🪕","Tocando su bandolón está el mariachi Simón."],
  [18,"El Violoncello","🎻","Creciendo se fue hasta el cielo, y como no fue violín, tuvo que ser violoncello."],
  [19,"La Garza","🦩","Al otro lado del río tengo mi banco de arena."],
  [20,"El Pájaro","🐦","Tú me traes a puros brincos, como pájaro en la rama."],
  [21,"La Mano","✋","La mano de un criminal."],
  [22,"La Bota","👢","Una bota igual que la otra."],
  [23,"La Luna","🌙","El farol de los enamorados."],
  [24,"El Cotorro","🦜","Cotorro, cotorro, saca la pata y empiézame a platicar."],
  [25,"El Borracho","🥴","¡Ah, qué borracho tan necio, ya no lo puedo aguantar!"],
  [26,"El Negrito","👒","El que se comió el azúcar."],
  [27,"El Corazón","❤️","No me extrañes, corazón, que regreso en el camión."],
  [28,"La Sandía","🍉","La barriga que Juan tenía era empacho de sandía."],
  [29,"El Tambor","🥁","No te arrugues, cuero viejo, que te quiero pa' tambor."],
  [30,"El Camarón","🦐","Camarón que se duerme, se lo lleva la corriente."],
  [31,"Las Jaras","🏹","Las jaras del cazador, donde pegan, dan."],
  [32,"El Músico","🎺","El músico trompas de hule ya no me quiere tocar."],
  [33,"La Araña","🕷️","Atarántamela a palos, no me la dejes llegar."],
  [34,"El Soldado","💂","Uno, dos y tres, el soldado p'al cuartel."],
  [35,"La Estrella","⭐","La guía de los marineros."],
  [36,"El Cazo","🍲","El caso que te hago es poco."],
  [37,"El Mundo","🌎","Este mundo es una bola, y nosotros un bolón."],
  [38,"El Apache","🪶","¡Ah, Chihuahua! Cuánto apache con pantalón y huarache."],
  [39,"El Nopal","🌵","Al nopal lo van a ver nomás cuando tiene tunas."],
  [40,"El Alacrán","🦂","El que con la cola pica, le dan una paliza."],
  [41,"La Rosa","🌹","Rosita, Rosaura, ven que te quiero ahora."],
  [42,"La Calavera","☠️","Al pasar por el panteón, me encontré un calaverón."],
  [43,"La Campana","🔔","Tú con la campana y yo con tu hermana."],
  [44,"El Cantarito","🏺","Tanto va el cántaro al agua, que se quiebra y te moja las enaguas."],
  [45,"El Venado","🦌","Saltando va buscando, pero no ve nada el venado."],
  [46,"El Sol","☀️","La cobija de los pobres."],
  [47,"La Corona","👑","El sombrero de los reyes."],
  [48,"La Chalupa","🛶","Rema que rema Lupita, sentada en su chalupita."],
  [49,"El Pino","🌲","Fresco y oloroso, en todo tiempo hermoso."],
  [50,"El Pescado","🐟","El que por la boca muere, aunque mudo fuera."],
  [51,"La Palma","🌴","Palmero, sube a la palma y bájame un coco real."],
  [52,"La Maceta","🪴","El que nace pa' maceta no sale del corredor."],
  [53,"El Arpa","🎼","Arpa vieja de mi suegra, ya no sirves pa' tocar."],
  [54,"La Rana","🐸","Al ver a la verde rana, qué sapo te pones tú."],
].map(([n, name, emoji, canto]) => ({ n, name, emoji, canto }));
const CARD = Object.fromEntries(CARDS.map(c => [c.n, c]));

const TINTS = ["#f6c945","#e8573f","#2fa39a","#d94f8a","#6b8f3a","#3f6fc7","#e8893a","#8a4fb0","#c0392b"];
const tint = n => TINTS[(n * 7) % TINTS.length];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const cardSrc = n => `/loteria/cards/${String(n).padStart(2, "0")}.webp`;
function cardHTML(n, cls = "") {
  const c = CARD[n]; if (!c) return "";
  return `<div class="lcard ${cls}" data-n="${n}" style="--tint:${tint(n)}"><img src="${cardSrc(n)}" alt="${n}. ${esc(c.name)}" draggable="false" decoding="async"></div>`;
}
function preloadCards(){ CARDS.forEach(c => { const i = new Image(); i.src = cardSrc(c.n); }); }

/* Win patterns on a 4×4 tabla (indexes 0–15, row by row). */
const MODES = {
  chorro:   { name: "Chorro",          desc: "Una línea: fila, columna o diagonal" },
  esquinas: { name: "Cuatro Esquinas", desc: "Las cuatro esquinas" },
  cuadrito: { name: "Cuadrito",        desc: "Un cuadrito de 2×2" },
  llena:    { name: "Llena",           desc: "Toda la tabla" },
};
function patterns(mode) {
  const P = [];
  if (mode === "chorro") {
    for (let r = 0; r < 4; r++) P.push([0,1,2,3].map(c => r*4 + c));
    for (let c = 0; c < 4; c++) P.push([0,1,2,3].map(r => r*4 + c));
    P.push([0,5,10,15], [3,6,9,12]);
  } else if (mode === "esquinas") P.push([0,3,12,15]);
  else if (mode === "cuadrito") { for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const i = r*4 + c; P.push([i, i+1, i+4, i+5]); } }
  else P.push([...Array(16).keys()]);
  return P;
}
/* Returns the winning pattern (array of indexes) or null.
   A spot counts only if the player put a bean on it AND the card was called. */
function checkWin(mode, card, marks, called) {
  const calledSet = new Set(called);
  const ok = i => marks[i] && calledSet.has(card[i]);
  return patterns(mode).find(p => p.every(ok)) || null;
}
function modeDiagram(mode) {
  const on = new Set(patterns(mode)[mode === "chorro" ? 8 : mode === "cuadrito" ? 4 : 0]);
  return `<span class="diag">${[...Array(16).keys()].map(i => `<i class="${on.has(i) ? "on" : ""}"></i>`).join("")}</span>`;
}
function newTabla() {
  const ids = CARDS.map(c => c.n);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, 16);
}
function shuffledDeck() { const d = CARDS.map(c => c.n); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }

/* Realtime transport. Uses Supabase Realtime broadcast (no database tables).
   Add ?local=1 to run over BroadcastChannel between tabs of one browser, for testing. */
const SB_URL = "https://ktssnlyspwzhdhffpgqm.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0c3NubHlzcHd6aGRoZmZwZ3FtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5MjYwMDgsImV4cCI6MjEwOTUwMjAwOH0.3lHaJYRYCyeqcdgS2EIfT1_6qr0B5CxNqYQNHkyevCk";
function Net(room, onMsg, onStatus) {
  const local = new URLSearchParams(location.search).has("local");
  let send = () => {}, ready = false;
  const status = s => { ready = s === "live"; onStatus && onStatus(s); };
  if (local || !window.supabase) {
    const bc = new BroadcastChannel("loteria-" + room);
    bc.onmessage = e => onMsg(e.data.t, e.data.p);
    send = (t, p) => bc.postMessage({ t, p });
    setTimeout(() => status("live"), 50);
  } else {
    const client = window.supabase.createClient(SB_URL, SB_KEY, { realtime: { params: { eventsPerSecond: 20 } } });
    const ch = client.channel("loteria-" + room, { config: { broadcast: { self: false, ack: false } } });
    ch.on("broadcast", { event: "m" }, ({ payload }) => onMsg(payload.t, payload.p));
    status("connecting");
    ch.subscribe(s => {
      if (s === "SUBSCRIBED") status("live");
      else if (s === "CHANNEL_ERROR" || s === "TIMED_OUT" || s === "CLOSED") status("down");
    });
    send = (t, p) => ch.send({ type: "broadcast", event: "m", payload: { t, p } });
  }
  return { send: (t, p) => send(t, p), get ready() { return ready; } };
}
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};
