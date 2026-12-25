import React, {useCallback, useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import {Monitor, Volume2, Cable, Laptop, Wifi, Sun, ArrowRight, X} from 'lucide-react';
import {BEREICHE, KOMPONENTEN} from './daten';
import Grundriss from './grundriss';
import Ansicht3D from './ansicht3d';
import styles from './styles.module.css';

const ICONS = {bild: Monitor, ton: Volume2, anschluss: Cable, arbeitsplatz: Laptop, netz: Wifi, raum: Sun};

// Echtes 3D (three.js) nur im Browser nachladen; bis dahin und ohne WebGL die SVG-Ansicht zeigen
function webglMoeglich() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) {
    return false;
  }
}

function Modell3D(props) {
  const [Komp, setKomp] = useState(null);
  const [fehler, setFehler] = useState(false);
  const beiFehler = useCallback(() => setFehler(true), []);
  useEffect(() => {
    if (!webglMoeglich()) {
      setFehler(true);
      return;
    }
    import('./webgl')
      .then((m) => setKomp(() => m.default))
      .catch(() => setFehler(true));
  }, []);
  if (Komp && !fehler) return <Komp {...props} onFehler={beiFehler} />;
  return <Ansicht3D {...props} />;
}

const bereichVon = (id) => BEREICHE.find((b) => b.id === id);
const komponente = (id) => KOMPONENTEN.find((k) => k.id === id);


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
          <dt>Empfehlung des Autors</dt>
          <dd>{k.empfehlung}</dd>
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
      <h3 className={styles.kachelTitel}>So funktioniert das Modell</h3>
      <p>
        Das Modell zeigt ein voll ausgestattetes Klassenzimmer im Optimalfall. Wände auf der Seite des Betrachters werden ausgeblendet. Ein Klick auf
        eine Nummer oder ein Gerät öffnet hier eine Kachel mit dem Bereich, den wichtigsten Punkten aus dem Votum und
        einer Empfehlung. Das Modell lässt sich mit Maus oder Finger drehen und vergrößern, „Grundriss“ zeigt die Ansicht von oben.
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
  const [ansicht, setAnsicht] = useState('3d');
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
        <div className={styles.ansichtWahl} role="group" aria-label="Ansicht">
          <button type="button" aria-pressed={ansicht === '3d'} onClick={() => setAnsicht('3d')}>
            3D
          </button>
          <button type="button" aria-pressed={ansicht === 'grundriss'} onClick={() => setAnsicht('grundriss')}>
            Grundriss
          </button>
        </div>
      </div>
      <div className={styles.raster}>
        <div className={styles.planRahmen}>
          {ansicht === '3d' ? (
            <Modell3D aktiv={aktiv} bereich={bereich} onWahl={wahl} />
          ) : (
            <Grundriss aktiv={aktiv} bereich={bereich} onWahl={wahl} />
          )}
          {ansicht !== '3d' && <p className={styles.hinweis}>Schematische Darstellung, nicht maßstäblich. Ansicht von oben.</p>}
        </div>
        <Kachel aktiv={aktiv} bereich={bereich} setAktiv={setAktiv} setBereich={setBereich} />
      </div>
    </div>
  );
}
