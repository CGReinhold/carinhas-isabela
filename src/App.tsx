import './App.css';
import HowAreYou from './components/HowAreYou';
import WhoAreWe from './components/WhoAreWe';
import WhereAreWe from './components/WhereAreWe';
import HowWeAre from './components/HowWeAre';
import Header from './components/Header';

function App() {
  return (
    <div className="app">
      <Header />
      <HowAreYou />
      <WhoAreWe />
      <HowWeAre />
      <WhereAreWe />
    </div>
  );
}

export default App;
