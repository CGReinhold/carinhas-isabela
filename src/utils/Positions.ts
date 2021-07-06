import { Carinha } from "../museum/carinhas";

export interface Coordinate {
  x: number;
  y: number;
}

export interface Position {
  left: number;
  top: number;
}

const offset = {
  left: 66,
  top: -1336,
};

const HORIZONTAL_MOVE = 64;
const VERTICAL_MOVE = 32;

export const getMapPosition = (coord: Coordinate): Position => {
  return {
    left: offset.left + coord.x * HORIZONTAL_MOVE + coord.y * HORIZONTAL_MOVE,
    top: offset.top + coord.x * VERTICAL_MOVE - coord.y * VERTICAL_MOVE,
  };
};

export const getCarinhaPosition = (charCoord: Coordinate, carinha: Carinha): Position => {
  return {
    left:
      (-carinha.x * HORIZONTAL_MOVE - carinha.y * HORIZONTAL_MOVE) +
      (charCoord.x * HORIZONTAL_MOVE + charCoord.y * HORIZONTAL_MOVE) + 
      HORIZONTAL_MOVE + (carinha.dir === 'right' ? HORIZONTAL_MOVE / 2 : 0),
    top:
      (-carinha.x * VERTICAL_MOVE + carinha.y * VERTICAL_MOVE) +
      (charCoord.x * VERTICAL_MOVE - charCoord.y * VERTICAL_MOVE)
      - VERTICAL_MOVE - (carinha.dir === 'left' ? VERTICAL_MOVE / 2 : 0),
  };
};
