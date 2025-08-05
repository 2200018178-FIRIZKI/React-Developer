import React, { useState } from "react";
import './searchPage.css';
import SearchComponent from "../../components/searchComponent/searchComponent";
import UnorderedListComponent from "../../components/unorderedListComponent/unorderedListComponent";

function SearchPage(){
    const [notes, setNotes] = useState({
        notes:[
            ...notes
        ]
    });

    const onSearchHandler = (letter)=>{
        return
    }

    return(
        <>
            <SearchComponent onSearch={onSearchHandler}/>
            <UnorderedListComponent title="catatan" notes={notes.notes} />
        </>
    )
}

export default SearchPage;