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
        <div className="carrousel-image"><img src={images.img1} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img2} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img3} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img4} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img5} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img6} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img7} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img8} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img9} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img10} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img11} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img12} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img13} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img14} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img15} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img16} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img17} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img18} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img19} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img20} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img21} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img22} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img23} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img24} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img25} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img26} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img27} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img28} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img29} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img30} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img31} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img32} alt="test" /></div>
        <div className="carrousel-image"><img src={images.img33} alt="test" /></div>
      </div>
    </div>
  );
}

export default WhoAreWe;
