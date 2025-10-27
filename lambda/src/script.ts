type GraphQLResponse = {
    data?: Record<string, any>
    errors?: { message: string }[]
}

type AuthHeader = {
    key: string
    value: string
}

type GraphQLEventWithParent = {
    parent: Record<string, any> | null
    args: Record<string, any>
    graphql: (query: string, vars?: Record<string, any>, authHeader?: AuthHeader) => Promise<GraphQLResponse>
    dql: {
        query: (dql: string, vars?: Record<string, any>) => Promise<GraphQLResponse>
        mutate: (dql: string) => Promise<GraphQLResponse>
    }
    authHeader: AuthHeader
}

type Movie = {
    id: string
    title: string
    genre: string
    createdBy: string,
    rating: number[]
}

async function avgRatingResolver(parameter: GraphQLEventWithParent) {
    let movie: Movie = parameter.parent as Movie
    console.log(`run avgRatingResolver movie id : ${movie.id}`)
    console.log(`run avgRatingResolver movie rating: ${movie.rating}`)
    console.log(`run avgRatingResolver movie key: ${parameter.authHeader.key}`)
    console.log(`run avgRatingResolver movie value: ${parameter.authHeader.value}`)


    if (movie.rating.length == 0) return 0
    return movie.rating.reduce((sum, num) => sum + num, 0) / movie.rating.length
}

// @ts-ignore
self.addGraphQLResolvers({
    "Movie.avgRating": avgRatingResolver,
});
