import React from "react";
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';
import HomePage from "./pages/homePage/homePage";
import LoginPage from "./pages/loginPage/loginPage";
import RegisterPage from "./pages/registerPage/registerPage";
import ErrorPage from "./pages/404Page/404Page";
import ArchivedPage from "./pages/archivedPage/archivedPage";
import NewNotePage from "./pages/newNotePage/newNotePage";
import DetailPage from "./pages/detailPage/detailPage";
import PropTypes from 'prop-types';
import { TokenConsumer } from './services/tokenContext';

function RouterOutlet() {

    const ProtectedRoute = ({ condition, redirectTo, path, element }) => {
        return condition === "" ? <Navigate to={redirectTo} /> : <Route path={path} element={element} />
    }
    return (
        <TokenConsumer>
            {
                ((token, actionToken) => {
                    return <Routes>
                        <Route path="/" element={token.access !== "" ? <HomePage/> : <Navigate to="/login" />} />
                        <Route path="/addNote" element={token.access !== "" ? <NewNotePage /> : <Navigate to="/login" />} />
                        <Route path="/archived" element={token.access !== "" ? <ArchivedPage /> : <Navigate to="/login" />} />
                        <Route path="/detailNote/:id" element={token.access !== "" ? <DetailPage /> : <Navigate to="/login" />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="*" element={<ErrorPage />} />
                    </Routes>
                })
            }
        </TokenConsumer>
    )
}


export default RouterOutlet;