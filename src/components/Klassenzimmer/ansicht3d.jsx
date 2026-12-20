import React from 'react';
import clsx from 'clsx';
import Hotspot, {Marke} from './hotspot';
import {KOMPONENTEN} from './daten';
import styles from './styles.module.css';

/*
 * Isometrische 3D-Ansicht des Klassenzimmers (reines SVG, keine Zusatzbibliothek).
 * Koordinaten in Metern: x = Breite (0 = Fensterwand links), y = Tiefe (0 = Stirnwand vorne), z = Höhe.
 * Blick von hinten rechts oben; Rückwand und Türwand sind weggeschnitten.
 */

const W = 9; // Raumbreite
const D = 8; // Raumtiefe
const H = 2.8; // Wandhöhe
const S = 60; // Pixel pro Meter
const C = Math.cos(Math.PI / 6);
const OX = 470;
const OY = 196;

const P = (x, y, z = 0) => [(x - y) * C * S + OX, (x + y) * 0.5 * S - z * S + OY];
const pts = (...punkte) => punkte.map((p) => P(...p).map((v) => v.toFixed(1)).join(',')).join(' ');

// Quader: sichtbar sind Deckfläche, rechte Seite (x+w) und Vorderseite (y+d)
function Box({x, y, z = 0, w, d, h, art = 'moebel', className}) {
  return (
    <g className={clsx(styles[`b_${art}`], className)}>
      <polygon className={styles.fOben} points={pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} />
      <polygon className={styles.fRechts} points={pts([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} />
      <polygon className={styles.fVorne} points={pts([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} />
    </g>
  );
}

// Fläche an der Stirnwand (y = 0) bzw. an der Fensterwand (x = 0)
const AnStirnwand = ({x1, x2, z1, z2, className}) => (
  <polygon className={className} points={pts([x1, 0.01, z1], [x2, 0.01, z1], [x2, 0.01, z2], [x1, 0.01, z2])} />
);
const AnFensterwand = ({y1, y2, z1, z2, className}) => (
  <polygon className={className} points={pts([0.01, y1, z1], [0.01, y2, z1], [0.01, y2, z2], [0.01, y1, z2])} />
);

// Position der Nummern (Weltkoordinaten)
const MARKEN = {
  display: [5.35, 0, 2.3],
  empfaenger: [6.0, 0.1, 0.45],
  doku: [7.85, 1.6, 1.55],
  ton: [3.6, 0, 2.75],
  anschlussfeld: [7.75, 2.05, 1.05],
  umschalter: [6.5, 2.4, 0.35],
  kabelweg: [5.8, 0.6, 0],
  pult: [8.3, 1.5, 0.95],
  steuerung: [8.75, 0, 1.75],
  ap: [4.9, 4.0, 2.95],
  schueler: [2.4, 7.6, 1.15],
  tafel: [2.3, 0, 2.45],
  fenster: [0, 3.7, 2.8],
};

const komponente = (id) => KOMPONENTEN.find((k) => k.id === id);

export default function Ansicht3D({aktiv, bereich, onWahl}) {
  const zustand = (id) => {
    const k = komponente(id);
    const ausgewaehlt = aktiv || bereich;
    return {
      aktiv: aktiv === id,
      hervor: !aktiv && bereich === k.bereich,
      gedimmt: ausgewaehlt && aktiv !== id && !(bereich && bereich === k.bereich && !aktiv),
    };
  };
  const m = (id) => ({id, pos: P(...MARKEN[id]), onWahl, ...zustand(id)});
  const p = (id) => ({...m(id), ohneMarke: true});

  // Schülertische mit Stühlen, von hinten nach vorne sortiert (Malerreihenfolge)
  const tische = [];
  for (const ty of [3.0, 4.2, 5.4, 6.6]) {
    for (const tx of [1.0, 3.8, 6.6]) {
      tische.push(
        <g key={`${tx}-${ty}`}>
          <Box x={tx} y={ty} w={1.4} d={0.6} h={0.75} />
          <polygon className={styles.tablet} points={pts([tx + 0.2, ty + 0.15, 0.76], [tx + 0.5, ty + 0.15, 0.76], [tx + 0.5, ty + 0.4, 0.76], [tx + 0.2, ty + 0.4, 0.76])} />
          <polygon className={styles.tablet} points={pts([tx + 0.9, ty + 0.15, 0.76], [tx + 1.2, ty + 0.15, 0.76], [tx + 1.2, ty + 0.4, 0.76], [tx + 0.9, ty + 0.4, 0.76])} />
          <Box x={tx + 0.15} y={ty + 0.7} w={0.4} d={0.35} h={0.45} art="stuhl" />
          <Box x={tx + 0.85} y={ty + 0.7} w={0.4} d={0.35} h={0.45} art="stuhl" />
        </g>,
      );
    }
  }

  // Boden-Raster
  const raster = [];
  for (let i = 1; i < W; i++) raster.push(<polyline key={`x${i}`} className={styles.raster3d} points={pts([i, 0, 0], [i, D, 0])} />);
  for (let j = 1; j < D; j++) raster.push(<polyline key={`y${j}`} className={styles.raster3d} points={pts([0, j, 0], [W, j, 0])} />);

  const kabel = pts([7.2, 1.3, 0], [7.2, 0.6, 0], [5.35, 0.6, 0], [5.35, 0.02, 0], [5.35, 0.02, 0.6]);

  return (
    <svg className={clsx(styles.plan, styles.ansicht3d)} viewBox="0 0 980 720" role="group" aria-label="3D-Ansicht eines voll ausgestatteten Klassenzimmers">
      {/* Boden und Wände */}
      <polygon className={styles.boden3d} points={pts([0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0])} />
      {raster}
      <Box x={-0.18} y={-0.18} w={W + 0.18} d={0.18} h={H} art="wand" />
      <Box x={-0.18} y={0} w={0.18} d={D} h={H} art="wand" />

      {/* Fenster */}
      <Hotspot {...p('fenster')}>
        {[[1.2, 2.6], [3.0, 4.4], [4.8, 6.2]].map(([y1, y2]) => (
          <g key={y1}>
            <AnFensterwand y1={y1} y2={y2} z1={0.9} z2={2.5} className={styles.fenster} />
            <polyline className={styles.sprosse} points={pts([0.02, (y1 + y2) / 2, 0.9], [0.02, (y1 + y2) / 2, 2.5])} />
          </g>
        ))}
      </Hotspot>

      {/* Tafel */}
      <Hotspot {...p('tafel')}>
        <AnStirnwand x1={1.0} x2={3.6} z1={0.9} z2={2.1} className={styles.tafel} />
      </Hotspot>

      {/* Großbildschirm mit Seitentafeln */}
      <Hotspot {...p('display')}>
        <AnStirnwand x1={3.9} x2={4.4} z1={0.85} z2={1.92} className={styles.seitentafel} />
        <AnStirnwand x1={6.3} x2={6.8} z1={0.85} z2={1.92} className={styles.seitentafel} />
        <Box x={4.4} y={0} z={0.85} w={1.9} d={0.08} h={1.07} art="bildschirm" />
      </Hotspot>

      {/* Lautsprecher */}
      <Hotspot {...p('ton')}>
        <Box x={3.95} y={0} z={2.2} w={0.35} d={0.2} h={0.42} art="technik" />
        <Box x={6.4} y={0} z={2.2} w={0.35} d={0.2} h={0.42} art="technik" />
      </Hotspot>

      {/* Bedienfeld */}
      <Hotspot {...p('steuerung')}>
        <Box x={8.2} y={0} z={1.1} w={0.25} d={0.04} h={0.35} art="technik" />
      </Hotspot>

      {/* Kabelweg im Boden und in der Wand */}
      <Hotspot {...p('kabelweg')}>
        <polyline className={styles.kabel} points={kabel} />
        <polyline className={styles.kabelKlick} points={kabel} />
      </Hotspot>

      {/* Empfänger unter dem Bildschirm */}
      <Hotspot {...p('empfaenger')}>
        <Box x={5.15} y={0} z={0.6} w={0.4} d={0.08} h={0.15} art="technik" />
      </Hotspot>

      {/* Ladeschrank an der Fensterwand hinten */}
      <Hotspot {...p('schueler')}>
        <Box x={0.05} y={6.6} w={0.6} d={1.2} h={1.0} art="schrank" />
        {tische}
      </Hotspot>

      {/* Pult mit Laptop */}
      <Hotspot {...p('pult')}>
        <Box x={6.4} y={1.3} w={1.6} d={0.8} h={0.78} />
        <Box x={6.6} y={1.5} z={0.78} w={0.45} d={0.3} h={0.02} art="geraet" />
        <polygon className={styles.laptop} points={pts([6.6, 1.5, 0.8], [7.05, 1.5, 0.8], [7.05, 1.47, 1.1], [6.6, 1.47, 1.1])} />
      </Hotspot>

      {/* Dokumentenkamera */}
      <Hotspot {...p('doku')}>
        <Box x={7.5} y={1.45} z={0.78} w={0.2} d={0.25} h={0.03} art="technik" />
        <polyline className={styles.arm} points={pts([7.6, 1.5, 0.81], [7.6, 1.5, 1.28], [7.6, 1.72, 1.3])} />
        <Box x={7.52} y={1.66} z={1.22} w={0.16} d={0.14} h={0.07} art="technik" />
      </Hotspot>

      {/* Anschlussfeld */}
      <Hotspot {...p('anschlussfeld')}>
        <Box x={7.1} y={1.86} z={0.78} w={0.45} d={0.16} h={0.04} art="technik" />
      </Hotspot>

      {/* Umschalter unter dem Pult */}
      <Hotspot {...p('umschalter')}>
        <Box x={6.9} y={2.12} z={0.25} w={0.4} d={0.18} h={0.1} art="technik" className={styles.halbtransparent} />
      </Hotspot>

      {/* Access Point an der Decke */}
      <Hotspot {...p('ap')}>
        <polyline className={styles.lot} points={pts([4.5, 4.0, 0], [4.5, 4.0, 2.8])} />
        <ellipse className={styles.welle} cx={P(4.5, 4, 0)[0]} cy={P(4.5, 4, 0)[1]} rx={2.4 * S * C} ry={2.4 * S * 0.5} />
        <ellipse className={styles.apScheibe} cx={P(4.5, 4, 2.8)[0]} cy={P(4.5, 4, 2.8)[1]} rx={0.22 * S * C * 1.4} ry={0.22 * S * 0.5 * 1.4} />
      </Hotspot>

      {/* Nummern zuletzt, damit sie über allem liegen */}
      {Object.keys(MARKEN).map((id) => (
        <Marke key={id} {...m(id)} />
      ))}
    </svg>
  );
}
