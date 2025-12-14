// Axios kutubxonasini import qilmoqda - HTTP so'rovlarini bajarish uchun (POST, GET va boshqalar)
import axios from "axios";

// Server API konfiguratsiyasini import qilmoqda - backend URL manzili
import { serverApi } from "../libs/types/config";
// Member bilan bog'liq barcha TypeScript interfeyslari import qilinmoqda
import { ChangePasswordInput, LoginInput, Member, MemberInput, MemberUpdateInput } from "../libs/types/member";

// MemberService sinfi - autentifikatsiya va member ma'lumotlarini boshqarish uchun API xizmati
class MemberService {
  // private path xususiyati - server API bazaviy URL ini saqlaydi, faqat sinf ichida ishlatiladi
  private readonly path: string;

  // Konstruktor - sinf obyektini yaratganda chaqiriladi
  constructor() {
    // serverApi dan olingan URL ni path ga o'rnatadi
    this.path = serverApi;
  }

  // signup metodi - yangi foydalanuvchi ro'yxatdan o'tkazish uchun
  public async signup(input: MemberInput): Promise<Member> {
    try {
      // Backend endpoint URL ini yaratadi (serverApi + /member/signup)
      const url = this.path + "/member/signup";
      // POST so'rovini yuboradi, withCredentials: true bilan cookie'larni uzatadi
      const result = await axios.post(url, input, { withCredentials: true });
      // Javobni konsolga chiqaradi (debug uchun)
      console.log("signup", result);

      // Backenddan qaytgan member obyektini oladi
      const member: Member = result.data.member;
      // Member ma'lumotlarini localStorage ga JSON shaklida saqlaydi
      console.log("member", member);
      localStorage.setItem("memberData", JSON.stringify(member));
      // Muvaffaqiyatli member obyektini qaytaradi
      return member;
    } catch (err) {
      // Xato yuz bersa konsolga chiqaradi va qayta throw qiladi (caller ga uzatadi)
      console.log(" Error signup , Admin", err);
      throw err;
    }
  }

  // login metodi - foydalanuvchi tizimga kirishi uchun
  public async login(input: LoginInput): Promise<Member> {
    try {
      // Login endpoint URL ini yaratadi
      const url = this.path + "/member/login";
      // POST so'rovini cookie'lar bilan yuboradi
      const result = await axios.post(url, input, { withCredentials: true });
      console.log("login", result);

      // Member obyektini backend javobidan oladi
      const member: Member = result.data.member;
      console.log("member", member);
      // localStorage ga saqlaydi (persist holati)
      localStorage.setItem("memberData", JSON.stringify(member));
      return member;
    } catch (err) {
      console.log(" Error login , getUser", err);
      throw err;
    }
  }

  // logout metodi - foydalanuvchini tizimdan chiqarish uchun
  public async logout(): Promise<void> {
    try {
      // Logout endpoint ga POST so'rov yuboradi (bo'sh body)
      const url = this.path + "/member/logout";
      const result = await axios.post(url, {}, { withCredentials: true });
      console.log("logout", result);

      // localStorage dan member ma'lumotlarini o'chiradi
      localStorage.removeItem("memberData");
    } catch (err) {
      console.log(" Error logout ", err);
      throw err;
    }
  }

  // updateMember metodi - foydalanuvchi profilini yangilash uchun
  public async updateMember(input: MemberUpdateInput): Promise<Member> {
    try {
      // FormData obyektini yaratadi - fayllar bilan POST uchun
      const formData = new FormData();
      // Har bir maydonni FormData ga qo'shadi (bo'sh string fallback bilan)
      formData.append("memberNick", input.memberNick || "");
      formData.append("memberAddress", input.memberAddress || "");
      formData.append("memberDesc", input.memberDesc || "");
      formData.append("memberImage", input.memberImage || "");
      // Agar univerImages massivi bo'lsa, har bir rasimni index bilan qo'shadi
      if (input.univerImages && input.univerImages.length > 0) {
        input.univerImages.forEach((image, index) => {
          // Backend array formatida kutadi: univerImages[0], univerImages[1]...
          formData.append(`univerImages[${index}]`, image);
        });
      }

      // multipart/form-data bilan POST so'rov yuboradi (fayllar uchun)
      const result = await axios(`${serverApi}/member/update`, {
        method: "POST",
        data: formData,
        withCredentials: true,
        headers: {
          // Content-Type ni browser avtomatik o'rnatadi FormData uchun
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("updateMember", result);
      // Yangilangan member ma'lumotlarini oladi
      const member: Member = result.data;
      localStorage.setItem("memberData", JSON.stringify(member));
      return member;
    } catch (err) {
      console.log(" Error updateMember ", err);
      throw err;
    }
  }

  // changePassword metodi - parolni o'zgartirish uchun
  public async changePassword(input: ChangePasswordInput): Promise<Member> {
    try {
      // Parol o'zgartirish endpoint URL ini yaratadi
      const url = this.path + "/member/changePassword"; 
      // JSON body bilan POST so'rov yuboradi
      const result = await axios.post(url, input, { withCredentials: true });

      console.log("changePassword result", result);

      // Yangilangan member ma'lumotlarini localStorage ga saqlaydi
      const member: Member = result.data;
      localStorage.setItem("memberData", JSON.stringify(member));

      return member;
    } catch (err) {
      console.log("Error, changePassword", err);
      throw err;
    }
  }
}

// Sinfni default export qilmoqda - boshqa fayllarda import qilish uchun
export default MemberService;
