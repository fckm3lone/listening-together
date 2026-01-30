import { ApolloClient, split } from "@apollo/client";
import { ApolloLink } from "@apollo/client";
import { InMemoryCache } from "@apollo/client";
import { HttpLink } from "@apollo/client";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { getMainDefinition } from "@apollo/client/utilities";
import { createClient } from "graphql-ws";

const httpUrl = process.env.NEXT_PUBLIC_API_HTTP!;
const wsUrl = process.env.NEXT_PUBLIC_API_WS!;

function getConnectionParams() {
  if (typeof window === "undefined") return;
  return {
    guestId: localStorage.getItem("guestId") ?? undefined,
    code: localStorage.getItem("roomCode") ?? undefined,
  };
}

export function makeApolloClient() {
  const httpLink = new HttpLink({ uri: httpUrl });

  const wsLink =
    typeof window === "undefined"
      ? null
      : new GraphQLWsLink(
          createClient({
            url: wsUrl,
            connectionParams: () => getConnectionParams(),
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
