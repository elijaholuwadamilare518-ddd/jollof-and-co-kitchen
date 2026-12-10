import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import "../assets/css/Footer.css"

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                {/* BRAND INFORMATION */}
                <div className="footer-brand">
                    <h2>Jollof <span>& Co.</span></h2>

                    <p>
                        Bringing you the rich taste of Nigerian cuisine.
                        Freshly prepared meals, made with love and served
                        with excellence.
                    </p>

                    <h4>Fresh. Hot. Delivered.</h4>
                </div>


                {/* QUICK LINKS */}
                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/menu">Our Menu</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>


                {/* CONTACT INFORMATION */}
                <div className="footer-contact">
                    <h3>Contact Us</h3>

                    <p>
                        <strong>Phone:</strong> +2347089855165
                    </p>

                    <p>
                        <strong>Email:</strong> elijaholuwadamilare48@gmail.com
                    </p>

                    <p>
                        <strong>Location:</strong> Plot 14, Sunrise Avenue, Lekki, Lagos.
                    </p>
                </div>


                {/* OPENING HOURS */}
                <div className="footer-hours">
                    <h3>Opening Hours</h3>

                    <p>Monday – Saturday</p>
                    <span>10:00 AM – 9:00 PM</span>

                    <p>Sunday</p>
                    <span>12:00 PM – 8:00 PM</span>
                </div>

            </div>


            <a
                href="https://wa.me/2347089855165"
                target="_blank"
                rel="noopener noreferrer"
                className="chat-button"
            >
                <MessageCircle size={20} />
                <span>Chat with Us</span>
            </a>


            {/* FOOTER BOTTOM */}
            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} Jollof & Co. Kitchen.
                    All Rights Reserved.
                </p>

                <p>Made with ❤️ for food lovers.</p>
            </div>

        </footer>
    );
}

export default Footer;
