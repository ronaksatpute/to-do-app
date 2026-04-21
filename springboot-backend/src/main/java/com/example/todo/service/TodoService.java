package com.example.todo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import com.example.todo.model.Todo;

@Service
public class TodoService {

    private final List<Todo> todos = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong(1);

    public List<Todo> getAllTodos() {
        return todos;
    }

    public Todo createTodo(Todo todo) {
        Todo newTodo = new Todo(
                counter.getAndIncrement(),
                todo.getTitle(),
                todo.isCompleted()
        );
        todos.add(newTodo);
        return newTodo;
    }

    public Todo updateTodo(Long id, Todo todoDetails) {
        for (Todo todo : todos) {
            if (todo.getId().equals(id)) {
                todo.setTitle(todoDetails.getTitle());
                todo.setCompleted(todoDetails.isCompleted());
                return todo;
            }
        }
        throw new RuntimeException("Todo not found with id: " + id);
    }

    public void deleteTodo(Long id) {
        todos.removeIf(todo -> todo.getId().equals(id));
    }
}