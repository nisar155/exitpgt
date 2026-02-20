import { useState } from 'react';
import { Todo } from '../types';

const useTodos = () => {
    const [todos, setTodos] = useState<Todo[]>([]);

    const addTodo = (todo: Todo) => {
        setTodos(prevTodos => [...prevTodos, todo]);
    };

    const deleteTodo = (id: number) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    return {
        todos,
        addTodo,
        deleteTodo,
    };
};

export default useTodos;