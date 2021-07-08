import map from '../assets/museu/map.png';
import bench from '../assets/museu/bench.png';
import wallCorners from '../assets/museu/wallCorners.png';
import grid from '../assets/museu/grid.png';
import character from '../assets/museu/character.png';
import aButton from '../assets/museu/a.png';
import escButton from '../assets/museu/esc.png';
import arrowButton from '../assets/museu/arrow.png';
import './museum.css';
import { useState } from 'react';
import { useArrowNavigation } from '../hooks/useArrowNavigation';
import { useCallback } from 'react';
import { getMapPosition, getCarinhaPosition, getBenchPosition, isBehindWall } from '../utils/Positions';
import { canMove, canMoveDown, canMoveLeft, canMoveRight, canMoveUp, isFacingCarinha, getFacedCarinha } from '../utils/Movement';
import carinhas, { ICarinha } from './carinhas';
import benches from './benches';
import InfoBox from './infoBox';
import { useKeyPressedOnce } from '../hooks/useKeyPressedOnce';
import { Coordinate, Move } from '../model';

const initialPosition = {
  x: 1,
  y: 13,
};

const Museum = () => {
  const [coord, setCoord] = useState<Coordinate>(initialPosition);
  const [dir, setDir] = useState<Move>('up');
  const [faced, setFaced] = useState<ICarinha | undefined>(undefined);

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

  useArrowNavigation({
    onUp,
    onDown,
    onRight,
    onLeft,
  });

  useKeyPressedOnce('a', onSee);
  useKeyPressedOnce('A', onSee);
  useKeyPressedOnce('Escape', onUnsee)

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

      {isBehindWall(coord) && (
        <img
          alt="you"
          className="character"
          src={character} 
        />
      )}

      {benches.map(b => {
        const posC = getBenchPosition(coord, b);
        return (
          <img
            key={b.key}
            alt={b.key}
            className={'bench' + (b.dir === 'right' ? ' rotate' : '')}
            src={bench}
            style={{
              top: `calc(50% + ${posC.top}px)`,
              left: `calc(50% - ${posC.left}px)`,
            }}
          />
        );
      })}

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
        if (!carinha.src) return null;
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
      {!isBehindWall(coord) && (
        <img
          alt="you"
          className="character"
          src={character} 
        />
      )}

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
          <button className="leave-button" onClick={onUnsee}>
            <img alt='leave' src={escButton} />
          </button>
        </>
      ) : (
        <>
          <section className="move-buttons">
            <button className="arrow-button up" onClick={onUp} disabled={!canMoveUp(coord)}>
              <img alt='up' src={arrowButton} />
            </button>
            <div>
              <button className="arrow-button left" onClick={onLeft} disabled={!canMoveLeft(coord)}>
                <img alt='left' src={arrowButton} />
              </button>
              <button className="arrow-button down" onClick={onDown} disabled={!canMoveDown(coord)}>
                <img alt='down' src={arrowButton} />
              </button>
              <button className="arrow-button right" onClick={onRight} disabled={!canMoveRight(coord)}>
                <img alt='right' src={arrowButton} />
              </button>
            </div>
          </section>

          <button className="see-button" disabled={!isFacingCarinha(dir, coord)} onClick={onSee}>
            <img alt='see' src={aButton} />
          </button>
        </>
      )}
    </div>
  );
}

export default Museum;
