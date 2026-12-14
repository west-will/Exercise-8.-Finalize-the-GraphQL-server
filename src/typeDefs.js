
export const typeDefs = `#graphql

    enum TodoState {
        todo
        doing
        done
    }

    type Todo {
        id: ID!
        title: String!
        description: String
        state: TodoState!
        dueDate: String
        createdAt: String!
        updatedAt: String!
    }

    input TodoInput {
        title: String!
        description: String
        state: TodoState
        dueDate: String
    }

    input UpdateTodoInput {
        title: String
        description: String
        state: TodoState
        dueDate: String
    }

    type Query {
        todos(state: TodoState): [Todo!]!
        todo(id: ID!): Todo
    }

    type Mutation {
        createTodo(input: TodoInput!): Todo!
        updateTodo(id: ID!, input: UpdateTodoInput!): Todo
        deleteTodo(id: ID!): Todo
    }
`
