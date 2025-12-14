export interface Customer {          // ❯ Customer: to'liq mijoz ma'lumotlari (DB'dan keladigan)
    _id: string;                    // ❯ Yagona identifikator (MongoDB yoki boshqa DB ID)
    name: string;                   // ❯ Mijozning ismi
    role: string;                   // ❯ Mijozning roli (masalan: "CEO", "Manager", "Client")
    video?: string;                 // ❯ (ixtiyoriy) – video URL yoki path
    description?: string;           // ❯ (ixtiyoriy) – qo'shimcha ma'lumot / bio / tavsif
    createdAt: Date;                // ❯ Mijoz yozuvi qachon yaratilgan
    updatedAt: Date;                // ❯ Mijoz ma'lumotlari qachon yangilangan
}

export interface CustomerInput {     // ❯ Yaratish (POST) uchun input: ID va vaqt maydonlari yo'q
    name: string;                   // ❯ Majburiy: ism
    role: string;                   // ❯ Majburiy: roli
    video?: string;                 // ❯ Ixtiyoriy: video
    description?: string;           // ❯ Ixtiyoriy: tavsif
}

export interface CustomerUpdateInput { // ❯ Yangilash (PUT/PATCH) uchun input: barcha maydonlar ixtiyoriy
    _id: string;                     // ❯ Qaysi mijozni yangilash kerakligini aniqlovchi ID
    name?: string;                   // ❯ Ismni yangilash (ixtiyoriy)
    role?: string;                   // ❯ Rolni yangilash (ixtiyoriy)
    video?: string;                  // ❯ Video URL yangilanishi mumkin
    description?: string;            // ❯ Tavsifni yangilash mumkin
}
