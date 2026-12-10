import "../assets/css/About.css"

import { Link } from "react-router-dom";
import {
    ChefHat,
    Leaf,
    Truck,
    Clock
} from "lucide-react";

function About() {
    const features = [
        {
            icon: <Leaf size={30} />,
            title: "Fresh & Delicious",
            description:
                "We celebrate the rich flavours of Nigerian cuisine with meals prepared to bring satisfaction to every plate."
        },
        {
            icon: <ChefHat size={30} />,
            title: "Authentic Nigerian Taste",
            description:
                "From smoky jollof rice to traditional soups and grills, we bring Nigerian food favourites together."
        },
        {
            icon: <Truck size={30} />,
            title: "Convenient Delivery",
            description:
                "Enjoy your favourite meals through dine-in, takeaway or delivery. Ordering is simple and convenient."
        }
    ];

    return (
        <main className="about-page">

            {/* ABOUT HERO */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <span className="about-tag">OUR STORY......</span>

                    <h1>
                        More Than Food,
                        <span> It's An Experience.</span>
                    </h1>

                    <p>
                        Welcome to Jollof & Co. Kitchen, where
                        Nigerian flavours meet great food and
                        memorable experiences.
                    </p>
                </div>
            </section>

            {/* BUSINESS STORY */}
            <section className="about-story">
                <div className="story-image">
                    <img
                        src="/images/kitchen-team.jpg"
                        alt="Jollof & Co. Kitchen food preparation"
                    />
                </div>

                <div className="story-content">
                    <span className="about-tag">WHO WE ARE</span>

                    <h2>
                        A Taste of Nigeria,
                        Made With Love.
                    </h2>

                    <p>
                        At Jollof & Co. Kitchen, we believe
                        that good food brings people together.
                        Inspired by the richness of Nigerian
                        cuisine, we celebrate the meals that
                        make every gathering special, from
                        delicious rice dishes and traditional
                        soups to flavourful grills and small chops.
                    </p>

                    <p>
                        Our goal is to make enjoying your
                        favourite Nigerian meals simple and
                        convenient. Whether you are dining in,
                        picking up your order or enjoying
                        delivery, we want every experience
                        with Jollof & Co. Kitchen to leave you
                        satisfied and looking forward to your
                        next meal. Your satisfaction is our priority 
                        and we are committed to providing you with the best 
                        service and the most authentic Nigerian flavours.....
                    </p>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="about-features">
                <div className="section-heading">
                    <span className="about-tag">WHY CHOOSE US</span>
                    <h2>What Makes Us Special?</h2>
                    <p>
                        Great food, authentic flavours and
                        convenience in every experience.
                    </p>
                </div>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div className="feature-card" key={index}>
                            <div className="feature-icon">
                                {feature.icon}
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* OPENING HOURS */}
            <section className="about-hours">
                <div className="hours-content">
                    <span className="about-tag">VISIT US</span>

                    <h2>We're Ready to Serve You!</h2>

                    <p>
                        Stop by for a delicious meal or place
                        an order and enjoy your favourites dish🥰❤️.
                    </p>
                </div>

                <div className="hours-card">
                    <h3>
                        <Clock size={22} />
                        Opening Hours
                    </h3>

                    <div className="hours-row">
                        <span>Monday - Saturday</span>
                        <strong>10:00 AM - 9:00 PM</strong>

                    </div>

                    <div className="hours-row">
                        <span>Sunday</span>
                        <strong>12:00 PM - 8:00 PM</strong>
                    </div>
                </div>
            </section>

            {/* MENU CALL TO ACTION */}
            <section className="about-cta">
                <h2>Ready for Something Delicious?</h2>

                <p>
                    Explore our menu and discover your next
                    favourite Nigerian meal.
                </p>

                <Link to="/menu" className="about-cta-button">
                    Explore Our Menu
                </Link>
            </section>

        </main>
    );
}

export default About;
