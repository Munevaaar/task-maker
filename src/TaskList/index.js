// import React from 'react';

import './TaskList.css'

function TaskList({children}) {
    return(
     <ul 
        className='TaskList'>{children}
     </ul>   
    );
}

export { TaskList };