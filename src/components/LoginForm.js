import React from "react";

const LoginForm = () => (
  <div className="login_form">
    <div className="left">
      <img src="/image/logshoes.png" alt="login shoes" />
    </div>
    <div className="right">
      <h1>Welcome Back!</h1>
      <form action="#" method="post">
        <p>User Name</p>
        <div className="user">
          <i className="fa-solid fa-user"></i>
          <input
            type="text"
            name="user"
            placeholder="User Name"
            className="username"
          />
        </div>
        <p className="passworg_tag">Password</p>
        <div className="password">
          <i className="fa-solid fa-lock"></i>
          <input type="text" name="password" placeholder="Password" />
        </div>
        <p className="forget">Forget Password ?</p>
        <button type="submit">Login</button>
        <div className="loging_icon">
          <a href="#">
            <img src="/image/google.png" alt="google" />
          </a>
          <a href="#">
            <img src="/image/facebook.png" alt="facebook" />
          </a>
          <a href="#">
            <img src="/image/twitter.png" alt="twitter" />
          </a>
        </div>
      </form>
    </div>
  </div>
);

export default LoginForm;
