import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import {Monitor, Volume2, Cable, Laptop, Wifi, Sun, ArrowRight, X} from 'lucide-react';
import {BEREICHE, KOMPONENTEN} from './daten';
import styles from './styles.module.css';

const ICONS = {bild: Monitor, ton: Volume2, anschluss: Cable, arbeitsplatz: Laptop, netz: Wifi, raum: Sun};

const bereichVon = (id) => BEREICHE.find((b) => b.id === id);
const komponente = (id) => KOMPONENTEN.find((k) => k.id === id);

// Position der Nummern im Plan
const MARKEN = {
  display: [540, 96],
  empfaenger: [690, 88],
  doku: [905, 140],
  ton: [418, 92],
  anschlussfeld: [905, 228],
  umschalter: [744, 262],
  kabelweg: [700, 124],
  pult: [728, 160],
  steuerung: [928, 160],
  ap: [380, 455],
  schueler: [300, 640],
  tafel: [260, 96],
  fenster: [80, 200],
};

function Hotspot({id, aktiv, hervor, gedimmt, onWahl, children}) {
  const k = komponente(id);
  const [x, y] = MARKEN[id];
  const tasten = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onWahl(id);
    }
  };
  return (
    <g
      className={clsx(styles.hotspot, aktiv && styles.aktiv, hervor && styles.hervor, gedimmt && styles.gedimmt)}
      role="button"
      tabIndex={0}
      aria-label={`${k.nr}: ${k.titel}`}
      aria-pressed={aktiv}
      onClick={() => onWahl(id)}
      onKeyDown={tasten}>
      <title>{k.titel}</title>
      {children}
      <g className={styles.marke}>
        <circle cx={x} cy={y} r="16" />
        <text x={x} y={y + 5.5} textAnchor="middle">
          {k.nr}
        </text>
      </g>
    </g>
  );
}

function Plan({aktiv, bereich, onWahl}) {
  const zustand = (id) => {
    const k = komponente(id);
    const ausgewaehlt = aktiv || bereich;
    return {
      aktiv: aktiv === id,
      hervor: !aktiv && bereich === k.bereich,
      gedimmt: ausgewaehlt && aktiv !== id && !(bereich && bereich === k.bereich && !aktiv),
    };
  };
  const p = (id) => ({id, onWahl, ...zustand(id)});

  const tische = [];
  for (const x of [110, 395, 680]) {
    for (const y of [300, 390, 480, 570]) {
      tische.push(
        <g key={`${x}-${y}`}>
          <rect className={styles.moebel} x={x} y={y} width="170" height="46" rx="4" />
          <rect className={styles.geraet} x={x + 28} y={y + 10} width="34" height="24" rx="3" />
          <rect className={styles.geraet} x={x + 108} y={y + 10} width="34" height="24" rx="3" />
        </g>,
      );
    }
  }

  return (
    <svg className={styles.plan} viewBox="0 0 1000 720" role="group" aria-label="Grundriss eines voll ausgestatteten Klassenzimmers">
      {/* Raum */}
      <rect className={styles.boden} x="40" y="40" width="920" height="650" />
      <rect className={styles.wand} x="40" y="40" width="920" height="650" />
      {/* Tür */}
      <rect className={styles.boden} x="952" y="560" width="16" height="80" />
      <path className={styles.tuer} d="M960 560 A80 80 0 0 0 880 640 L960 640" />
      <text className={styles.raumtext} x="905" y="672" textAnchor="middle">Tür</text>
      <text className={styles.raumtext} x="500" y="712" textAnchor="middle">Rückwand</text>
      <text className={styles.raumtext} x="500" y="28" textAnchor="middle">Stirnwand (vorne)</text>

      {/* Fenster */}
      <Hotspot {...p('fenster')}>
        {[150, 300, 450].map((y) => (
          <rect key={y} className={styles.fenster} x="33" y={y} width="14" height="110" />
        ))}
        <rect className={styles.klickflaeche} x="20" y="140" width="60" height="430" />
      </Hotspot>

      {/* Tafel */}
      <Hotspot {...p('tafel')}>
        <rect className={styles.tafel} x="140" y="47" width="240" height="16" rx="2" />
        <text className={styles.beschriftung} x="260" y="78" textAnchor="middle">Tafel</text>
        <rect className={styles.klickflaeche} x="135" y="42" width="250" height="40" />
      </Hotspot>

      {/* Kabelweg (vor Großbildschirm zeichnen, damit dieser oben liegt) */}
      <Hotspot {...p('kabelweg')}>
        <path className={styles.kabel} d="M800 150 L800 124 L585 124 L585 70" />
        <path className={styles.kabelKlick} d="M800 150 L800 124 L585 124 L585 70" />
      </Hotspot>

      {/* Großbildschirm mit Seitentafeln */}
      <Hotspot {...p('display')}>
        <rect className={styles.seitentafel} x="440" y="47" width="28" height="12" rx="2" />
        <rect className={styles.seitentafel} x="702" y="47" width="28" height="12" rx="2" />
        <rect className={styles.technik} x="470" y="46" width="230" height="20" rx="3" />
        <text className={styles.beschriftungHell} x="585" y="60" textAnchor="middle">Großbildschirm</text>
      </Hotspot>

      {/* Lautsprecher */}
      <Hotspot {...p('ton')}>
        <rect className={styles.technik} x="404" y="47" width="28" height="16" rx="3" />
        <rect className={styles.technik} x="738" y="47" width="28" height="16" rx="3" />
        <circle className={styles.punkt} cx="418" cy="55" r="4" />
        <circle className={styles.punkt} cx="752" cy="55" r="4" />
      </Hotspot>

      {/* Empfänger Bildschirmübertragung */}
      <Hotspot {...p('empfaenger')}>
        <rect className={styles.technik} x="640" y="72" width="34" height="14" rx="3" />
        <path className={styles.funk} d="M650 98 q7 -6 14 0 M646 104 q11 -10 22 0" />
      </Hotspot>

      {/* Pult mit Lehrergerät */}
      <Hotspot {...p('pult')}>
        <rect className={styles.pult} x="740" y="150" width="170" height="82" rx="6" />
        <rect className={styles.geraet} x="758" y="170" width="58" height="38" rx="3" />
        <rect className={styles.geraet} x="752" y="208" width="70" height="6" rx="2" />
      </Hotspot>

      {/* Dokumentenkamera */}
      <Hotspot {...p('doku')}>
        <path className={styles.arm} d="M872 196 L872 172 L852 166" />
        <circle className={styles.technik} cx="872" cy="196" r="9" />
        <rect className={styles.technik} x="840" y="158" width="20" height="14" rx="3" />
      </Hotspot>

      {/* Anschlussfeld */}
      <Hotspot {...p('anschlussfeld')}>
        <rect className={styles.technik} x="838" y="214" width="56" height="12" rx="2" />
        <circle className={styles.punkt} cx="848" cy="220" r="2.5" />
        <circle className={styles.punkt} cx="860" cy="220" r="2.5" />
        <circle className={styles.punkt} cx="872" cy="220" r="2.5" />
        <circle className={styles.punkt} cx="884" cy="220" r="2.5" />
      </Hotspot>

      {/* Umschalter unter dem Pult */}
      <Hotspot {...p('umschalter')}>
        <rect className={styles.unterPult} x="762" y="236" width="72" height="16" rx="3" />
        <text className={styles.klein} x="798" y="248" textAnchor="middle">unter Pult</text>
      </Hotspot>

      {/* Bedienfeld an der Wand */}
      <Hotspot {...p('steuerung')}>
        <rect className={styles.technik} x="944" y="176" width="12" height="44" rx="2" />
      </Hotspot>

      {/* Schülertische und Ladeschrank */}
      <Hotspot {...p('schueler')}>
        {tische}
        <rect className={styles.moebel} x="120" y="652" width="150" height="30" rx="3" />
        <text className={styles.beschriftung} x="195" y="672" textAnchor="middle">Ladeschrank</text>
      </Hotspot>

      {/* Access Point an der Decke */}
      <Hotspot {...p('ap')}>
        <circle className={styles.welle} cx="345" cy="430" r="110" />
        <circle className={styles.welle} cx="345" cy="430" r="60" />
        <circle className={styles.technik} cx="345" cy="430" r="14" />
        <circle className={styles.punkt} cx="345" cy="430" r="4" />
      </Hotspot>
    </svg>
  );
}

function LinkListe({links}) {
  return (
    <ul className={styles.links}>
      {links.map((l) => (
        <li key={l.ziel}>
          <Link to={l.ziel}>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Kachel({aktiv, bereich, setAktiv, setBereich}) {
  const ref = useRef(null);
  // Auf schmalen Bildschirmen steht die Kachel unter dem Plan: nach einem Klick dorthin scrollen
  useEffect(() => {
    if ((aktiv || bereich) && ref.current && window.innerWidth < 1200) {
      ref.current.scrollIntoView({behavior: 'smooth', block: 'nearest'});
    }
  }, [aktiv, bereich]);
  const zurueck = () => {
    setAktiv(null);
    setBereich(null);
  };

  if (aktiv) {
    const k = komponente(aktiv);
    const b = bereichVon(k.bereich);
    const Icon = ICONS[b.id];
    const geschwister = KOMPONENTEN.filter((x) => x.bereich === b.id && x.id !== k.id);
    return (
      <div className={styles.kachel} aria-live="polite" ref={ref}>
        <div className={styles.kopf}>
          <button type="button" className={styles.bereichKnopf} onClick={() => { setAktiv(null); setBereich(b.id); }}>
            <Icon size={16} strokeWidth={2} aria-hidden="true" />
            {b.titel}
          </button>
          <button type="button" className={styles.schliessen} onClick={zurueck} aria-label="Auswahl schließen">
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        <h3 className={styles.kachelTitel}>
          <span className={styles.nr}>{k.nr}</span>
          {k.titel}
        </h3>
        <p>{k.kurz}</p>
        <dl className={styles.fakten}>
          <dt>Votum 2026</dt>
          <dd>{k.votum}</dd>
          <dt>Empfehlung</dt>
          <dd>{k.empfehlung}</dd>
          <dt>Produkthinweise</dt>
          <dd>{k.produkte}</dd>
        </dl>
        <p className={styles.weiterTitel}>Weiterlesen</p>
        <LinkListe links={k.links} />
        {geschwister.length > 0 && (
          <>
            <p className={styles.weiterTitel}>Ebenfalls im Bereich {b.titel}</p>
            <div className={styles.chips}>
              {geschwister.map((g) => (
                <button key={g.id} type="button" className={styles.chip} onClick={() => setAktiv(g.id)}>
                  <span className={styles.nrKlein}>{g.nr}</span>
                  {g.titel}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  if (bereich) {
    const b = bereichVon(bereich);
    const Icon = ICONS[b.id];
    const teile = KOMPONENTEN.filter((x) => x.bereich === b.id);
    return (
      <div className={styles.kachel} aria-live="polite" ref={ref}>
        <div className={styles.kopf}>
          <span className={styles.bereichName}>
            <Icon size={16} strokeWidth={2} aria-hidden="true" />
            Bereich
          </span>
          <button type="button" className={styles.schliessen} onClick={zurueck} aria-label="Auswahl schließen">
            <X size={16} strokeWidth={2} />
          </button>
        </div>
        <h3 className={styles.kachelTitel}>{b.titel}</h3>
        <p>{b.text}</p>
        <p className={styles.weiterTitel}>Komponenten</p>
        <div className={styles.chips}>
          {teile.map((g) => (
            <button key={g.id} type="button" className={styles.chip} onClick={() => setAktiv(g.id)}>
              <span className={styles.nrKlein}>{g.nr}</span>
              {g.titel}
            </button>
          ))}
        </div>
        <p className={styles.weiterTitel}>Weiterlesen</p>
        <LinkListe links={[b.link]} />
      </div>
    );
  }

  return (
    <div className={styles.kachel} ref={ref}>
      <h3 className={styles.kachelTitel}>So funktioniert der Plan</h3>
      <p>
        Der Grundriss zeigt ein voll ausgestattetes Klassenzimmer von oben. Ein Klick auf eine Nummer oder ein Gerät
        öffnet hier eine Kachel mit dem Bereich, den wichtigsten Punkten aus dem Votum, einer Empfehlung und
        Produkthinweisen.
      </p>
      <p className={styles.weiterTitel}>Oder direkt einen Bereich wählen</p>
      <div className={styles.chips}>
        {BEREICHE.map((b) => {
          const Icon = ICONS[b.id];
          return (
            <button key={b.id} type="button" className={styles.chip} onClick={() => setBereich(b.id)}>
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {b.titel}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Klassenzimmer() {
  const [aktiv, setAktivRoh] = useState(null);
  const [bereich, setBereich] = useState(null);
  const setAktiv = (id) => {
    setAktivRoh(id);
    if (id) setBereich(komponente(id).bereich);
  };
  const wahl = (id) => (aktiv === id ? setAktiv(null) : setAktiv(id));

  return (
    <div className={styles.modell}>
      <div className={styles.filter} role="toolbar" aria-label="Bereiche">
        {BEREICHE.map((b) => {
          const Icon = ICONS[b.id];
          const an = bereich === b.id;
          return (
            <button
              key={b.id}
              type="button"
              className={clsx(styles.filterKnopf, an && styles.filterAn)}
              aria-pressed={an}
              onClick={() => {
                setAktivRoh(null);
                setBereich(an ? null : b.id);
              }}>
              <Icon size={15} strokeWidth={2} aria-hidden="true" />
              {b.titel}
            </button>
          );
        })}
      </div>
      <div className={styles.raster}>
        <div className={styles.planRahmen}>
          <Plan aktiv={aktiv} bereich={bereich} onWahl={wahl} />
          <p className={styles.hinweis}>Schematische Darstellung, nicht maßstäblich. Ansicht von oben.</p>
        </div>
        <Kachel aktiv={aktiv} bereich={bereich} setAktiv={setAktiv} setBereich={setBereich} />
      </div>
    </div>
  );
}
