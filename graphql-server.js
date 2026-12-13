
import { ApolloServer } from '@apollo/server'
import { startStandaloneServer } from '@apollo/server/standalone'

import { typeDefs } from './src/typeDefs.js'
import { resolvers } from './src/resolvers.js'

const server = new ApolloServer({
    typeDefs,
    resolvers
})

const startServer = async () => {
    try {
        const { url } = await startStandaloneServer(server, {
            listen: { port: 4000 }
        })

        console.log(`GraphQL Server ready at ${url}`)

    } catch (error) {
        console.error('Server startup error:', error)
    }
}

startServer()
