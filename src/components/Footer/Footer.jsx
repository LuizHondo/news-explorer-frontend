import React from "react";
import linkedin from "../../images/linkedin.svg";
import github from "../../images/Vector.svg";

const Footer = () => (
  <footer className="footer">
    <p className="footer__title">&copy; Luiz Hondo 2025</p>
    <div className="footer__container">
      <ul className="footer__container-content footer__container-links">
        <li className="footer__container-item">
          <a className="footer__container-link" href="/">
            Home
          </a>
        </li>
        <li className="footer__container-item">
          <a
            className="footer__container-link"
            href="https://tripleten.com.br/"
            target="_blank"
            rel="noreferrer"
          >
            TripleTen
          </a>
        </li>
      </ul>
      <ul className="footer__container-content footer__container-icons">
        <li>
          <a
            href="https://github.com/luizhondo"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={github}
              alt="github"
              className=" footer__container-content_icon"
            />
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/luizhondo/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={linkedin}
              alt="linkedin"
              className="footer__container-content_icon"
            />
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
