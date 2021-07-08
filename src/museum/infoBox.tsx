import './infoBox.css';
import { ICarinha } from './carinhas';

interface InfoBoxProps {
  carinha: ICarinha;
}

const InfoBox: React.FC<InfoBoxProps> = ({ carinha }) => {
  return (
    <div className="info-box">
      {carinha.description}
    </div>
  );
}

export default InfoBox;
