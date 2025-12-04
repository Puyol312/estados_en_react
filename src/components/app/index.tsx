import React, { FormEvent } from "react";
import { LoginForm } from "../loginForm";
import { ThankYou } from "../ThankYou";

type User = {
  useremail: string;
  userpassword: string;
}
class App extends React.Component<any, User> {
  constructor(props:any) {
    super(props);
    this.state = {
      useremail: '',
      userpassword:''
    }
    this.estaUsuarioRegistrado = this.estaUsuarioRegistrado.bind(this);
  }
  private estaUsuarioRegistrado():Boolean { 
    return !(!this.state.useremail && !this.state.userpassword);
  }
  render() {
    let body;
    if (this.estaUsuarioRegistrado()) {
      body = (
        <ThankYou>Muchas gracias por inciar sesion</ThankYou>
      )
    } else { 
      body = (
        <div className="card shadow p-4" style={{ maxWidth: "420px", width: "100%" }}>
          <h3 className="text-center mb-4">Iniciar sesión</h3>
          <LoginForm onLogin={(useremail, userpassword, remember) => this.setState({useremail,userpassword})}/>
        </div>
      ) 
    }
    return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      { body }
    </div>
    )
  }
}

export { App };