//import { useState } from 'react'

import { Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import GlobalsContainer from "./components/globals/GlobalsContainer.jsx";

function App() {
  return (
    <>
      <Header />
      <Outlet />

      <GlobalsContainer />
    </>
  );
}

export default App;
