import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "react-spinners/BeatLoader";
import Error from "../components/Error";

function Loginscreen() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState();

  async function Login() {
    const user = {
      email,
      password,
    };
    try {
      setloading(true);
      const result = (await axios.post("/api/users/login", user)).data;
      setloading(false);

      localStorage.setItem("currentUser", JSON.stringify(result));
      window.location.href = "/home";
    } catch (error) {
      console.log(error);
      setloading(false);
      seterror(true);
    }

  }

  return (
    <div>
        {loading && (<Loader/>)}
        <div className="container">
      <div className="row justify-content-center mt-5">
        <div className="col-md-7 mt-5">
            {error && (<Error message='Wrong email or password'/>)}
          <div className="bs">
            <h2>Log In</h2>

            <input
              type="text"
              className="form-control mt-3"
              placeholder="email"
              value={email}
              onChange={(e) => {
                setemail(e.target.value);
              }}
            />
            <input
              type="password"
              className="form-control mt-3"
              placeholder="password"
              value={password}
              onChange={(e) => {
                setpassword(e.target.value);
              }}
            />

            <button className="btn btn-light mt-3" onClick={Login}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
export default Loginscreen;
