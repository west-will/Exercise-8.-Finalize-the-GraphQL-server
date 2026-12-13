import { pool } from './mariadb.js'

const testConnection = async () => {
    let conn

    try {
        conn = await pool.getConnection()

        console.log('Database connection successful!')

    } catch (error) {
        console.error('Database connection failed:', error)

    } finally {
        if (conn) conn.release()
        await pool.end()
    }
}

testConnection()