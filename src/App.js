import logo from './logo.svg';
import './App.css';
import Home from './components/home';
import Apropos from './components/apropos';
import Contact from './components/contact';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';

function App() {
  return (
    <div className="App">
      < Navbar/>
      <Routes> 
        {/* Route pour la page Home*/ }
        <  Route path="/" element= {<Home/>}/>
        < Route path="/à-propos" element={< Apropos/> }/>
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </div>
  );
}

export default App;
