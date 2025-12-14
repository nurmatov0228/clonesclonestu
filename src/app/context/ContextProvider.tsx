// context/ContextProvider.tsx - GlobalContext uchun Provider komponenti.
// Auth holatini localStorage + cookies dan yuklaydi, Member tipida saqlaydi.
// Modal state ham boshqaradi - butun app uchun global state. [web:2]

import React, { ReactNode, useState } from "react";
// React dan ReactNode (children tipi) va useState import - state boshqaruvi uchun.

import Cookies from "universal-cookie";
// universal-cookie - brauzer va serverda ishlaydigan cookie boshqaruvchi.
// SSR (Next.js) da universal - client/server cookie'larni bir xil API bilan o'qiydi/yozadi.

import { GlobalContext } from "../hooks/useGlobals";
// Oldingi fayldagi GlobalContext - shu provider orqali qiymatlar uzatiladi.

import { Member } from "../../libs/types/member";
// Member tipi - foydalanuvchi ma'lumotlari (id, name, email, role va h.k.).

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Provider komponenti - children prop orqali butun app ni o'rab oladi.
  
  const cookies = new Cookies();
  // Cookie instance yaratiladi - barcha cookie operatsiyalari shu orqali.
  
  if (!cookies.get("accessToken")) localStorage.removeItem("memberData");
  // Xavfsizlik tekshiruvi: accessToken cookie yo'q bo'lsa, localStorage dan memberData o'chiriladi.
  // Sabab: token muddati tugagan → foydalanuvchi logout holatida, eski data ni saqlamaslik kerak.
  // localStorage.removeItem - kalit bo'yicha ma'lumotni butunlay o'chiradi.

  const [authMember, setAuthMember] = useState<Member | null>(
    // Auth holati - localStorage dan yuklanadi yoki null.
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      // JSON.parse - stringni obyektga aylantiradi (Member shaklida).
      // 'as string' - TypeScript uchun type assertion (getItem null qaytarishi mumkin).
      : null
    // Agar memberData yo'q bo'lsa, null (logout holati).
  );

  // 👇 Add modal state
  const [openModal, setOpenModal] = useState(false);
  // Modal holati - ochiq (true) yoki yopiq (false).
  
  const handleOpenModal = () => setOpenModal(true);
  // Modal ochish - oddiy state setter.
  
  const handleCloseModal = () => setOpenModal(false);
  // Modal yopish - oddiy state setter.

  return (
    <GlobalContext.Provider
      value={{
        authMember,              // Joriy foydalanuvchi (Member | null)
        setAuthMember,           // Login/logout uchun setter
        openModal,               // Modal holati
        handleOpenModal,         // Modal ochish
        handleCloseModal,        // Modal yopish
      }}
    >
      {/* GlobalContext ga barcha qiymatlar uzatiladi - useGlobals() orqali olinadi */}
      {children}
      {/* App ning barcha komponentlari shu context ichida render qilinadi */}
    </GlobalContext.Provider>
  );
};

// Foydalanish: App.tsx da
// <ContextProvider>
//   <Router>
//     <Header />
//     <Main />
//     <Footer />
//   </Router>
// </ContextProvider>

export default ContextProvider;
// Default export - App da import ContextProvider from './context/ContextProvider';
