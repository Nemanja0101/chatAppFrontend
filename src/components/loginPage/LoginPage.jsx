import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./loginPage.module.css";
import { useAuth } from "../../context/AuthContext";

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

  const [errorMessage, setErrorMessage] = useState("");

  const intervalRef = useRef(0);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    setErrorMessage("");
    e.preventDefault();

    let responseInfo;
    try {
      responseInfo = await login(formData.email, formData.password);
    } catch (error) {
      setErrorMessage(error.message);
    }

    if (responseInfo?.success) {
      navigate("/");
    }
  }

  function updateUserData(e) {
    const { name, value } = e.target;

    clearInterval(intervalRef.current);
    intervalRef.current = 0;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className={style.background}>
      <form className={style.formWrap} onSubmit={handleSubmit}>
        <h1 className={style.heading}>Login</h1>

        <section aria-label="email input" className={style.inputPanel}>
          {" "}
          <label className={style.subheading} htmlFor="emailInput">
            Email
          </label>
          <input
            type="email"
            onChange={updateUserData}
            id="emailInput"
            name="email"
            value={formData.email}
            required
          />
        </section>

        <section aria-label="password input" className={style.inputPanel}>
          {" "}
          <label className={style.subheading} htmlFor="passwordInput">
            Password
          </label>
          <input
            type="password"
            onChange={updateUserData}
            value={formData.password}
            id="passwordInput"
            name="password"
            required
            minLength={8}
          />
        </section>

        <button className={style.loginBtn} type="submit">
          Login
        </button>

        {errorMessage === "" ? "" : <ErrorBox text={errorMessage} />}
      </form>
    </div>
  );
}

const ErrorBox = ({ text }) => {
  return <section className={style.errorBox}>{text}</section>;
};
