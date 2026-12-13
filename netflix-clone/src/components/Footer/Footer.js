import React from "react";
import "./Footer.css";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";

const Footer = () => {
  return (
    <footer className="netflix-footer">
      <div className="footer-container">
        {/* Social Media Icons */}
        <div className="footer-socials">
          <a href="https://www.facebook.com/netflix/" aria-label="Facebook">
            <FacebookIcon />
          </a>

          <a href="https://www.instagram.com/netflix/" aria-label="Instagram">
            <InstagramIcon />
          </a>

          <a href="https://www.youtube.com/netflix" aria-label="YouTube">
            <YouTubeIcon />
          </a>

          <a href="https://x.com/netflix" aria-label="X">
            <TwitterIcon />
          </a>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <ul>
            <li>
              <a href="#">Audio Description</a>
            </li>
            <li>
              <a href="#">Investor Relations</a>
            </li>
            <li>
              <a href="#">Legal Notices</a>
            </li>
          </ul>

          <ul>
            <li>
              <a href="#">Help Center</a>
            </li>
            <li>
              <a href="#">Jobs</a>
            </li>
            <li>
              <a href="#">Cookie Preferences</a>
            </li>
          </ul>

          <ul>
            <li>
              <a href="#">Gift Cards</a>
            </li>
            <li>
              <a href="#">Terms of Use</a>
            </li>
            <li>
              <a href="#">Corporate Information</a>
            </li>
          </ul>

          <ul>
            <li>
              <a href="#">Media Center</a>
            </li>
            <li>
              <a href="#">Privacy</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Service Code */}
        <button className="service-code">Service Code</button>

        {/* Copyright */}
        <p className="copyright">
          © 1997-2026 Netflix Clone. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
