import React from "react";
import "./Cadastro.css";
import { Link } from "react-router";

function Cadastro() {
  return (
    <>
      <div className='boxlogin'>
                <h1>CADASTRO</h1>
                <p className="loc">Nome</p>
                <input type="text" />
                <p className="loc">Email</p>
                <input type="text" />
                <p className="loc">CPF</p>
                <input type="text" />
                <div className="infos">
                  <div className="campo">
                    <p className="usu">Usuário</p>
                    <input type="text" className="input1" />
                  </div>
                  <div className="campo">
                    <p className="usu">Senha</p>
                    <input type="password" className="input2" />
                  </div>  
                </div>
                <div className="checkbox">
                </div>
                <button>Entrar</button>
                <div className="entrar">
                  <h4>ENTRAR COM</h4>
                  <img src="https://th.bing.com/th/id/R.afd0abffc72b29380e89f04333ecdaef?rik=kdpB1Tuwo3jB1Q&pid=ImgRaw&r=0" alt="" />
                  <img src="https://static.vecteezy.com/system/resources/previews/053/986/346/non_2x/facebook-icon-logo-symbol-free-png.png" alt="" />
                  <img src="https://static.vecteezy.com/system/resources/previews/020/489/291/non_2x/3d-logo-of-apple-iphone-free-png.png" alt="" />
                </div>
                <div className="log">
                  <p>Já tem uma conta?</p>
                  <Link to="/">Login</Link>
                </div>
      </div>
    </>
  );
}

export default Cadastro;