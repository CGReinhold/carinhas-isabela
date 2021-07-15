import { isMobile } from 'react-device-detect';
import './HowAreYou.css';
import { carinhas } from '../constants/carinhas';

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
