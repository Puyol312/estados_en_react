import React, { FormEvent } from "react";
import { MyButton } from "./button";

type LoginFormProp = {
  onLogin: (useremail:string, userpassword:string, remember:Boolean) => void;
}

function LoginForm({ onLogin }: LoginFormProp) {
  const handleSubmit = (e:FormEvent<HTMLFormElement>) => { 
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const obj = Object.fromEntries(data.entries());
    console.log(obj);
    const useremail = JSON.stringify(obj.useremail);
    const userpassword = JSON.stringify(obj.userpassword);
    const remember = JSON.stringify(obj.remember) === "on";
    onLogin(useremail, userpassword, remember);
    form.reset();
  }
  return (
    <form onSubmit={handleSubmit}>
    <div className="mb-3">
      <label htmlFor="loginEmail" className="form-label">Email address</label>
      <input type="email" name="useremail" className="form-control" id="loginEmail" aria-describedby="emailHelp" />
      <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
    </div>
    <div className="mb-3">
      <label htmlFor="InputPassword" className="form-label">Password</label>
      <input type="password" name="userpassword" className="form-control" id="InputPassword" />
    </div>
    <div className="mb-3 form-check">
      <input type="checkbox" className="form-check-input" id="Check" name="remember" defaultChecked />
      <label className="form-check-label" htmlFor="Check">Always sign in on this device</label>
    </div>
    <div className="text-end">
      <MyButton type="reset">Cancelar</MyButton>
      <MyButton type="submit">Subir</MyButton>
    </div>
  </form>
  )
}

export { LoginForm }