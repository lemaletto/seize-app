import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  from,
} from '@apollo/client';
import {setContext} from '@apollo/client/link/context';
import {getData} from './asyncStorage';
import {ENV, GRAPHQL_ENDPOINT_ENVS} from '../config';

const httpLink = createHttpLink({
  uri: GRAPHQL_ENDPOINT_ENVS[ENV],
});

const authLink = setContext(async (_, {headers}) => {
  const token = await getData('token');
  return {
    headers: {
      ...headers,
      'api-key': 'malet',
      ...(token && {authorization: token}),
    },
  };
});

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: from([authLink, httpLink]),
  defaultOptions: {
    mutate: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

export default client;
