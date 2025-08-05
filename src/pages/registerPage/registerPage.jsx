import React, { useState } from "react";
import "./registerPage.css";
import { useNavigate } from "react-router-dom";
import { useReactiveForm } from "../../services/customHooks";
import { register } from "../../services/api";

function RegisterPage(){
    const [name, setName, onNameHandler] = useReactiveForm('');
    const [email, setEmail, onEmailHandler] = useReactiveForm('');
    const [password, setPassword, onPasswordHandler] = useReactiveForm('');


    const navigate = useNavigate();

    const registerHandler = async(e)=>{
        e.preventDefault();
        const {error} =  await register({name, email, password})
        if (!error) {
            navigate('/')
        }
    }

    const gotoBack = ()=> {
        navigate(-1);
    }

    return (
        <main className="main">
            <section className="section section--column">
                <h4 className="section__title">Daftar</h4>
                <form className="section__form" onSubmit={registerHandler}>
                    <fieldset className="section__fieldset section__fieldset--column">
                        <label htmlFor="nama" id="nama" name="nama" className="section__label">name</label>
                        <input type="nama" id="nama" placeholder="masukan nama" className="section__input" value={name} onChange={onNameHandler} />

                        <label htmlFor="email" id="email" name="email" className="section__label">email</label>
                        <input type="email" id="email" placeholder="masukan email" className="section__input" value={email} onChange={onEmailHandler} />

                        <label htmlFor="password" id="password" name="password" className="section__label">password</label>
                        <input type="password" id="password" placeholder="masukan password" className="section__input" value={password} onChange={onPasswordHandler} />
                    </fieldset>

                    <fieldset className="section__fieldset section__fieldset--row">
                        <button type="submit" className="section__button section__button--submit">Simpan</button>
                        <button type="button" className="section__button section__button--button" onClick={gotoBack}>Batal</button>
                    </fieldset>
                </form>
            </section>
        </main>
    )
}

export default RegisterPage;