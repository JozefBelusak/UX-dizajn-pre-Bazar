import React, { useState, useEffect } from "react";
import "./Podrobnosti.css";
import { useNavigate } from "react-router-dom";
import { useFormContext } from "../FormContext";
import { Link } from "react-router-dom";
import Continue from "../images/Continue.png";

import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";


const Podrobnosti = () => {
  const { formData, setFormData } = useFormContext();
  const [localData, setLocalData] = useState({
    nazov: formData.nazov || "",
    popis: formData.popis || "",
    velkost: formData.velkost || "",
    cena: formData.cena || "",
  });

  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setLocalData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const { nazov, popis, velkost, cena } = localData;

    if (!nazov || !popis || !velkost || !cena) {
      alert("Prosím, vyplňte všetky polia!");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      ...localData,
    }));

    navigate("/ukazka");
  };

  useEffect(() => {
    setLocalData((prev) => ({
      ...prev,
      photos: formData.photos || [],
    }));
  }, [formData.photos]);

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
        <div className="details-container">
          <h2>Zadajte podrobnosti o vašej výbave</h2>

          {/* Display uploaded photos */}
          <div className="uploaded-photos">
            {localData.photos && localData.photos.length > 0 ? (
              <div className="photos-grid">
                {localData.photos.map((photo, index) => (
                  <img
                    key={index}
                    src={photo}
                    alt={`Uploaded ${index}`}
                    className="uploaded-photo"
                  />
                ))}
              </div>
            ) : (
              <p>Žiadne fotky nenahrané.</p>
            )}
          </div>

          {/* Details Form */}
          <div className="details-section">
            <div className="detail-row">
              <div className="label-text">Názov:</div>
              <input
                type="text"
                name="nazov"
                placeholder="Zadajte názov výbavy"
                value={localData.nazov}
                onChange={handleChange}
              />
            </div>
            <div className="detail-row">
              <div className="label-text">Popis:</div>
              <textarea
                name="popis"
                placeholder="Podrobný popis výbavy"
                value={localData.popis}
                onChange={handleChange}
              ></textarea>
            </div>
            <div className="detail-row">
              <div className="label-text">Veľkosť:</div>
              <input
                type="text"
                name="velkost"
                placeholder="Zadajte veľkosť"
                value={localData.velkost}
                onChange={handleChange}
              />
            </div>
            <div className="detail-row">
              <div className="label-text">Cena (€):</div>
              <input
                type="text"
                name="cena"
                placeholder="Zadajte cenu"
                value={localData.cena}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="actions">
            <div className="continue-button" onClick={handleSubmit}>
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

export default Podrobnosti;
