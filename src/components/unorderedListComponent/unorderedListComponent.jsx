import React from "react";
import './unorderedListComponent.css';
import PropTypes from 'prop-types';
import EmptyListComponent from '../emptyListComponent/emptyListComponent';
import NoteComponent from '../noteComponent/noteComponent'

function UnorderedListComponent({ title, notes }) {
    const viewNotes = notes.map((note) => {
        return <NoteComponent key={note.id} id={note.id} {...note} />
    })
    return (
        <section className="section section--row">
            <h4 className="section__title section__title--modList">{title}</h4>
            <ul className="section__unorderedList">
                {notes.length === 0 ? <EmptyListComponent messageId="tidak ada catatan" messageEn="no notes" /> : viewNotes}
            </ul>
        </section>
    )
}

UnorderedListComponent.propTypes = {
    title: PropTypes.string.isRequired,
    notes: PropTypes.arrayOf(PropTypes.object).isRequired
}

export default UnorderedListComponent;