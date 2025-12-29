import React from 'react';
import '../style/LinkTree.css'; 

const LinkTree = () => {
  const profilePic = "/foto/daps.png";

  return (
    <div className="linktree-body">
      {/* Background Aurora Elements */}
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <div className="linktree-card">
        
        {/* === HEADER PROFILE === */}
        <div className="profile-section">
          <div className="profile-img-container">
            <img 
              src={profilePic} 
              alt="Muhammad Daffa Adnaputra" 
              className="profile-img" 
              // Fitur auto-fix format gambar tetap ada
              onError={(e) => {e.target.onerror = null; e.target.src="/foto/daps.jpg"}}
            />
            {/* Status dot */}
            <div className="status-dot"></div>
          </div>
          
          <div className="profile-name">
            <span>Muhammad Daffa Adnaputra</span>
            {/* Verified Icon SVG (Centang Biru) */}
            <svg className="verified-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.007 20.427L2 12.42l1.414-1.414l6.593 6.593L20.586 7.007L22 8.421z"/>
            </svg>
          </div>
          
          <p className="profile-bio">&lt; Mahasiswa Biasa &gt;</p>
        </div>

        {/* === LINK BUTTONS === */}
        <div className="links-container">
          
          <a 
            href="https://portofolio-daps.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="link-btn"
          >
            <span className="link-icon">🌐</span>
            <span>Website Portofolio</span>
          </a>

          <a 
            href="https://www.linkedin.com/in/muhammad-daffa-adnaputra-b659a4310/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="link-btn"
          >
            <span className="link-icon">💼</span>
            <span>LinkedIn</span>
          </a>

          {/* LINK GF TELAH DIHAPUS */}

          <a 
            href="https://www.instagram.com/mdaffaa_a" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="link-btn"
          >
            <span className="link-icon">📸</span>
            <span>Instagram Saya</span>
          </a>

        </div>

        {/* === FOOTER === */}
        <div className="footer">
          <p>© {new Date().getFullYear()} Daps.</p>
        </div>

      </div>
    </div>
  );
};

export default LinkTree;