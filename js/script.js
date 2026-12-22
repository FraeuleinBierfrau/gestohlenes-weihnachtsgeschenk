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
    taeter: '549f84adb0e723625b7c9ed41ccf6c2e32f6f2e341f7cd4d6071b7e22a83fb02',
    code: '67cb3829abdb931f89f29f965a6f2244fd2bf704ad2c44fb540c460ebd5a957e',
  },
  versteckVerschluesselt: '47Aqyk87Oaa1wRik.Iek6buQ0trKpjAyz4LkhmHYrHMTHTlKD39ROODmeXzkaWiRJdxG6qCpkkb1DuUiL/Yf6',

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
    { titel: 'Fußabdruck', icon: '👣', text: 'Im Schnee vor dem Fenster: ein Schuhabdruck, Größe 40.' },
    { titel: 'Ohrenzeugen', icon: '🎵', text: 'Die Nachbarn sind kurz vor sechs aufgewacht: Jemand hat beim Einbruch leise vor sich hin gesungen.' },
    { titel: 'Keksteller', icon: '🍪', text: 'Auf dem Keksteller liegen noch alle Plätzchen. Kein einziges fehlt.' },
  ],

  // ---------- Rätsel 2: Fluchtweg ----------
  flucht: {
    zeugen: [
      {
        name: 'Ein Nachbar',
        icon: '🧑',
        aussage: 'Ich habe gerade die Mülltonnen rausgestellt. Da rannte jemand von einer Laterne aus nach Norden, immer geradeaus, bis die Straße zu Ende war. Dort ist die Gestalt in etwas hineingeschlüpft. Mehr konnte ich im Dunkeln nicht erkennen.',
      },
      {
        name: 'Ein Spürhund der Polizei',
        icon: '🐕‍🦺',
        aussage: 'Wuff! Wuff! Ich hab die Fährte! Sie ging von der Haustür schnurstracks Richtung Norden. Ich bin ihr mit der Nase am Boden gefolgt, bis es nur noch nach Tannennadeln roch. Da hat der viele Schnee die Spur verwischt. Wuff.',
      },
      {
        name: 'Eine Spaziergängerin',
        icon: '🚶‍♀️',
        aussage: 'Ich war schon früh unterwegs, um frische Luft zu schnappen. An einem Baum kam mir plötzlich eine Gestalt entgegen und huschte nach Osten davon. An der nächsten Laterne blieb sie kurz stehen. Dann war meine Brille beschlagen, und ich habe nichts mehr gesehen.',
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
      text: 'Die Tür knarrt. Überall liegen Fetzen von Geschenkpapier, aber die Geschenke sind schon weg. Jemand hat sie weggebracht. Doch im Geschenkpapier hat sich etwas verfangen …',
      icon: '🔍',
      spur: 'Ein langes, rotblondes Haar.',
    },
    hilfe: [
      'Beginnen Sie beim Spürhund: Er ist der Fährte von der Haustür an gefolgt.',
      'Wo die Spur des Hundes endet, beginnt die Aussage der Spaziergängerin. Und wo ihre Aussage endet, beginnt die des Nachbarn.',
      'Starte bei unserem Haus und folge zuerst dem Spürhund, dann der Spaziergängerin, dann dem Nachbarn. Zähle auf der Karte Feld für Feld mit.',
    ],
  },

  // ---------- Verdächtige ----------
  verdaechtige: [
    {
      name: 'Jutta',
      icon: '<svg class="figur" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 34C8 12 20 4 32 4s24 8 24 30v22H8z" fill="#7b4a26"/><ellipse cx="32" cy="34" rx="18" ry="21" fill="#f1c27d"/><path d="M14 30C14 16 22 9 32 9s18 7 18 21c-6-1-14-6-18-13-4 7-12 12-18 13z" fill="#7b4a26"/><circle cx="25" cy="34" r="2.6" fill="#2b2118"/><circle cx="39" cy="34" r="2.6" fill="#2b2118"/><circle cx="21" cy="42" r="3" fill="#e8967a" opacity=".5"/><circle cx="43" cy="42" r="3" fill="#e8967a" opacity=".5"/><path d="M26 45q6 5 12 0" stroke="#a0522d" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
      beschreibung: 'Die Frau des Ermittlers, Mitte 60. Apothekerin mit dunkelbraunen Haaren, Schuhgröße 40. Geht früh ins Bett, liest gern, spielt Klavier, singt dazu und liebt Donald Duck über alles.',
      falsch: 'Schauen Sie sich noch einmal an, was im Schuppen gefunden wurde!',
    },
    {
      name: 'Markus',
      icon: '<svg class="figur" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="12" cy="32" rx="5" ry="7" fill="#f1c27d"/><ellipse cx="52" cy="32" rx="5" ry="7" fill="#f1c27d"/><ellipse cx="32" cy="30" rx="20" ry="23" fill="#f1c27d"/><ellipse cx="25" cy="14" rx="7" ry="3" fill="#fff" opacity=".45"/><path d="M12 30c0 18 9 30 20 30s20-12 20-30c-4 6-8 8-12 8-3-3-13-3-16 0-4 0-8-2-12-8z" fill="#6b4226"/><path d="M25 44q7 4 14 0" stroke="#3d2614" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="24" cy="28" r="2.6" fill="#2b2118"/><circle cx="40" cy="28" r="2.6" fill="#2b2118"/><path d="M19 22q5-3 10 0M35 22q5-3 10 0" stroke="#6b4226" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
      beschreibung: 'Der Schwiegersohn des Ermittlers, Mitte 30. Programmierer mit Glatze und braunem Bart, Schuhgröße 46. Geht spät ins Bett, spielt Video- und Kartenspiele und liebt Filme und Fantasy.',
      falsch: 'Schauen Sie sich den Fußabdruck noch einmal an!',
    },
    {
      name: 'Oscar',
      icon: '🐕',
      beschreibung: 'Der Hund der Familie, ein 11-jähriger Schäferhund. Sehr lieb und klug, schläft viel und gern und ist unglaublich verfressen.',
      falsch: 'Wäre Oscar jemals an einem vollen Keksteller vorbeigegangen?',
    },
    {
      name: 'Corinna',
      icon: '<svg class="figur" viewBox="0 0 64 64" aria-hidden="true"><path d="M6 36C6 12 18 3 32 3s26 9 26 33v26H6z" fill="#e0995e"/><ellipse cx="32" cy="32" rx="17" ry="20" fill="#f6d1b0"/><path d="M14 28C15 14 23 8 32 8s17 6 18 20c-8-2-14-7-18-13-3 6-10 11-18 13z" fill="#e0995e"/><circle cx="25" cy="32" r="2.6" fill="#2b2118"/><circle cx="39" cy="32" r="2.6" fill="#2b2118"/><circle cx="21" cy="40" r="3" fill="#e8967a" opacity=".5"/><circle cx="43" cy="40" r="3" fill="#e8967a" opacity=".5"/><path d="M26 43q6 5 12 0" stroke="#a0522d" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
      beschreibung: 'Die Tochter des Ermittlers. Programmiererin mit langen, rotblonden Haaren, Schuhgröße 40. Geht früh ins Bett, hört am liebsten Hörbücher, singt gern und steht gern auf der Theaterbühne. Oscar ist ihr Hund.',
      falsch: '',
    },
  ],

  // ---------- Rätsel 3: Zahlenschloss ----------
  zahlenschloss: {
    gestaendnis: '{taeter} gibt alles zu! Aber die Geschenke hat sie in eine Kiste mit Zahlenschloss gesperrt. Den Code will sie nicht verraten. Sie kichert nur: „Den kennt der Ermittler doch selbst!“ Die Antworten auf diese Fragen ergeben hintereinander den Code:',
    gruppen: [4, 3], // Ziffernräder je Frage
    fragen: [
      '„Durch die Straßen auf und nieder, leuchten die Laternen wieder …“ (4 Ziffern)',
      'Welches Nummernschild hat Donald Duck? (3 Ziffern)',
    ],
    falsch: 'Das Schloss klemmt. Mindestens eine Ziffer stimmt nicht.',
    hilfe: [
      'Das ist ein Sankt-Martins-Lied. Wie geht die nächste Zeile weiter? Sie nennt vier Farben.',
      'Rote, Gelbe, Grüne, Blaue … Zähle auf dem Beweisfoto aus der Akte die Kugeln jeder Farbe, in genau dieser Reihenfolge. Auch 0 ist eine Ziffer!',
      'Die ersten vier Ziffern sind 6, 4, 0 und 3. Die letzten drei stehen auf Donalds rotem Auto.',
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

  const ziffern = Array(z.gruppen.reduce((a, b) => a + b, 0)).fill(0);
  const gruppenStart = z.gruppen.slice(0, -1).map((_, g) => z.gruppen.slice(0, g + 1).reduce((a, b) => a + b, 0));
  ziffern.forEach((_, i) => {
    if (gruppenStart.includes(i)) $('#schloss').appendChild(Object.assign(document.createElement('span'), { className: 'trenner' }));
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
