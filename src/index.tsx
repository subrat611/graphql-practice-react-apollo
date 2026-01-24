import React from "react";
import { createRoot } from "react-dom/client";
import GlobalStyles from "./styles";
import Pages from "./pages";
import { ApolloClient, ApolloProvider, InMemoryCache } from "@apollo/client";

// apollo client instance
const client = new ApolloClient({
  // option goes here
  cache: new InMemoryCache(), // This enables it to store and reuse query results so it doesn't have to make as many network requests.
  uri: "https://odyssey-lift-off-server.herokuapp.com/", // location of graphql server
});

const root = createRoot(document.getElementById("root")!);

root.render(
  <React.StrictMode>
    {/*   
    How do we make Apollo Client available to our app's React components?
    Ans: We wrap our react component tree in the ApolloProvider component */}

    <ApolloProvider client={client}>
      <GlobalStyles />
      <Pages />
    </ApolloProvider>
  </React.StrictMode>,
);
