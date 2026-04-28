import React, { useState } from "react";
import "./Inzerat.css"; // Create and link the CSS file with styles from the <style> tag.
import { useParams } from "react-router-dom";
import { useFormContext } from "../FormContext"; // Assuming you have a context for product data
import { Link } from "react-router-dom";
import Google from "../images/google.png";
import Apple from "../images/apple.png";
import Facebook from "../images/fb.png";
const Inzerat = () => {
  const { id } = useParams();
  const { products } = useFormContext(); // Access product list from context

  const [message, setMessage] = useState("");

  const handleMessageSend = () => {
    if (message.trim()) {
      alert(`Správa odoslaná predajcovi:\n${message}`);
      setMessage("");
    } else {
      alert("Prosím, napíš správu.");
    }
  };

  const product = products.find((item) => item.id === parseInt(id)); // Find product by ID

  if (!product) {
    return <p>Inzerát nenájdený.</p>;
  }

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
        <div className="content-container">
          <div className="product-layout">
            {/* Left Section */}
            <div className="product-image-section">
              <img
                src={product.image}
                alt={product.title}
                className="main-image"
              />
              <div className="thumbnails">
                {[product.image, ...(product.additionalImages || [])].map(
                  (image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="thumbnail-image"
                    />
                  )
                )}
              </div>
            </div>

            {/* Right Section */}
            <div className="product-info-section">
              <h3>{product.title}</h3>
              <div className="line-separator"></div>
              <div className="product-price">
                Cena: <span className="price-value">{product.price} €</span>
              </div>
              <div className="contact-info">
                <a href={`mailto:${product.email || "example@gmail.com"}`}>
                  {product.email || "example@gmail.com"}
                </a>
                <a href={`tel:${product.phone || "0904100200"}`}>
                  {product.phone || "0904 100 200"}
                </a>
              </div>

              {/* Messaging Section */}
              <div className="message-box">
                <h>Zaujal ťa inzerát? Napíš predajcovi súkromnú správu</h>
                <textarea
                  placeholder="Sem napíš, že máš o produkt záujem a dohodni sa s predajcom na cene, platbe a doručení"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button onClick={handleMessageSend}>Odoslať záujem</button>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="product-description">
            <strong>Popis:</strong> {product.description}
            <br />
            <strong>Kategória:</strong> {product.category}
            <br />
            <strong>Krajina:</strong> {product.country}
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

export default Inzerat;
