import React, { useState } from "react";
import "./VyberKategorie.css";
import { useNavigate } from "react-router-dom";
import { useFormContext } from "../FormContext"; // Import FormContext
import ObuvImg from "../images/Obuv.png";
import BatohyImg from "../images/Batohy.png";
import VybavenieImg from "../images/Vybavenie.png";
import OblecenieImg from "../images/Oblecenie.png";
import PrilbyImg from "../images/Prilby.png";
import Continue from "../images/Continue.png";
import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";


import { Link } from "react-router-dom";

const VyberKategorie = () => {
  const { formData, setFormData } = useFormContext(); // Access context state
  const [selectedCategory, setSelectedCategory] = useState(
    formData.category || ""
  );
  const [selectedCondition, setSelectedCondition] = useState(
    formData.condition || ""
  );
  const navigate = useNavigate();

  const categoryImages = {
    Oblečenie: OblecenieImg,
    Obuv: ObuvImg,
    "Batohy a tašky": BatohyImg,
    "Športové vybavenie": VybavenieImg,
    "Prilby a okuliare": PrilbyImg,
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory((prevCategory) =>
      prevCategory === category ? "" : category
    );
  };

  const handleConditionClick = (condition) => {
    setSelectedCondition((prevCondition) =>
      prevCondition === condition ? "" : condition
    );
  };

  const handleContinue = () => {
    if (selectedCategory && selectedCondition) {
      // Save category and condition to context
      setFormData((prev) => ({
        ...prev,
        category: selectedCategory,
        condition: selectedCondition,
      }));
      navigate("/nahraj_fotky");
    }
  };

  const isFormValid = selectedCategory && selectedCondition;

  return (
    <div id="page-container">
      <header>
        <div className="header-inner">
          <div className="logo-container">
            <Link to="/">
              <div className="logo-H">H</div>
              <div className="logo-IKING">IKING</div>
            </Link>
          </div>

          <div className="search-box">
            <input type="text" placeholder="Hľadať inzerát" />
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
        </div>
      </header>

      <main>
        <div
          className="new-ad-content"
          style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}
        >
          <h2>Vyber kategóriu, do ktorej chceš inzerát zaradiť</h2>
          <div className="categories-grid">
            {[
              "Oblečenie",
              "Obuv",
              "Batohy a tašky",
              "Športové vybavenie",
              "Prilby a okuliare",
            ].map((category) => (
              <div
                key={category}
                className={`category-card ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                <img src={categoryImages[category]} alt={category} />
                <div>{category}</div>
              </div>
            ))}
          </div>

          <h2>Vyber stav výbavy</h2>
          <div className="conditions-grid">
            {["Nové", "Používané", "Poškodené"].map((condition) => (
              <div
                key={condition}
                className={`condition-card ${
                  selectedCondition === condition ? "active" : ""
                }`}
                onClick={() => handleConditionClick(condition)}
              >
                {condition}
              </div>
            ))}
          </div>

          <div className="actions">
            <div
              className={`continue-button ${isFormValid ? "" : "disabled"}`}
              onClick={handleContinue}
              style={{
                cursor: isFormValid ? "pointer" : "not-allowed",
                opacity: isFormValid ? 1 : 0.5,
              }}
            >
              <img src={Continue} alt="Continue" className="continue-icon" />
            </div>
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
            <div onClick={() => alert("Ochrana súkromia - detailné info")}>
              Ochrana súkromia
            </div>
            <div onClick={() => alert("Všeobecné podmienky - detailné info")}>
              Všeobecné podmienky
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VyberKategorie;
