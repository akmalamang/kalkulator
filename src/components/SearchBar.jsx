import React from 'react';

const SearchBar = ({ filterText, inStockOnly, onFilterTextChange, onInStockOnlyChange }) => {
  return (
    <div>
      <form action="">
        <input type="text" value={filterText} placeholder="Seacrh..." onChange={(e) => onFilterTextChange(e.target.value)} />
        <label htmlFor="">
          {' '}
          <input type="checkbox" checked={inStockOnly} onChange={(e) => onInStockOnlyChange(e.target.checked)} /> Only show products in stock
        </label>
      </form>
    </div>
  );
};

export default SearchBar;
