#### Apply Schema: 
`curl -X POST localhost:8080/admin/schema --data-binary '@schema.graphql'`

#### ADMIN :
`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwczovL215ZGdyYXBoLmNvbS9qd3QvY2xhaW1zIjp7IlJPTEUiOiJBRE1JTiIsIlVTRVJfSUQiOiIweDI1OCJ9fQ.3YfZAtTQz-dH-9X5uh86B_Bv0M8f9eK0KF6NQvWhn9A`

#### NORMAL:
`Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwczovL215ZGdyYXBoLmNvbS9qd3QvY2xhaW1zIjp7IlJPTEUiOiJOT1JNQUwiLCJVU0VSX0lEIjoiMHgyNTgifX0.lEEomNVGdBgX4HgxyOBgKeQ-HiDzOW564w7qEWumCxE`



#### addMovie:
`curl --location 'http://localhost:8080/graphql' \
--header 'Content-Type: application/json' \
--header 'Dgraph-Auth: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwczovL215ZGdyYXBoLmNvbS9qd3QvY2xhaW1zIjp7IlJPTEUiOiJBRE1JTiJ9fQ.q-BKwTMhb9WtGdqy8zRZderRWeCmJv-W-mnygq0lpUQ' \
--data '{"query":"mutation {\r\n  addMovie(input: {\r\n    title: \"Inception\",\r\n    releaseYear: 2010,\r\n    genre: \"Sci-Fi\",\r\n    createdBy: \"0x258\",\r\n    rating: [5, 4, 5, 1,2,10,8,7,8]\r\n  }) {\r\n    movie {\r\n      id\r\n      title\r\n      genre\r\n      rating\r\n      createdBy\r\n    }\r\n  }\r\n}","variables":{}}'`