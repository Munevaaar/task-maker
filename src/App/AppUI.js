import React from 'react';
import { TaskCounter } from '../TaskCounter';
import { TaskSearch } from '../TaskSearch';
import { TaskList } from '../TaskList';
import { TaskItem } from '../TaskItem';
import { TaskLoading } from '../TaskLoading';
import { TaskError } from '../TaskError';
import { EmptyTask } from '../EmptyTask';
import { TaskContext } from '../TaskContext';
import { Modal } from '../Modal'; 
import { TaskForm } from '../TaskForm';
import { CreateTaskButton } from '../CreateTaskButton';

function AppUI() {
const {
        loading,
        error,
        searchedTask,
        completeTask,
        deleteTask,
        openModal,
        setOpenModal,
    } = React.useContext(TaskContext);

return (
    <>
        <TaskCounter /> 
        <TaskSearch />

                <TaskList>
                    {loading && (
                        <>
                            <TaskLoading />
                            <TaskLoading />
                            <TaskLoading />
                        </>
                        )}
                    {error && <TaskError />}
                    {(!loading && searchedTask.length === 0) && <EmptyTask />}

                    {searchedTask.map(task => (
                        <TaskItem 
                        key={task.text}
                        text={task.text} 
                            completed={task.completed} 
                            onComplete={() => completeTask(task.text)} 
                            onDelete={() => deleteTask(task.text)}
                            />
                        ))}
                </TaskList>
 
            <CreateTaskButton 
                setOpenModal={setOpenModal}
            /> 

            {openModal && (
                <Modal>
                    <TaskForm />
                </Modal>
            )}
    </>
);}

export { AppUI };