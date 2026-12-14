import { company, footerLinks } from "../constants";

const Footer = () => (
  <footer id="footer">
    <div className="info">
      <p>
        Questions? Call {company.phone} or write to {company.email}
      </p>
      <img src="/pixart-logo.png" alt="Pixart" className="h-6 w-auto" />
    </div>
    <hr />
    <div className="links">
      <p>Copyright &copy; {new Date().getFullYear()} Pixart. All rights reserved.</p>
      <ul>
        {footerLinks.map((l) => (
          <li key={l.label}>
            <a href={l.link}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
