import GuestLayout from "../layouts/GuestLayout";
import LoginForm from "../component/LoginForm";
import { Route, Routes } from "react-router-dom";
import HomePage from "./home";

export default function LoginPage() {
  return (
    <GuestLayout>
      <LoginForm />
    </GuestLayout>
  );
}
