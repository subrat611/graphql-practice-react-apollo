# Notes

**Schema:** It's the document that defines the types of data we're working with, and the relationships between them.

## Schema Definition Language (SDL)

- Our schema acts like a contract between the server and the client, defining what a GraphQL API can and can't do, and how clients can request or change data.
- We use Schema Definition Language (SDL) to define the object types and fields that make up a schema.

### Types and fields

- We can indicate whether each field value is nullable or non-nullable. If a field should never be null, we add an exclamation mark after its type:

```ts
type Track {
  title: String!
  author: Author!
  modules: [Module!]!
}
```

- Descriptions in SDL can be applied to both types and fields by writing strings (in quotation marks) directly above them.

```ts
"I'm a regular description"
"""
I'm a block description
with a line break
"""

"A track is a group of Modules that teaches about a specific topic"
type Track {
  "The track's title"
  title: String!
  "The track's main Author"
  author: Author!
  "The track's complete array of Modules"
  modules: [Module!]!
}
```

### Key takeaways

- The GraphQL schema is a collection of types and fields, written in Schema Definition Language (SDL).
- A field can be marked as non-null by applying an exclamation point (!).
- Descriptions in SDL are contained either in a set of double quotes ("single line description"), or contained by triple double quotes ("""a multi-line description""").
- A schema's Query type defines the entrypoints to the API, and limits the types of data that can be queried.
- Sandbox is a special mode of GraphOS Studio that lets you browse and test out a GraphQL API.

## Apollo Client

To help prepare all of our queries for this journey to the server, we're going to use Apollo Client. Apollo Client is a library that helps us make requests and manage data in our frontend applications using GraphQL. It comes with a powerful cache and state management capabilities that make it a natural partner for our React app!

## Play with AC3 (Apollo Client 3)

We first need to install two packages: `graphql` and `@apollo/client`.

- `graphql` provides the core logic for parsing GraphQL queries.
- `@apollo/client` contains pretty much everything we need to build our client, including an in-memory cache, local state management, and error handling.

```bash
# In the root of your project, run the following command:
npm install graphql @apollo/client@3
```

### Key takeaways

- The journey of a GraphQL query starts when a client app prepares a query and sends it to the server in an HTTP POST or GET request.
- The GraphQL server's job is to parse, validate, and fulfill the queries it receives.
- The GraphQL server uses data sources and resolvers to resolve requests and return data to the client.
- Apollo Client is a state-management library that helps us make requests and manage data with GraphQL.

## Generating types

On initial setup our frontend don't know anything about the schema that our graphql server is using. As we see we have schema for `Author` and `Track` and what contains inside them. We can do this by writing manually each of the types but what if in future some new fileds added we have to manually update the schema.

Instead, we can look to the GraphQL API's schema as the "single source of truth" for all of the types we could possibly query on the frontend. An easy way to do this, and to keep our frontend's type definitions consistent with the backend, is to use a GraphQL Code Generator.

`@graphql-codegen/cli` is one such tool that can read in a GraphQL schema, compare it against the queries we're asking our frontend code to run, and generate all of the types that we'll need to use on the frontend.

## Codegen: an overview

- First, we'll install our packages and set up a `generate` command to launch the Code Generator.
- Next, we'll create a configuration file that guides the codegen process. At its most basic, this specifies the path to the GraphQL schema, the files in our frontend app it should inspect for GraphQL operations, and where to output the necessary TypeScript types.
- We'll run our codegen command.
- Finally, we'll check out the types it generated for us!

```bash
npm install -D @graphql-codegen/cli @graphql-codegen/client-preset
```

### Key takeaways

- We can use the GraphQL Code Generator to read the types and fields from a schema, and generate the corresponding TypeScript types.
- We use the `codegen.ts` file to tell the GraphQL Code Generator where our GraphQL API is running, where we want our generated types to be stored, and which plugins to use.

## Defining a Query

```ts
// consider the SPACECATS query:
const SPACECATS = gql`
  query ListSpaceCats {
    spaceCats {
      name
      age
      missions {
        name
        description
      }
    }
  }
`;
// define your useQuery hook for the SPACECATS query here
const { data, loading, error } = useQuery(SPACECATS);
```

### Key takeaways

- The `useQuery` hook is the primary API for executing queries in a React application.
- The `useQuery` hook returns an object that contains loading, error, and data properties that we can use to determine the elements in our UI.

## Arguments

### Key takeaways

- A GraphQL argument is a value we provide for a particular field in a query.
- On the backend, the GraphQL server can use arguments to help determine how to populate data for a field.
- We use the `$` symbol to denote a variable in GraphQL.
- With variables, we can pass argument values dynamically from the client-side.

## The useQuery hook with variables

```ts
import { gql } from "./__generated__/index";
import { useQuery } from "@apollo/client";

const GET_SPACECAT = gql(`
    query getSpacecat($spaceCatId: ID!) {
      spacecat(id: $spaceCatId) {
        name
      }
    }
  `);

const spaceCatId = "kitty-1";

const { loading, error, data } = useQuery(GET_SPACECAT, {
  variables: { spaceCatId },
});
```

### Key takeaways

- The useQuery hook takes an optional second argument, an options object where we can define an object of variables.
- The Apollo Client stores query results in its cache, which allows for faster content loading.

## Introducing Mutations

```ts
mutation IncrementTrackViews($incrementTrackViewsId: ID!) {
  incrementTrackViews(id: $incrementTrackViewsId) {
    code
    success
    message
    track {
      id
      numberOfViews
    }
  }
}
```

```ts
import { useMutation } from "@apollo/client";
import { gql } from "./__generated__/index";

const ASSIGN_SPACESHIP_MUTATION = gql(`
  mutation AssignSpaceshipToMissionMutation($spaceshipId: ID!, $missionId: ID!) {
    assignSpaceship(spaceshipId: $spaceshipId, missionId: $missionId) {
      code
      success
      message
      spaceship {
        name
      }
      mission {
        codename
      }
    }
  }
`);

// variables
const spaceshipId = "ROCKET_X";
const missionId = "M0007";

// build the useMutation hook here
const [assignSpaceship, { loading, error, data }] = useMutation(
  ASSIGN_SPACESHIP_MUTATION,
  {
    variables: {
      spaceshipId,
      missionId,
    },
  },
);
```

- Mutations are write-operations that let us change data.
- Like the Query type, the Mutation type acts as an entrypoint to our schema.

Did you see that? The page loaded instantly with all the track data, then after a brief moment, the number of views changed from 2 to 3! And we see the console log we set up earlier pop up here. That means our mutation was completed after the page was loaded. So how were we seeing everything on the page with no errors before? And how did it update on this page even though we ran the mutation on the previous page?

That's thanks to the Apollo Client cache!

When we used the useQuery hook with variables, we saw how fast our track was shown on the page if we had already clicked on it before. That was because it was loaded from the cache, which means we didn't send unnecessary queries to our GraphQL API.

Similarly, we're still getting our page loaded from cache while our mutation is sent off to our API. Once it returns successfully, we get back our updated value for numberOfViews. Apollo Client is doing the work behind the scenes to look at the id of this track, search for it in the cache, and update its numberOfViews field. When the cache updates, so does the UI. Thanks Apollo Client!

Q: How do we see the number of views for a track update while we're on the page?
Ans: The value is first loaded from cache, then updates when the mutation response comes back successfully

### Key takeaways

- The `useMutation` hook accepts a mutation operation as its first parameter, and an options object with a variables key as its second parameter.
- The `useMutation` hook does not execute the mutation automatically; instead, it returns an array. This array contains a mutate function, which we can call at a time of our choosing, as well as an object containing loading, error, and data properties.
- The Apollo Client cache loads data that has already been fetched from the cache, leading to faster load time on the page and fewer unnecessary network calls!
