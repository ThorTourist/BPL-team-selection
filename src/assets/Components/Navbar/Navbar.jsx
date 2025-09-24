import React from "react";

import logoImg from "../../../assets/images/logo.png";
import dollarImg from "../../../assets/images/dollar-1.png";

const Navbar = ({ AvailableBalance }) => {
  return (
    <div className=" max-w-[1200px] mx-auto navbar bg-pink-200 shadow-sm flex justify-between">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
        </div>
        <a href="https://www.tigercricket.com.bd/">
          <img className="w-[70px] h-[50px]" src={logoImg} alt="" />
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a className="text-lg" href="https://www.tigercricket.com.bd/">
              Home
            </a>
            <a href=""></a>
          </li>
          <li>
            <a
              className="text-lg"
              href="https://www.tigercricket.com.bd/fixtures"
            >
              Fixtures
            </a>
          </li>
          <li>
            <a
              className="text-lg"
              href="https://www.tigercricket.com.bd/bangladesh-tigers"
            >
              Team
            </a>
          </li>

          <li>
            <a
              className="text-lg"
              href="https://www.tigercricket.com.bd/live-score/netherlands-tour-of-bangladesh-2025"
            >
              Schedules
            </a>
          </li>
        </ul>
      </div>

      <div className="text-black mr-4 py-2 px-4 flex gap-2 bg-pink-300 rounded-2xl">
        <span>{AvailableBalance}</span>
        <span>Coin</span>
        <img src={dollarImg} alt="" />
      </div>
    </div>
  );
};

export default Navbar;
