import React from 'react';
import TodoList from '../components/TodoList';
import useTodos from '../hooks/useTodos';

const Dashboard: React.FC = () => {
    const { todos, addTodo, deleteTodo } = useTodos();

    return (
        <div>
            <h1>Todo Dashboard</h1>
            <TodoList todos={todos} addTodo={addTodo} deleteTodo={deleteTodo} />
        </div>
    );
};

export default Dashboard;