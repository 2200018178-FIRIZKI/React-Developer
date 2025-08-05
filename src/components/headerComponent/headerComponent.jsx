import React from "react"
import './headerComponent.css'
import PropTypes from "prop-types"
import { IoMenu, IoArrowBackOutline } from "react-icons/io5"
import { MdDarkMode, MdOutlineDarkMode, MdLogout } from 'react-icons/md';
import { ThemeConsumer } from "../../services/themeContext";
import { LangConsumer } from "../../services/langContext";
import { useNavigate } from "react-router-dom";
import {  getUserLogged } from '../../services/api';

function HeaderComponent({ typeMenu }) {
    const navigate = useNavigate();

    const gotoBack = ()=> {
        navigate(-1);
    };

    const logout = () => {
        async function fetchData() {
            const { error, data } = await getUserLogged();
            setTimeout(()=> {
                localStorage.clear();
            }, 100)
            if (!error) {
                navigate('/login');
            }
        }

        fetchData();
    }
    return (
        <LangConsumer>
            {
                (({ lang, toggleLang }) => {
                    return <>
                        <header className="header">
                            {typeMenu === "main"? <IoMenu className="header__icon" />: <IoArrowBackOutline onClick={gotoBack} className="header__icon" />}
                            <h4 className="header__title">{lang === "ID" ? "catatan pribadi" : "Personal Notes"}</h4>
                            <ThemeConsumer>
                                {
                                    ({ theme, toggleTheme }) => {
                                        return <button className="header__button" onClick={toggleTheme}>
                                            {theme === 'light' ?
                                                <MdOutlineDarkMode className="header__icon header__icon--theme" /> :
                                                <MdDarkMode className="header__icon header__icon--theme" />
                                            }
                                        </button>
                                    }
                                }
                            </ThemeConsumer >
                            <button className="header__button header__button--lang" onClick={toggleLang}>
                                {lang}
                            </button>
                            <button className="header__button header__button--logout" title="Logout">
                                <MdLogout className="header__icon header__icon--logout" onClick={logout} />
                            </button>
                        </header>
                    </>
                })
            }
        </LangConsumer>
    )

}

HeaderComponent.propTypes = {
    typeMenu: PropTypes.string.isRequired
}

export default HeaderComponent;