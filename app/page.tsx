"use client";

import React from "react";
import { useRouter } from "next/navigation";
import "./page.scss";
import { Icon } from "@/components/Icons";
import { Input } from "@/components/common/Input/Input";
import { Button } from "@/components/common/Button/Button";

export default function Login() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Proceed to dashboard regardless of input for this phase
    router.push("/dashboard/users");
  };

  return (
    <div className="login-layout">
      <div className="login-layout__left">
        <div className="login-layout__logo-container">
          <Icon name="Logo" alt="Lendsqr" className="login-layout__logo" />
        </div>
        <div className="login-layout__illustration-container">
          <Icon
            name="AuthIllustration"
            alt="Authentication Illustration"
            className="login-layout__illustration"
          />
        </div>
      </div>

      <div className="login-layout__right">
        <div className="login-form-container">
          <h1 className="login-form__title">Welcome!</h1>
          <p className="login-form__subtitle">Enter details to login.</p>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="login-form__field">
              <Input
                type="email"
                placeholder="Email"
                required
                className="login-form__input"
              />
            </div>

            <div className="login-form__field">
              <Input
                type="password"
                placeholder="Password"
                required
                className="login-form__input"
              />
            </div>

            <div className="login-form__forgot-link">
              <a href="/forgot-password">FORGOT PASSWORD?</a>
            </div>

            <Button type="submit" className="login-form__submit-btn">
              LOG IN
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
