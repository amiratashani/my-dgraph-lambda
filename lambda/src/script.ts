// @ts-ignore
async function totalBooksResolver({ parent, graphql }) {
    if (!parent?.id) return 0;

    const query = `
    query getBooks($id: ID!) {
      getAuthor(id: $id) {
        books { id }
      }
    }
  `;

    const result = await graphql(query, { id: parent.id });
    const books = result?.data?.getAuthor?.books ?? [];
    return books.length;
}


// @ts-ignore
async function booksByRatingResolver({ args, graphql }) {
    console.log("i am in booksByRatingResolver");
    const minRating = args?.minRating ?? 0;

    const query = `
    query filterBooks($rating: Float!) {
      queryBook(filter: { rating: { ge: $rating } }) {
        id
        title
        rating
      }
    }
  `;

    const result = await graphql(query, { rating: minRating });
    return result?.data?.queryBook ?? [];
}

// @ts-ignore
self.addGraphQLResolvers({
    "Author.totalBooks": totalBooksResolver,
    "Query.booksByRating": booksByRatingResolver,
});
