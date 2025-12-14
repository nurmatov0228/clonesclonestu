import React from "react"; // React kutubxonasini import qiladi - komponentlar yaratish uchun asosiy kutubxona. [memory:1]
import { createRoot } from "react-dom/client"; // React 18+ da DOM ga bog'lash uchun createRoot funksiyasi (eski ReactDOM.render o'rniga). [memory:1]
import { Provider } from "react-redux"; // Redux store ni butun ilovaga yetkazish uchun Provider komponenti. [memory:1]
import { store } from "./app/store"; // ./app/store dan Redux store obyektini import qiladi - global holatni saqlash uchun. [memory:1]
import App from "./app/App"; // Asosiy App komponentini import qiladi - ilovaning bosh sahifasi komponenti. [memory:1]
import reportWebVitals from "./reportWebVitals"; // Sahifa ishlash ko'rsatkichlarini o'lchash uchun funksiya (Google Analytics va boshqalar uchun). [memory:1]
import "./css/index.css"; // Global CSS uslublarini yuklaydi - butun sahifaga qo'llaniladigan dizayn fayli. [memory:1]
import ContextProvider from "./app/context/ContextProvider"; // React Context API orqali global kontekst (masalan, til, tema) taqdim etuvchi komponent. [memory:1]
import "./i18n"; // ✅ Til lokalizatsiyasi (i18n) sozlamalarini yuklaydi - o'zbek/ingliz tillari o'rtasida almashish uchun. [memory:1]

const container = document.getElementById("root")!; // HTML dagi <div id="root"></div> elementini topadi (! - TypeScript da "mavjudligini kafolatlaydi" belgisi). [memory:1]
const root = createRoot(container); // Root obyektini yaratadi - React komponentlarini shu konteynerga render qilish uchun. [memory:1]

root.render(
    // Root ga React daraxtini render qiladi (chizadi).
    <React.StrictMode>
        {/* Ishlab chiqarish rejimida o'chiriladi; development da xatoliklarni topish, double-render test qilish uchun. */}
        <Provider store={store}>
            {/* Redux store ni butun ilovaga yetkazadi - har qanday komponent store dan foydalanishi mumkin. */}
            <ContextProvider>{/* ContextProvider orqali global kontekst (til, autentifikatsiya va h.k.) taqdim etadi. */}
                <App />{" "}{/* Asosiy App komponentini render qiladi - bu yerda butun ilova boshlanadi. */}
            </ContextProvider>
        </Provider>
    </React.StrictMode>
); // Render tugaydi - endi sahifada dinamik React kontenti ko'rinadi.

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals(); // Sahifa yuklanish tezligi, interaktivlik va boshqa metrikalarni o'lchab, konsolga yoki analitikaga yuboradi.
