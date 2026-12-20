import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {ZoomIn, ZoomOut, RotateCcw, RotateCw, Maximize} from 'lucide-react';
import {KOMPONENTEN} from './daten';
import {MARKEN} from './ansicht3d';
import styles from './styles.module.css';

/*
 * Echte 3D-Ansicht mit three.js (WebGL). Wird nur auf dieser Seite und nur im Browser geladen.
 * Weltkoordinaten wie in ansicht3d.jsx (Meter): x = Breite, y = Tiefe (0 = Stirnwand), z = Höhe.
 * three.js-Koordinaten: X = x - W/2, Y = z, Z = y - D/2.
 */

const W = 9;
const D = 8;
const H = 2.8;
const v3 = (x, y, z) => new THREE.Vector3(x - W / 2, z, y - D / 2);

const FARBEN = {
  hell: {
    boden: '#e4e8ec', wand: '#f3f4f6', holz: '#d8bf98', holzDunkel: '#b99b72', stuhl: '#7d8a97', metall: '#9aa4ae',
    schrank: '#c3ccd5', tafel: '#2f5d4a', whiteboard: '#fbfcfd', fenster: '#9ccbe8', tuer: '#c2a985',
    schirm: '#16191d', geraet: '#4a525b', welle: '#d57455',
  },
  dunkel: {
    boden: '#1a2027', wand: '#2a3039', holz: '#7a6548', holzDunkel: '#5e4d37', stuhl: '#4a5561', metall: '#5c6670',
    schrank: '#3d4650', tafel: '#2a5242', whiteboard: '#b9c2cb', fenster: '#5a86a3', tuer: '#6b5a44',
    schirm: '#05080c', geraet: '#3a414a', welle: '#d57455',
  },
};

const istDunkel = () => document.documentElement.dataset.theme === 'dark';
const akzent = () => getComputedStyle(document.documentElement).getPropertyValue('--ifm-color-primary').trim() || '#b4532f';

// Alle Bauteile: Quader in Weltkoordinaten {x, y, z, w, d, h, farbe, id}
function bauteile() {
  const t = [];
  const q = (id, farbe, x, y, z, w, d, h, extra = {}) => t.push({id, farbe, x, y, z, w, d, h, ...extra});

  // Wände (wand = Name für das Ausblenden)
  q(null, 'wand', -0.18, -0.18, 0, W + 0.36, 0.18, H, {wand: 'vorne'});
  q(null, 'wand', -0.18, D, 0, W + 0.36, 0.18, H, {wand: 'hinten'});
  q(null, 'wand', -0.18, 0, 0, 0.18, D, H, {wand: 'links'});
  q(null, 'wand', W, 0, 0, 0.18, D, H, {wand: 'rechts'});

  // Fenster, Tür
  for (const [y1, y2] of [[1.2, 2.6], [3.0, 4.4], [4.8, 6.2]]) q('fenster', 'fenster', -0.02, y1, 0.9, 0.05, y2 - y1, 1.6, {an: 'links'});
  q(null, 'tuer', W - 0.03, 6.4, 0, 0.05, 1.0, 2.1, {an: 'rechts'});

  // Stirnwand: Tafel, höhenverstellbarer Großbildschirm (Pylonen) mit klappbaren Seitenflügeln, Lautsprecher, Empfänger, Bedienfeld
  q('tafel', 'tafel', 0.6, 0, 0.9, 2.4, 0.04, 1.2);
  q('display', 'metall', 4.25, 0, 0, 0.06, 0.07, 2.25);
  q('display', 'metall', 6.35, 0, 0, 0.06, 0.07, 2.25);
  q('display', 'schirm', 4.33, 0, 0.85, 2.0, 0.09, 1.12, {rahmen: true});
  q('display', 'whiteboard', 0, 0, 0.85, 0.55, 0.03, 1.12, {rahmen: 'metall', fluegel: {hx: 4.28, hy: 0.1, richtung: -1}});
  q('display', 'whiteboard', 0, 0, 0.85, 0.55, 0.03, 1.12, {rahmen: 'metall', fluegel: {hx: 6.38, hy: 0.1, richtung: 1}});
  q('ton', 'technik', 3.25, 0, 2.2, 0.35, 0.22, 0.42);
  q('ton', 'technik', 7.05, 0, 2.2, 0.35, 0.22, 0.42);
  q('empfaenger', 'technik', 5.6, 0, 0.6, 0.4, 0.08, 0.15);
  q('steuerung', 'technik', 8.45, 0, 1.1, 0.25, 0.04, 0.35);

  // Kabelweg: vom Pult zur Seitenwand, im Kabelkanal an der Wand entlang zum Großbildschirm (nichts liegt am Boden)
  q('kabelweg', 'technik', 8.84, 1.67, 0.56, 0.14, 0.06, 0.05);
  q('kabelweg', 'technik', 8.91, 1.67, 0.08, 0.07, 0.06, 0.5);
  q('kabelweg', 'technik', 8.91, 0.0, 0.02, 0.07, 1.73, 0.07);
  q('kabelweg', 'technik', 5.3, 0.0, 0.02, 3.68, 0.07, 0.07);
  q('kabelweg', 'technik', 5.3, 0.0, 0.09, 0.06, 0.07, 0.76);

  // Ladeschrank
  q('schueler', 'schrank', 0.05, 6.6, 0, 0.6, 1.2, 1.0);

  // Schülertische (Platte + Wangen), Tablets, Stühle
  for (const ty of [3.0, 4.2, 5.4, 6.6]) {
    for (const tx of [1.0, 3.8, 6.6]) {
      q('schueler', 'holz', tx, ty, 0.71, 1.4, 0.6, 0.04);
      q('schueler', 'metall', tx + 0.05, ty + 0.05, 0, 0.04, 0.5, 0.71);
      q('schueler', 'metall', tx + 1.31, ty + 0.05, 0, 0.04, 0.5, 0.71);
      for (const dx of [0.2, 0.9]) q('schueler', 'geraet', tx + dx, ty + 0.15, 0.75, 0.3, 0.22, 0.012);
      for (const dx of [0.15, 0.85]) {
        q('schueler', 'stuhl', tx + dx, ty + 0.7, 0.43, 0.4, 0.38, 0.03);
        q('schueler', 'stuhl', tx + dx, ty + 1.05, 0.43, 0.4, 0.03, 0.4);
        q('schueler', 'metall', tx + dx + 0.18, ty + 0.85, 0, 0.04, 0.04, 0.43);
      }
    }
  }

  // Pult an der Seitenwand, Blick in die Klasse: Platte, Wangen, Sichtblende zur Klasse; Lehrerstuhl zwischen Pult und Stirnwand
  q('pult', 'holz', 7.3, 1.3, 0.74, 1.6, 0.8, 0.04);
  q('pult', 'holzDunkel', 7.32, 1.32, 0, 0.04, 0.76, 0.74);
  q('pult', 'holzDunkel', 8.84, 1.32, 0, 0.04, 0.76, 0.74);
  q('pult', 'holzDunkel', 7.36, 2.05, 0.42, 1.48, 0.03, 0.32);
  q('pult', 'stuhl', 7.9, 0.8, 0.43, 0.4, 0.38, 0.03);
  q('pult', 'stuhl', 7.9, 0.74, 0.43, 0.4, 0.03, 0.42);
  q('pult', 'metall', 8.08, 0.97, 0, 0.04, 0.04, 0.43);
  // Laptop: Tastatur zur Lehrkraft, Bildschirm zur Klasse hin aufgeklappt
  q('pult', 'geraet', 7.65, 1.45, 0.78, 0.45, 0.28, 0.02);
  q('pult', 'schirm', 7.65, 1.74, 0.8, 0.45, 0.02, 0.3, {kipp: true});
  q('doku', 'technik', 8.4, 1.62, 0.78, 0.2, 0.22, 0.03);
  q('doku', 'technik', 8.48, 1.76, 0.81, 0.04, 0.04, 0.47);
  q('doku', 'technik', 8.42, 1.45, 1.25, 0.16, 0.33, 0.06);
  q('anschlussfeld', 'technik', 7.38, 1.5, 0.78, 0.16, 0.45, 0.04);
  q('umschalter', 'technik', 7.9, 1.85, 0.25, 0.4, 0.18, 0.1);

  return t;
}

export default function WebGLModell({aktiv, bereich, onWahl, onFehler}) {
  const huelle = useRef(null);
  const markenRef = useRef(null);
  const api = useRef(null);
  const wahlRef = useRef(onWahl);
  wahlRef.current = onWahl;

  // Szene einmalig aufbauen
  useEffect(() => {
    const el = huelle.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
    } catch (e) {
      onFehler?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.className = styles.leinwand;
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const START = new THREE.Vector3(7.6, 7.8, 9.6);
    const ZIEL = new THREE.Vector3(0, 0.6, 0);
    camera.position.copy(START);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f96, 2.2));
    const sonne = new THREE.DirectionalLight(0xffffff, 1.6);
    sonne.position.set(-6, 10, 4);
    scene.add(sonne);

    // Boden
    const bodenMat = new THREE.MeshStandardMaterial({roughness: 0.95});
    const boden = new THREE.Mesh(new THREE.PlaneGeometry(W, D), bodenMat);
    boden.rotation.x = -Math.PI / 2;
    scene.add(boden);
    const raster = new THREE.GridHelper(Math.max(W, D), Math.max(W, D), 0x000000, 0x000000);
    raster.material.transparent = true;
    raster.material.opacity = 0.06;
    raster.position.y = 0.002;
    raster.scale.set(W / Math.max(W, D), 1, D / Math.max(W, D));
    scene.add(raster);

    // WLAN-Ausleuchtung und Access Point
    const welleMat = new THREE.MeshBasicMaterial({transparent: true, opacity: 0.12, depthWrite: false});
    const welle = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48), welleMat);
    welle.rotation.x = -Math.PI / 2;
    welle.position.copy(v3(4.5, 4, 0.004));
    welle.userData.id = 'ap';
    scene.add(welle);
    const apMat = new THREE.MeshStandardMaterial({roughness: 0.6});
    const ap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 32), apMat);
    ap.position.copy(v3(4.5, 4, H - 0.05));
    ap.userData.id = 'ap';
    scene.add(ap);

    const meshes = [welle, ap];
    const waende = {};
    const geo = new THREE.BoxGeometry(1, 1, 1);
    for (const b of bauteile()) {
      const mat = new THREE.MeshStandardMaterial({roughness: b.farbe === 'schirm' ? 0.35 : 0.8});
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(b.w, b.h, b.d);
      m.position.copy(v3(b.x + b.w / 2, b.y + b.d / 2, b.z + b.h / 2));
      if (b.kipp) {
        // Laptop-Bildschirm leicht zur Klasse hin geneigt
        m.position.copy(v3(b.x + b.w / 2, b.y, b.z + b.h / 2));
        m.rotation.x = 0.25;
      }
      if (b.fluegel) {
        // Seitenflügel am Pylon, etwas in den Raum aufgeklappt
        const {hx, hy, richtung} = b.fluegel;
        const a = 0.26;
        m.position.copy(v3(hx + richtung * Math.cos(a) * b.w / 2, hy + Math.sin(a) * b.w / 2, b.z + b.h / 2));
        m.rotation.y = richtung < 0 ? a : -a;
      }
      m.userData = {id: b.id, farbe: b.farbe, wand: b.wand, an: b.an};
      if (b.wand) waende[b.wand] = m;
      if (b.rahmen) {
        const rahmen = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial());
        rahmen.userData.rahmen = b.rahmen;
        m.add(rahmen);
      }
      scene.add(m);
      meshes.push(m);
    }

    // Farben (Hell/Dunkel) setzen
    const faerben = () => {
      const f = FARBEN[istDunkel() ? 'dunkel' : 'hell'];
      const a = akzent();
      bodenMat.color.set(f.boden);
      raster.material.color.set(istDunkel() ? 0xffffff : 0x000000);
      welleMat.color.set(a);
      apMat.color.set(a);
      for (const m of meshes) {
        const k = m.userData.farbe;
        if (!k) continue;
        m.material.color.set(k === 'technik' ? a : f[k]);
        m.children.forEach((c) => c.userData.rahmen && c.material.color.set(c.userData.rahmen === 'metall' ? f.metall : a));
      }
    };
    faerben();

    // Steuerung
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(ZIEL);
    controls.minDistance = 4;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.screenSpacePanning = true;
    controls.touches = {ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_ROTATE};
    controls.update();
    // Senkrechtes Wischen mit einem Finger scrollt weiter die Seite
    renderer.domElement.style.touchAction = 'pan-y';

    // Wände ausblenden, die zwischen Kamera und Raum liegen
    const NORMALE = {
      vorne: [new THREE.Vector3(0, 0, -1), D / 2],
      hinten: [new THREE.Vector3(0, 0, 1), D / 2],
      links: [new THREE.Vector3(-1, 0, 0), W / 2],
      rechts: [new THREE.Vector3(1, 0, 0), W / 2],
    };
    const waendeAnpassen = () => {
      for (const [name, [n, abstand]] of Object.entries(NORMALE)) {
        const m = waende[name];
        const draussen = camera.position.dot(n) > abstand;
        // three.js baut den Shader bei einem Wechsel von "transparent" nur mit needsUpdate neu
        if (m.material.transparent !== draussen) m.material.needsUpdate = true;
        m.material.transparent = draussen;
        m.material.opacity = draussen ? 0.08 : 1;
        m.material.depthWrite = !draussen;
        m.userData.durchsichtig = draussen;
        // Fenster und Tür an einer ausgeblendeten Wand ebenfalls ausblenden
        for (const teil of meshes) if (teil.userData.an === name) teil.visible = !draussen;
      }
    };

    // Nummern als HTML-Knöpfe über der Leinwand
    const markenPos = Object.fromEntries(Object.entries(MARKEN).map(([id, [x, y, z]]) => [id, v3(x, y, z)]));
    const markenAnpassen = () => {
      const box = markenRef.current;
      if (!box) return;
      const {clientWidth: bw, clientHeight: bh} = renderer.domElement;
      for (const knopf of box.children) {
        const p = markenPos[knopf.dataset.id].clone().project(camera);
        const sichtbar = p.z < 1 && Math.abs(p.x) < 1.05 && Math.abs(p.y) < 1.05;
        knopf.style.display = sichtbar ? '' : 'none';
        knopf.style.transform = `translate(${((p.x + 1) / 2) * bw}px, ${((1 - p.y) / 2) * bh}px) translate(-50%, -50%)`;
      }
    };

    let geplant = false;
    const zeichnen = () => {
      geplant = false;
      waendeAnpassen();
      renderer.render(scene, camera);
      markenAnpassen();
    };
    const anfordern = () => {
      if (!geplant) {
        geplant = true;
        requestAnimationFrame(zeichnen);
      }
    };
    controls.addEventListener('change', anfordern);

    // Größe an den Rahmen anpassen
    const groesse = () => {
      const w = el.clientWidth;
      const h = Math.max(320, Math.round(w * 0.72));
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      anfordern();
    };
    const ro = new ResizeObserver(groesse);
    ro.observe(el);
    groesse();

    // Theme-Wechsel
    const mo = new MutationObserver(() => {
      faerben();
      anfordern();
    });
    mo.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});

    // Mausrad nur mit Strg zoomen, sonst scrollt die Seite weiter
    const rad = (e) => {
      if (!e.ctrlKey && !e.metaKey) e.stopPropagation();
    };
    el.addEventListener('wheel', rad, {capture: true});

    // Klick auf ein Bauteil (kein Klick nach dem Drehen)
    const ray = new THREE.Raycaster();
    let start = null;
    const runter = (e) => {
      start = [e.clientX, e.clientY];
    };
    const hoch = (e) => {
      if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5) return;
      const r = renderer.domElement.getBoundingClientRect();
      const maus = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(maus, camera);
      for (const treffer of ray.intersectObjects(meshes, false)) {
        if (treffer.object.userData.durchsichtig || !treffer.object.visible) continue;
        if (treffer.object.userData.id) wahlRef.current(treffer.object.userData.id);
        break;
      }
    };
    const zeiger = (e) => {
      if (e.buttons) return;
      const r = renderer.domElement.getBoundingClientRect();
      const maus = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(maus, camera);
      const t = ray.intersectObjects(meshes, false).find((x) => !x.object.userData.durchsichtig);
      renderer.domElement.style.cursor = t?.object.userData.id ? 'pointer' : 'grab';
    };
    renderer.domElement.addEventListener('pointerdown', runter);
    renderer.domElement.addEventListener('pointerup', hoch);
    renderer.domElement.addEventListener('pointermove', zeiger);

    // Knöpfe: drehen, zoomen, zurücksetzen
    const drehen = (winkel) => {
      const off = camera.position.clone().sub(controls.target);
      off.applyAxisAngle(new THREE.Vector3(0, 1, 0), winkel);
      camera.position.copy(controls.target).add(off);
      controls.update();
    };
    const zoomen = (faktor) => {
      const off = camera.position.clone().sub(controls.target);
      const l = THREE.MathUtils.clamp(off.length() * faktor, controls.minDistance, controls.maxDistance);
      camera.position.copy(controls.target).add(off.setLength(l));
      controls.update();
    };
    const zuruecksetzen = () => {
      controls.target.copy(ZIEL);
      camera.position.copy(START);
      controls.update();
    };

    // Hervorhebung je nach Auswahl
    const hervorheben = (akt, ber) => {
      const ausgewaehlt = akt || ber;
      const a = new THREE.Color(akzent());
      for (const m of meshes) {
        const id = m.userData.id;
        if (!id || !m.material.emissive) continue;
        const k = KOMPONENTEN.find((x) => x.id === id);
        const an = akt ? akt === id : ber === k.bereich;
        const dimm = ausgewaehlt && !an;
        m.material.emissive.copy(an ? a : new THREE.Color(0x000000));
        m.material.emissiveIntensity = an ? 0.45 : 0;
        if (!m.userData.wand) {
          const transparent = dimm || m === welle;
          if (m.material.transparent !== transparent) m.material.needsUpdate = true;
          m.material.transparent = transparent;
          m.material.opacity = m === welle ? 0.12 : dimm ? 0.35 : 1;
        }
      }
      anfordern();
    };

    api.current = {drehen, zoomen, zuruecksetzen, hervorheben};
    anfordern();

    return () => {
      api.current = null;
      ro.disconnect();
      mo.disconnect();
      el.removeEventListener('wheel', rad, {capture: true});
      controls.dispose();
      for (const m of meshes) {
        m.material.dispose();
        m.children.forEach((c) => {
          c.geometry.dispose();
          c.material.dispose();
        });
      }
      geo.dispose();
      welle.geometry.dispose();
      ap.geometry.dispose();
      boden.geometry.dispose();
      bodenMat.dispose();
      raster.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onFehler]);

  useEffect(() => {
    api.current?.hervorheben(aktiv, bereich);
  }, [aktiv, bereich]);

  const zustand = (id) => {
    const k = KOMPONENTEN.find((x) => x.id === id);
    const ausgewaehlt = aktiv || bereich;
    const an = aktiv ? aktiv === id : bereich === k.bereich;
    return {an, dimm: ausgewaehlt && !an, k};
  };

  return (
    <div>
      <div className={styles.werkzeuge} role="toolbar" aria-label="Ansicht steuern">
        <button type="button" onClick={() => api.current?.drehen(Math.PI / 4)} aria-label="Nach links drehen" title="Nach links drehen">
          <RotateCcw size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => api.current?.drehen(-Math.PI / 4)} aria-label="Nach rechts drehen" title="Nach rechts drehen">
          <RotateCw size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => api.current?.zoomen(0.8)} aria-label="Vergrößern" title="Vergrößern">
          <ZoomIn size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => api.current?.zoomen(1.25)} aria-label="Verkleinern" title="Verkleinern">
          <ZoomOut size={16} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => api.current?.zuruecksetzen()} aria-label="Ansicht zurücksetzen" title="Ansicht zurücksetzen">
          <Maximize size={16} strokeWidth={2} />
        </button>
      </div>
      <div ref={huelle} className={styles.webgl} role="group" aria-label="3D-Modell eines voll ausgestatteten Klassenzimmers">
        <div ref={markenRef} className={styles.markenEbene}>
          {Object.keys(MARKEN).map((id) => {
            const {an, dimm, k} = zustand(id);
            return (
              <button
                key={id}
                type="button"
                data-id={id}
                className={clsx(styles.marke3d, an && styles.marke3dAn, dimm && styles.gedimmt)}
                aria-label={`${k.nr}: ${k.titel}`}
                aria-pressed={aktiv === id}
                title={k.titel}
                onClick={() => onWahl(id)}>
                {k.nr}
              </button>
            );
          })}
        </div>
      </div>
      <p className={styles.hinweis}>
        Maus: ziehen dreht, rechte Taste verschiebt, Strg + Mausrad zoomt. Touch: wischen dreht, zwei Finger zoomen.
      </p>
    </div>
  );
}
