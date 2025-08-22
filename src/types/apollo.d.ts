// src/types/apollo.d.ts
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

declare module '@apollo/client' {
  export * from '@apollo/client/core';
  export * from '@apollo/client/react/types';
  export { ApolloProvider } from '@apollo/client/react/context';
  export { useQuery, useMutation, useSubscription } from '@apollo/client/react/hooks';
}

declare global {
  interface Window {
    __APOLLO_CLIENT__?: ApolloClient<unknown>;
  }
}
