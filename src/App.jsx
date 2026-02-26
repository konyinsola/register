import React from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import Loginscreen from "./pages/Loginscreen";
import RegScreen from "./pages/RegScreen";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route index element={<Loginscreen />} />
      <Route path="/registration" element={<RegScreen />} />
    </Route>,
  ),
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
