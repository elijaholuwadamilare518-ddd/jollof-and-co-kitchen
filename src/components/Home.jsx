import { MessageCircle } from "lucide-react";
import "../assets/css/Home.css";

const featuredDishes = [
    {
        id: 1,
        name: "Party Jollof & Chicken",
        price: "₦3,500",
        description: "Smoky party jollof served with grilled chicken and fried plantain.",
        image: "/images/party-jollof.jpg"
    },
    {
        id: 2,
        name: "Fried Rice & Turkey",
        price: "₦4,000",
        description: "Delicious vegetable fried rice served with juicy peppered turkey.",
        image: "/images/fried-rice.jpg"
    },
    {
        id: 3,
        name: "Pounded Yam & Egusi",
        price: "₦4,500",
        description: "Fresh pounded yam with rich egusi soup and assorted meat.",
        image: "/images/egusi-soup.jpg"
    },
];

function Home() {
    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="hero-section" id="home">

                <div className="hero-content">
                    <p className="hero-subtitle">
                        WELCOME TO JOLLOF & CO. KITCHEN
                    </p>

                    <h1>
                        FRESH.HOT <br />
                        <span>DELIVERD.</span>
                    </h1>

                    <p className="hero-description">
                        A Lagos restaurant serving Nigerian classics <br /> rice dishes, soups with swallow,
                        grills, small chops and drinks. Dine-in, takeaway and delivery.
                    </p>

                    <div className="hero-buttons">

                        <a
                            href="https://wa.me/2347089855165"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="chat-button"
                        >
                            <MessageCircle size={20} />
                            <span>Chat with Us</span>
                        </a>

                        <a href="/menu" className="secondary-btn">
                            Explore Our Menu
                        </a>
                    </div>

                </div>

                <div className="hero-image">
                    <img
                        src="/images/jollo-hero.jpeg"
                        alt="Delicious Nigerian jollof rice served with grilled chicken"
                    />
                </div>




            </section>


            {/* FEATURED DISHES */}
            <section className="featured-section">

                <div className="section-heading">
                    <p>OUR SPECIALTIES</p>
                    <h2>Customer Favourites</h2>
                    <span>
                        Discover some of the delicious meals we prepare
                        just for you.
                    </span>
                </div>

                <div className="featured-grid">
                    {featuredDishes.map((dish) => (
                        <div className="food-card" key={dish.id}>

                            <img
                                src={dish.image}
                                alt={dish.name}
                            />

                            <div className="food-info">
                                <h3>{dish.name}</h3>
                                <p>{dish.description}</p>

                                <div className="food-bottom">
                                    <strong>{dish.price}</strong>
                                    <a href="/menu">View Menu</a>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </section>


            {/* WHY CHOOSE US */}
            <section className="why-section">

                <div className="section-heading">
                    <p>WHY JOLLOF & CO.?</p>
                    <h2>Good Food, Great Experience</h2>
                </div>

                <div className="why-grid">

                    <div className="why-card">
                        <span>🍲</span>
                        <h3>Freshly Prepared</h3>
                        <p>
                            Every meal is prepared with fresh ingredients
                            and great attention to quality.
                        </p>
                    </div>

                    <div className="why-card">
                        <span>🚀</span>
                        <h3>Fast Delivery</h3>
                        <p>
                            Enjoy delicious Nigerian meals delivered
                            conveniently to your doorstep.
                        </p>
                    </div>

                    <div className="why-card">
                        <span>❤️</span>
                        <h3>Made With Love</h3>
                        <p>
                            We bring you authentic Nigerian flavours
                            in every delicious serving.
                        </p>
                    </div>

                </div>

            </section>


            {/* OPENING HOURS */}
            <section className="hours-section">

                <div>
                    <p>COME VISIT US</p>
                    <h2>We're Ready to Serve You!</h2>
                    <span>
                        Stop by for a delicious meal or order from
                        the comfort of your home.
                    </span>
                </div>

                <div className="hours-card">
                    <h3>Opening Hours</h3>

                    <p>
                        <strong>Monday – Saturday</strong>
                        <span>10:00 AM – 9:00 PM</span>
                    </p>

                    <p>
                        <strong>Sunday</strong>
                        <span>12:00 PM – 8:00 PM</span>
                    </p>
                </div>

            </section>


            {/* TESTIMONIALS */}
            <section className="testimonial-section">

                <div className="section-heading">
                    <p>WHAT OUR CUSTOMERS SAY</p>
                    <h2>Made With Love, Loved By Many</h2>
                </div>

                <div className="testimonial-grid">

                    <div className="testimonial-card">
                        <div className="stars">★★★★★</div>
                        <p>
                            "The jollof rice was absolutely delicious.
                            I will definitely be ordering again!"
                        </p>
                        <h4>Happy Customer</h4>
                    </div>

                    <div className="testimonial-card">
                        <div className="stars">★★★★★</div>
                        <p>
                            "Great food, generous portions and excellent
                            service. Highly recommended!"
                        </p>
                        <h4>Satisfied Customer</h4>
                    </div>

                    <div className="testimonial-card">
                        <div className="stars">★★★★★</div>
                        <p>
                            "The flavours are amazing. Everything tasted
                            fresh and was beautifully prepared."
                        </p>
                        <h4>Valued Customer</h4>
                    </div>

                </div>

            </section>


            {/* FINAL CALL TO ACTION */}
            <section className="cta-section">
                <h2>Craving Something Delicious?</h2>

                <p>
                    Your favourite Nigerian meals are just one click away.
                </p>

                <a href="https://wa.me/2347089855165" className="primary-btn">
                    Order Now
                </a>
            </section>

        </main>
    );
}

export default Home;
