"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import NavLinks from "./NavLinks";
import { motion } from "framer-motion";

const lisks = [
  { url: "/", title: "Home" },
  { url: "/about", title: "About" },
  { url: "/portfolio", title: "Portfolio" },
  { url: "/contact", title: "Contact" },
];
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const topVariables = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: 45,
      backgroundColor: "rgb(255 ,255 , 255)",
    },
  };
  const CneterVariables = {
    closed: {
      opacity: 1,
    },
    opened: {
      opacity: 0,
    },
  };
  const bottomVariables = {
    closed: {
      rotate: 0,
    },
    opened: {
      rotate: -45,
      backgroundColor: "rgb(255 ,255 , 255)",
    },
  };

  const listVariables = {
    closed: {
      x: "100vw",
    },
    opened: {
      x: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const listItemVariables = {
    closed: {
      x: -10,
      opacity: 0,
    },

    opened: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <div className="h-full flex items-center justify-between px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48 text-xl ">
      {/* Links */}
      <div className="hidden md:flex gap-4 w-1/3">
        {lisks.map((link) => (
          <NavLinks link={link} key={link.title} />
        ))}
      </div>
      {/* LOGO */}
      <div className="md:hidden lg:flex xl:w-1/3 xl:justify-center">
        <Link
          href={"/"}
          className="text-sm bg-black rounded-md p-1 font-semibold flex items-center justify-center "
        >
          <span className="text-white mr-1">Hussein</span>
          <span className="w-12 h-8 rounded bg-white text-black flex items-center justify-center">
            A.J
          </span>
        </Link>
      </div>
      {/* Socali */}
      <div className="hidden md:flex gap-4 w-1/3">
        <Link href={"/"}>
          <Image src="/github.png" alt="s" width={24} height={24} />
        </Link>
        <Link href={"/"}>
          <Image src="/dribbble.png" alt="s" width={24} height={24} />
        </Link>
        <Link href={"/"}>
          <Image src="/instagram.png" alt="s" width={24} height={24} />
        </Link>
        <Link href={"/"}>
          <Image src="/facebook.png" alt="s" width={24} height={24} />
        </Link>
        <Link href={"/"}>
          <Image src="/pinterest.png" alt="s" width={24} height={24} />
        </Link>
        <Link href={"/"}>
          <Image src="/linkedin.png" alt="s" width={24} height={24} />
        </Link>
      </div>
      {/* RESPONSEF MENU */}
      <div className="md:hidden">
        {/* menu button */}
        <button
          className="relative w-10 h-8 flex flex-col justify-between z-50"
          onClick={() => setOpen(!open)}
        >
          <motion.div
            variants={topVariables}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black rounded origin-left"
          ></motion.div>
          <motion.div
            variants={CneterVariables}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black rounded"
          ></motion.div>
          <motion.div
            variants={bottomVariables}
            animate={open ? "opened" : "closed"}
            className="w-10 h-1 bg-black rounded origin-left"
          ></motion.div>
        </button>
        {/* menu list */}
        {open && (
          <motion.div
            variants={listVariables}
            initial="closed"
            animate="opened"
            className="absolute flex flex-col items-center justify-center gap-12 z-30 
            top-0 left-0 w-screen h-screen bg-black text-2xl text-white"
          >
            {lisks.map((link) => (
              <motion.div
                variants={listItemVariables}
                className=""
                key={link.title}
              >
                <Link href={link.url}>{link.title}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
