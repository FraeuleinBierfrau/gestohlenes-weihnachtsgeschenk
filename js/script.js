// ============================================================
//  HIER ANPASSEN
// ============================================================
const FALL = {
  ermittler: 'Dad',

  // Lösungen stehen hier nicht im Klartext, nur als Prüfsummen.
  // Das Versteck ist mit dem Zahlencode verschlüsselt.
  pruefsummen: {
    passwort: 'b4a7b26646f22f83d16d3f001254ff93ee6dd6f9ac101467b735876ee8dfc37e',
    ziel: 'f6be39f841745d392d33303d82910a242718059ae3148624220848e1e884d01d',
    taeter: '8b0ac61f44a07af12479594f8508d77e0a24fa0edce0db20cc9fa3ba4546a7e1',
    code: 'd1446b5efd332686a4bc9a039340c0007f6dcda6f252c7913331b476c17b555c',
  },
  versteckVerschluesselt: 'Bnplv2iXKUjEkUpO.JLmYrN91yFjKQkyDo5SV1CdiCo0+fqwmqAUElTPQa8y3uNYTsnlWKB++JgkUTv88yxr0',

  // ---------- Rätsel 1: Verschlüsselte Akte ----------
  verschluesselt: {
    geheimtext: 'RYV JYIV HEH. TEWWASVX: DMQXWXIVR',
    schluesselHinweis: 'Den Schlüssel kennt nur der Ermittler: Es ist der Tag, an dem er geboren wurde.',
    hilfe: [
      'Jeder Buchstabe wurde im Alphabet um gleich viele Stellen verschoben.',
      'Es zählt nur der Tag deines Geburtstags, nicht der Monat. Stelle die Scheibe auf diese Zahl.',
      'Stelle die Scheibe auf 4. Suche jeden Buchstaben der Geheimschrift im äußeren Ring und lies den Buchstaben direkt darunter im inneren Ring ab.',
    ],
  },

  // ---------- Tatort ----------
  spuren: [
    { titel: 'Fußabdruck', icon: '👣', text: 'Im Schnee vor dem Fenster: ein kleiner Fußabdruck, Schuhgröße 36.' },
    { titel: 'Fenstergriff', icon: '🪟', text: 'Am Fenstergriff klebt grüner Glitzer.' },
    { titel: 'Keksteller', icon: '🍪', text: 'Vom Keksteller fehlen alle Lebkuchen. Die Plätzchen hat niemand angerührt.' },
  ],

  // ---------- Rätsel 2: Fluchtweg ----------
  flucht: {
    zeugen: [
      {
        name: 'Markus',
        icon: '🧔',
        aussage: 'Ich habe gerade die Mülltonnen rausgestellt. Da rannte jemand von einer Laterne aus nach Norden, immer geradeaus, bis die Straße zu Ende war. Dort ist er in etwas hineingeschlüpft. Mehr konnte ich im Dunkeln nicht erkennen.',
      },
      {
        name: 'Oscar, der Schäferhund',
        icon: '🐕',
        aussage: 'Wuff! Wuff! Ich hab ihn gerochen! Die Fährte ging von unserer Haustür schnurstracks Richtung Norden. Ich bin ihr mit der Nase am Boden gefolgt, bis es nur noch nach Tannennadeln roch. Da hat der viele Schnee die Spur verwischt. Wuff.',
      },
      {
        name: 'Jutta',
        icon: '👵',
        aussage: 'Ich war noch spät unterwegs, um frische Luft zu schnappen. An einem Baum kam mir plötzlich eine kleine Gestalt entgegen und huschte nach Osten davon. An der nächsten Laterne blieb sie kurz stehen. Dann war meine Brille beschlagen, und ich habe nichts mehr gesehen.',
      },
    ],
    // Karte: 5 × 5 Felder, x = Spalte (0 = Westen), y = Zeile (0 = Norden).
    // Felder ohne Eintrag sind Straße.
    orte: [
      { x: 0, y: 0, name: 'Bäckerei', icon: '🥐' },
      { x: 2, y: 0, name: 'Kirche', icon: '⛪' },
      { x: 3, y: 0, name: 'Alter Schuppen', icon: '🛖' },
      { x: 4, y: 0, name: 'Spielplatz', icon: '🛝' },
      { x: 0, y: 1, name: 'Laterne', icon: '💡' },
      { x: 4, y: 1, name: 'Teich', icon: '🦆' },
      { x: 0, y: 2, name: 'Haltestelle', icon: '🚏' },
      { x: 1, y: 2, name: 'Große Tanne', icon: '🌲' },
      { x: 2, y: 2, name: 'Briefkasten', icon: '📮' },
      { x: 3, y: 2, name: 'Laterne', icon: '💡' },
      { x: 0, y: 3, name: 'Birke', icon: '🌳' },
      { x: 4, y: 3, name: 'Laterne', icon: '💡' },
      { x: 0, y: 4, name: 'Garage', icon: '🚗' },
      { x: 1, y: 4, name: 'Unser Haus', icon: '🏠' },
      { x: 3, y: 4, name: 'Nachbarhaus', icon: '🏡' },
    ],
    falsch: 'Dort ist niemand. Haben Sie alle drei Aussagen zusammengesetzt?',
    fund: {
      titel: 'Im alten Schuppen',
      text: 'Die Tür knarrt. Überall liegen Fetzen von Geschenkpapier, aber die Geschenke sind schon weg. Der Räuber hat sie weggebracht. Doch auf dem Boden glänzt etwas …',
      icon: '🔔',
      spur: 'Ein kleines goldenes Glöckchen, wie es an Schuhspitzen hängt.',
    },
    hilfe: [
      'Beginnen Sie bei Oscar: Er ist der Fährte von der Haustür an gefolgt.',
      'Wo Oscars Spur endet, beginnt Juttas Aussage. Und wo Juttas Aussage endet, beginnt die von Markus.',
      'Starte bei unserem Haus und folge zuerst Oscar, dann Jutta, dann Markus. Zähle auf der Karte Feld für Feld mit.',
    ],
  },

  // ---------- Verdächtige ----------
  // Jeder Unschuldige wird durch genau eine Spur entlastet.
  verdaechtige: [
    {
      name: 'Grummel Griesgram',
      icon: '🧌',
      beschreibung: 'Ein mürrischer Weihnachtsmuffel. Trägt eine grüne Glitzermütze, liebt Lebkuchen und hat riesige Füße (Schuhgröße 46).',
      falsch: 'Schauen Sie sich den Fußabdruck noch einmal an!',
    },
    {
      name: 'Wichtel Wusel',
      icon: '🧑‍🎄',
      beschreibung: 'Schleicht lautlos in Filzpantoffeln (Größe 36) herum, trägt einen grünen Glitzerpullover und futtert am liebsten Lebkuchen.',
      falsch: 'Denken Sie an das, was im Schuppen lag!',
    },
    {
      name: 'Elfe Fiesel',
      icon: '🧝',
      beschreibung: 'Wurde aus der Wichtelwerkstatt geworfen. Trägt einen grünen Glitzerumhang, isst am liebsten Lebkuchen und hat zierliche Füße (Größe 36). An ihren Schuhspitzen klingeln goldene Glöckchen.',
    },
    {
      name: 'Kobold Knatter',
      icon: '👺',
      beschreibung: 'Ein frecher Kobold mit kleinen Füßen (Größe 36) und Glöckchen an den Stiefeln. Nascht ständig Lebkuchen. Trägt immer seinen roten Mantel, ganz ohne Glitzer.',
      falsch: 'Denken Sie an den Fenstergriff!',
    },
    {
      name: 'Schneemann Frost',
      icon: '⛄',
      beschreibung: 'Steht jede Nacht im Garten. Trägt einen grünen Glitzerschal und Stiefel in Größe 36 mit Glöckchen dran. Isst nur Schneebälle, Süßes findet er eklig.',
      falsch: 'Was war noch mal mit dem Keksteller?',
    },
  ],

  // ---------- Rätsel 3: Zahlenschloss ----------
  zahlenschloss: {
    gestaendnis: '{taeter} gibt alles zu! Aber die Geschenke hat sie in eine Kiste mit Zahlenschloss gesperrt. Den Code will sie nicht verraten. Sie kichert nur: „Den kennt der Ermittler doch selbst!“ Jede Ziffer ist die Antwort auf eine dieser Fragen:',
    // Je eine Ziffer 0–9. Fragen 3 und 4 sind PLATZHALTER: bitte ersetzen!
    fragen: [
      'Wie viele Beine hat Oscar?',
      'In welchem Monat hast du Geburtstag?',
      'PLATZHALTER: Frage 3 (zum Beispiel: Wie viele Enkel hast du?)',
      'PLATZHALTER: Frage 4 (zum Beispiel: Letzte Ziffer der Hausnummer deines Elternhauses?)',
    ],
    falsch: 'Das Schloss klemmt. Mindestens eine Ziffer stimmt nicht.',
    hilfe: [
      'Jede Frage ergibt genau eine Ziffer von 0 bis 9, in der Reihenfolge der Fragen.',
      'Oscar ist ein ganz normaler Hund. Und deinen Geburtstag kennst du ja schon aus Rätsel 1.',
      'Die ersten beiden Ziffern sind 4 und 7.',
    ],
  },
};
// ============================================================

const $ = (sel) => document.querySelector(sel);
const SPEICHER = 'fallakte-24-12';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SALZ = 'fallakte-24-12';

let zustand = {};
try { zustand = JSON.parse(localStorage.getItem(SPEICHER)) || {}; } catch { /* alter Spielstand */ }
const speichere = () => localStorage.setItem(SPEICHER, JSON.stringify(zustand));

const sha256 = (text) => crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const pruefe = async (art, wert) => hex(await sha256(`${SALZ}|${art}|${wert}`)) === FALL.pruefsummen[art];

async function entschluesseleVersteck(code) {
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const [iv, daten] = FALL.versteckVerschluesselt.split('.').map(b64);
  const schluessel = await crypto.subtle.importKey('raw', await sha256(`${SALZ}|versteck|${code}`), 'AES-GCM', false, ['decrypt']);
  return new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, schluessel, daten));
}

const normalisieren = (s) =>
  s.toUpperCase()
    .replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/ß/g, 'SS')
    .replace(/[^A-Z0-9]/g, '');

function zeigeSeite(id) {
  document.querySelectorAll('.seite').forEach((s) => s.classList.remove('aktiv'));
  $('#' + id).classList.add('aktiv');
  zustand.seite = id;
  speichere();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function melde(el, text) {
  el.textContent = text;
  el.classList.remove('wackeln');
  void el.offsetWidth; // Animation neu starten
  el.classList.add('wackeln');
}

document.querySelectorAll('.ermittler-name').forEach((el) => (el.textContent = FALL.ermittler));
document.querySelectorAll('[data-weiter]').forEach((btn) =>
  btn.addEventListener('click', () => zeigeSeite(btn.dataset.weiter))
);

// --- Abgestufte Hinweise ---
document.querySelectorAll('.hilfe').forEach((box) => {
  const hinweise = FALL[box.dataset.raetsel].hilfe;
  const liste = document.createElement('ol');
  const knopf = document.createElement('button');
  knopf.className = 'hilfe-knopf';
  knopf.textContent = `📞 Kollegen anrufen (${hinweise.length} Hinweise)`;
  let anzahl = 0;
  knopf.addEventListener('click', () => {
    const li = document.createElement('li');
    li.textContent = hinweise[anzahl++];
    liste.appendChild(li);
    const rest = hinweise.length - anzahl;
    knopf.textContent = `📞 Kollegen anrufen (noch ${rest})`;
    knopf.disabled = rest === 0;
  });
  box.append(knopf, liste);
});

// ============ Rätsel 1: Verschlüsselte Akte ============
(() => {
  const r = FALL.verschluesselt;
  $('#geheimtext').textContent = r.geheimtext;
  $('#schluessel-hinweis').textContent = r.schluesselHinweis;

  const aussen = $('#ring-aussen');
  const innen = $('#ring-innen');
  [...ALPHABET].forEach((buchstabe, i) => {
    for (const ring of [aussen, innen]) {
      const span = document.createElement('span');
      span.textContent = buchstabe;
      span.style.setProperty('--winkel', `${(i * 360) / 26}deg`);
      ring.appendChild(span);
    }
  });

  let wert = 0;
  const drehe = (d) => {
    wert += d;
    innen.style.transform = `rotate(${(wert * 360) / 26}deg)`;
    $('#scheibe-wert').textContent = ((wert % 26) + 26) % 26;
  };
  $('#scheibe-links').addEventListener('click', () => drehe(-1));
  $('#scheibe-rechts').addEventListener('click', () => drehe(1));

  $('#passwort-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (await pruefe('passwort', normalisieren($('#passwort').value))) {
      zeigeSeite('seite-deckblatt');
    } else {
      melde($('#passwort-meldung'), 'Zugriff verweigert. Falsches Passwort.');
    }
  });
})();

// ============ Tatort ============
(() => {
  const gefunden = new Set();
  const aktualisiere = () => {
    const fertig = gefunden.size === FALL.spuren.length;
    $('#spuren-status').textContent = fertig
      ? 'Alle Spuren gesichert.'
      : `${gefunden.size} von ${FALL.spuren.length} Spuren gesichert.`;
    $('#weiter-flucht').disabled = !fertig;
  };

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
      aktualisiere();
    });
    $('#spuren').appendChild(karte);
  });
  aktualisiere();
})();

// ============ Rätsel 2: Fluchtweg ============
(() => {
  const f = FALL.flucht;
  f.zeugen.forEach((z) => {
    const el = document.createElement('blockquote');
    el.className = 'zeuge';
    el.innerHTML = `<div class="kopf"><span class="v-icon">${z.icon}</span><strong>${z.name}</strong></div><p>„${z.aussage}“</p>`;
    $('#zeugen').appendChild(el);
  });

  const karte = $('#karte');
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      const ort = f.orte.find((o) => o.x === x && o.y === y);
      if (!ort) {
        karte.appendChild(Object.assign(document.createElement('div'), { className: 'feld strasse' }));
        continue;
      }
      const feld = document.createElement('button');
      feld.className = 'feld ort';
      feld.innerHTML = `<span class="ort-icon">${ort.icon}</span><span class="ort-name">${ort.name}</span>`;
      feld.addEventListener('click', async () => {
        if (await pruefe('ziel', `${x},${y}`)) {
          zeigeSeite('seite-fund');
        } else {
          karte.querySelectorAll('.falsch').forEach((el) => el.classList.remove('falsch'));
          feld.classList.add('falsch');
          melde($('#flucht-meldung'), `${ort.name}: ${f.falsch}`);
        }
      });
      karte.appendChild(feld);
    }
  }

  $('#fund-titel').textContent = f.fund.titel;
  $('#fund-text').textContent = f.fund.text;
  $('#fund-icon').textContent = f.fund.icon;
  $('#fund-spur').textContent = f.fund.spur;
})();

// ============ Verdächtige ============
(() => {
  [...FALL.spuren.map((s) => s.text), FALL.flucht.fund.spur].forEach((text) => {
    $('#spuren-notizen').appendChild(Object.assign(document.createElement('li'), { textContent: text }));
  });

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
    festnehmen.addEventListener('click', async () => {
      if (await pruefe('taeter', normalisieren(v.name))) {
        zustand.taeter = v.name;
        zeigeGestaendnis();
        zeigeSeite('seite-zahlenschloss');
      } else {
        melde($('#meldung'), `${v.name} hat ein Alibi. ${v.falsch}`);
      }
    });
    $('#verdaechtige').appendChild(karte);
  });
})();

// ============ Rätsel 3: Zahlenschloss ============
(() => {
  const z = FALL.zahlenschloss;
  z.fragen.forEach((frage) =>
    $('#fragen').appendChild(Object.assign(document.createElement('li'), { textContent: frage }))
  );

  const ziffern = z.fragen.map(() => 0);
  z.fragen.forEach((_, i) => {
    const rad = document.createElement('div');
    rad.className = 'rad';
    rad.innerHTML = `<button aria-label="Ziffer ${i + 1} hoch">▲</button>
      <span class="ziffer">0</span>
      <button aria-label="Ziffer ${i + 1} runter">▼</button>`;
    const [hoch, runter] = rad.querySelectorAll('button');
    const anzeige = rad.querySelector('.ziffer');
    const stelle = (d) => {
      ziffern[i] = (ziffern[i] + d + 10) % 10;
      anzeige.textContent = ziffern[i];
    };
    hoch.addEventListener('click', () => stelle(1));
    runter.addEventListener('click', () => stelle(-1));
    $('#schloss').appendChild(rad);
  });

  $('#schloss-oeffnen').addEventListener('click', async () => {
    const code = ziffern.join('');
    if (await pruefe('code', code)) {
      zustand.code = code;
      await zeigeVersteck();
      zeigeSeite('seite-geloest');
    } else {
      melde($('#schloss-meldung'), z.falsch);
    }
  });
})();

function zeigeGestaendnis() {
  $('#gestaendnis').textContent = FALL.zahlenschloss.gestaendnis.replace('{taeter}', zustand.taeter || 'Der Räuber');
}

async function zeigeVersteck() {
  if (zustand.code) $('#versteck').textContent = await entschluesseleVersteck(zustand.code);
}

// ============ Start & Zurücksetzen ============
$('#zuruecksetzen').addEventListener('click', () => {
  if (confirm('Die Akte zurücksetzen und von vorne beginnen?')) {
    localStorage.removeItem(SPEICHER);
    location.reload();
  }
});

// Auf dem Tatort-Blatt müssen die Spuren nach dem Neuladen erneut gesichert werden.
zeigeGestaendnis();
zeigeVersteck();
zeigeSeite(zustand.seite && document.getElementById(zustand.seite) ? zustand.seite : 'seite-verschluesselt');
