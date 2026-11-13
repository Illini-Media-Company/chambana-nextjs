"use client";
import styles from "./banner.module.css";
import Link from "next/link";
import { BsThreeDots, BsX } from "react-icons/bs";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";
import { TfiClose, TfiMenu } from "react-icons/tfi";
import { MenuItem } from "@/types/menuItem";
import { menuItems } from "@/app/menuItems";
import Image from "next/image";
import logo from "../public/CE_horiz.svg";
import logo_mobile from "../public/CE_horiz.svg";
import SearchBar from "./searchBar";
import { IconContext } from "react-icons/lib";
import { usePathname } from "next/navigation";
import {
  FaInstagram,
  FaTiktok,
  FaFacebook,
  FaHome,
  FaRegNewspaper,
  FaUtensils,
  FaTruck,
  FaDonate,
  FaInfoCircle,
} from "react-icons/fa";

export default function Banner() {
  return (
    <>
      <div className={styles.banner}>
        <a href="/" className={styles.mobileLogoLink}>
          <Image
            src={logo_mobile}
            alt="Chambana Eats"
            height={30}
            className={styles.mobile_logo}
          />
        </a>

        <nav
          className={styles.mobileIconNav}
          aria-label="Mobile navigation"
        >
          {menuItems.map((item) => (
            <DesktopMenuItem key={item.href} item={item} />
          ))}

          <div className={styles.mobileSearch}>
            <SearchBar />
          </div>
        </nav>

        <div className={styles.mobileSocials}>
          <a href='https://www.instagram.com/chambanaeats/' aria-label="Instagram">
            <FaInstagram size={19} />
          </a>

          <a href='https://www.facebook.com/p/Chambana-Eats-61565563168253/' aria-label="Facebook">
            <FaFacebook size={19} />
          </a>

          <a href='https://www.tiktok.com/@chambanaeats' aria-label="TikTok">
            <FaTiktok size={19} />
          </a>
        </div>
      </div>

      <div className={styles.navBarContainer}>
        <a href="/">
          {/* Display size is controlled by .logo in banner.module.css.
              Width and height define the image's aspect ratio. */}
          <Image
            src={logo}
            alt="Chambana Eats"
            width={266.4}
            height={80}
            className={styles.logo}
          />
        </a>

        <div className={styles.right}>
          <NavBar />

          <div className={styles.socials}>
            <a
              href='https://www.instagram.com/chambanaeats/'
              className={styles.anchor}
              aria-label="Instagram"
            >
              <IconContext.Provider value={{ className: styles.icon }}>
                <FaInstagram size={25} />
              </IconContext.Provider>
            </a>

            <a
              href='https://www.facebook.com/p/Chambana-Eats-61565563168253/'
              className={styles.anchor}
              aria-label="Facebook"
            >
              <IconContext.Provider value={{ className: styles.icon }}>
                <FaFacebook size={25} />
              </IconContext.Provider>
            </a>

            <a
              href='https://www.tiktok.com/@chambanaeats'
              className={styles.anchor}
              aria-label="TikTok"
            >
              <IconContext.Provider value={{ className: styles.icon }}>
                <FaTiktok size={25} />
              </IconContext.Provider>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function NavBar() {
  return (
    <div className={styles.menuContainer}>
      <nav className={styles.menu}>
        {menuItems.map((item, index) => (
          <DesktopMenuItem key={index} item={item} />
        ))}
        <div className={styles.navSearch}>
          <SearchBar />
        </div>
      </nav>
    </div>
  );
}

interface DesktopMenuItemProps {
  item: MenuItem;
}
const menuIcons = {
  Home: FaHome,
  News: FaRegNewspaper,
  Recipes: FaUtensils,
  "Food Truck Tracker": FaTruck,
  Donate: FaDonate,
  About: FaInfoCircle,
};

function DesktopMenuItem({ item }: DesktopMenuItemProps) {
  const pathname = usePathname() ?? "";

  const isActive =
    !item.newWindow &&
    (item.href === "/"
      ? pathname === "/"
      : pathname === item.href ||
        pathname.startsWith(`${item.href}/`));

  const Icon = menuIcons[item.title as keyof typeof menuIcons];

  return (
    <Link
      href={item.href}
      target={item.newWindow ? "_blank" : "_self"}
      rel={item.newWindow ? "noopener noreferrer" : undefined}
      className={isActive ? styles.activeLink : undefined}
      aria-current={isActive ? "page" : undefined}
      aria-label={item.title}
      title={item.title}
    >
      {Icon && <Icon size={20} aria-hidden="true" />}
      <span>{item.title}</span>
    </Link>
  );

}
