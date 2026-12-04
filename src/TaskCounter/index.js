import React from 'react';
import './TaskCounter.css'
import { TaskContext } from '../TaskContext';

function TaskCounter() {
    const {
        completedTask,
        totalTask,
    } = React.useContext(TaskContext);

    return(
        <h1 className='TaskCounter'>
            Has completado <span>{completedTask}</span> de <span>{totalTask}</span> tareas
        </h1>
    );
}

export { TaskCounter };