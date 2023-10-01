import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  from,
} from '@apollo/client';
import {setContext} from '@apollo/client/link/context';
import {getData} from './asyncStorage';
import {ENV, GRAPHQL_ENDPOINT_ENVS} from '../config';
import {onError} from '@apollo/client/link/error';

const httpLink = createHttpLink({
  uri: GRAPHQL_ENDPOINT_ENVS[ENV],
});

const errorlink = onError(({graphQLErrors, networkError}) => {
  if (graphQLErrors)
    graphQLErrors.forEach(({message, locations, path}) =>
      console.log(
        `[graphql error]: message: ${message}, location: ${locations}, path: ${path}`,
      ),
    );

  if (networkError) console.log(`[network error]: ${networkError}`);
});

const authLink = setContext(async (_, {headers}) => {
  const token = await getData('token');
  return {
    headers: {
      ...headers,
      'api-key': process.env.API_KEY,
      ...(token && {authorization: token}),
    },
  };
});

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: from([authLink, httpLink, errorlink]),
});

export default client;
