// Redux store ni configure qilish uchun asosiy fayl (store.ts).
// @reduxjs/toolkit dan configureStore ishlatiladi - Redux Toolkit ning markaziy funksiyasi.
// Maqsad: Barcha reducerlar va middleware'larni bir joyda boshqarish, TypeScript tiplarini avtomatik yaratish. [web:2]

import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
// @reduxjs/toolkit dan configureStore (store yaratish), ThunkAction (async action tiplari) va Action (base action tipi) import qilinadi.
// configureStore - Redux store ni oson sozlash uchun, immer, redux-thunk va devTools ni avtomatik qo'shadi.
// ThunkAction va Action - TypeScript da async actionlar va reducer actionlari uchun tiplar. [web:6]

export const store = configureStore({
  reducer: {
    // Hozircha bo'sh - keyinchalik slice reducerlari bu yerga qo'shiladi.
    // Misol: counter: counterReducer, user: userReducer
  },
});
// configureStore orqali store obyektini yaratadi va export qiladi.
// 'reducer' obyekti - barcha slice reducerlarini birlashtiradi (combineReducers avtomatik).
// configureStore afzalliklari: Redux DevTools, thunk middleware, immer (mutable kod yozish) avtomatik yoqiladi.
// Natija: store.dispatch(), store.getState() metodlari tayyor. [web:2]

// TypeScript tiplarini store dan avtomatik sug'urish
export type AppDispatch = typeof store.dispatch;
// store.dispatch metodining aniq tipini oladi va AppDispatch deb nomlaydi.
// Foyda: useAppDispatch hookida ishlatiladi, har qanday action type-safe dispatch qilinadi.
// Misol: dispatch({type: 'increment'}) - TypeScript tekshiradi. [web:6]

export type RootState = ReturnType<typeof store.getState>;
// store.getState() ning qaytarish tipini (butun state shaklini) oladi.
// Foyda: useAppSelector da ishlatiladi: state.counter.value deb autocomplete ishlaydi.
// Har bir yangi reducer qo'shilsa, RootState avtomatik yangilanadi. [web:6]

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
// Async actionlar (thunk) uchun generic tip yaratadi.
// Parametrlar: ReturnType (natija tipi), RootState (state), unknown (extra arg), Action<string> (action tipi).
// Misol: createAsyncThunk da avtomatik ishlatiladi yoki custom thunk yozishda.
// Bu tip bilan dispatch(createAsyncThunk...) type-safe bo'ladi. [web:2]
