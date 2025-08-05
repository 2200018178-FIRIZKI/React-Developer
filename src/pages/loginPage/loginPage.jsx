import React, { useState } from "react";
import './loginPage.css'
import { useNavigate } from "react-router-dom";
import { useReactiveForm } from "../../services/customHooks";
import { TokenConsumer } from "../../services/tokenContext";
import { putAccessToken, login, getAccessToken } from "../../services/api";

function LoginPage({accessToken}) {
    const [email, setEmail, onEmailHandler] = useReactiveForm('');
    const [password, setPassword, onPasswordHandler] = useReactiveForm('');
    const navigate = useNavigate();

    const loginHandler = async (e) => {
        e.preventDefault();
        const { error, data } = await login({ email, password })
        console.log(data);
        if (!error) {
            putAccessToken(data.accessToken);
            navigate('/')
        }
    }


    const goToRegisterPage = () => {
        navigate('/register');
    }

    return (
        <TokenConsumer>
            {
                ({ token, actionToken }) => {
                    return <main className="main">
                        <section className="section section--column">
                            <h4 className="section__title">login</h4>
                            <form className="section__form" onSubmit={(e)=>{
                                loginHandler(e);
                                actionToken();
                            }}>
                                <fieldset className="section__fieldset section__fieldset--column">
                                    <label htmlFor="email" id="email" name="email" className="section__label">email</label>
                                    <input type="email" name="email" id="email" placeholder="masukan email" className="section__input" value={email} onChange={onEmailHandler} />

                                    <label htmlFor="password" id="password" name="password" className="section__label">password</label>
                                    <input type="password" name="password" id="password" placeholder="masukan password" className="section__input" value={password} onChange={onPasswordHandler} />
                                </fieldset>

                                <fieldset className="section__fieldset section__fieldset--column">
                                    <button type="submit" className="section__button section__button--submit">Masuk</button>
                                    <p className="section__body section_body--forButtonLogin">atau</p>
                                    <button type="button" className="section__button section__button--button" onClick={goToRegisterPage}>Daftar</button>
                                </fieldset>
                            </form>
                        </section>
                    </main>
                }
            }
        </TokenConsumer>
    )
}

export default LoginPage;