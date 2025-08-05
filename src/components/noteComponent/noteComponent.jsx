import React from "react";
import './noteComponent.css';
import { Link } from "react-router-dom";
import PropTypes from 'prop-types';

function NoteComponent({id, title, body, archived, createdAt}){
    return (
        <li className="section__listItem">
            <h4 className="section__title section_title--modFornote">
                <Link className="link link__title" to={`/detailNote/${id}`}>{title}</Link>
            </h4>
            <p className="section_body">{body}</p>
        </li>
    )
}

NoteComponent.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired
}

export default NoteComponent;