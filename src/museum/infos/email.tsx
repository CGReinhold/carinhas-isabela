import './email.css';

const Email: React.FC = () => {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('submit');
  };

  return (
    <form className='email' onSubmit={submit}>
      <p>Adicione seu email para saber de novas exposições</p>
      <div>
        <input placeholder='email'/>
        <button type='submit'>Enviar</button>
      </div>
    </form>
  );
}

export default Email;
