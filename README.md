# Todo GraphQL API

" I didn't quite get it to work without AI so i made this exercise with the help of third party tools. "

## Overview

This project implements a GraphQL API using Apollo Server 5 and MariaDB.

The API interacts with the `todoitems` table in the `RestApi` database.

## Starting the server

Install dependencies:

```bash
npm install
```

Start the GraphQL server:

```bash
npm run start:graphql
```

The GraphQL API is available at:

`http://localhost:4000/`

## Todo states

Available states:

- `todo`
- `doing`
- `done`

## Queries

### Get all todos

```graphql
query {
  todos {
    id
    title
    description
    state
    dueDate
  }
}
```

### Filter todos by state

```graphql
query {
  todos(state: doing) {
    id
    title
    state
  }
}
```

### Get a todo by ID

```graphql
query {
  todo(id: "YOUR-TODO-ID") {
    id
    title
    description
    state
  }
}
```

## Mutations

### Create a todo

```graphql
mutation {
  createTodo(input: {
    title: "Complete assignment"
    description: "Finish GraphQL API"
    state: todo
  }) {
    id
    title
    state
  }
}
```

### Update a todo

```graphql
mutation {
  updateTodo(
    id: "YOUR-TODO-ID"
    input: {
      title: "Updated task"
      state: doing
    }
  ) {
    id
    title
    state
  }
}
```

### Delete a todo

```graphql
mutation {
  deleteTodo(id: "YOUR-TODO-ID") {
    id
    title
    state
  }
}
```

## Database

The API uses the MariaDB `RestApi` database and its `todoitems` table.

Database credentials are configured through environment variables.
