import { Link } from "react-router-dom";
function navbar() {
    return (
        <div>
            <h1>Navbar</h1>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/dash">About</Link>
                    </li>
                    <li>
                        <Link to="/msj">Contact</Link>
                    </li>
                </ul></nav>
        </div>
    )
}
export default navbar;