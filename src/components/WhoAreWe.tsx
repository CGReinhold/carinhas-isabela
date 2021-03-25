import './WhoAreWe.css';
import images from '../assets';

function WhoAreWe() {
  return (
    <div className="info-content" id="quem-somos">
      <h3>Quem somos?</h3>
      <div className="description">
        <p>Nós somos Carinhas, mas não apenas isto.</p>
        <p>Somos carinhas que representam os sentimentos humanos.</p>
        <p>Somos sentimentos, sensações, percepções.</p>
        <p>Tentamos ser aquilo que os humanos são: Complexos.</p>
        <p>Para nos definir você deve tentar definir um sentimento, afinal é isso que nós pretendemos ser.</p>
        <p className="margin-paragraph">Se permita e nos permita.</p>
      </div>
      <div className="face-carrousel">
        <div className="carrousel-image"><img src={images.artificialismo} alt="Artificialismo" /></div>
        <div className="carrousel-image"><img src={images.carinho} alt="Carinho" /></div>
        <div className="carrousel-image"><img src={images.complexidade} alt="Complexidade" /></div>
        <div className="carrousel-image"><img src={images.crenca} alt="Crença" /></div>
        <div className="carrousel-image"><img src={images.descrenca} alt="Descrença" /></div>
        <div className="carrousel-image"><img src={images.img6} alt="img6" /></div>
        <div className="carrousel-image"><img src={images.despreocupacao} alt="Despreocupação" /></div>
        <div className="carrousel-image"><img src={images.duvidas} alt="Dúvidas" /></div>
        <div className="carrousel-image"><img src={images.falsidade} alt="Falsidade" /></div>
        <div className="carrousel-image"><img src={images.frieza} alt="Frieza" /></div>
        <div className="carrousel-image"><img src={images.histeria} alt="Histeria" /></div>
        <div className="carrousel-image"><img src={images.ilusao} alt="Ilusão" /></div>
        <div className="carrousel-image"><img src={images.indiferenca} alt="Indiferença" /></div>
        <div className="carrousel-image"><img src={images.inocencia} alt="Inocência" /></div>
        <div className="carrousel-image"><img src={images.miseria} alt="Miséria" /></div>
        <div className="carrousel-image"><img src={images.ocultacao} alt="Ocultação" /></div>
        <div className="carrousel-image"><img src={images.ordinariedade} alt="Ordinariedade" /></div>
        <div className="carrousel-image"><img src={images.perfeicao} alt="Perfeição" /></div>
        <div className="carrousel-image"><img src={images.plenitude} alt="Plenitude" /></div>
        <div className="carrousel-image"><img src={images.reflexao} alt="Reflexão" /></div>
        <div className="carrousel-image"><img src={images.surpresa} alt="Surpresa" /></div>
        <div className="carrousel-image"><img src={images.tedio} alt="Tédio" /></div>
        <div className="carrousel-image"><img src={images.tolice} alt="Tolice" /></div>
        <div className="carrousel-image"><img src={images.tranquilidade} alt="Tranquilidade" /></div>
        <div className="carrousel-image"><img src={images.img25} alt="img25" /></div>
        <div className="carrousel-image"><img src={images.img26} alt="img26" /></div>
        <div className="carrousel-image"><img src={images.img27} alt="img27" /></div>
        <div className="carrousel-image"><img src={images.img28} alt="img28" /></div>
        <div className="carrousel-image"><img src={images.img29} alt="img29" /></div>
        <div className="carrousel-image"><img src={images.img30} alt="img30" /></div>
        <div className="carrousel-image"><img src={images.img31} alt="img31" /></div>
        <div className="carrousel-image"><img src={images.img32} alt="img32" /></div>
        <div className="carrousel-image"><img src={images.img33} alt="img33" /></div>
      </div>
    </div>
  );
}

export default WhoAreWe;
