import { useState } from "react";
import { useNavigate } from "react-router-dom";
import style from "./loginPage.module.css";
import globalStyle from "../../css/index.module.css";
import { Mail } from "lucide-react";

const baseUrl = import.meta.env.VITE_APP_URL;

export function LoginWindow() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    console.log("Form data logged: ", formData);

    let responseInfo = await login();

    if (responseInfo.success) {
      navigate("/");
    }
  }

  async function login() {
    console.log("I AM HITTING: ", `${baseUrl}/api/v1/auth/login`);

    const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
      credentials: "include",
    });

    const data = await response.json();
    return data;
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
      <main className={style.mainWrap}>
        <figure className={style.leftPanel}>
          <Mail className={style.mail} />
          <figcaption className={globalStyle.srOnly}>Message logo</figcaption>
        </figure>
        <form className={style.rightPanel} onSubmit={handleSubmit}>
          <h1 className={style.heading}>Login</h1>

          <label className={style.subheading} htmlFor="emailInput">
            Email
          </label>
          <input
            type="text"
            onChange={updateUserData}
            id="emailInput"
            name="email"
            value={formData.email}
            placeholder="Email"
            className=""
          />
          <label className={style.subheading} htmlFor="passwordInput">
            Password
          </label>
          <input
            type="password"
            onChange={updateUserData}
            value={formData.password}
            id="passwordInput"
            name="password"
            placeholder="Password"
            className=""
          />

          <button className={style.loginBtn} type="submit">
            Login
          </button>
        </form>
      </main>
    </div>
  );
}
