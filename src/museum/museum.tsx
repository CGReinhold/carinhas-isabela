import map from '../assets/museu/map.png';
import wallCorners from '../assets/museu/wallCorners.png';
import grid from '../assets/museu/grid.png';
import './museum.css';
import { useState } from 'react';
import { useCallback } from 'react';
import { getMapPosition, isBehindWall } from '../utils/Positions';
import { canMove, getFacedCarinha } from '../utils/Movement';
import carinhas, { ICarinha } from './carinhas';
import InfoBox from './infoBox';
import { Coordinate, Move } from '../model';
import NavigationButtons from './buttons.tsx/navigation';
import LeaveButton from './buttons.tsx/leave';
import Benches from './components/benches';
import Carinhas from './components/carinhas';

const initialPosition = {
  x: 1,
  y: 11,
};

const Museum = () => {
  const [coord, setCoord] = useState<Coordinate>(initialPosition);
  const [dir, setDir] = useState<Move>('up');
  const [faced, setFaced] = useState<ICarinha | undefined>(carinhas.find(c => c.key === 'intro'));
  const charClass = `character ${dir}`;

  const onUp = useCallback(() => {
    if (!faced) {
      setCoord(curr => canMove('up', curr) ? ({ x: curr.x, y: curr.y - 1 }) : curr);
      setDir('up');
    }
  }, [faced]);

  const onDown = useCallback(() => {
    if (!faced) {
      setCoord(curr => canMove('down', curr) ? ({ x: curr.x, y: curr.y + 1 }) : curr);
      setDir('down');
    }
  }, [faced]);

  const onRight = useCallback(() => {
    if (!faced) {
      setCoord(curr => canMove('right', curr) ? ({ x: curr.x + 1, y: curr.y }) : curr);
      setDir('right');
    }
  }, [faced]);

  const onLeft = useCallback(() => {
    if (!faced) {
      setCoord(curr => canMove('left', curr) ? ({ x: curr.x - 1, y: curr.y }) : curr);
      setDir('left');
    }
  }, [faced]);

  const onSee = useCallback(() => setFaced(getFacedCarinha(dir, coord)), [coord, dir]);

  const onUnsee = useCallback(() => setFaced(undefined), []);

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

      {isBehindWall(coord) && <div className={charClass} />}

      <Benches coord={coord} />
      <img
        alt="museu"
        className="planta"
        src={map} 
        style={{
          top: `calc(50% + ${pos.top}px)`,
          left: `calc(50% - ${pos.left}px)`,
        }}
      />
      <Carinhas coord={coord} />

      {!isBehindWall(coord) && <div className={charClass} />}

      <img
        alt="cantos"
        className="planta"
        src={wallCorners} 
        style={{
          top: `calc(50% + ${pos.top}px)`,
          left: `calc(50% - ${pos.left}px)`,
        }}
      />

      {faced ? (
        <>
          <InfoBox carinha={faced} />
          <LeaveButton onUnsee={onUnsee} />
        </>
      ) : (
        <NavigationButtons
          coord={coord}
          dir={dir}
          onUp={onUp}
          onDown={onDown}
          onRight={onRight}
          onLeft={onLeft}
          onSee={onSee}
        />
      )}
    </div>
  );
}

export default Museum;
