
import {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo
} from './todosdb.js'

export const resolvers = {

    Query: {

        // Get all todos, optionally filtered by state
        todos: async (_, { state }) => {
            return await getAllTodos(state)
        },

        // Get one todo by ID
        todo: async (_, { id }) => {
            return await getTodoById(id)
        }
    },

    Mutation: {

        // Create a todo
        createTodo: async (_, { input }) => {
            return await createTodo(input)
        },

        // Update a todo
        updateTodo: async (_, { id, input }) => {
            return await updateTodo(id, input)
        },

        // Delete a todo
        deleteTodo: async (_, { id }) => {
            return await deleteTodo(id)
        }
    }
}
