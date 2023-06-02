import './Header.css';
import { useEffect } from 'react';
import { redirect } from 'react-router-dom';

function Header() {
  useEffect(() => {
    if (window.location.host.startsWith('museum')) {
      redirect('museum')
    }
  }, []);
  
  return (
    <header>
      <span>Carinhas.co</span>
      <ul>
        <li><a href="#quem-somos">Quem somos?</a></li>
        <li><a href="#como-somos">Como somos?</a></li>
        <li><a href="#onde-estamos">Onde estamos?</a></li>
      </ul>
    </header>
  );
}

export default Header;
