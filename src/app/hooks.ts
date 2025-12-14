// Redux va TypeScript bilan type-safe hooklar yaratish uchun hooks fayli.
// Bu fayl loyihaning barcha komponentlarida ishlatiladi, oddiy useDispatch/useSelector o'rniga.
// Maqsad: TypeScript xatolarini oldini olish va kodni xavfsiz qilish. [web:2]

import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';  
// react-redux kutubxonasidan TypedUseSelectorHook (type-safe selector), useDispatch va useSelector hooklarini import qiladi.
// TypedUseSelectorHook - TypeScript bilan root state tipini belgilash uchun maxsus tip.
// Bu importlar Redux store bilan komponentlarni bog'lash uchun asosiy vositalar. [web:6]

import type { RootState, AppDispatch } from './store';  
// './store' faylidan faqat tiplarni (type) import qiladi: RootState (butun Redux store state tipi) va AppDispatch (dispatch qabul qiladigan action tipi).
// 'type' kalit so'zi bilan import qilish - faqat kompilyatsiya vaqtida ishlatiladi, runtime da kod hajmini oshirmaydi.
// Bu tiplar store.ts da Redux configureStore orqali avtomatik yaratilgan bo'ladi. [web:6]

// Use throughout your app instead of plain `useDispatch` and `useSelector`  
// Izoh: Loyihangizning barcha joylarida oddiy useDispatch va useSelector o'rniga ushbu typed versiyalarni ishlating.
// Sabab: TypeScript autocomplete, type checking va xato oldini olish uchun.

export const useAppDispatch = () => useDispatch<AppDispatch>();  
// useAppDispatch nomli custom hook yaratadi va export qiladi.
// useDispatch<AppDispatch>() - generic tip bilan chaqiriladi: AppDispatch tipi dispatch funksiyasiga beriladi.
// Natija: Har qanday action ni type-safe yuborish mumkin, noto'g'ri action yuborilsa TypeScript xato beradi.
// Misol: const dispatch = useAppDispatch(); dispatch({type: 'increment'}); - type-safe.

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;  
// useAppSelector nomli typed hook yaratadi va useSelector ga o'zlashtiradi.
// TypedUseSelectorHook<RootState> - RootState tipi bilan selector type-safe qilinadi.
// Foyda: state.user.name yoki state.counter.value deb yozganda autocomplete ishlaydi va xato tekshiriladi.
// Misol: const count = useAppSelector(state => state.counter.value); - to'liq type-safe.
