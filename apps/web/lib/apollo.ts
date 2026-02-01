import { ApolloClient, ApolloLink, InMemoryCache, HttpLink } from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import { createClient } from "graphql-ws";

function resolveHttpUrl() {
  // 1) dev/prod через env (если реально задано)
  const env = process.env.NEXT_PUBLIC_API_HTTP;
  if (env && env !== "undefined") return env;

  // 2) fallback для прода за reverse-proxy
  if (typeof window !== "undefined") return `${window.location.origin}/graphql`;

  // 3) SSR fallback
  return "http://localhost:4000/graphql";
}

function resolveWsUrl() {
  const env = process.env.NEXT_PUBLIC_API_WS;
  if (env && env !== "undefined") return env;

  if (typeof window !== "undefined") {
    const proto = window.location.protocol === "https:" ? "wss" : "ws";
    return `${proto}://${window.location.host}/graphql`;
  }

  return "ws://localhost:4000/graphql";
}

function getConnectionParams() {
  if (typeof window === "undefined") return {};
  return {
    guestId: localStorage.getItem("guestId") ?? undefined,
    code: localStorage.getItem("roomCode") ?? undefined,
  };
}

export function makeApolloClient() {
  const httpLink = new HttpLink({ uri: resolveHttpUrl() });

  const wsLink =
    typeof window === "undefined"
      ? null
      : new GraphQLWsLink(
          createClient({
            url: resolveWsUrl(),
            connectionParams: getConnectionParams,
            lazy: true,
            retryAttempts: 5,
          }),
        );

  const link =
    wsLink == null
      ? httpLink
      : ApolloLink.split(
          ({ query }) => {
            const def = getMainDefinition(query);
            return (
              def.kind === "OperationDefinition" && def.operation === "subscription"
            );
          },
          wsLink,
          httpLink,
        );

  return new ApolloClient({
    link,
    cache: new InMemoryCache({
      typePolicies: {
        Room: { keyFields: ["code"] },
        RoomMember: { keyFields: ["guestId"] },
      },
    }),
  });
}
