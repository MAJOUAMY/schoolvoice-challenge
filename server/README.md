# GraphQL Apollo Server

A GraphQL Apollo Server implementation for the students leaderboard API.

## Setup

Install dependencies:

```bash
npm install
# or
pnpm install
```

## Development

Run the server in development mode with hot reload:

```bash
npm run dev
```

## Production

Build the project:

```bash
npm run build
```

Start the server:

```bash
npm start
```

The server will start on `http://localhost:4000`

## GraphQL Endpoint

The GraphQL playground will be available at `http://localhost:4000` when the server is running.

## Example Query

```graphql
query {
  studentsLeaderboard(schoolId: "1") {
    school {
      id
      name {
        ar
        en
      }
      image
    }
    students {
      id
      name {
        ar
        en
      }
      grade
      section
      schoolName {
        ar
        en
      }
      points
      studentImage
    }
  }
}
```
