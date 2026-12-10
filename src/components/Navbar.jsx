


import "../assets/css/Navbar.css"
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

function Navbar() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    return (
        <nav className="navbar">

            {/* Brand Logo */}
            <div className="navbar-logo">
                <h1>Jollof <span>& Co.</span></h1>
            </div>

            {/* Navigation Links */}
            <ul className="navbar-links">
                <li><a href="/Home">Home</a></li>
                <li><a href="/Menu">Menu</a></li>
                <li><a href="/About">About</a></li>
                <li><a href="/Contact">Contact</a></li>
            </ul>

            {/* Order Button */}
            <div className="navbar-action">
                <a href="https://wa.me/2347089855165">Order Now</a>
            </div>


            <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>

        </nav>
    );
}

export default Navbar;
