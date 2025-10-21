import { ApolloServer } from "@apollo/server"; 
import { startStandaloneServer } from "@apollo/server/standalone";

import _db from "./_db.js";
import { typeDefs } from "./schema.js";

const resolvers = {
    Query: {
        games() {
            return _db.games 
        },
        reviews() {
            return _db.reviews
        },
        authors() {
            return _db.authors
        },
        review(_, args) {
            return _db.reviews.find((review) =>  review.id === args.id)
        },
        author(_, args) {
            return _db.authors.find((author) =>  author.id === args.id)
        },
        game(_, args) {
            return _db.games.find((game) =>  game.id === args.id)
        }
    },
    Game: {
        reviews(parent) {
            return _db.reviews.filter(el => el.game_id === parent.id )
        }
    },
    Author: {
        reviews(parent) {
            return _db.reviews.filter(el => el.author_id === parent.id )
        }
    },
    Review: {
        author(parent) {
            return _db.authors.find((a) => a.id === parent.author_id)
        },
        game(parent) {
            return _db.games.find((g) => g.id === parent.author_id)
        }
    },
    Mutation: {
        addGame(_, args) {
            let game = {
                ...args.game,
                id: Math.floor(Math.random() * 10000).toString()
            }
            _db.games.push(game)
            return game
        },
        updateGame(_, args) {
            _db.games = _db.games.map((g) => {
                if (g.id === args.id) {
                    return {
                        ...g,
                        ...args.edits
                    }
                }
                return g
            })
            return _db.games.find((g) => g.id === args.id)
        },
        deleteGame(_, args) {
            _db.games = _db.games.filter((g) => g.id !== args.id)
            return _db.games
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers
})

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Server ready at: ${url}`);