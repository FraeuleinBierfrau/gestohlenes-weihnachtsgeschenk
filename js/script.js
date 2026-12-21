// ============================================================
//  HIER ANPASSEN
// ============================================================
const FALL = {
  ermittler: 'Dad',

  // Wo die Geschenke wirklich versteckt sind (wird am Ende verraten)
  versteck: 'Im Kleiderschrank im Schlafzimmer, hinter den Wintermänteln.',

  spuren: [
    {
      titel: 'Fußabdruck',
      icon: '👣',
      text: 'Im Schnee vor dem Fenster: ein kleiner Fußabdruck, Schuhgröße 36.',
    },
    {
      titel: 'Fenstergriff',
      icon: '🪟',
      text: 'Am Fenstergriff klebt grüner Glitzer.',
    },
    {
      titel: 'Keksteller',
      icon: '🍪',
      text: 'Vom Keksteller fehlen alle Lebkuchen. Die Plätzchen hat niemand angerührt.',
    },
  ],

  // Jeder Unschuldige wird durch genau eine Spur entlastet.
  verdaechtige: [
    {
      name: 'Grummel Griesgram',
      icon: '🧌',
      beschreibung: 'Ein mürrischer Weihnachtsmuffel. Trägt eine grüne Glitzermütze, liebt Lebkuchen und hat riesige Füße (Schuhgröße 46).',
      taeter: false,
      falsch: 'Schauen Sie sich den Fußabdruck noch einmal an!',
    },
    {
      name: 'Elfe Fiesel',
      icon: '🧝',
      beschreibung: 'Wurde aus der Wichtelwerkstatt geworfen. Trägt einen grünen Glitzerumhang, isst am liebsten Lebkuchen und hat zierliche Füße (Schuhgröße 36).',
      taeter: true,
    },
    {
      name: 'Kobold Knatter',
      icon: '👺',
      beschreibung: 'Ein frecher Kobold mit kleinen Füßen (Schuhgröße 36). Nascht ständig Lebkuchen. Trägt immer seinen roten Mantel, ganz ohne Glitzer.',
      taeter: false,
      falsch: 'Denken Sie an den Fenstergriff!',
    },
    {
      name: 'Schneemann Frost',
      icon: '⛄',
      beschreibung: 'Steht jede Nacht im Garten. Trägt einen grünen Glitzerschal und Stiefel in Größe 36. Isst nur Schneebälle, Süßes findet er eklig.',
      taeter: false,
      falsch: 'Was war noch mal mit dem Keksteller?',
    },
  ],
};
// ============================================================

const $ = (sel) => document.querySelector(sel);

function zeigeSeite(id) {
  document.querySelectorAll('.seite').forEach((s) => s.classList.remove('aktiv'));
  $('#' + id).classList.add('aktiv');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Name des Ermittlers einsetzen
document.querySelectorAll('.ermittler-name').forEach((el) => (el.textContent = FALL.ermittler));

// Weiter-Knöpfe
document.querySelectorAll('[data-weiter]').forEach((btn) =>
  btn.addEventListener('click', () => zeigeSeite(btn.dataset.weiter))
);

// --- Spuren ---
const gefunden = new Set();

FALL.spuren.forEach((spur, i) => {
  const karte = document.createElement('button');
  karte.className = 'spur';
  karte.innerHTML = `<span class="spur-icon">${spur.icon}</span>
    <span class="spur-titel">${spur.titel} untersuchen</span>
    <span class="spur-text">${spur.text}</span>`;
  karte.addEventListener('click', () => {
    karte.classList.add('aufgedeckt');
    karte.querySelector('.spur-titel').textContent = spur.titel;
    gefunden.add(i);
    aktualisiereSpuren();
  });
  $('#spuren').appendChild(karte);

  const li = document.createElement('li');
  li.textContent = spur.text;
  $('#spuren-notizen').appendChild(li);
});

function aktualisiereSpuren() {
  const fertig = gefunden.size === FALL.spuren.length;
  $('#spuren-status').textContent = fertig
    ? 'Alle Spuren gesichert.'
    : `${gefunden.size} von ${FALL.spuren.length} Spuren gesichert.`;
  $('#weiter-verdaechtige').disabled = !fertig;
}
aktualisiereSpuren();

// --- Verdächtige ---
FALL.verdaechtige.forEach((v) => {
  const karte = document.createElement('article');
  karte.className = 'verdaechtiger';
  karte.innerHTML = `
    <div class="kopf"><span class="v-icon">${v.icon}</span><h3>${v.name}</h3></div>
    <p>${v.beschreibung}</p>
    <div class="aktionen">
      <button class="knopf klein grau">Ausschließen</button>
      <button class="knopf klein">Festnehmen!</button>
    </div>`;
  const [ausschliessen, festnehmen] = karte.querySelectorAll('button');

  ausschliessen.addEventListener('click', () => {
    const aus = karte.classList.toggle('ausgeschlossen');
    ausschliessen.textContent = aus ? 'Wieder verdächtigen' : 'Ausschließen';
    festnehmen.disabled = aus;
  });

  festnehmen.addEventListener('click', () => {
    if (v.taeter) {
      $('#aufloesung').textContent =
        `${v.name} war es! Der kleine Fußabdruck, der grüne Glitzer und die verschwundenen Lebkuchen: Alle Spuren führen zu ${v.name}.`;
      $('#versteck').textContent = FALL.versteck;
      zeigeSeite('seite-geloest');
    } else {
      const m = $('#meldung');
      m.textContent = `${v.name} hat ein Alibi. ${v.falsch}`;
      m.classList.remove('wackeln');
      void m.offsetWidth; // Animation neu starten
      m.classList.add('wackeln');
    }
  });

  $('#verdaechtige').appendChild(karte);
});
