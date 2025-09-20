import React from "react";
import "./RegisterForm.css";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../fisebase";

function RegisterForm({ onBackToLogin }) {

  const navigate = useNavigate();
  cont [formData, setFormData] = useData({
    nombres:"", correo:"", password:"", confirmpassword:""
  });

  const handleChange = (e) => {
    setFormData({
      ...FormData,
      [e.target.name]: e.target.value
    });
  };

  //me permite hacer las validaciones 
  const handleSubmit = async (e) => {
    e.preventDefault()
    const {nombres, correo, password, confirmpassword} = formData; 

    //validaciones 
     if(! nombres ||  ! correo ||  ! password ||  ! confirmpassword){
        return Swal.fire("Todos los campos son obligatorios");
     }
     if(password < 6 ){
        return Swal.fire("La contraseña debe tener 6 digitos");
     }
      if(password != confirmpassword){
        return Swal.fire("Las contraseñas no coinciden");
     }
     try{
      const emaillower = correo.toLocaleLowercase();

      //crea usuario para el servicio de autenticacion de firebase
      const userMethod = await createUserWithEmailAndPassword(auth,emaillower,password);
      const user = userMethod.user;

      //guardar datos en firebase
      await setDoc (doc(db,"usuarios",user.id),{
        uid:user.uid,
        nombres,correo:emaillower,rol:"visitante",estado:"pendiente", creato:new Date(),metodo:"password"
      });
     }catch(error){
       Swal,fire("Registrado", "usuario creado con exito", "Success")
     }

  }


  return (
    <div className="register-body">
    <div className="register-container">
      <h2>Registro</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Nombre completo" required value={formData.nombres} onChange={handleChange} />
        <input type="email" placeholder="Correo electrónico" required value={formData.correo} onChange={handleChange}/>
        <input type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
        <input type="password" placeholder="Confirmar contraseña" required value={formData.confirmpassword} onChange={handleChange} />
        <button type="submit">Crear cuenta</button>
      </form>
      <p className="auth-text">
        ¿Ya tienes cuenta?{" "}
        <button type="button" className="login-btn" onClick={onBackToLogin}>
          Inicia sesión
        </button>
      </p>
    </div>
    </div>
  );
}

export default RegisterForm;
