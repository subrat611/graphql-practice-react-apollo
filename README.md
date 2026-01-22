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
