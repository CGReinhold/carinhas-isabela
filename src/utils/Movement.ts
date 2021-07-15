import map from '../museum/museumMap';
import carinhas, { ICarinha } from '../museum/carinhas';
import { Coordinate, Move } from "../model";
import { isMobile } from 'react-device-detect';

const allowedTiles = [0, 2, 8];
const blockedMobileTiles = [8];

export const canMoveUp = (coord: Coordinate): boolean => {
  if (coord.y === 1) return false;
  if (isMobile && blockedMobileTiles.includes(map[coord.y - 1][coord.x])) return false;

  return allowedTiles.includes(map[coord.y - 1][coord.x]);
}

export const canMoveDown = (coord: Coordinate): boolean => {
  if (coord.y === map.length - 1) return false;
  if (isMobile && blockedMobileTiles.includes(map[coord.y + 1][coord.x])) return false;

  return allowedTiles.includes(map[coord.y + 1][coord.x]);
}

export const canMoveRight = (coord: Coordinate): boolean => {
  if (coord.x === map[0].length - 2) return false;
  if (isMobile && blockedMobileTiles.includes(map[coord.y][coord.x + 1])) return false;

  return allowedTiles.includes(map[coord.y][coord.x + 1]);
}

export const canMoveLeft = (coord: Coordinate): boolean => {
  if (coord.x === 0) return false;
  if (isMobile && blockedMobileTiles.includes(map[coord.y][coord.x - 1])) return false;

  return allowedTiles.includes(map[coord.y][coord.x - 1]);
}

export const canMove = (move: Move, coord: Coordinate): boolean => {
  if (move === 'up') return canMoveUp(coord);
  if (move === 'down') return canMoveDown(coord);
  if (move === 'left') return canMoveLeft(coord);
  if (move === 'right') return canMoveRight(coord);

  return false;
};

export const isFacingCarinha = (dir: Move, coord: Coordinate): boolean => {
  if (dir === 'up') return carinhas.some(c => c.x === coord.x && c.y === coord.y - 1);
  if (dir === 'right') return carinhas.some(c => c.x === coord.x + 1 && c.y === coord.y);
  if (dir === 'left') return carinhas.some(c => c.x === coord.x - 1 && c.y === coord.y);

  return false;
};

export const isNextToCarinha = (coord: Coordinate): boolean => {
  return carinhas.some(c => (c.x === coord.x && c.y === coord.y - 1) || (c.x === coord.x + 1 && c.y === coord.y));
};

export const getFacedCarinha = (dir: Move, coord: Coordinate): ICarinha | undefined => {
  if (dir === 'up') return carinhas.find(c => c.x === coord.x && c.y === coord.y - 1);
  if (dir === 'down') return carinhas.find(c => c.x === coord.x && c.y === coord.y + 1);
  if (dir === 'left') return carinhas.find(c => c.x === coord.x - 1 && c.y === coord.y);
  if (dir === 'right') return carinhas.find(c => c.x === coord.x + 1 && c.y === coord.y);
  return undefined;
}
