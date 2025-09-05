'use client'
import React from "react";
import UserTable from './components/userTable'
import { Provider } from 'react-redux';
import { store } from './store';

export default function Home() {
  return (
    <Provider store={store}>
     <UserTable/>
    </Provider>
  );
}
