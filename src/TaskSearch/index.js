import React from 'react';
import { TaskContext } from '../TaskContext';
import './TaskSearch.css'

function TaskSearch() {
    const {
        searchValue,
        setSearchValue,
    } = React.useContext(TaskContext);

    return(
        <input 
            placeholder="..." 
            className='TaskSearch' 
            value={searchValue} 
            onChange={(event) => {setSearchValue(event.target.value);}}
        />
    );
}

export { TaskSearch };