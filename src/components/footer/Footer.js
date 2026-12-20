import React from 'react';
import { FaTwitter, FaLinkedin, FaGithub, FaShareAltSquare } from 'react-icons/fa';
import { footerData } from '../../data/data';

const networkIcons = {
  Twitter: FaTwitter,
  Linkedin: FaLinkedin,
  Github: FaGithub,
};

function Footer() {
  const { networks, copyright } = footerData;
  return (
    <footer className="Footer">
      <div className="Footer__networks">
        {networks.map((network) => {
          const { name, url } = network;
          const Icon = networkIcons[name] || FaShareAltSquare;
          return (
            <div className="Network" key={name}>
              <a
                href={url}
                className="Network__link"
                aria-label={`Link to ${name}`}
                target="_blank"
                rel="noreferrer"
              >
                <Icon />
              </a>
            </div>
          );
        })}
      </div>
      <div className="Footer__copyright">
        <p>
          © {new Date().getFullYear()} - {copyright}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
