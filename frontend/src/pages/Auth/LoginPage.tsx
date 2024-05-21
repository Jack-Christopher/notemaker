import LoginIcon from "@mui/icons-material/Login";
import { useEffect, useState } from "react";

import { isAuthenticated } from "../../utils/auth";
import { Alert } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    console.log({ username, password });
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }
      );
      if (response.status !== 403) {
        const data = await response.json();
        const token = data.token;
        console.log(data);
        localStorage.setItem("NM_token", token);
        window.location.href = "/notes";
      } else {
        setMessage("Credenciales incorrectas");
        setTimeout(() => setMessage(null), 3000);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const isAuth = isAuthenticated();
    if (isAuth) {
      window.location.href = "/notes";
    }
  }, []);

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 lg:py-24">
      <div
        className="sm:mx-auto sm:w-full sm:max-w-sm"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <LoginIcon
          className="mx-auto text-indigo-600"
          style={{ fontSize: 64 }}
        />
        <h2 className="mt-4 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
          Inicia sesión
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        {message && (
          <Alert
            icon={<CheckIcon fontSize="inherit" />}
            severity="success"
            className="w-1/2 mx-auto my-4"
          >
            {message}
          </Alert>
        )}
        <form className="space-y-6" action="#" method="POST">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Nombre de Usuario
            </label>
            <div className="mt-2">
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="block px-2 w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium leading-6 text-gray-900"
              >
                Contraseña
              </label>
              {/* <div className="text-sm">
                <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">¿Olvidaste tu contraseña?</a>
              </div> */}
            </div>
            <div className="mt-2">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block px-2 w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              onClick={handleLogin}
              className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Iniciar sesión
            </button>
          </div>
        </form>

        <p className="mt-10 text-center text-sm text-gray-500">
          ¿Aún no eres parte de NoteMaker?
          <a
            href="/register"
            className="font-semibold ml-2 leading-6 text-indigo-600 hover:text-indigo-500"
          >
            Regístrate
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
