import falsidade from '../assets/museu/falsidade.png';
import frieza from '../assets/museu/frieza.png';
import histeria from '../assets/museu/histeria.png';
import histeriaBig from '../assets/museu/histeriaBig.png';
import ilusao from '../assets/museu/ilusao.png';
import indiferenca from '../assets/museu/indiferenca.png';
import inocencia from '../assets/museu/inocencia.png';
import surpresa from '../assets/museu/surpresa.png';
import carinho from '../assets/museu/carinho.png';
import complexidade from '../assets/museu/complexidade.png';
import artificialismo from '../assets/museu/artificialismo.png';

import credits from '../assets/museu/credits.png';
import sign from '../assets/museu/sign.png';
import { ReactNode } from 'react';
import News from './infos/news';
import Credits from './infos/credits';
import Carinha from './infos/carinha';

export interface ICarinha {
  key: string;
  x: number;
  y: number;
  src?: string;
  dir: 'right' | 'left';
  isOnFloor?: boolean;
  description: ReactNode;
}

const carinhas: ICarinha[] = [
  {
    key: 'falsidade',
    x: 4,
    y: 11,
    src: falsidade,
    dir: 'left',
    description: <Carinha name='Falsidade' />,
  },
  {
    key: 'frieza',
    x: 4,
    y: 5,
    src: frieza,
    dir: 'right',
    description: <Carinha name='Frieza' />,
  },
  {
    key: 'histeria',
    x: 2,
    y: 5,
    src: histeria,
    dir: 'right',
    description: <Carinha name='Histeria' image={histeriaBig} />,
  },
  {
    key: 'ilusao',
    x: 11,
    y: 9,
    src: ilusao,
    dir: 'left',
    description: <Carinha name='Ilusão' />,
  },
  {
    key: 'indiferenca',
    x: 11,
    y: 7,
    src: indiferenca,
    dir: 'left',
    description: <Carinha name='Indiferença' />,
  },
  {
    key: 'inocencia',
    x: 6,
    y: 5,
    src: inocencia,
    dir: 'right',
    description: <Carinha name='Inocência' />,
  },
  {
    key: 'surpresa',
    x: 4,
    y: 13,
    src: surpresa,
    dir: 'left',
    description: <Carinha name='Surpresa' />,
  },
  {
    key: 'carinho',
    x: 8,
    y: 5,
    src: carinho,
    dir: 'right',
    description: <Carinha name='Carinho' />,
  },
  {
    key: 'complexidade',
    x: 10,
    y: 5,
    src: complexidade,
    dir: 'right',
    description: <Carinha name='Complexidade' />,
  },
  {
    key: 'artificialismo',
    x: 11,
    y: 14,
    src: artificialismo,
    dir: 'left',
    description: <Carinha name='Artificialismo' />,
  },


  {
    key: 'creditos',
    x: 4,
    y: 18,
    src: credits,
    dir: 'left',
    description: <Credits />,
  },

  {
    key: 'novidades',
    x: 31,
    y: 3,
    src: sign,
    dir: 'right',
    isOnFloor: true,
    description: <News />,
  },
  {
    key: 'novidades 2',
    x: 32,
    y: 3,
    dir: 'right',
    isOnFloor: true,
    description: <News />,
  },
];

export default carinhas;

