import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      
      <div className='boxlogin'>
        <h1>LOGIN</h1>
        <p className="loc">Usuário</p>
        <input type="text" className="input" />
        <p className="loc">Senha</p>
        <input type="password" className="input"/>
        <div className="checkbox">
          <input type="checkbox" className="check"/>
          <p className="conectado">Manter conectado</p>
          <a href="link" className="forgot">Esqueceu a senha</a> {/*coloquei em ingles pra ficar curto*/}
        </div>
        <button>Entrar</button>
        <div className="entrar">
          <h4>ENTRAR COM</h4>
          <img src="https://th.bing.com/th/id/R.afd0abffc72b29380e89f04333ecdaef?rik=kdpB1Tuwo3jB1Q&pid=ImgRaw&r=0" alt="" />
          <img src="https://static.vecteezy.com/system/resources/previews/053/986/346/non_2x/facebook-icon-logo-symbol-free-png.png" alt="" />
          <img src="https://static.vecteezy.com/system/resources/previews/020/489/291/non_2x/3d-logo-of-apple-iphone-free-png.png" alt="" />
        </div>
        <div className="cad">
          <p>não tem uma conta?</p>
          <Link to="/cadastro">Cadastre-se</Link>
        </div>
      </div>
      
    </>
  );
}

export default App;
