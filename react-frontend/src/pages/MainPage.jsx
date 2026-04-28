import React, { useState } from "react";
import "./MainPage.css";
import { Link } from "react-router-dom";
import { useFormContext } from "../FormContext";
import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";

const MainPage = () => {
  const { products } = useFormContext(); // Access the product list from context

  // State for filters
  const [filters, setFilters] = useState({
    priceMin: "",
    priceMax: "",
    country: "",
    category: "",
    searchQuery: "", // Added for search functionality
  });

  const [menuOpen, setMenuOpen] = useState(false);

  // Filter logic
  const filteredProducts = products.filter((product) => {
    const matchesSearchQuery =
      !filters.searchQuery ||
      product.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(filters.searchQuery.toLowerCase());

    const withinPriceRange =
      (!filters.priceMin || product.price >= Number(filters.priceMin)) &&
      (!filters.priceMax || product.price <= Number(filters.priceMax));

    const matchesCountry =
      !filters.country || product.country.toLowerCase() === filters.country.toLowerCase();

    const matchesCategory =
      !filters.category || product.category === filters.category;

    return (
      matchesSearchQuery && withinPriceRange && matchesCountry && matchesCategory
    );
  });

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
    setMenuOpen(false); // Close menu when filter changes
  };

  const handleCategoryClick = (category) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      category: prevFilters.category === category ? "" : category,
    }));
    setMenuOpen(false); // Close menu when category is selected
  };

  const handleSearchInputChange = (e) => {
    setFilters((prevFilters) => ({
      ...prevFilters,
      searchQuery: e.target.value, // Update search query in state
    }));
    setMenuOpen(false); // Close menu when search query is updated
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div>
      <div id="page-container">
        <header>
          <div className="header-inner">
            <div className="logo-container">
              <div className="logo-H">H</div>
              <div className="logo-IKING">IKING</div>
            </div>

            <div className="search-box">
              <input
                type="text"
                placeholder="Hľadať inzerát"
                value={filters.searchQuery}
                onChange={handleSearchInputChange} // Updates search query
              />
            </div>

            <div className="profile">
              <img
                src="https://via.placeholder.com/42x47"
                alt="Profil"
                width="42"
                height="47"
              />
              <span>Jozef Belušák</span>
            </div>

            <button className="hamburger-menu" onClick={toggleMenu}>
              ☰
            </button>
          </div>
        </header>

        <main>
          <div className="main-content">
            <aside className={`sidebar ${menuOpen ? "open" : "closed"}`}>
              <div className="top-bar">
                <Link to="/vyber_kategorie" className="add-ad-link">
                  + Pridať inzerát
                </Link>
              </div>
              <div className="categories">
                <h3>Kategórie</h3>
                {["Oblečenie", "Obuv", "Batohy a tašky", "Športové vybavenie", "Prilby a okuliare", "Výživa a kozmetika"].map((category) => (
                  <div
                    key={category}
                    className={`category-button ${
                      filters.category === category ? "active" : ""
                    }`}
                    onClick={() => handleCategoryClick(category)}
                  >
                    {category}
                  </div>
                ))}
              </div>

              <div className="filter-section">
                <h3>Cena</h3>
                <div className="filter-row">
                  <input
                    type="number"
                    className="filter-input"
                    name="priceMin"
                    placeholder="Od"
                    value={filters.priceMin}
                    onChange={handleFilterChange}
                  />
                  <input
                    type="number"
                    className="filter-input"
                    name="priceMax"
                    placeholder="Do"
                    value={filters.priceMax}
                    onChange={handleFilterChange}
                  />
                </div>
                <h3>Krajina</h3>
                <select
                  name="country"
                  className="filter-input"
                  value={filters.country}
                  onChange={handleFilterChange}
                >
                  <option value="">Všetky krajiny</option>
                  <option value="SK">Slovensko</option>
                  <option value="CZ">Česko</option>
                </select>
              </div>
            </aside>

            <div className="product-list">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link to={`/inzerat/${product.id}`} key={product.id}>
                    <div className="product">
                      <img src={product.image} alt="Produkt" />
                      <div className="product-info">
                        <h2 className="product-title">{product.title}</h2>
                        <p className="product-description">{product.description}</p>
                        <div className="product-bottom">
                          <div>
                            <span style={{ color: "black", fontWeight: "700" }}>
                              Autor : {product.author}
                            </span>{" "}
                            | <span>{product.date}</span> |{" "}
                            <span>{product.country}</span>
                          </div>
                          <div className="product-price">
                            Cena : {product.price}€
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="no-results">
                  <p>Žiadne inzeráty nezodpovedajú vašim filtrom.</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <footer>
          <div className="footer-inner">
            <div className="social">
              <a href="https://www.google.com" title="Google" target="_blank" rel="noopener noreferrer">
                <img src={Google} alt="Google" className="social-icon" />
              </a>
              <a href="https://www.apple.com" title="Apple" target="_blank" rel="noopener noreferrer">
                <img src={Apple} alt="Apple" className="social-icon" />
              </a>
              <a href="https://www.facebook.com" title="Facebook" target="_blank" rel="noopener noreferrer">
                <img src={Facebook} alt="Facebook" className="social-icon" />
              </a>
            </div>
            <div className="footer-links">
              <div onClick={() => alert("Ochrana súkromia - detailné info")}>Ochrana súkromia</div>
              <div onClick={() => alert("Všeobecné podmienky - detailné info")}>Všeobecné podmienky</div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainPage;
