import './Header.css';
import { useEffect } from 'react';
import { useHistory } from 'react-router-dom';

function Header() {
  const history = useHistory();

  useEffect(() => {
    if (window.location.host.startsWith('museum')) {
      history.push('/museum')
    }
  }, [history]);
  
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
