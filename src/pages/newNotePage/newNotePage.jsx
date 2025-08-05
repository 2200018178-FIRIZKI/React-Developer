import React, { useEffect, useState } from "react";
import './newNotePage.css';
import HeaderComponent from "../../components/headerComponent/headerComponent";
import { useNavigate } from "react-router-dom";
import { useReactiveForm } from "../../services/customHooks";
import { addNote } from "../../services/api";


function NewNotePage() {
    const [title, setTitle, onTitleHandler] = useReactiveForm('');
    const [body, setBody, onBodyHandler] = useReactiveForm('');

    const navigate = useNavigate();

    const onChangeBody = (event) => {
        const notes = event.target.value
        if (notes.length <= 50) {
            setBody(notes)
        }

    }

    const newNoteHandler = async (e) => {
        e.preventDefault();
        const { error } = await addNote({ title, body })
        if (!error) {
            navigate('/')
        }
    };

    return (
        <>
            <HeaderComponent typeMenu="sub" />
            <main className="main">
                <section className="section section--column section--border">
                    <h4 className="section__title">new book</h4>
                    <form className="section__form" onSubmit={newNoteHandler}>
                        <fieldset className="section__fieldset section__fieldset--column">
                            <label htmlFor='title' className="section__label">title</label>
                            <input type="text" title="title" id="title" placeholder="judul" value={title} className="section__input" onChange={onTitleHandler} />

                            <label htmlFor='body' className="section__label">notes</label>
                            <textarea className="section__input" title="body" id="body" placeholder="buat judul" value={body} onChange={onChangeBody}></textarea>
                            <div className="section__label section__label--modFontSmall">sisa {50 - body.length} karakter</div>

                        </fieldset>
                        <fieldset className="section__fieldset section__fieldset--row">
                            <button type="submit" className="section__button section__button--submit">Submit</button>
                            <button type="reset" className="section__button section__button--reset">Cancel</button>
                        </fieldset>
                    </form>
                </section>
            </main>
        </>
    )
}

export default NewNotePage;