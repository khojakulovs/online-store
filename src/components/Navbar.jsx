import { FaShopify } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoMoonOutline } from "react-icons/io5";
import { IoSunnyOutline } from "react-icons/io5";
import { useEffect, useState } from "react";

const themeFromLocalStorage = () => {
  return localStorage.getItem("theme") || "winter";
};

function Navbar() {
  const [theme, setTheme] = useState(themeFromLocalStorage());

  const toggleTheme = () => {
    const newTheme = theme === "winter" ? "dracula" : "winter";
    setTheme(newTheme);
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <header className="bg-base-200 fixed top-0 left-0 w-full py-2 shadow-sm z-50">
      <section className="custom-container flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex gap-2 items-center">
          <FaShopify className="text-3xl" />
          <h2 className="text-[25px] font-semibold">MyShop</h2>
        </Link>

        {/* Theme */}
        <div className="flex gap-5 items-center">
          <span className="border rounded-[25%] w-6 h-6 md:w-10 md:h-9.5 flex justify-center items-center">
            <label className="swap swap-rotate">
              {/* this hidden checkbox controls the state */}
              <input type="checkbox" onClick={toggleTheme} />

              {/* sun icon */}
              <IoMoonOutline className="swap-on w-5 h-5 md:h-7 md:w-7 fill-current" />

              {/* moon icon */}
              <IoSunnyOutline className="swap-off w-5 h-5 md:h-7 md:w-7 fill-current" />
            </label>
          </span>

          {/* Bag */}
          <Link to={'/carts'}>
            <button className="btn btn-sm md:btn-md btn-secondary px-4 md:px-8">
              My Bag
            </button>
          </Link>
        </div>
      </section>
    </header>
  );
}

export default Navbar;
