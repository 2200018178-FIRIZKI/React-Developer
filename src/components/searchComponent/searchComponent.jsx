import React, { useState } from "react";
import './searchComponent.css';
import PropTypes from 'prop-types'

function SearchComponent({onSearch}) {
    const [search, setSearch] = useState("");


    const onSearchHandling = (event) => {
        const{name, value} = event.target
        setSearch({
            ...login,
            [name]: value
        }) 
    }

    return (
        <label htmlFor="search-input" className="search">
            <i className="fi fi-br-search search__icon"></i>
            <input onKeyUp={() => onSearch(search)} onKeyDown={() => onSearch(this.state.search)} onChange={onSearchHandling} value={search.search} type="text" name="search-input" id="search-input" placeholder="Telusuri Notes Kamu" className="search__input" />
        </label >
    )
}

SearchComponent.propTypes = {
    onSearch: PropTypes.func.isRequired
}

export default SearchComponent;