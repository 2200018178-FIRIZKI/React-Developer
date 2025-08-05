import React from "react";
import './fabComponent.css';
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function FabComponent({ icon, typeFab, path, onAction, title }) {
    if (typeof path === 'string' ) {
        return (
            <button title={title}  className={`button__round button__round--${typeFab}`}>
                <Link to={path} className={`link__icon link__icon--${typeFab}`}>
                    {icon}</Link>
            </button>
        )
    } else if (typeof onAction === 'function' ){
        return (
            <button title={title} onClick={onAction} className={`button__round button__round--${typeFab}`}>
                <Link className={`link__icon link__icon--${typeFab}`}>
                    {icon}</Link>
            </button>
        )
    }
};

FabComponent.propTypes = {
    path: PropTypes.string,
    onAction: PropTypes.func,
    icon: PropTypes.object,
    typeFab: PropTypes.string,
    title: PropTypes.string
};

export default FabComponent;

