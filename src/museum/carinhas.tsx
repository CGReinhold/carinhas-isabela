import falsidade from '../assets/museu/falsidade.png';
import frieza from '../assets/museu/frieza.png';
import histeria from '../assets/museu/histeria.png';
import ilusao from '../assets/museu/ilusao.png';
import indiferenca from '../assets/museu/indiferenca.png';
import inocencia from '../assets/museu/inocencia.png';
import surpresa from '../assets/museu/surpresa.png';

export interface Carinha {
  key: string;
  x: number;
  y: number;
  src: string;
  dir: 'right' | 'left';
}

const carinhas: Carinha[] = [
  {
    key: 'falsidade',
    x: 4,
    y: 11,
    src: falsidade,
    dir: 'left',
  },
  {
    key: 'frieza',
    x: 5,
    y: 5,
    src: frieza,
    dir: 'right',
  },
  {
    key: 'histeria',
    x: 3,
    y: 5,
    src: histeria,
    dir: 'right',
  },
  {
    key: 'ilusao',
    x: 11,
    y: 9,
    src: ilusao,
    dir: 'left',
  },
  {
    key: 'indiferenca',
    x: 11,
    y: 7,
    src: indiferenca,
    dir: 'left',
  },
  {
    key: 'inocencia',
    x: 7,
    y: 5,
    src: inocencia,
    dir: 'right',
  },
  {
    key: 'surpresa',
    x: 4,
    y: 13,
    src: surpresa,
    dir: 'left',
  },
];

export default carinhas;

