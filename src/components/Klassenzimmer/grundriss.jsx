import React from 'react';
import Hotspot from './hotspot';
import {KOMPONENTEN} from './daten';
import styles from './styles.module.css';

const komponente = (id) => KOMPONENTEN.find((k) => k.id === id);

// Position der Nummern im Plan
const MARKEN = {
  display: [540, 98],
  empfaenger: [668, 100],
  doku: [926, 136],
  ton: [394, 92],
  anschlussfeld: [801, 132],
  umschalter: [906, 226],
  kabelweg: [936, 92],
  pult: [768, 180],
  steuerung: [864, 74],
  ap: [380, 455],
  schueler: [300, 640],
  tafel: [225, 96],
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
        <rect className={styles.tafel} x="105" y="47" width="240" height="16" rx="2" />
        <text className={styles.beschriftung} x="225" y="78" textAnchor="middle">Tafel</text>
        <rect className={styles.klickflaeche} x="100" y="42" width="250" height="40" />
      </Hotspot>

      {/* Kabelweg: Pult -> Seitenwand -> Kabelkanal an der Wand -> Großbildschirm (vor dem Bildschirm zeichnen) */}
      <Hotspot {...p('kabelweg')}>
        <path className={styles.kabel} d="M946 178 L954 178 L954 46 L585 46 L585 62" />
        <path className={styles.kabelKlick} d="M946 178 L954 178 L954 46 L585 46 L585 62" />
      </Hotspot>

      {/* Großbildschirm an Pylonen (höhenverstellbar) mit aufgeklappten Seitenflügeln */}
      <Hotspot {...p('display')}>
        <path className={styles.whiteboard} d="M478 52 L425 66 L423 61 L476 47 Z" />
        <path className={styles.whiteboard} d="M688 52 L741 66 L743 61 L690 47 Z" />
        <rect className={styles.technik} x="478" y="46" width="210" height="20" rx="3" />
        <text className={styles.beschriftungHell} x="583" y="60" textAnchor="middle">Großbildschirm</text>
      </Hotspot>

      {/* Lautsprecher */}
      <Hotspot {...p('ton')}>
        <rect className={styles.technik} x="372" y="47" width="36" height="16" rx="3" />
        <rect className={styles.technik} x="759" y="47" width="36" height="16" rx="3" />
        <circle className={styles.punkt} cx="390" cy="55" r="4" />
        <circle className={styles.punkt} cx="777" cy="55" r="4" />
      </Hotspot>

      {/* Empfänger Bildschirmübertragung */}
      <Hotspot {...p('empfaenger')}>
        <rect className={styles.technik} x="612" y="72" width="40" height="14" rx="3" />
        <path className={styles.funk} d="M625 98 q7 -6 14 0 M621 104 q11 -10 22 0" />
      </Hotspot>

      {/* Pult an der Seitenwand, Lehrkraft sitzt zur Stirnwand hin und blickt in die Klasse */}
      <Hotspot {...p('pult')}>
        <rect className={styles.moebel} x="847" y="100" width="38" height="6" rx="2" />
        <rect className={styles.moebel} x="847" y="108" width="38" height="30" rx="4" />
        <rect className={styles.pult} x="786" y="146" width="160" height="64" rx="6" />
        <rect className={styles.geraet} x="822" y="154" width="46" height="22" rx="3" />
        <rect className={styles.geraet} x="818" y="177" width="54" height="6" rx="2" />
      </Hotspot>

      {/* Dokumentenkamera */}
      <Hotspot {...p('doku')}>
        <path className={styles.arm} d="M908 188 L908 168 L901 160" />
        <circle className={styles.technik} cx="908" cy="188" r="9" />
        <rect className={styles.technik} x="891" y="152" width="20" height="14" rx="3" />
      </Hotspot>

      {/* Anschlussfeld */}
      <Hotspot {...p('anschlussfeld')}>
        <rect className={styles.technik} x="793" y="156" width="14" height="46" rx="2" />
        <circle className={styles.punkt} cx="800" cy="164" r="2.5" />
        <circle className={styles.punkt} cx="800" cy="174" r="2.5" />
        <circle className={styles.punkt} cx="800" cy="184" r="2.5" />
        <circle className={styles.punkt} cx="800" cy="194" r="2.5" />
      </Hotspot>

      {/* Umschalter unter dem Pult */}
      <Hotspot {...p('umschalter')}>
        <rect className={styles.unterPult} x="826" y="214" width="72" height="16" rx="3" />
        <text className={styles.klein} x="862" y="226" textAnchor="middle">unter Pult</text>
      </Hotspot>

      {/* Bedienfeld an der Stirnwand */}
      <Hotspot {...p('steuerung')}>
        <rect className={styles.technik} x="900" y="48" width="28" height="10" rx="2" />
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
