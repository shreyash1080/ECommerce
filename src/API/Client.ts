import { ApolloClient, ApolloLink, InMemoryCache, createHttpLink } from '@apollo/client';
import { onError } from '@apollo/client/link/error';

// Define the URI for your GraphQL API endpoint.
const API_URI = process.env.REACT_APP_API_URI || "http://localhost:8080/graphql";

console.log("🔗 Connecting to GraphQL API at:", API_URI);

// Create the HTTP link that will send requests to your API.
const httpLink = createHttpLink({
  uri: API_URI,
});

// Create a middleware link to add the authorization token to headers.
const authLink = new ApolloLink((operation, forward) => {
  // Get the authentication token from local storage.
  const token = localStorage.getItem("token");

  // Set the authorization header for the operation.
  operation.setContext({
    headers: {
      Authorization: token ? `Bearer ${token}` : ""
    },
  });

  // Forward the operation to the next link in the chain.
  return forward(operation);
});

// Create a link to handle and log GraphQL and network errors.
const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors)
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${JSON.stringify(locations)}, Path: ${path}`
      )
    );
  if (networkError) console.error(`[Network error]: ${networkError}`);
});

// Initialize the Apollo Client.
export const apolloClient = new ApolloClient({
  // Chain the links together. The httpLink MUST be the last one.
  link: ApolloLink.from([
    errorLink,
    authLink,
    httpLink, // Terminating link
  ]),
  cache: new InMemoryCache(),
});