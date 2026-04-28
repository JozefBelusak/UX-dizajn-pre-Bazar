import React from "react";
import "./Ukazka.css";
import { useFormContext } from "../FormContext";
import { Link } from "react-router-dom";
import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";
const Ukazka = () => {
  const { formData } = useFormContext();

  return (
    <div className="ukazka-page">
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
        <div className="content-container">
          <h2>Ukážka inzerátu</h2>
          <div className="product-layout">
            <div className="product-image-section">
              <img
                src={
                  formData.photos && formData.photos.length > 0
                    ? formData.photos[0]
                    : "https://via.placeholder.com/400x300"
                }
                alt="Hlavný obrázok produktu"
                className="main-image"
              />
              <div className="thumbnails">
                {formData.photos &&
                  formData.photos.slice(1).map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`Thumbnail ${index}`}
                      className="thumbnail-image"
                    />
                  ))}
              </div>
            </div>
            <div className="product-info-section">
              <h3>{formData.nazov || "Názov produktu"}</h3>
              <div className="line-separator"></div>
              <div className="product-price">
                <span>Cena:</span>{" "}
                <span className="price-value">
                  {formData.cena ? `${formData.cena} €` : "Nezadaná cena"}
                </span>
              </div>
              <div className="contact-info">
                <a href="mailto:example@gmail.com">example@gmail.com</a>
                <span>0904 100 200</span>
              </div>
            </div>
          </div>
          <div className="product-description">
            <strong>Popis:</strong>{" "}
            {formData.popis || "Nezadaný popis produktu."}
          </div>
        </div>
      </main>

      <Link to="/schvalenie">
        <div className="actions">
          <div className="submit-text">ODOSLAŤ</div>
        </div>
      </Link>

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

export default Ukazka;
