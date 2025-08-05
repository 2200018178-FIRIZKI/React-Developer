import React from "react";
import './emptyListComponent.css';
import PropTypes from 'prop-types';
import { LangConsumer } from "../../services/langContext";


function EmptyListComponent({ messageId, messageEn }) {
    return (
        <LangConsumer>
            {
                (({ lang, toggleLang }) => {
                    return <div className="block">
                        <p className="block__body">{lang === 'ID' ? messageId: messageEn}</p>
                    </div>
                })
            }
        </LangConsumer>
    )
}

EmptyListComponent.propTypes = {
    messageId: PropTypes.string.isRequired,
    messageEn: PropTypes.string.isRequired
}

export default EmptyListComponent;