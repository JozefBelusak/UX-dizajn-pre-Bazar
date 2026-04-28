import React from "react";
import "./Schvalenie.css";
import { Link } from "react-router-dom";
import { useFormContext } from "../FormContext";
import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";
const Schvalenie = () => {
  const { formData, addProduct, resetForm } = useFormContext();
  

  const handleBackToHome = () => {
    addProduct(formData);
    resetForm(); // Add the new product
  };

  const handlePrivacy = () => {
    alert('Ochrana súkromia - detailné info');
  };

  const handleTerms = () => {
    alert('Všeobecné podmienky - detailné info');
  };

  return (
    <div id="page-container">
      <header>
        <div class="header-inner">
         
          <div class="logo-container">
            <div class="logo-H">H</div>
            <div class="logo-IKING">IKING</div>
          </div>

          <div class="search-box">
            <input type="text" placeholder="Hľadať inzerát" />
          </div>

         
          <div class="profile">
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
        <h2>Počkajte na schválenie</h2>
        <p>
          Tento proces môže trvať niekoľko minút, odošleme vám email s informáciou
          o schválení.
        </p>
        <div className="back-button">
          <Link to="/" onClick={handleBackToHome}>
            <div>Späť na úvodnú<br />obrazovku</div>
          </Link>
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
            <div onClick={handlePrivacy}>Ochrana súkromia</div>
            <div onClick={handleTerms}>Všeobecné podmienky</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Schvalenie;
