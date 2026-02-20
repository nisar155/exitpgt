import React from 'react';
import TodoItem from './TodoItem';
import AddTodoForm from './AddTodoForm';
import { useTodos } from '../hooks/useTodos';

const TodoList: React.FC = () => {
    const { todos, addTodo, deleteTodo } = useTodos();

    return (
        <div>
            <h2>Todo List</h2>
            <AddTodoForm addTodo={addTodo} />
            <ul>
                {todos.map(todo => (
                    <TodoItem 
                        key={todo.id} 
                        todo={todo} 
                        deleteTodo={deleteTodo} 
                    />
                ))}
            </ul>
        </div>
    );
};

export default TodoList;