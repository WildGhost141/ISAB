import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/css/index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginProvider from "./providers/LoginProvider.jsx";
import PopupProvider from "./providers/PopupProvider.jsx";
import GlobalsContainer from "./components/globals/GlobalsContainer.jsx";
import AccountSetup from "./pages/AccountSetup.jsx";
import Auth from "./pages/Auth.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Auth />,
      },
      {
        path: "/accountsetup",
        element: <AccountSetup />,
      },
    ],
  },
  {
    path: "*",
    element: <App />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LoginProvider>
      <PopupProvider>
        <RouterProvider router={router} />
        <GlobalsContainer />
      </PopupProvider>
    </LoginProvider>
  </StrictMode>,
);
