import React, { useState } from 'react';
import './email.css';

const Email: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [sent, setSent] = useState<boolean>(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetch('/.netlify/functions/emails', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email }),
    });
    setSent(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }

  return (
    <form className='email' onSubmit={submit}>
      <p>Adicione seu email para saber de novas exposições</p>
      <div>
        <input placeholder='email' value={email} onChange={handleChange}/>
        <button type='submit'>Enviar</button>
      </div>
      {sent && <span>Enviado!</span>}
    </form>
  );
}

export default Email;
