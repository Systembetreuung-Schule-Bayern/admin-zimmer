import React from 'react';
import Hotspot from './hotspot';
import {KOMPONENTEN} from './daten';
import styles from './styles.module.css';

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

export default function Grundriss({aktiv, bereich, onWahl}) {
  const zustand = (id) => {
    const k = komponente(id);
    const ausgewaehlt = aktiv || bereich;
    return {
      aktiv: aktiv === id,
      hervor: !aktiv && bereich === k.bereich,
      gedimmt: ausgewaehlt && aktiv !== id && !(bereich && bereich === k.bereich && !aktiv),
    };
  };
  const p = (id) => ({id, pos: MARKEN[id], onWahl, ...zustand(id)});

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
