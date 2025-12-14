import React, { useState } from "react";
import Logo from "../../../assets/Logo_footer.svg";
import ContactForm from "../../../screens/home/ContactUs/components/ContactForm";
import { useGlobals } from "../../hooks/useGlobals";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";

const navItems = ["why", "process", "about", "pricing", "results", "blog"];

const Header: React.FC = () => {
    const { t } = useTranslation();
    const { openModal, handleOpenModal, handleCloseModal } = useGlobals();

    const [menuOpen, setMenuOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);

    const toggleMenu = () => {
        if (menuOpen) {
            setIsClosing(true);
            setTimeout(() => {
                setMenuOpen(false);
                setIsClosing(false);
            }, 300);
        } else {
            setMenuOpen(true);
        }
    };

    const handleNavClick = (id: string) => {
        setMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            {/* HEADER */}
            <header className="fixed top-0 left-1/2 z-[1000] h-[90px] w-full -translate-x-1/2 bg-white">
                <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between max-[1030px]:px-[40px] max-[768px]:px-[20px]">
                    {/* LOGO */}
                    <div className="logo">
                        <img
                            src={Logo}
                            alt="Studify logo"
                            className="w-[80%] max-[1030px]:w-[120px]"
                        />
                    </div>

                    {/* DESKTOP NAV */}
                    <nav className="nav-desktop hidden md:block">
                        <ul className="flex gap-5">
                            {navItems.map((item) => (
                                <li
                                    key={item}
                                    onClick={() => handleNavClick(item)}
                                    className="cursor-pointer text-[16px] font-medium text-[#555] transition-colors duration-300 hover:text-[#ff7b40]"
                                >
                                    {t(`nav.${item}`)}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* RIGHT SIDE */}
                    <div className="flex items-center">
                        <LanguageSwitcher />

                        <button
                            onClick={handleOpenModal}
                            className="ml-3 hidden rounded-[20px]
                             border-[#ff7b40] md:border-solid px-5 border-x border-y py-2 text-[16px] text-[#ff7b40] transition-colors bg-white duration-300
                              hover:bg-[#ff7b40]
                               hover:text-white md:block"
                        >
                            {t("nav.contact_us")}
                        </button>
                    </div>

                    {/* BURGER MENU */}
                    <button
                        onClick={toggleMenu}
                        className="burger-menu block text-[28px]  text-[#ff7b40] md:hidden w-sm"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>

                {/* MOBILE NAV */}
                {menuOpen && (
                    <div
                        className={`
                            fixed inset-0 z-[999] bg-[#fff5f0]/90 px-6 pt-[110px]
                            transition-transform duration-300
                            ${isClosing ? "-translate-y-full" : "translate-y-0"}
                        `}
                    >
                        <ul className="mt-8 space-y-6 pl-5">
                            {navItems.map((item) => (
                                <li
                                    key={item}
                                    onClick={() => handleNavClick(item)}
                                    className="text-[22px] font-medium text-[#333] transition-colors hover:text-[#ff6f3c]"
                                >
                                    {t(`nav.${item}`)}
                                </li>
                            ))}
                        </ul>

                        <button
                            onClick={handleOpenModal}
                            className="mt-10 rounded-[20px]  border border-[#ff7b40] bg-white px-6 py-3 text-[#ff7b40] border-solid border-x border-y "
                        >
                            {t("nav.contact_us")}
                        </button>
                    </div>
                )}
            </header>

            {/* MODAL */}
            {openModal && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40">
                    <div className="relative rounded-xl bg-white p-10 max-[768px]:p-5">
                        <button
                            onClick={handleCloseModal}
                            className="absolute -right-4 -top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#ff7b40]"
                        >
                            ✕
                        </button>

                        <ContactForm />
                    </div>
                </div>
            )}
        </>
    );
};

export default Header;
