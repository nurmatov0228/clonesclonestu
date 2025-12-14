// GlobalContext - loyiha bo'ylab global state (auth, modal) boshqarish uchun React Context.
// Member tipi bilan autentifikatsiya holati va modal holatini butun app da ulashish.
// useGlobals hook orqali komponentlarda ishlatiladi. [web:2]

import { createContext, useContext } from "react";
// React dan Context yaratish (createContext) va context olish (useContext) hooklari import qilinadi.

import { Member } from "../../libs/types/member";
// Member tipi - autentifikatsiya uchun foydalanuvchi ma'lumotlari (id, name, email va h.k.).
// types/member.ts da belgilangan TypeScript interface.

interface GlobalInterface {
  authMember: Member | null;                    // Joriy autentifikatsiya holati - foydalanuvchi yoki null
  setAuthMember: (member: Member | null) => void;  // Auth holatini o'zgartirish funksiyasi (login/logout)
  openModal: boolean;                          // Modal ochiq/yopiq holati
  handleOpenModal: () => void;                 // Modal ochish funksiyasi
  handleCloseModal: () => void;                // Modal yopish funksiyasi
}
// GlobalContext uchun TypeScript interface - barcha context qiymatlari shu shaklda bo'ladi.
// Type-safe: noto'g'ri ishlatilsa TypeScript xato beradi.

export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined
);
// createContext orqali GlobalContext yaratiladi - generic tip GlobalInterface | undefined.
// undefined default qiymat - Provider ishlatilmasa xato beradi (xavfsizlik uchun).
// Provider da <GlobalContext.Provider value={globalState}> ishlatiladi.

export const useGlobals = () => {
  // Custom hook - GlobalContext dan qiymatlarni olish uchun qulay wrapper.
  const context = useContext(GlobalContext);
  // useContext orqali eng yaqin Provider dan qiymatni oladi.
  
  if (context === undefined) throw new Error("useGlobals withit Provide");
  // Xavfsizlik tekshiruvi: Provider ishlatilmagan bo'lsa runtime xato beradi.
  // "withit Provide" → "within Provider" bo'lishi kerak edi (typo).
  // Yaxshiroq: "useGlobals must be used within GlobalProvider"
  
  return context;
  // GlobalInterface tipidagi barcha qiymatlarni qaytaradi: authMember, setAuthMember, modal funksiyalari.
};

// Foydalanish misoli (App.tsx da):
// const [authMember, setAuthMember] = useState<Member | null>(null);
// const [openModal, setOpenModal] = useState(false);
// <GlobalContext.Provider value={{authMember, setAuthMember, openModal, handleOpenModal: () => setOpenModal(true), handleCloseModal: () => setOpenModal(false)}}>
//   <App />
// </GlobalContext.Provider>

// Komponentda: const { authMember, setAuthMember, handleOpenModal } = useGlobals();
