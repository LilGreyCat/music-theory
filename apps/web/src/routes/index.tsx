import { Routes, Route } from "react-router-dom";
import { WorkspaceLayout } from "./AppRoutes";
// import { LoginView } from "../views/LoginView";
// import { SignupView } from "../views/SignupView";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<WorkspaceLayout />} />
    {/* <Route path="/login" element={<LoginView />} />
    <Route path="/signup" element={<SignupView />} /> */}
    {/* More full-screen views here */}
  </Routes>
);
