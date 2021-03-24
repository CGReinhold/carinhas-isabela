import './HowWeAre.css';
import images from '../assets'

function HowWeAre() {
  return (
    <div className="how-we-are" id="como-somos">
      <h1>Como somos?</h1>
      <p>Atualmente estamos disponíveis em três formatos: <b>pins</b>, <b>quadrinhos</b> e <b>prints</b></p>
      <div className="things">
        <div><img src={images.pin} alt="Pin" /></div>
        <div><img src={images.quadro} alt="Quadro" /></div>
        <div><img src={images.print} alt="Print" /></div>
      </div>
    </div>
  );
}

export default HowWeAre;
