import { Link, useLocation } from "react-router"

export const NavBar = () => {
    const locate = useLocation();
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link className="brand-link" to="/">
                    JayTrify Sounds
                </Link>
            </div>

            <div className="navbar-links">
                <Link to="/" 
                className={`nav-link 
                ${location.pathname === "/" ? "active" : ""
                }`}>
                    All Songs
                </Link>
                <Link to="/playlists" 
                className={`nav-link 
                ${location.pathname === "/playlists" ? "active" : ""   
                }`}>
                    Your Playlists
                </Link>
            </div>
        </nav>
    )
}