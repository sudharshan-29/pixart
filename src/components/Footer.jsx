import React from "react";
import { footerLinks } from "../constants";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="info">
        <p>
          More ways to shop: Find an Apple store or other retailer near you. Or
          call 000800 040 1966
        </p>
        <img src="/pixart-logo.png" alt="Pixart Logo" className="h-6 w-auto" />
      </div>
      <hr />
      <div className="links">
        <p>Copyright &copy; 2024 Apple Inc. All rights reserved.</p>

        <ul>
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a href={link.link}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
