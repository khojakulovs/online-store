import { FaShopify } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <section className="bg-neutral mt-5">
      <footer className="footer custom-container sm:footer-horizontal text-neutral-content items-center p-4">
        <aside className="grid-flow-col items-center">
          <FaShopify className="fill-current text-2xl" />
          <p>
            Copyright © {new Date().getFullYear()} - Samandar Khojakulov all
            right reserved
          </p>
        </aside>
        <nav className="grid-flow-col gap-4 md:place-self-center md:justify-self-end">
          <a
            href="https://t.me/khojakulovs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
          >
            <FaTelegram className="text-2xl hover:text-blue-500 transition duration-300" />
          </a>

          <a
            href="https://github.com/khojakulovs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="text-2xl hover:text-gray-400 transition duration-300" />
          </a>

          <a
            href="https://www.instagram.com/khojakulovs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className="text-2xl hover:text-pink-500 transition duration-300" />
          </a>
        </nav>
      </footer>
    </section>
  );
}

export default Footer;
