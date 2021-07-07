import falsidade from '../assets/museu/falsidade.png';
import frieza from '../assets/museu/frieza.png';
import histeria from '../assets/museu/histeria.png';
import ilusao from '../assets/museu/ilusao.png';
import indiferenca from '../assets/museu/indiferenca.png';
import inocencia from '../assets/museu/inocencia.png';
import surpresa from '../assets/museu/surpresa.png';

import credits from '../assets/museu/credits.png';
import { ReactNode } from 'react';

export interface Carinha {
  key: string;
  x: number;
  y: number;
  src: string;
  dir: 'right' | 'left';
  description: ReactNode;
}

const carinhas: Carinha[] = [
  {
    key: 'falsidade',
    x: 4,
    y: 11,
    src: falsidade,
    dir: 'left',
    description: 'Falsidade',
  },
  {
    key: 'frieza',
    x: 4,
    y: 5,
    src: frieza,
    dir: 'right',
    description: 'Frieza',
  },
  {
    key: 'histeria',
    x: 2,
    y: 5,
    src: histeria,
    dir: 'right',
    description: 'Histeria',
  },
  {
    key: 'ilusao',
    x: 11,
    y: 9,
    src: ilusao,
    dir: 'left',
    description: 'Ilusão',
  },
  {
    key: 'indiferenca',
    x: 11,
    y: 7,
    src: indiferenca,
    dir: 'left',
    description: 'Indiferença',
  },
  {
    key: 'inocencia',
    x: 6,
    y: 5,
    src: inocencia,
    dir: 'right',
    description: 'Inocência',
  },
  {
    key: 'surpresa',
    x: 4,
    y: 13,
    src: surpresa,
    dir: 'left',
    description: 'Surpresa',
  },


  {
    key: 'creditos',
    x: 4,
    y: 18,
    src: credits,
    dir: 'left',
    description: (
      <div>
        <p>Carinhas por: Isabela Reinhold</p>
        <p>Museu por: Cleyson Reinhold</p>
      </div>
    ),
  },
];

export default carinhas;

