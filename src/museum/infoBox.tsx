import './infoBox.css';
import { Carinha } from './carinhas';

interface InfoBoxProps {
  carinha: Carinha;
}

const InfoBox: React.FC<InfoBoxProps> = ({ carinha }) => {
  return (
    <div className="info-box">
      {carinha.description}
    </div>
  );
}

export default InfoBox;
