import { Link } from "react-router-dom";

function Navbar() {
    return(
        <div>
        <nav>
        <Link to="/">Accueil</Link> | { ''}
        <Link to="/à-propos">Apropos</Link> | { ''}
        <Link to="/Contact"> Contact</Link>
        </nav>
         
        </div>
    )
}


export default Navbar;
