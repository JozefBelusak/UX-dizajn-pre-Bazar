import React, { useState } from "react";
import "./NahrajFotky.css";
import { useNavigate } from "react-router-dom";
import { useFormContext } from "../FormContext"; // Import FormContext
import { Link } from "react-router-dom";
import Continue from "../images/Continue.png"
import Google from "../images/google.png"
import Apple from "../images/apple.png"
import Facebook from "../images/fb.png"


const NahrajFotky = () => {
  const { formData, setFormData } = useFormContext();
  const navigate = useNavigate();
  const [localPhotos, setLocalPhotos] = useState(formData.photos || []);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (files) => {
    const newPhotos = Array.from(files).map((file) => URL.createObjectURL(file));
    setLocalPhotos((prev) => [...prev, ...newPhotos]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    handleFileUpload(files);
    setIsDragging(false);
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    handleFileUpload(files);
  };

  const handleRemovePhoto = (index) => {
    setLocalPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleContinue = () => {
    if (localPhotos.length === 0) {
      alert("Musíte nahrať aspoň jednu fotku.");
      return;
    }
    setFormData((prev) => ({ ...prev, photos: localPhotos }));
    navigate("/podrobnosti");
  };

  return (
    <div>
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
        <div className="upload-section">
          <h2>Nahrajte fotky vašej výbavy</h2>
          <div
            className={`upload-box ${isDragging ? "dragging" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <p>Kliknite sem alebo presuňte fotografie</p>
            <label className="upload-label">
              Vybrať fotky
              <input
                type="file"
                accept="image/*"
                multiple
                className="file-input"
                onChange={handleFileChange}
              />
            </label>
            <div className="uploaded-thumbnails">
              {localPhotos.map((photo, index) => (
                <div className="thumbnail" key={index}>
                  <img src={photo} alt={`Uploaded ${index}`} />
                  <button
                    className="remove-button"
                    onClick={() => handleRemovePhoto(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="actions">
            <div
              className={`continue-button ${localPhotos.length ? "" : "disabled"}`}
              onClick={handleContinue}
            >
              <img
                src={Continue}
                alt="Continue"
                className="continue-icon"
              />

              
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
    </div>
  );
};

export default NahrajFotky;
