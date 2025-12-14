import React from 'react';  // React komponentlarini yaratish uchun asosiy kutubxona. [memory:1]
import {
  BrowserRouter as Router,  // SPA routing uchun brauzer router - URL o'zgarishida sahifa qayta yuklanmaydi.
  Routes,  // Barcha Route larni o'rab turuvchi konteyner - faqat mos kelgan Route render qilinadi.
  Route,  // Bitta URL yo'li uchun komponent - path va element bog'laydi.
  useLocation,  // Joriy URL ma'lumotlarini (pathname) olish hook i.
  Navigate,  // Dasturiy navigatsiya - foydalanuvchini boshqa sahifaga yo'naltiradi.
} from 'react-router-dom';  // React Router v6+ - zamonaviy SPA routing kutubxonasi. [memory:1]

// Components  // Izoh: Asosiy sahifa komponentlari.
import Header from './components/header';  // Yuqori navigatsiya paneli.
import Footer from './components/footer';  // Pastki sahifa oyoqi.
import HeroSection from '../screens/home/HeroSection';  // Bosh sahifa banner/hero bo'limi.
import WhyStudify from '../screens/home/WhyStudify';  // "Nega Studify" bo'limi.
import Process from '../screens/home/Process';  // Ariza jarayoni bosqichlari.
import AboutCompany from '../screens/home/AboutCompany';  // Kompaniya haqida.
import PricePackage from '../screens/home/PricePackage';  // Narx paketlari.
import OurResults from '../screens/home/OurResults/index';  // Natijalarimiz.
import CustomerReview from '../screens/home/CustomerReview';  // Mijoz sharhlari.
import ContactUs from '../screens/home/ContactUs';  // Bog'lanish.
import FAQ from '../screens/home/Faq';  // Tez-tez so'raladigan savollar.

// Admin  // Admin panel komponentlari.
// import Login from '../screens/admin/auth/Login';  // Admin login sahifasi.
// import AdminDashboard from '../screens/admin';  // Asosiy admin paneli.
// import PrivateRoute from '../screens/admin/auth/PrivateRoute';  // Himoyalangan route - faqat autentifikatsiyalangan foydalanuvchilar uchun.
import { Article } from '@mui/icons-material';  // ❌ Foydalanilmayapti - MUI ikonka, o'chirish mumkin.
import Articles from '../screens/home/Article';  // Maqolalar bo'limi.

const AppContent: React.FC = () => {  // TypeScript da functional komponent - Router ichidagi asosiy kontent.
  const location = useLocation();  // Joriy sahifa URL yo'lini oladi.
  const isAdminPage = location.pathname.startsWith('/admin');  // Admin sahifalarini aniqlaydi (/admin bilan boshlanadimi?).
  const isLoginPage = location.pathname === '/login';  // Login sahifasimi?

  return (
    <div>  // Asosiy konteyner.
      {/* Only show header on non-admin pages */}  // Header ni faqat umumiy sahifalarda ko'rsatadi.
      {!isAdminPage && !isLoginPage && <Header />}  // Admin/login da header yashirin.

      <Routes>  // Routing tizimi boshlanadi.
        <Route  // Bosh sahifa (/) - landing page.
          path="/"
          element={
            <>
              <HeroSection />    
                {/* Banner */}
              <WhyStudify />        
              {/* Nega biz */}
              <Process />           
              {/* Jarayon */}
              <AboutCompany />      
              {/* Kompaniya */}
              <Articles />    
                    {/* Maqolalar */}
              <PricePackage />  
                  {/* Narxlar */}
              <OurResults /> 
                     {/* Natijalar */}
              <CustomerReview />  
                {/* Sharhlar */}
              <ContactUs />      
                 {/* Aloqa */}
              <FAQ />        
                     {/* FAQ */}
              <Footer />            
              {/* Oyoq */}
            </>
          }
        />

        {/* <Route path="/login" element={<Login />} />  // Admin login sahifasi. */}

        <Route path="/admin" element={<Navigate to="/login" replace />} />  // /admin → /login ga yo'naltiradi.

        {/* Protected admin routes */}
        {/* <Route path="/admin/*" element={<PrivateRoute component={AdminDashboard} />} />  // Barcha /admin/* yo'llari himoyalangan. */}
      </Routes>
    </div>
  );
};

const App: React.FC = () => {  // Asosiy App komponenti - Router bilan o'rab AppContent ni render qiladi.
  return (
    <Router>  {/* SPA routing ni faollashtiradi */}
      <AppContent />
    </Router>
  );
};

export default App;  // App ni export - index.js da ishlatiladi.
