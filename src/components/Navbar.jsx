import { navLinks } from "../constants";

const Navbar = () => (
  <header>
    <nav>
      <a href="#hero">
        <img src="/pixart-logo.png" alt="Pixart" className="h-6 w-auto" />
      </a>

      <ul>
        {navLinks.map(({ label, href }) => (
          <li key={label}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>

      <a href="#contact" className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-900">
        Get a quote
      </a>
    </nav>
  </header>
);

export default Navbar;
