import React from "react";
import { Link } from "react-router-dom";

export default function LoginForm() {
  return (
    <>
      <div className="login template d-flex justify-content-center align-items-center vh-100">
        <div className="form_container p-5 rounded bg-white">
              <form>
                <h3 className="text-center">Login</h3>
                <div className="mb-2">
                  <label htmlFor="email">Email</label>
                  <br />
                  <input type="email" placeholder="email@gmail.com" className="from-control" />
                </div>
                <div className="mb-2">
                  <label htmlFor="password">Password</label>
                  <br />
                  <input type="password" placeholder="Masukkan Password" className="from-control" />
                </div>
                <div className="mb-2">
                  <input type="checkbox" className="custom-control custom-checkbox" id="check"/>
                  <label htmlFor="check" className="custom-input-label ms-2">
                    Remember me
                  </label>
                </div>
                <div className="d-grid d-flex justify-content-center login-tombol">
                  <Link to="/dashboard" >
                      <button className="btn btn-primary">Login</button>
                    </Link>
                </div>
              </form>
        </div>
      </div>
    </>
  );
}
