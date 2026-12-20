import React, {useRef, useState} from 'react';
import clsx from 'clsx';
import {ZoomIn, ZoomOut, RotateCcw, RotateCw, Maximize} from 'lucide-react';
import {Marke} from './hotspot';
import {KOMPONENTEN} from './daten';
import styles from './styles.module.css';

/*
 * Isometrische 3D-Ansicht des Klassenzimmers (reines SVG, keine Zusatzbibliothek).
 * Weltkoordinaten in Metern: x = Breite (0 = Fensterwand), y = Tiefe (0 = Stirnwand vorne), z = Höhe.
 * Die Ansicht lässt sich in 90-Grad-Schritten drehen, zoomen und verschieben.
 * Die beiden Wände auf der Betrachterseite werden nur als niedrige Kante gezeichnet.
 */

const W = 9; // Raumbreite
const D = 8; // Raumtiefe
const H = 2.8; // Wandhöhe
const S = 60; // Pixel pro Meter
const C = Math.cos(Math.PI / 6);
const OY = 196;
const BREITE = 980;
const HOEHE = 720;

const BLICK = ['von hinten rechts', 'von hinten links', 'von vorne links', 'von vorne rechts'];
// Welche Wände bei welcher Drehung voll sichtbar sind
const VOLLE_WAENDE = [
  ['vorne', 'links'],
  ['vorne', 'rechts'],
  ['rechts', 'hinten'],
  ['hinten', 'links'],
];

// Drehung: Weltkoordinaten -> Ansichtskoordinaten (u, v); die Kamera schaut immer aus Richtung +u/+v
function dreh(r, x, y) {
  switch (r) {
    case 1:
      return [y, W - x];
    case 2:
      return [W - x, D - y];
    case 3:
      return [D - y, x];
    default:
      return [x, y];
  }
}

// Umkehrung: Ansichtskoordinaten -> Weltkoordinaten
function welt(r, u, v) {
  switch (r) {
    case 1:
      return [W - v, u];
    case 2:
      return [W - u, D - v];
    case 3:
      return [v, D - u];
    default:
      return [u, v];
  }
}

function projektion(r) {
  const U = r % 2 === 0 ? W : D;
  const V = r % 2 === 0 ? D : W;
  const OX = BREITE / 2 - ((U - V) / 2) * C * S;
  const P = (x, y, z = 0) => {
    const [u, v] = dreh(r, x, y);
    return [(u - v) * C * S + OX, (u + v) * 0.5 * S - z * S + OY];
  };
  const pts = (...punkte) => punkte.map((p) => P(...p).map((n) => n.toFixed(1)).join(',')).join(' ');
  const tiefe = (x, y) => {
    const [u, v] = dreh(r, x, y);
    return u + v;
  };
  return {P, pts, tiefe};
}

// Quader in Weltkoordinaten; gezeichnet werden die drei zur Kamera zeigenden Flächen
function box(r, pts, {x, y, z = 0, w, d, h}, art, extra) {
  const [u1, v1] = dreh(r, x, y);
  const [u2, v2] = dreh(r, x + w, y + d);
  const u0 = Math.min(u1, u2);
  const v0 = Math.min(v1, v2);
  const uw = Math.abs(u2 - u1);
  const vd = Math.abs(v2 - v1);
  const q = (u, v, zz) => [...welt(r, u, v), zz];
  return (
    <g className={clsx(styles[`b_${art}`], extra)}>
      <polygon className={styles.fOben} points={pts(q(u0, v0, z + h), q(u0 + uw, v0, z + h), q(u0 + uw, v0 + vd, z + h), q(u0, v0 + vd, z + h))} />
      <polygon className={styles.fRechts} points={pts(q(u0 + uw, v0, z), q(u0 + uw, v0 + vd, z), q(u0 + uw, v0 + vd, z + h), q(u0 + uw, v0, z + h))} />
      <polygon className={styles.fVorne} points={pts(q(u0, v0 + vd, z), q(u0 + uw, v0 + vd, z), q(u0 + uw, v0 + vd, z + h), q(u0, v0 + vd, z + h))} />
    </g>
  );
}

// Fläche auf einer Wand: a = Position entlang der Wand
function wandPunkte(wand, a1, a2, z1, z2) {
  const p = (a, z) => {
    switch (wand) {
      case 'links':
        return [0.01, a, z];
      case 'rechts':
        return [W - 0.01, a, z];
      case 'hinten':
        return [a, D - 0.01, z];
      default:
        return [a, 0.01, z];
    }
  };
  return [p(a1, z1), p(a2, z1), p(a2, z2), p(a1, z2)];
}

// Position der Nummern (Weltkoordinaten)
export const MARKEN = {
  display: [5.33, 0, 2.45],
  empfaenger: [5.8, 0.1, 0.45],
  doku: [8.5, 1.5, 1.6],
  ton: [3.42, 0, 2.75],
  anschlussfeld: [7.46, 1.72, 1.0],
  umschalter: [8.1, 2.35, 0.35],
  kabelweg: [8.96, 0.9, 0.15],
  pult: [8.75, 2.1, 0.95],
  steuerung: [8.57, 0, 1.75],
  ap: [4.9, 4.0, 2.95],
  schueler: [2.4, 7.6, 1.15],
  tafel: [1.8, 0, 2.45],
  fenster: [0, 3.7, 2.8],
};

const komponente = (id) => KOMPONENTEN.find((k) => k.id === id);

// Baut alle Bauteile der Szene für Drehung r; Rückgabe: Liste {id, tiefe, ebene, el}
function szene(r) {
  const {P, pts, tiefe} = projektion(r);
  const voll = VOLLE_WAENDE[r];
  const teile = [];
  const add = (id, t, ebene, el) => teile.push({id, tiefe: t, ebene, el});
  const B = (id, m, art = 'moebel', ebene = 0, extra) =>
    add(id, tiefe(m.x + m.w / 2, m.y + m.d / 2), ebene, box(r, pts, m, art, extra));
  // Teile an Wänden: bei voller Wand früh zeichnen, bei weggeschnittener Wand spät (sie liegen vorne)
  const anWand = (wand, id, el) => add(id, voll.includes(wand) ? -100 : 100, 1, el);
  const quad = (wand, id, a1, a2, z1, z2, cls) =>
    anWand(wand, id, <polygon className={cls} points={pts(...wandPunkte(wand, a1, a2, z1, z2))} />);

  // Wände (voll oder als niedrige Kante)
  const waende = {
    vorne: {x: -0.18, y: -0.18, w: W + 0.36, d: 0.18},
    hinten: {x: -0.18, y: D, w: W + 0.36, d: 0.18},
    links: {x: -0.18, y: 0, w: 0.18, d: D},
    rechts: {x: W, y: 0, w: 0.18, d: D},
  };
  for (const [name, m] of Object.entries(waende)) {
    const istVoll = voll.includes(name);
    add(null, istVoll ? -200 : 200, 0, box(r, pts, {...m, h: istVoll ? H : 0.22}, 'wand'));
  }

  // Fenster an der linken Wand und Tür an der rechten Wand: nur, wenn die Wand voll sichtbar ist
  if (voll.includes('links')) for (const [y1, y2] of [[1.2, 2.6], [3.0, 4.4], [4.8, 6.2]]) {
    quad('links', 'fenster', y1, y2, 0.9, 2.5, styles.fenster);
  }
  if (voll.includes('rechts')) quad('rechts', null, 6.4, 7.4, 0, 2.1, styles.tuer3d);

  // Tafel
  quad('vorne', 'tafel', 0.6, 3.0, 0.9, 2.1, styles.tafel);
  // Großbildschirm an Pylonen (höhenverstellbar) mit aufgeklappten Seitenflügeln
  const fluegel = (hx, ax) =>
    anWand('vorne', 'display', <polygon className={styles.whiteboard} points={pts([hx, 0.1, 0.85], [ax, 0.24, 0.85], [ax, 0.24, 1.97], [hx, 0.1, 1.97])} />);
  anWand('vorne', 'display', box(r, pts, {x: 4.25, y: 0, z: 0, w: 0.06, d: 0.07, h: 2.25}, 'stuhl'));
  anWand('vorne', 'display', box(r, pts, {x: 6.35, y: 0, z: 0, w: 0.06, d: 0.07, h: 2.25}, 'stuhl'));
  fluegel(4.28, 3.75);
  fluegel(6.38, 6.91);
  // Geräte an der Stirnwand
  anWand('vorne', 'display', box(r, pts, {x: 4.33, y: 0, z: 0.85, w: 2.0, d: 0.08, h: 1.12}, 'bildschirm'));
  anWand('vorne', 'ton', box(r, pts, {x: 3.25, y: 0, z: 2.2, w: 0.35, d: 0.2, h: 0.42}, 'technik'));
  anWand('vorne', 'ton', box(r, pts, {x: 7.05, y: 0, z: 2.2, w: 0.35, d: 0.2, h: 0.42}, 'technik'));
  anWand('vorne', 'steuerung', box(r, pts, {x: 8.45, y: 0, z: 1.1, w: 0.25, d: 0.04, h: 0.35}, 'technik'));
  anWand('vorne', 'empfaenger', box(r, pts, {x: 5.6, y: 0, z: 0.6, w: 0.4, d: 0.08, h: 0.15}, 'technik'));

  // Kabelweg: Pult -> Seitenwand -> Kabelkanal an der Wand entlang -> Großbildschirm
  const kabelTeil = (wand, punkte) => {
    const k = pts(...punkte);
    anWand(wand, 'kabelweg', (
      <g>
        <polyline className={styles.kabel} points={k} />
        <polyline className={styles.kabelKlick} points={k} />
      </g>
    ));
  };
  kabelTeil('vorne', [[8.96, 0.04, 0.05], [5.33, 0.04, 0.05], [5.33, 0.04, 0.85]]);
  kabelTeil('rechts', [[8.84, 1.7, 0.6], [8.96, 1.7, 0.6], [8.96, 1.7, 0.05], [8.96, 0.04, 0.05]]);

  // WLAN-Ausleuchtung am Boden
  const [ax, ay] = P(4.5, 4, 0);
  add('ap', -40, 0, <ellipse className={styles.welle} cx={ax} cy={ay} rx={2.4 * S * C} ry={2.4 * S * 0.5} />);

  // Ladeschrank
  B('schueler', {x: 0.05, y: 6.6, w: 0.6, d: 1.2, h: 1.0}, 'schrank');

  // Schülertische, Tablets, Stühle
  for (const ty of [3.0, 4.2, 5.4, 6.6]) {
    for (const tx of [1.0, 3.8, 6.6]) {
      const t = tiefe(tx + 0.7, ty + 0.3);
      add('schueler', t, 0, box(r, pts, {x: tx, y: ty, w: 1.4, d: 0.6, h: 0.75}, 'moebel'));
      for (const dx of [0.2, 0.9]) {
        add('schueler', t, 1, (
          <polygon className={styles.tablet} points={pts([tx + dx, ty + 0.15, 0.76], [tx + dx + 0.3, ty + 0.15, 0.76], [tx + dx + 0.3, ty + 0.4, 0.76], [tx + dx, ty + 0.4, 0.76])} />
        ));
      }
      for (const dx of [0.15, 0.85]) {
        B('schueler', {x: tx + dx, y: ty + 0.7, w: 0.4, d: 0.35, h: 0.45}, 'stuhl');
      }
    }
  }

  // Pult an der Seitenwand, Blick in die Klasse; Lehrerstuhl zwischen Pult und Stirnwand
  B('pult', {x: 7.9, y: 0.74, z: 0.45, w: 0.4, d: 0.04, h: 0.42}, 'stuhl');
  B('pult', {x: 7.9, y: 0.8, w: 0.4, d: 0.38, h: 0.45}, 'stuhl');
  const tp = tiefe(8.1, 1.7);
  add('pult', tp, 0, box(r, pts, {x: 7.3, y: 1.3, w: 1.6, d: 0.8, h: 0.78}, 'moebel'));
  add('pult', tp, 1, box(r, pts, {x: 7.65, y: 1.45, z: 0.78, w: 0.45, d: 0.28, h: 0.02}, 'geraet'));
  add('pult', tp, 2, <polygon className={styles.laptop} points={pts([7.65, 1.73, 0.8], [8.1, 1.73, 0.8], [8.1, 1.8, 1.1], [7.65, 1.8, 1.1])} />);
  add('doku', tp, 1, box(r, pts, {x: 8.4, y: 1.62, z: 0.78, w: 0.2, d: 0.22, h: 0.03}, 'technik'));
  add('doku', tp, 2, <polyline className={styles.arm} points={pts([8.5, 1.75, 0.81], [8.5, 1.75, 1.28], [8.5, 1.53, 1.3])} />);
  add('doku', tp, 3, box(r, pts, {x: 8.42, y: 1.45, z: 1.22, w: 0.16, d: 0.14, h: 0.07}, 'technik'));
  add('anschlussfeld', tp, 1, box(r, pts, {x: 7.38, y: 1.5, z: 0.78, w: 0.16, d: 0.45, h: 0.04}, 'technik'));
  add('umschalter', tiefe(8.1, 2.2), 0, box(r, pts, {x: 7.9, y: 2.12, z: 0.25, w: 0.4, d: 0.18, h: 0.1}, 'technik', styles.halbtransparent));

  // Access Point an der Decke (über allem)
  const [dx, dy] = P(4.5, 4, H);
  add('ap', 150, 0, (
    <g>
      <polyline className={styles.lot} points={pts([4.5, 4.0, 0], [4.5, 4.0, H])} />
      <ellipse className={styles.apScheibe} cx={dx} cy={dy} rx={0.3 * S * C} ry={0.3 * S * 0.5} />
    </g>
  ));

  teile.sort((a, b) => a.tiefe - b.tiefe || a.ebene - b.ebene);
  return {teile, P};
}

const linie = (punkte) => punkte.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');

export default function Ansicht3D({aktiv, bereich, onWahl}) {
  const [r, setR] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [mitte, setMitte] = useState([BREITE / 2, HOEHE / 2]);
  const svgRef = useRef(null);
  const zeiger = useRef(new Map());
  const geste = useRef({bewegt: false, start: null, abstand: null, zoomStart: 1});

  const zustand = (id) => {
    if (!id) return {};
    const k = komponente(id);
    const ausgewaehlt = aktiv || bereich;
    return {
      aktiv: aktiv === id,
      hervor: !aktiv && bereich === k.bereich,
      gedimmt: ausgewaehlt && aktiv !== id && !(bereich && bereich === k.bereich && !aktiv),
    };
  };

  // Nach dem Verschieben keinen Klick auslösen
  const waehle = (id) => {
    if (geste.current.bewegt) return;
    onWahl(id);
  };

  const {teile, P} = szene(r);
  // Fenster-Nummer auf die niedrige Wandkante setzen, wenn die Fensterwand weggeschnitten ist
  const markePos = (id) => {
    const [x, y, z] = MARKEN[id];
    return id === 'fenster' && !VOLLE_WAENDE[r].includes('links') ? [x, y, 0.5] : [x, y, z];
  };

  // Zoomen und Verschieben
  const setzeZoom = (z) => {
    const neu = Math.min(4, Math.max(1, z));
    setZoom(neu);
    if (neu === 1) setMitte([BREITE / 2, HOEHE / 2]);
  };
  const vb = [mitte[0] - BREITE / 2 / zoom, mitte[1] - HOEHE / 2 / zoom, BREITE / zoom, HOEHE / zoom];

  const runter = (e) => {
    zeiger.current.set(e.pointerId, [e.clientX, e.clientY]);
    geste.current.bewegt = false;
    geste.current.start = {x: e.clientX, y: e.clientY, mitte};
    if (zeiger.current.size === 2) {
      const [a, b] = [...zeiger.current.values()];
      geste.current.abstand = Math.hypot(a[0] - b[0], a[1] - b[1]);
      geste.current.zoomStart = zoom;
    }
  };
  const bewegen = (e) => {
    if (!zeiger.current.has(e.pointerId)) return;
    zeiger.current.set(e.pointerId, [e.clientX, e.clientY]);
    const g = geste.current;
    if (zeiger.current.size === 2 && g.abstand) {
      const [a, b] = [...zeiger.current.values()];
      setzeZoom(g.zoomStart * (Math.hypot(a[0] - b[0], a[1] - b[1]) / g.abstand));
      g.bewegt = true;
      return;
    }
    if (!g.start || zoom === 1) return;
    const dx = e.clientX - g.start.x;
    const dy = e.clientY - g.start.y;
    if (!g.bewegt && Math.hypot(dx, dy) < 5) return;
    if (!g.bewegt) {
      g.bewegt = true;
      svgRef.current?.setPointerCapture(e.pointerId);
    }
    const f = svgRef.current ? BREITE / zoom / svgRef.current.clientWidth : 1;
    setMitte([g.start.mitte[0] - dx * f, g.start.mitte[1] - dy * f]);
  };
  const hoch = (e) => {
    zeiger.current.delete(e.pointerId);
    if (zeiger.current.size < 2) geste.current.abstand = null;
  };

  return (
    <div>
      <div className={styles.werkzeuge} role="toolbar" aria-label="Ansicht steuern">
        <button type="button" onClick={() => setR((r + 3) % 4)} aria-label="Nach links drehen" title="Nach links drehen">
          <RotateCcw size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => setR((r + 1) % 4)} aria-label="Nach rechts drehen" title="Nach rechts drehen">
          <RotateCw size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => setzeZoom(zoom * 1.4)} aria-label="Vergrößern" title="Vergrößern" disabled={zoom >= 4}>
          <ZoomIn size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => setzeZoom(zoom / 1.4)} aria-label="Verkleinern" title="Verkleinern" disabled={zoom <= 1}>
          <ZoomOut size={16} strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => {
            setR(0);
            setzeZoom(1);
          }}
          aria-label="Ansicht zurücksetzen"
          title="Ansicht zurücksetzen">
          <Maximize size={16} strokeWidth={2} />
        </button>
      </div>
      <svg
        ref={svgRef}
        className={clsx(styles.plan, styles.ansicht3d, zoom > 1 && styles.verschiebbar)}
        viewBox={vb.map((n) => n.toFixed(1)).join(' ')}
        role="group"
        aria-label={`3D-Ansicht eines voll ausgestatteten Klassenzimmers, Blick ${BLICK[r]}`}
        onPointerDown={runter}
        onPointerMove={bewegen}
        onPointerUp={hoch}
        onPointerCancel={hoch}>
        <polygon className={styles.boden3d} points={linie([P(0, 0), P(W, 0), P(W, D), P(0, D)])} />
        {Array.from({length: W - 1}, (_, i) => (
          <polyline key={`x${i}`} className={styles.raster3d} points={linie([P(i + 1, 0), P(i + 1, D)])} />
        ))}
        {Array.from({length: D - 1}, (_, j) => (
          <polyline key={`y${j}`} className={styles.raster3d} points={linie([P(0, j + 1), P(W, j + 1)])} />
        ))}

        {teile.map((t, i) => {
          if (!t.id) return <g key={i}>{t.el}</g>;
          const z = zustand(t.id);
          return (
            <g
              key={i}
              className={clsx(styles.hotspot, z.aktiv && styles.aktiv, z.hervor && styles.hervor, z.gedimmt && styles.gedimmt)}
              onClick={() => waehle(t.id)}>
              <title>{komponente(t.id).titel}</title>
              {t.el}
            </g>
          );
        })}

        {/* Nummern zuletzt, damit sie über allem liegen */}
        {Object.keys(MARKEN).map((id) => (
          <Marke key={id} id={id} pos={P(...markePos(id))} onWahl={waehle} {...zustand(id)} />
        ))}
      </svg>
      <p className={styles.hinweis}>
        Blick {BLICK[r]}, schematisch und nicht maßstäblich.{' '}
        {zoom > 1 ? 'Zum Verschieben ziehen.' : 'Mit den Knöpfen oben drehen und vergrößern.'}
      </p>
    </div>
  );
}
