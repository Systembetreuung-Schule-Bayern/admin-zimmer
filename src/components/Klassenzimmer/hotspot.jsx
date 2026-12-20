import React from 'react';
import clsx from 'clsx';
import {KOMPONENTEN} from './daten';
import styles from './styles.module.css';

// Anklickbare Komponente im Modell, mit Nummer an Position pos = [x, y]
export default function Hotspot({id, pos, aktiv, hervor, gedimmt, onWahl, ohneMarke, children}) {
  const k = KOMPONENTEN.find((x) => x.id === id);
  const [x, y] = pos;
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
      {!ohneMarke && <MarkeForm x={x} y={y} nr={k.nr} />}
    </g>
  );
}

function MarkeForm({x, y, nr}) {
  return (
    <g className={styles.marke}>
      <circle cx={x} cy={y} r="16" />
      <text x={x} y={y + 5.5} textAnchor="middle">
        {nr}
      </text>
    </g>
  );
}

// Nummer als eigene Ebene über allem (für die 3D-Ansicht, damit nichts sie verdeckt)
export function Marke({id, pos, aktiv, hervor, gedimmt, onWahl}) {
  const k = KOMPONENTEN.find((x) => x.id === id);
  return (
    <g
      className={clsx(styles.hotspot, aktiv && styles.aktiv, hervor && styles.hervor, gedimmt && styles.gedimmt)}
      role="button"
      tabIndex={0}
      aria-label={`${k.nr}: ${k.titel}`}
      aria-pressed={!!aktiv}
      onClick={() => onWahl(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onWahl(id);
        }
      }}>
      <title>{k.titel}</title>
      <MarkeForm x={pos[0]} y={pos[1]} nr={k.nr} />
    </g>
  );
}
