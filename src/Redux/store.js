import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { setupListeners } from "@reduxjs/toolkit/query/react";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

import booksReducer from './Slices/bookSlice'
import examsSlice from './Slices/examsSlice'
import tableActivitiesSlice from './Slices/tableActivitiesSlice'
import tableReducer from './Slices/tableSlice'
import tableStatisticsSlice from './Slices/tableStatisticsSlice'
import userReducer from './Slices/userSlice'
import teachersSlice from './Slices/teachersSlice'
import studentsSlice from './Slices/studentsSlice'
import levelsReducer from './Slices/levelsSlice'
import { levelsApi } from './Slices/levelsSlice'
import { booksApi } from './Slices/bookSliceApi'
import { CourseApi } from './Slices/courseSlice';

const persistConfig = {
  key: 'root',
  storage, // Puedes cambiarlo a sessionStorage si prefieres que no se mantenga después de cerrar el navegador
  whitelist: ['user', 'books', 'levels'], // Incluir aquí los slices que quieres persistir
};

const rootReducer = combineReducers({
  levels: levelsReducer,
  [levelsApi.reducerPath]: levelsApi.reducer,
  [booksApi.reducerPath]: booksApi.reducer,
  [CourseApi.reducerPath]: CourseApi.reducer,
  books: booksReducer,
  table: tableReducer,
  tableActivities: tableActivitiesSlice,
  tableStatistics: tableStatisticsSlice,
  exams: examsSlice,
  user: userReducer,
  teachers: teachersSlice,
  students: studentsSlice,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(levelsApi.middleware, booksApi.middleware, CourseApi.middleware), 
})


setupListeners(store.dispatch);
export default store
