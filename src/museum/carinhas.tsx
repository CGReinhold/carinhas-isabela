import artificialismo from '../assets/museu/artificialismo.png';
import calma from '../assets/museu/calma.png';
import crenca from '../assets/museu/crenca.png';
import descrenca from '../assets/museu/descrenca.png';
import despreocupacao from '../assets/museu/despreocupacao.png';
import duvidas from '../assets/museu/duvidas.png';
import carinho from '../assets/museu/carinho.png';
import complexidade from '../assets/museu/complexidade.png';
import falsidade from '../assets/museu/falsidade.png';
import frieza from '../assets/museu/frieza.png';
import histeria from '../assets/museu/histeria.png';
import histeriaBig from '../assets/museu/histeriaBig.png';
import ilusao from '../assets/museu/ilusao.png';
import indiferenca from '../assets/museu/indiferenca.png';
import inocencia from '../assets/museu/inocencia.png';
import miseria from '../assets/museu/miseria.png';
import ocultacao from '../assets/museu/ocultacao.png';
import ordinariedade from '../assets/museu/ordinariedade.png';
import perfeicao from '../assets/museu/perfeicao.png';
import plenitude from '../assets/museu/plenitude.png';
import reflexao from '../assets/museu/reflexao.png';
import surpresa from '../assets/museu/surpresa.png';
import tedio from '../assets/museu/tedio.png';
import tolice from '../assets/museu/tolice.png';
import tranquilidade from '../assets/museu/tranquilidade.png';

import credits from '../assets/museu/credits.png';
import intro from '../assets/museu/intro.png';
import sign from '../assets/museu/sign.png';
import { ReactNode } from 'react';
import News from './infos/news';
import Credits from './infos/credits';
import Carinha from './infos/carinha';
import Intro from './infos/intro';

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
    key: 'duvidas',
    x: 7,
    y: 12,
    src: duvidas,
    dir: 'right',
    description: <Carinha name='Dúvidas' />,
  },
  {
    key: 'calma',
    x: 11,
    y: 16,
    src: calma,
    dir: 'left',
    description: <Carinha name='Calma' />,
  },
  {
    key: 'crenca',
    x: 11,
    y: 19,
    src: crenca,
    dir: 'left',
    description: <Carinha name='Crença' />,
  },
  {
    key: 'descrenca',
    x: 21,
    y: 19,
    src: descrenca,
    dir: 'left',
    description: <Carinha name='Descrença' />,
  },
  {
    key: 'miseria',
    x: 21,
    y: 17,
    src: miseria,
    dir: 'left',
    description: <Carinha name='Miséria' />,
  },
  {
    key: 'despreocupacao',
    x: 19,
    y: 7,
    src: despreocupacao,
    dir: 'right',
    description: <Carinha name='Despreocupação' />,
  },
  {
    key: 'ocultacao',
    x: 21,
    y: 13,
    src: ocultacao,
    dir: 'left',
    description: <Carinha name='Ocultação' />,
  },
  {
    key: 'ordinariedade',
    x: 21,
    y: 11,
    src: ordinariedade,
    dir: 'left',
    description: <Carinha name='Ordinariedade' />,
  },
  {
    key: 'perfeicao',
    x: 21,
    y: 9,
    src: perfeicao,
    dir: 'left',
    description: <Carinha name='Perfeição' />,
  },
  {
    key: 'plenitude',
    x: 26,
    y: 16,
    src: plenitude,
    dir: 'left',
    description: <Carinha name='Plenitude' />,
  },
  {
    key: 'reflexao',
    x: 26,
    y: 14,
    src: reflexao,
    dir: 'left',
    description: <Carinha name='Reflexão' />,
  },
  {
    key: 'tedio',
    x: 26,
    y: 12,
    src: tedio,
    dir: 'left',
    description: <Carinha name='Tédio' />,
  },
  {
    key: 'tolice',
    x: 26,
    y: 19,
    src: tolice,
    dir: 'left',
    description: <Carinha name='Tolice' />,
  },


  {
    key: 'tranquilidade',
    x: 16,
    y: 6,
    src: tranquilidade,
    dir: 'left',
    description: <Carinha name='Tranquilidade' />,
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
    key: 'intro',
    x: 1,
    y: 10,
    src: intro,
    dir: 'right',
    description: <Intro />,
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

