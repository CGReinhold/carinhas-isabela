import './WhoAreWe.css';
import { carinhas } from '../constants/carinhas';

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
        {carinhas.map(carinha => (
          <div key={carinha.name} data-name={carinha.name} className="carrousel-image">
            <img src={carinha.image} alt={carinha.name} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default WhoAreWe;
