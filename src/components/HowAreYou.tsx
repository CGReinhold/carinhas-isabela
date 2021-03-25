import { isMobile } from "react-device-detect";import './HowAreYou.css';
import images from '../assets';

const carinhas = [
  { image: images.artificialismo, name: "Artificialismo" },
  { image: images.carinho, name: "Carinho" },
  { image: images.complexidade, name: "Complexidade" },
  { image: images.crenca, name: "Crença" },
  { image: images.descrenca, name: "Descrença" },
  { image: images.img6, name: "img6" },
  { image: images.despreocupacao, name: "Despreocupação" },
  { image: images.duvidas, name: "Dúvidas" },
  { image: images.falsidade, name: "Falsidade" },
  { image: images.frieza, name: "Frieza" },
  { image: images.histeria, name: "Histeria" },
  { image: images.ilusao, name: "Ilusão" },
  { image: images.indiferenca, name: "Indiferença" },
  { image: images.inocencia, name: "Inocência" },
  { image: images.miseria, name: "Miséria" },
  { image: images.ocultacao, name: "Ocultação" },
  { image: images.ordinariedade, name: "Ordinariedade" },
  { image: images.perfeicao, name: "Perfeição" },
  { image: images.plenitude, name: "Plenitude" },
  { image: images.reflexao, name: "Reflexão" },
  { image: images.surpresa, name: "Surpresa" },
  { image: images.tedio, name: "Tédio" },
  { image: images.tolice, name: "Tolice" },
  { image: images.tranquilidade, name: "Tranquilidade" },
  { image: images.img25, name: "img25" },
  { image: images.img26, name: "img26" },
  { image: images.img27, name: "img27" },
  { image: images.img28, name: "img28" },
  { image: images.img29, name: "img29" },
  { image: images.img30, name: "img30" },
  { image: images.img31, name: "img31" },
  { image: images.img32, name: "img32" },
  { image: images.img33, name: "img33" },
];

function HowAreYou() {
  const takeRandom = (amount: number) => {
    const shuffled = carinhas.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, amount);
  }

  const carinhasMostradas = isMobile ? takeRandom(20) : carinhas;

  return (
    <div className="how-are-you">
      <h1>Como você está se sentindo?</h1>
      <div className="content">
        {carinhasMostradas.map(carinha => (
          <div key={carinha.name} data-name={carinha.name} className="image-container">
            <img src={carinha.image} alt={carinha.name} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowAreYou;
