// import React from 'react';

import './CreateTaskButton.css';

function CreateTaskButton({ setOpenModal}) {
    return(
        <button 
            className='CreateTaskButton' 
                onClick={ 
                () => {
                    setOpenModal(state => !state);
                } 
            }
        >+</ button>
    );
}

export { CreateTaskButton };