import React, { useState } from 'react';
import './email.css';

const Email: React.FC = () => {
  const [email, setEmail] = useState<string>('');

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetch('/.netlify/functions/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email }),
    });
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
    </form>
  );
}

export default Email;
