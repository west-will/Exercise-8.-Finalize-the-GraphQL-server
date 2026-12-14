
import { pool } from '../mariadb.js'
import { v4 as uuidv4 } from 'uuid'

// Get all todos
export const getAllTodos = async (state) => {
    let conn

    try {
        conn = await pool.getConnection()

        let rows

        if (state) {
            rows = await conn.query(
                'SELECT * FROM todoitems WHERE state = ?',
                [state]
            )
        } else {
            rows = await conn.query(
                'SELECT * FROM todoitems'
            )
        }

        return rows

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Get todo by ID
export const getTodoById = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Create a todo
export const createTodo = async (data) => {
    let conn

    try {
        if (!data.title || typeof data.title !== 'string') {
            throw new Error('Title is required.')
        }

        const allowedStates = ['todo', 'doing', 'done']

        if (data.state && !allowedStates.includes(data.state)) {
            throw new Error('Invalid state.')
        }

        conn = await pool.getConnection()

        const newId = uuidv4()

        await conn.query(
            `INSERT INTO todoitems
            (id, title, description, state, dueDate, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, NOW(), NOW())`,
            [
                newId,
                data.title,
                data.description ?? null,
                data.state || 'todo',
                data.dueDate || null
            ]
        )

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [newId]
        )

        return rows[0]

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Update a todo
export const updateTodo = async (id, data) => {
    let conn

    try {
        const allowedStates = ['todo', 'doing', 'done']

        if (data.title !== undefined &&
            (!data.title || typeof data.title !== 'string')) {
            throw new Error('Invalid title.')
        }

        if (data.state !== undefined &&
            !allowedStates.includes(data.state)) {
            throw new Error('Invalid state.')
        }

        const fields = []
        const values = []

        if (data.title !== undefined) {
            fields.push('title = ?')
            values.push(data.title)
        }

        if (data.description !== undefined) {
            fields.push('description = ?')
            values.push(data.description)
        }

        if (data.state !== undefined) {
            fields.push('state = ?')
            values.push(data.state)
        }

        if (data.dueDate !== undefined) {
            fields.push('dueDate = ?')
            values.push(data.dueDate)
        }

        if (fields.length === 0) {
            throw new Error('No update information provided.')
        }

        fields.push('updatedAt = NOW()')
        values.push(id)

        conn = await pool.getConnection()

        const result = await conn.query(
            `UPDATE todoitems SET ${fields.join(', ')} WHERE id = ?`,
            values
        )

        if (result.affectedRows === 0) {
            return null
        }

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        return rows.length > 0 ? rows[0] : null

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}

// Delete a todo
export const deleteTodo = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?',
            [id]
        )

        if (rows.length === 0) {
            return null
        }

        await conn.query(
            'DELETE FROM todoitems WHERE id = ?',
            [id]
        )

        return rows[0]

    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}
