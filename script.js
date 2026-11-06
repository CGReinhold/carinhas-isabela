'use strict';

/* ------------------------------------------------------------------ *
 * Museum map
 * ------------------------------------------------------------------ */

// 0 = free, 1 = wall, 2 = door, 3 = bench, 8 = sign
const MAP = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,4,4,1,],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,4,4,1,],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,2,0,0,0,0,0,0,0,0,0,4,4,1,],
  [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,3,3,3,0,0,0,0,0,0,1,],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,],
  [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,],
  [0,0,3,3,3,0,0,0,0,3,0,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,],
  [0,0,0,0,0,0,0,0,0,3,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,],
  [0,0,0,0,0,0,0,0,0,3,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,],
  [1,1,2,1,1,0,0,0,0,0,0,1,0,0,0,0,0,3,3,3,0,1,0,0,0,0,0,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,1,1,2,1,1,0,0,0,0,0,0,1,],
  [0,0,0,0,1,1,1,1,1,2,1,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,3,0,0,3,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,3,0,0,3,0,1,],
  [0,0,0,0,1,0,0,0,3,0,0,1,0,0,0,0,0,0,0,0,0,2,0,0,0,0,1,0,3,0,0,3,0,1,],
  [1,1,2,1,1,0,0,0,3,0,0,1,0,0,0,0,0,0,0,0,0,1,0,3,0,0,1,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,3,0,0,1,0,0,0,0,0,0,3,0,0,1,0,3,0,0,1,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,2,0,0,0,0,0,0,3,0,0,1,0,3,0,0,2,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,3,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,],
  [0,0,0,0,1,0,0,0,0,0,0,1,3,3,3,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,],
];

const FLOOR_FREE = 0;
const FLOOR_DOOR = 2;
const FLOOR_BENCH = 3;
const FLOOR_SIGN = 8;

const ALLOWED_TILES = [FLOOR_FREE, FLOOR_DOOR, FLOOR_SIGN, FLOOR_BENCH];
const BLOCKED_MOBILE_TILES = [FLOOR_SIGN];

/* ------------------------------------------------------------------ *
 * Geometry
 * ------------------------------------------------------------------ */

const HORIZONTAL_MOVE = 64;
const VERTICAL_MOVE = 32;
const OFFSET = { left: 66, top: -1336 };
const INITIAL_POSITION = { x: 1, y: 11 };

const getMapPosition = (coord) => ({
  left: OFFSET.left + coord.x * HORIZONTAL_MOVE + coord.y * HORIZONTAL_MOVE,
  top: OFFSET.top + coord.x * VERTICAL_MOVE - coord.y * VERTICAL_MOVE,
});

const getCarinhaPosition = (charCoord, carinha) => ({
  left:
    (-carinha.x * HORIZONTAL_MOVE - carinha.y * HORIZONTAL_MOVE) +
    (charCoord.x * HORIZONTAL_MOVE + charCoord.y * HORIZONTAL_MOVE) +
    HORIZONTAL_MOVE - (carinha.dir === 'right' ? HORIZONTAL_MOVE / 2 : 0) -
    (carinha.isOnFloor ? HORIZONTAL_MOVE / 2 : 0),
  top:
    (-carinha.x * VERTICAL_MOVE + carinha.y * VERTICAL_MOVE) +
    (charCoord.x * VERTICAL_MOVE - charCoord.y * VERTICAL_MOVE) -
    VERTICAL_MOVE - (carinha.isOnFloor ? 0 : VERTICAL_MOVE),
});

const getBenchPosition = (charCoord, bench) => ({
  left:
    (-bench.x * HORIZONTAL_MOVE - bench.y * HORIZONTAL_MOVE) +
    (charCoord.x * HORIZONTAL_MOVE + charCoord.y * HORIZONTAL_MOVE),
  top:
    (-bench.x * VERTICAL_MOVE + bench.y * VERTICAL_MOVE) +
    (charCoord.x * VERTICAL_MOVE - charCoord.y * VERTICAL_MOVE) - 15,
});

const isBehindWall = (coord) => {
  try {
    const bottom = MAP[coord.y + 1][coord.x];
    const left = MAP[coord.y][coord.x - 1];
    const bottomLeft = MAP[coord.y + 1][coord.x - 1];
    const checks = [bottom, left, bottomLeft];

    return checks.some((tile) => tile === 1 || tile === 2);
  } catch (e) {
    return false;
  }
};

const isSeated = (coord) => {
  try {
    return MAP[coord.y][coord.x] === FLOOR_BENCH;
  } catch (e) {
    return false;
  }
};

const getDirectionClass = (coord, dir) => {
  if (!isSeated(coord)) return dir;

  switch (dir) {
    case 'up': return 'sit-down';
    case 'down': return 'sit-up';
    case 'right': return 'sit-left';
    case 'left': return 'sit-right';
    default: return dir;
  }
};

/* ------------------------------------------------------------------ *
 * Movement rules
 * ------------------------------------------------------------------ */

const isMobile = (() => {
  const ua = navigator.userAgent || '';
  const iPadOS =
    navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints > 1 &&
    !window.MSStream;

  return iPadOS || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet|Silk|Kindle/i.test(ua);
})();

const canMoveUp = (coord, dir) => {
  if (coord.y === 1) return false;
  if (isMobile && BLOCKED_MOBILE_TILES.includes(MAP[coord.y - 1][coord.x])) return false;

  if (MAP[coord.y][coord.x] === FLOOR_BENCH) {
    return dir === 'down';
  }

  return ALLOWED_TILES.includes(MAP[coord.y - 1][coord.x]);
};

const canMoveDown = (coord, dir) => {
  if (coord.y === MAP.length - 1) return false;
  if (isMobile && BLOCKED_MOBILE_TILES.includes(MAP[coord.y + 1][coord.x])) return false;

  if (MAP[coord.y][coord.x] === FLOOR_BENCH) {
    return dir === 'up';
  }

  return ALLOWED_TILES.includes(MAP[coord.y + 1][coord.x]);
};

const canMoveRight = (coord, dir) => {
  if (coord.x === MAP[0].length - 2) return false;
  if (isMobile && BLOCKED_MOBILE_TILES.includes(MAP[coord.y][coord.x + 1])) return false;

  if (MAP[coord.y][coord.x] === FLOOR_BENCH) {
    return dir === 'left';
  }

  return ALLOWED_TILES.includes(MAP[coord.y][coord.x + 1]);
};

const canMoveLeft = (coord, dir) => {
  if (coord.x === 0) return false;
  if (isMobile && BLOCKED_MOBILE_TILES.includes(MAP[coord.y][coord.x - 1])) return false;

  if (MAP[coord.y][coord.x] === FLOOR_BENCH) {
    return dir === 'right';
  }

  return ALLOWED_TILES.includes(MAP[coord.y][coord.x - 1]);
};

const canMove = (move, coord, dir) => {
  if (move === 'up') return canMoveUp(coord, dir);
  if (move === 'down') return canMoveDown(coord, dir);
  if (move === 'left') return canMoveLeft(coord, dir);
  if (move === 'right') return canMoveRight(coord, dir);

  return false;
};

/* ------------------------------------------------------------------ *
 * Language
 * ------------------------------------------------------------------ */

const LANGUAGE = window.location.pathname.substring(1) === 'en' ? 'en' : 'pt';

const TEXT = {
  pt: {
    intro: [
      'Este é um museu digital.',
      'Aqui são expostas obras criadas por Isabela Reinhold.',
      'Utilize as setas para navegar pelo museu e aperte "A" para saber mais sobre cada obra.',
    ],
    interactive: [
      'Esta é uma área interativa.',
      'Escolha um quadro e faça a sua própria obra.',
    ],
    blocked: 'Esta área só está aberta para experiência desktop.',
    news: 'Aguarde para novas exposições.',
    credits: {
      paintings: 'Carinhas por:',
      museum: 'Museu por:',
    },
    email: {
      description: 'Adicione seu email para saber de novas exposições',
      send: 'Enviar',
      sent: 'Enviado!',
    },
  },
  en: {
    intro: [
      'This is a digital museum.',
      'Here you can see paintings by Isabela Reinhold.',
      'Use the arrow keys to navigate and press "A" to know more about the paintings.',
    ],
    interactive: [
      'This is an interactive area.',
      'Pick a frame and do your own painting.',
    ],
    blocked: 'This area is exclusive for desktop users',
    news: 'Wait for new exhibitions.',
    credits: {
      paintings: 'Paintings by:',
      museum: 'Museum by:',
    },
    email: {
      description: 'Add your email to be notified of new exhibitions',
      send: 'Send',
      sent: 'Sent!',
    },
  },
};

const T = TEXT[LANGUAGE];

/* ------------------------------------------------------------------ *
 * Museum contents
 * ------------------------------------------------------------------ */

const EMOTIONS = [
  { key: 'falsidade', name: 'Falsidade', x: 4, y: 11, dir: 'left' },
  { key: 'frieza', name: 'Frieza', x: 4, y: 5, dir: 'right' },
  { key: 'histeria', name: 'Histeria', x: 2, y: 5, dir: 'right' },
  { key: 'ilusao', name: 'Ilusão', x: 11, y: 9, dir: 'left' },
  { key: 'indiferenca', name: 'Indiferença', x: 11, y: 7, dir: 'left' },
  { key: 'inocencia', name: 'Inocência', x: 6, y: 5, dir: 'right' },
  { key: 'surpresa', name: 'Surpresa', x: 4, y: 13, dir: 'left' },
  { key: 'carinho', name: 'Carinho', x: 8, y: 5, dir: 'right' },
  { key: 'complexidade', name: 'Complexidade', x: 10, y: 5, dir: 'right' },
  { key: 'artificialismo', name: 'Artificialismo', x: 11, y: 14, dir: 'left' },
  { key: 'duvidas', name: 'Dúvidas', x: 7, y: 12, dir: 'right' },
  { key: 'calma', name: 'Calma', x: 11, y: 16, dir: 'left' },
  { key: 'crenca', name: 'Crença', x: 11, y: 19, dir: 'left' },
  { key: 'descrenca', name: 'Descrença', x: 21, y: 19, dir: 'left' },
  { key: 'miseria', name: 'Miséria', x: 21, y: 17, dir: 'left' },
  { key: 'despreocupacao', name: 'Despreocupação', x: 19, y: 7, dir: 'right' },
  { key: 'ocultacao', name: 'Ocultação', x: 21, y: 13, dir: 'left' },
  { key: 'ordinariedade', name: 'Ordinariedade', x: 21, y: 11, dir: 'left' },
  { key: 'perfeicao', name: 'Perfeição', x: 21, y: 9, dir: 'left' },
  { key: 'plenitude', name: 'Plenitude', x: 26, y: 16, dir: 'left' },
  { key: 'reflexao', name: 'Reflexão', x: 26, y: 14, dir: 'left' },
  { key: 'tedio', name: 'Tédio', x: 26, y: 12, dir: 'left' },
  { key: 'tolice', name: 'Tolice', x: 26, y: 19, dir: 'left' },
  { key: 'tranquilidade', name: 'Tranquilidade', x: 16, y: 6, dir: 'left' },
  { key: 'diversao', name: 'Diversão', x: 14, y: 5, dir: 'right' },
  { key: 'euforia', name: 'Euforia', x: 17, y: 7, dir: 'right' },
  { key: 'criatividade', name: 'Criatividade', x: 33, y: 19, dir: 'left' },
  { key: 'devaneio', name: 'Devaneio', x: 33, y: 17, dir: 'left' },
  { key: 'leveza', name: 'Leveza', x: 33, y: 15, dir: 'left' },
  { key: 'paranoia', name: 'Paranoia', x: 33, y: 13, dir: 'left' },
  { key: 'sossego', name: 'Sossego', x: 33, y: 11, dir: 'left' },
  { key: 'mudanca', name: 'Mudança', x: 24, y: 7, dir: 'right' },
  { key: 'pavor', name: 'Pavor', x: 26, y: 7, dir: 'right' },
];

const CARINHAS = EMOTIONS.map((emotion) => ({
  ...emotion,
  type: 'carinha',
  src: `assets/${emotion.key}.png`,
  bigSrc: `assets/${emotion.key}Big.png`,
}));

CARINHAS.push(
  { key: 'creditos', x: 4, y: 18, src: 'assets/credits.png', dir: 'left', type: 'credits' },
  { key: 'intro', x: 1, y: 10, src: 'assets/intro.png', dir: 'right', type: 'intro' },
  { key: 'novidades', x: 31, y: 3, src: 'assets/sign.png', dir: 'right', isOnFloor: true, type: 'news' },
  { key: 'novidades 2', x: 32, y: 3, dir: 'right', isOnFloor: true, type: 'news' },
  { key: 'interactive-intro', x: 19, y: 0, src: 'assets/intro.png', dir: 'right', type: 'interactive' },
);

for (let index = 0; index < 8; index += 1) {
  CARINHAS.push({
    key: `interactive-${index + 1}`,
    x: 16 - index * 2,
    y: 0,
    src: 'assets/painting.png',
    dir: 'right',
    type: 'custom',
    index,
  });
}

if (isMobile) {
  CARINHAS.push({
    key: 'mobile-warning',
    x: 20,
    y: 3,
    src: 'assets/warning.png',
    dir: 'left',
    isOnFloor: true,
    type: 'blocked',
  });
}

const BENCHES = [
  { key: '1', x: 4, y: 3, dir: 'left' },
  { key: '2', x: 13, y: 16, dir: 'left' },
  { key: '3', x: 19, y: 6, dir: 'left' },
  { key: '4', x: 26, y: 0, dir: 'left' },
  { key: '5', x: 10, y: 4, dir: 'right' },
  { key: '6', x: 9, y: 12, dir: 'right' },
  { key: '7', x: 19, y: 14, dir: 'right' },
  { key: '8', x: 24, y: 13, dir: 'right' },
  { key: '9', x: 29, y: 10, dir: 'right' },
  { key: '10', x: 32, y: 10, dir: 'right' },
];

const isFacingCarinha = (dir, coord) => {
  if (dir === 'up') return CARINHAS.some((c) => c.x === coord.x && c.y === coord.y - 1);
  if (dir === 'right') return CARINHAS.some((c) => c.x === coord.x + 1 && c.y === coord.y);
  if (dir === 'left') return CARINHAS.some((c) => c.x === coord.x - 1 && c.y === coord.y);

  return false;
};

const isNextToCarinha = (coord) => CARINHAS.some(
  (c) => (c.x === coord.x && c.y === coord.y - 1) ||
    (c.x === coord.x + 1 && c.y === coord.y),
);

const getFacedCarinha = (dir, coord) => {
  if (dir === 'up') return CARINHAS.find((c) => c.x === coord.x && c.y === coord.y - 1);
  if (dir === 'down') return CARINHAS.find((c) => c.x === coord.x && c.y === coord.y + 1);
  if (dir === 'left') return CARINHAS.find((c) => c.x === coord.x - 1 && c.y === coord.y);
  if (dir === 'right') return CARINHAS.find((c) => c.x === coord.x + 1 && c.y === coord.y);
  return undefined;
};

/* ------------------------------------------------------------------ *
 * State
 * ------------------------------------------------------------------ */

let coord = { ...INITIAL_POSITION };
let dir = 'up';
let started = false;
let faced = null;

let infoContainer = null;
let leaveButton = null;
let currentPainting = null;

/* ------------------------------------------------------------------ *
 * DOM setup
 * ------------------------------------------------------------------ */

const root = document.getElementById('root');
const museum = document.createElement('div');
museum.className = 'museu';
root.appendChild(museum);

const createMapImage = (alt, src) => {
  const img = document.createElement('img');
  img.alt = alt;
  img.className = 'planta';
  img.src = src;
  return img;
};

const gridImage = createMapImage('grid', 'assets/grid.png');
const mapImage = createMapImage('museu', 'assets/map.png');
const wallImage = createMapImage('cantos', 'assets/wallCorners.png');

museum.appendChild(gridImage);

// Marker used to place the character behind the benches (when it walks
// behind a wall).
const benchesMarker = document.createComment('benches');
museum.appendChild(benchesMarker);

const benchElements = BENCHES.map((bench) => {
  const img = document.createElement('img');
  img.alt = bench.key;
  img.className = `bench${bench.dir === 'right' ? ' rotate' : ''}`;
  img.src = 'assets/bench.png';
  museum.appendChild(img);
  return { bench, img };
});

museum.appendChild(mapImage);

const carinhaElements = [];

CARINHAS.forEach((carinha) => {
  if (!carinha.src) return;

  const img = document.createElement('img');
  img.alt = carinha.key;
  img.className = 'carinha';
  img.src = carinha.src;
  museum.appendChild(img);
  carinhaElements.push({ carinha, img });
});

museum.appendChild(wallImage);

const character = document.createElement('div');
character.className = 'character up animate';

/* ------------------------------------------------------------------ *
 * Positioning / rendering
 * ------------------------------------------------------------------ */

const setPosition = (element, position) => {
  element.style.top = `calc(50% + ${position.top}px)`;
  element.style.left = `calc(50% - ${position.left}px)`;
};

let characterBehind = null;

const placeCharacter = (behind) => {
  if (characterBehind === behind && character.parentNode === museum) return;

  characterBehind = behind;

  if (behind) {
    museum.insertBefore(character, benchesMarker);
  } else {
    museum.insertBefore(character, wallImage);
  }
};

const updateButtons = () => {
  if (!upButton) return;

  const facesCarinha = isNextToCarinha(coord);

  upButton.disabled = !canMoveUp(coord, dir) && !facesCarinha;
  leftButton.disabled = !canMoveLeft(coord, dir);
  downButton.disabled = !canMoveDown(coord, dir);
  rightButton.disabled = !canMoveRight(coord, dir) && !facesCarinha;
  seeButton.disabled = !isFacingCarinha(dir, coord);
};

const renderScene = () => {
  const position = getMapPosition(coord);

  setPosition(gridImage, position);
  setPosition(mapImage, position);
  setPosition(wallImage, position);

  benchElements.forEach(({ bench, img }) => {
    setPosition(img, getBenchPosition(coord, bench));
  });

  carinhaElements.forEach(({ carinha, img }) => {
    setPosition(img, getCarinhaPosition(coord, carinha));
  });

  character.className = `character ${getDirectionClass(coord, dir)} ${started ? '' : 'animate'}`;
  placeCharacter(isBehindWall(coord));
  updateButtons();
};

/* ------------------------------------------------------------------ *
 * Info box contents
 * ------------------------------------------------------------------ */

const createEmailForm = () => {
  const form = document.createElement('form');
  form.className = 'email';

  const description = document.createElement('p');
  description.textContent = T.email.description;

  const row = document.createElement('div');

  const input = document.createElement('input');
  input.placeholder = 'email';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = T.email.send;

  row.appendChild(input);
  row.appendChild(button);

  form.appendChild(description);
  form.appendChild(row);

  let sent = false;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (sent) return;

    sent = true;
    const confirmation = document.createElement('span');
    confirmation.textContent = T.email.sent;
    form.appendChild(confirmation);
  });

  return form;
};

const createParagraphs = (lines) => lines
  .map((line) => `<p>${line}</p>`)
  .join('');

const COLUMN_COUNT = 32;
const ROW_COUNT = 32;
const PALETTE = [
  '#000000', '#333333', '#4d4d4d',
  '#666666', '#808080', '#999999',
  '#b3b3b3', '#cccccc', '#ffffff',
  '#9f0500', '#d33115', '#f44e3b',
  '#c45100', '#e27300', '#fe9200',
  '#fb9e00', '#fcc400', '#fcdc00',
  '#808900', '#b0bc00', '#dbdf00',
  '#194d33', '#68bc00', '#a4dd00',
  '#0c797d', '#16a5a5', '#68ccca',
  '#0062b1', '#009ce0', '#73d8ff',
  '#653294', '#7b64ff', '#aea1ff',
  '#ab149e', '#fa28ff', '#fda1ff',
];

const paintingStorageKey = (id) => `museu:${id}`;

const createEmptyGrid = () => Array.from(
  { length: ROW_COUNT },
  () => Array.from({ length: COLUMN_COUNT }, () => ''),
);

const loadGrid = (id) => {
  try {
    const raw = localStorage.getItem(paintingStorageKey(id));

    if (!raw) return createEmptyGrid();

    const data = JSON.parse(raw);
    const grid = createEmptyGrid();

    if (!Array.isArray(data)) return grid;

    for (let row = 0; row < ROW_COUNT; row += 1) {
      if (!Array.isArray(data[row])) continue;

      for (let column = 0; column < COLUMN_COUNT; column += 1) {
        if (typeof data[row][column] === 'string') {
          grid[row][column] = data[row][column];
        }
      }
    }

    return grid;
  } catch (e) {
    return createEmptyGrid();
  }
};

const savePainting = () => {
  if (!currentPainting) return;

  clearTimeout(currentPainting.saveTimer);

  try {
    localStorage.setItem(
      paintingStorageKey(currentPainting.id),
      JSON.stringify(currentPainting.grid),
    );
  } catch (e) {
    // Storage may be unavailable (private mode, quota, etc).
  }
};

const schedulePaintingSave = () => {
  if (!currentPainting) return;

  clearTimeout(currentPainting.saveTimer);
  currentPainting.saveTimer = setTimeout(savePainting, 300);
};

const createPainting = (carinha) => {
  const wrapper = document.createElement('div');
  wrapper.appendChild(document.createTextNode(carinha.key));

  const container = document.createElement('div');
  container.className = 'paint-container';
  wrapper.appendChild(container);

  const grid = loadGrid(carinha.key);
  currentPainting = { id: carinha.key, grid, saveTimer: null };

  let color = '#000000';
  let selectedSwatch = null;

  const gridElement = document.createElement('div');
  gridElement.className = 'grid';

  const cells = [];
  const fragment = document.createDocumentFragment();

  for (let row = 0; row < ROW_COUNT; row += 1) {
    const rowCells = [];

    for (let column = 0; column < COLUMN_COUNT; column += 1) {
      const cell = document.createElement('div');
      cell.dataset.row = row;
      cell.dataset.column = column;

      if (grid[row][column]) {
        cell.style.backgroundColor = grid[row][column];
      }

      rowCells.push(cell);
      fragment.appendChild(cell);
    }

    cells.push(rowCells);
  }

  gridElement.appendChild(fragment);

  const paintCell = (cell) => {
    const row = Number(cell.dataset.row);
    const column = Number(cell.dataset.column);

    grid[row][column] = color;
    cell.style.backgroundColor = color;
    schedulePaintingSave();
  };

  const cellFromEvent = (event) => {
    const cell = event.target;

    if (!cell || cell.parentNode !== gridElement) return null;

    return cell;
  };

  gridElement.addEventListener('mousedown', (event) => {
    const cell = cellFromEvent(event);
    if (cell) paintCell(cell);
  });

  gridElement.addEventListener('mouseover', (event) => {
    if (event.buttons !== 1) return;

    const cell = cellFromEvent(event);
    if (cell) paintCell(cell);
  });

  gridElement.addEventListener('click', (event) => {
    const cell = cellFromEvent(event);
    if (cell) paintCell(cell);
  });

  const paletteElement = document.createElement('div');
  paletteElement.className = 'palette';

  PALETTE.forEach((paletteColor) => {
    const swatch = document.createElement('div');
    swatch.style.backgroundColor = paletteColor;

    if (paletteColor === color) {
      swatch.className = 'selected';
      selectedSwatch = swatch;
    }

    swatch.addEventListener('click', () => {
      color = paletteColor;

      if (selectedSwatch) selectedSwatch.className = '';
      swatch.className = 'selected';
      selectedSwatch = swatch;
    });

    paletteElement.appendChild(swatch);
  });

  container.appendChild(gridElement);
  container.appendChild(paletteElement);

  return wrapper;
};

const buildDescription = (carinha) => {
  const wrapper = document.createElement('div');

  switch (carinha.type) {
    case 'carinha': {
      const image = document.createElement('img');
      image.className = 'big-face';
      image.alt = carinha.name;
      image.src = carinha.bigSrc;

      const name = document.createElement('p');
      name.textContent = carinha.name;

      wrapper.appendChild(image);
      wrapper.appendChild(name);
      break;
    }

    case 'credits':
      wrapper.innerHTML = `
        <p>${T.credits.paintings} <a href="https://www.instagram.com/carinhas.co/">Isabela Reinhold</a></p>
        <p>${T.credits.museum} <a href="https://cgreinhold.dev/">Cleyson Reinhold</a></p>
      `;
      wrapper.appendChild(createEmailForm());
      break;

    case 'intro':
      wrapper.innerHTML = createParagraphs(T.intro);
      break;

    case 'interactive':
      wrapper.innerHTML = createParagraphs(T.interactive);
      break;

    case 'news':
      wrapper.innerHTML = `<p>${T.news}</p>`;
      wrapper.appendChild(createEmailForm());
      break;

    case 'blocked':
      wrapper.innerHTML = `<p>${T.blocked}</p>`;
      break;

    case 'custom':
      wrapper.appendChild(createPainting(carinha));
      break;

    default:
      break;
  }

  return wrapper;
};

const openInfo = (carinha) => {
  if (!carinha || faced === carinha) return;

  if (faced) closeInfo();

  faced = carinha;

  navRoot.remove();
  seeButton.remove();

  infoContainer = document.createElement('div');
  infoContainer.className = 'info-box-container';

  const infoBox = document.createElement('div');
  infoBox.className = 'info-box';
  infoBox.appendChild(buildDescription(carinha));
  infoContainer.appendChild(infoBox);

  museum.appendChild(infoContainer);

  leaveButton = document.createElement('button');
  leaveButton.className = 'leave-button';

  const leaveImage = document.createElement('img');
  leaveImage.alt = 'leave';
  leaveImage.src = 'assets/esc.png';

  leaveButton.appendChild(leaveImage);
  leaveButton.addEventListener('click', closeInfo);

  museum.appendChild(leaveButton);
};

const closeInfo = () => {
  if (!faced) return;

  if (currentPainting) {
    savePainting();
    currentPainting = null;
  }

  faced = null;

  if (infoContainer) {
    infoContainer.remove();
    infoContainer = null;
  }

  if (leaveButton) {
    leaveButton.remove();
    leaveButton = null;
  }

  museum.appendChild(navRoot);
  museum.appendChild(seeButton);
  updateButtons();
};

/* ------------------------------------------------------------------ *
 * Navigation controls
 * ------------------------------------------------------------------ */

const createArrowButton = (direction) => {
  const button = document.createElement('button');
  button.className = `arrow-button ${direction}`;

  const image = document.createElement('img');
  image.alt = direction;
  image.src = 'assets/arrow.png';

  button.appendChild(image);
  return button;
};

const navRoot = document.createElement('section');
navRoot.className = 'move-buttons';

const upButton = createArrowButton('up');
const leftButton = createArrowButton('left');
const downButton = createArrowButton('down');
const rightButton = createArrowButton('right');

const horizontalButtons = document.createElement('div');
horizontalButtons.appendChild(leftButton);
horizontalButtons.appendChild(downButton);
horizontalButtons.appendChild(rightButton);

navRoot.appendChild(upButton);
navRoot.appendChild(horizontalButtons);

const seeButton = document.createElement('button');
seeButton.className = 'see-button';

const seeImage = document.createElement('img');
seeImage.alt = 'see';
seeImage.src = 'assets/a.png';

seeButton.appendChild(seeImage);

/* ------------------------------------------------------------------ *
 * Actions
 * ------------------------------------------------------------------ */

const move = (direction) => {
  if (!started || faced) return;

  if (canMove(direction, coord, dir)) {
    const next = { ...coord };

    if (direction === 'up') next.y -= 1;
    if (direction === 'down') next.y += 1;
    if (direction === 'left') next.x -= 1;
    if (direction === 'right') next.x += 1;

    coord = next;
    dir = direction;
    renderScene();
    return;
  }

  if (!isSeated(coord) && dir !== direction) {
    dir = direction;
    renderScene();
  }
};

const see = () => {
  if (faced) return;

  const target = getFacedCarinha(dir, coord);

  if (target) openInfo(target);
};

upButton.addEventListener('click', () => move('up'));
leftButton.addEventListener('click', () => move('left'));
downButton.addEventListener('click', () => move('down'));
rightButton.addEventListener('click', () => move('right'));
seeButton.addEventListener('click', see);

/* ------------------------------------------------------------------ *
 * Keyboard
 * ------------------------------------------------------------------ */

const pressedKeys = new Set();

window.addEventListener('keydown', (event) => {
  const key = event.key;

  if (pressedKeys.has(key)) return;

  pressedKeys.add(key);

  if (faced) {
    if (key === 'Escape') closeInfo();
    return;
  }

  if (key === 'ArrowUp') move('up');
  else if (key === 'ArrowDown') move('down');
  else if (key === 'ArrowLeft') move('left');
  else if (key === 'ArrowRight') move('right');
  else if (key === 'a' || key === 'A') see();
});

window.addEventListener('keyup', (event) => {
  pressedKeys.delete(event.key);
});

window.addEventListener('beforeunload', savePainting);

/* ------------------------------------------------------------------ *
 * Start
 * ------------------------------------------------------------------ */

renderScene();

museum.appendChild(navRoot);
museum.appendChild(seeButton);

setTimeout(() => {
  started = true;
  renderScene();

  const intro = CARINHAS.find((carinha) => carinha.key === 'intro');
  if (intro) openInfo(intro);
}, 1100);
