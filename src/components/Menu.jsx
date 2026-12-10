import "../assets/css/Menu.css"

import { useState } from "react";
import {
    Search,
    X,
    MessageCircle,
    UtensilsCrossed
} from "lucide-react";



// MENU DATA
const menuItems = [
    {
        id: 1,
        name: "Party Jollof & Chicken",
        category: "Rice Dishes",
        price: 3500,
        description: "Smoky party jollof with grilled chicken.",
        image: "/images/party-jollof.jpg"
    },
    {
        id: 2,
        name: "Fried Rice & Turkey",
        category: "Rice Dishes",
        price: 4000,
        description: "Delicious fried rice with peppered turkey.",
        image: "/images/fried-rice.jpg"
    },
    {
        id: 3,
        name: "Fried Plantain (Dodo)",
        category: "Sides",
        price: 1000,
        description: "Sweet, golden fried plantain.",
        image: "/images/fried-plantain.jpg"
    },
    {
        id: 4,
        name: "Pounded Yam & Egusi",
        category: "Swallow & Soups",
        price: 4500,
        description: "Fresh pounded yam with rich egusi soup and assorted meat.",
        image: "/images/Pounded-Yam.jpg"
    },
    {
        id: 5,
        name: "Amala & Ewedu",
        category: "Swallow & Soups",
        price: 3500,
        description: "Amala with ewedu, gbegiri and stew.",
        image: "/images/Amala and ewedu.jpg"
    },
    {
        id: 6,
        name: "Asun (Peppered Goat)",
        category: "Grills & Small Chops",
        price: 3500,
        description: "Spicy grilled goat meat with onions and peppers.",
        image: "/images/Asun Peppered Goat.jpg"
    },
    {
        id: 7,
        name: "Suya Platter",
        category: "Grills & Small Chops",
        price: 3000,
        description: "Beef suya with onions, tomatoes and yaji spice.",
        image: "/images/Suya-platter.jpg"
    },
    {
        id: 8,
        name: "Zobo",
        category: "Drinks",
        price: 800,
        description: "Chilled hibiscus drink with ginger and pineapple.",
        image: "/images/Zobo-drink.jpg"
    },
    {
        id: 9,
        name: "Chin Chin (Pack)",
        category: "Sides",
        price: 1200,
        description: "Crunchy, lightly sweet fried snack.",
        image: "/images/Chin Chin (Pack).jpg"
    },
    {
        id: 10,
        name: "Chapman",
        category: "Drinks",
        price: 1500,
        description: "Chilled fruity Nigerian cocktail (non - alcoholic).",
        image: "/images/chapman.jpg"
    },
    {
        id: 11,
        name: "Moi Moi",
        category: "Sides",
        price: 1000,
        description: "Steamed bean pudding with egg and fish.",
        image: "/images/moimoi.jpg"
    },
    {
        id: 12,
        name: "Grilled Fish",
        category: "Sides",
        price: 3000,
        description: "Hot, spicy Grilled Cat Fish",
        image: "/images/Grilledfish.jpg"
    },

    // Add the remaining dishes here
];

// YOUR MENU COMPONENT STARTS HERE

import {
} from "lucide-react";


// Replace this with your own WhatsApp number.
// Use international format: 234 followed by your number.
// Do not include +, spaces or the leading zero.
const WHATSAPP_NUMBER = "2347089855165";

const categories = [
    "All",
    "Rice Dishes",
    "Swallow & Soups",
    "Grills & Small Chops",
    "Sides",
    "Drinks"
];

function formatPrice(price) {
    return `₦${price.toLocaleString("en-NG")}`;
}

function getWhatsAppLink(dish) {
    const message =
        `Hello Jollof & Co! I would like to order ${dish.name} (${formatPrice(dish.price)}). Please confirm availability and delivery.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Menu() {

    const [activeCategory, setActiveCategory] = useState("All");

    const [searchTerm, setSearchTerm] = useState("");

    const [selectedDish, setSelectedDish] = useState(null);

    // Filter dishes by category and search
    const filteredDishes = menuItems.filter((dish) => {

        const matchesCategory =
            activeCategory === "All" ||
            dish.category === activeCategory;

        const matchesSearch =
            dish.name.toLowerCase().includes(searchTerm.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <main className="menu-page">

            {/* MENU HEADER */}
            <section className="menu-hero">

                <p className="menu-subtitle">
                    FRESH. HOT. DELIVERED.
                </p>

                <h1>
                    Explore Our <span>Menu</span>
                </h1>

                <p>
                    Discover delicious Nigerian classics,
                    freshly prepared and served with love.
                </p>

            </section>


            {/* MENU CONTENT */}
            <section className="menu-content">

                <div className="menu-heading">
                    <div>
                        <p>WHAT'S COOKING?</p>
                        <h2>Our Delicious Meals</h2>
                    </div>

                    <span>
                        {filteredDishes.length} dishes available
                    </span>
                </div>


                {/* SEARCH BAR */}
                <div className="menu-search">

                    <Search size={20} />

                    <input
                        type="text"
                        placeholder="Search for your favourite meal..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear search"
                        >
                            <X size={18} />
                        </button>
                    )}

                </div>


                {/* CATEGORY FILTERS */}
                <div className="category-filters">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category
                                    ? "category-btn active"
                                    : "category-btn"
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                {/* FOOD CARDS */}
                {filteredDishes.length > 0 ? (

                    <div className="menu-grid">

                        {filteredDishes.map((dish) => (

                            <article
                                className="menu-card"
                                key={dish.id}
                                onClick={() => setSelectedDish(dish)}
                                tabIndex={0}
                                role="button"
                                aria-label={`View details for ${dish.name}`}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        setSelectedDish(dish);
                                    }
                                }}
                            >

                                <div className="menu-card-image">

                                    <img
                                        src={dish.image}
                                        alt={dish.name}
                                    />

                                    <span className="dish-category">
                                        {dish.category}
                                    </span>

                                </div>


                                <div className="menu-card-info">

                                    <h3>{dish.name}</h3>

                                    <p>{dish.description}</p>

                                    <div className="menu-card-bottom">

                                        <strong>
                                            {formatPrice(dish.price)}
                                        </strong>

                                        <a
                                            href={getWhatsAppLink(dish)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="order-btn"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <MessageCircle size={17} />
                                            Order
                                        </a>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    <div className="no-results">

                        <UtensilsCrossed size={45} />

                        <h3>No dishes found</h3>

                        <p>
                            We couldn't find any meals matching your search.
                            Try another dish or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setActiveCategory("All");
                            }}
                        >
                            View All Dishes
                        </button>

                    </div>

                )}

            </section>


            {/* DISH DETAILS POPUP */}
            {selectedDish && (

                <div
                    className="dish-modal-overlay"
                    onClick={() => setSelectedDish(null)}
                >

                    <div
                        className="dish-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="dish-modal-title"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="modal-close"
                            onClick={() => setSelectedDish(null)}
                            aria-label="Close dish details"
                        >
                            <X size={24} />
                        </button>


                        <img
                            src={selectedDish.image}
                            alt={selectedDish.name}
                        />


                        <div className="modal-content">

                            <span className="modal-category">
                                {selectedDish.category}
                            </span>

                            <h2 id="dish-modal-title">
                                {selectedDish.name}
                            </h2>

                            <p>
                                {selectedDish.description}
                            </p>

                            <strong className="modal-price">
                                {formatPrice(selectedDish.price)}
                            </strong>

                            <a
                                href={getWhatsAppLink(selectedDish)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="modal-order-btn"
                            >
                                <MessageCircle size={20} />
                                Order on WhatsApp
                            </a>

                        </div>

                    </div>

                </div>

            )}

        </main>
    );
}

export default Menu;
