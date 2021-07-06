import map from '../assets/museu/map.png';
import grid from '../assets/museu/grid.png';
import character from '../assets/museu/character.png';
import './museum.css';
import { useState } from 'react';
import { useArrowNavigation } from '../hooks/useArrowNavigation';
import { useCallback } from 'react';
import { Coordinate, getMapPosition, getCarinhaPosition } from '../utils/Positions';
import carinhas from './carinhas';

const initialPosition = {
  x: 1,
  y: 13,
  // x: 0,
  // y: 0,
};

const Museum = () => {
  const [coord, setCoord] = useState<Coordinate>(initialPosition);

  const onUp = useCallback(() => setCoord(curr => ({ x: curr.x, y: curr.y - 1 })), []);
  const onDown = useCallback(() => setCoord(curr => ({ x: curr.x, y: curr.y + 1 })), []);
  const onRight = useCallback(() => setCoord(curr => ({ x: curr.x + 1, y: curr.y })), []);
  const onLeft = useCallback(() => setCoord(curr => ({ x: curr.x - 1, y: curr.y })), []);

  useArrowNavigation({
    onUp,
    onDown,
    onRight,
    onLeft,
  });

  const pos = getMapPosition(coord);

  return (
    <div className="museu">
      <img
        alt="grid"
        className="planta"
        src={grid} 
        style={{
          top: `calc(50% + ${pos.top}px)`,
          left: `calc(50% - ${pos.left}px)`,
        }}
      />
      <img
        alt="museu"
        className="planta"
        src={map} 
        style={{
          top: `calc(50% + ${pos.top}px)`,
          left: `calc(50% - ${pos.left}px)`,
        }}
      />
      {carinhas.map(carinha => {
        const posC = getCarinhaPosition(coord, carinha);
        return (
          <img
            key={carinha.key}
            alt={carinha.key}
            className="carinha"
            src={carinha.src}
            style={{
              top: `calc(50% + ${posC.top}px)`,
              left: `calc(50% - ${posC.left}px)`,
            }}
          />
        );
      })}
      <img
        alt="you"
        className="character"
        src={character} 
      />
    </div>
  );
}

export default Museum;
