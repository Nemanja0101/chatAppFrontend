import { useState } from "react";
import { useNavigate } from "react-router-dom";
import baseStyles from "../../css/baseStyles.module.css";
import style from "./registerPage.module.css";
import { useAuth } from "../../context/AuthContext";
import { ErrorBox } from "../reusable/ErrorBox";
import { useRef } from "react";
import { useEffect } from "react";

const baseUrl = import.meta.env.VITE_APP_URL;

const passwordPattern =
  /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!?]).{8,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const errorsMap = new Map();

export function RegisterWindow() {
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errorMessages, setErrorMessages] = useState(errorsMap);

  const navigate = useNavigate();
  const intervalRef = useRef(0);

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessages(new Map());

    let status;
    try {
      status = await register(
        formData.email,
        formData.username,
        formData.password,
        formData.confirmPassword
      );

      if (status) {
        navigate("/");
      }
    } catch (error) {
      setErrorMessages((prevMap) => {
        let newMap = new Map(prevMap);

        newMap.set("server", error.message);

        return newMap;
      });
    }
  }

  useEffect(() => {
    intervalRef.current = setTimeout(() => {
      checkRegex();
    }, 600);

    return () => {
      clearTimeout(intervalRef.current);
    };
  }, [formData]);

  function updateUserData(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function checkRegex() {
    setErrorMessages((prev) => {
      const newMap = new Map(prev);

      if (!emailPattern.test(formData.email) && formData.email != "") {
        newMap.set(
          "email",
          "Invalid email format, example format: example@email.com, example@email.edu.rs"
        );
      } else {
        newMap.delete("email");
      }

      if (!passwordPattern.test(formData.password) && formData.password != "") {
        newMap.set(
          "password",
          "Requirements: 8+ chars, 1 uppercase, 1 lowercase, 1 number, 1 symbol (@,#,$,%,^,&,+,=,!,?)"
        );
      } else {
        newMap.delete("password");
      }

      if (formData.password != formData.confirmPassword) {
        newMap.set("passwordMatch", "Passwords need to match!");
      } else {
        newMap.delete("passwordMatch");
      }

      return newMap;
    });
  }

  const hasClientErrors =
    errorMessages.has("email") ||
    errorMessages.has("password") ||
    errorMessages.has("confirmPassword");

  return (
    <div>
      <form className={style.registerForm} onSubmit={handleSubmit}>
        <h1 className={style.heading}>Register</h1>

        <section aria-label="email input" className={baseStyles.inputPanel}>
          <label className={baseStyles.subheading} htmlFor="emailInput">
            Email
          </label>
          <input
            type="text"
            onChange={updateUserData}
            id="emailInput"
            name="email"
            value={formData.email}
            placeholder="Email"
            className={`${baseStyles.input} ${
              errorMessages.has("email") ? style.inputError : ""
            }`}
            required
          />
          {errorMessages.has("email") && (
            <span className={style.fieldError}>
              {errorMessages.get("email")}
            </span>
          )}
        </section>

        <section aria-label="username input" className={baseStyles.inputPanel}>
          <label className={baseStyles.subheading} htmlFor="nameInput">
            Username
          </label>
          <input
            type="text"
            onChange={updateUserData}
            id="nameInput"
            name="username"
            value={formData.username}
            placeholder="Username"
            className={`${baseStyles.input} ${style.registerInput}`}
            required
          />
        </section>

        <section aria-label="password input" className={baseStyles.inputPanel}>
          <label className={baseStyles.subheading} htmlFor="passwordInput">
            Password
          </label>
          <input
            type="password"
            onChange={updateUserData}
            id="passwordInput"
            name="password"
            value={formData.password}
            placeholder="Password"
            className={`${baseStyles.input} ${
              errorMessages.has("password") ? style.inputError : ""
            }`}
            required
          />
          {errorMessages.has("password") && (
            <span className={style.fieldError}>
              {errorMessages.get("password")}
            </span>
          )}
        </section>

        <section
          aria-label="confirm password input"
          className={baseStyles.inputPanel}
        >
          <label
            className={baseStyles.subheading}
            htmlFor="confirmPasswordInput"
          >
            Confirm Password
          </label>
          <input
            type="password"
            onChange={updateUserData}
            id="confirmPasswordInput"
            name="confirmPassword"
            value={formData.confirmPassword}
            placeholder="Confirm password"
            className={`${baseStyles.input} ${
              errorMessages.has("passwordMatch") ? style.inputError : ""
            }`}
            required
          />
          {errorMessages.has("passwordMatch") && (
            <span className={style.fieldError}>
              {errorMessages.get("passwordMatch")}
            </span>
          )}
        </section>

        {errorMessages.has("server") && (
          <div className={style.serverError}>{errorMessages.get("server")}</div>
        )}
        <button
          disabled={hasClientErrors}
          className={style.registerBtn}
          type="submit"
        >
          Register
        </button>
      </form>
    </div>
  );
}
