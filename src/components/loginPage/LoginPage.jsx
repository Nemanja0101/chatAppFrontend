import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./loginPage.module.css";
import { useAuth } from "../../context/AuthContext";
import baseStyles from "../../css/baseStyles.module.css";
import { ErrorBox } from "../reusable/ErrorBox";

const baseUrl = import.meta.env.VITE_APP_URL;

let errorsMap = new Map();
errorsMap.set("email", false);
errorsMap.set("password", false);

export function LoginWindow() {
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errorMessages, setErrorMessages] = useState([]);

  const intervalRef = useRef(0);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessages([]);

    let status;
    try {
      status = await login(formData.email, formData.password);
    } catch (error) {
      setErrorMessages((prev) =>
        Array.isArray(error.message)
          ? [...prev, ...error.message]
          : [...prev, error.message]
      );
    }

    if (status) {
      navigate("/");
    }
  }

  function updateUserData(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className={style.background}>
      <form className={style.loginForm} onSubmit={handleSubmit}>
        <h1 className={baseStyles.heading}>Login</h1>

        <section aria-label="email input" className={baseStyles.inputPanel}>
          {" "}
          <label className={baseStyles.subheading} htmlFor="emailInput">
            Email
          </label>
          <input
            className={baseStyles.input}
            type="email"
            onChange={updateUserData}
            id="emailInput"
            name="email"
            value={formData.email}
            required
          />
        </section>

        <section aria-label="password input" className={baseStyles.inputPanel}>
          {" "}
          <label className={baseStyles.subheading} htmlFor="passwordInput">
            Password
          </label>
          <input
            className={baseStyles.input}
            type="password"
            onChange={updateUserData}
            value={formData.password}
            id="passwordInput"
            name="password"
            required
          />
        </section>

        <button className={baseStyles.defaultBtn} type="submit">
          Login
        </button>

        {errorMessages.length > 0 && <ErrorBox messages={errorMessages} />}
      </form>
    </div>
  );
}
