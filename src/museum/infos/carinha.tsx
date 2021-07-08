interface CarinhaProps {
  name: string;
}

const Carinha: React.FC<CarinhaProps> = ({ name }) => {
  return (
    <div>
      <p>{name}</p>
    </div>
  );
}

export default Carinha;
