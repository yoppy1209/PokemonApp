import React from 'react'
import "./Navbar.css";
import SearchPokemon from '../SearchPokemon/SearchPokemon';

const Navbar = ({ onSearchClick, showSearch, onCloseSearch, onSearchPokemon }) => {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-title">ポケモン図鑑</div>
        <button className="navbar-search-btn" onClick={onSearchClick}>
          検索
        </button>
      </nav>
      
      {showSearch && (
        <div className="modal-overlay" onClick={onCloseSearch}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <SearchPokemon
              onClose={onCloseSearch}
              onSearch={onSearchPokemon}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar;