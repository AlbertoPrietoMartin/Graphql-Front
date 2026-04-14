

"use client";

import { client } from "@/app/librerias/api/gqlClient";
import { ApolloProvider } from "@apollo/client/react";
import { ReactNode } from "react";

export const ApolloProviderWrapper = ({
    children
}: {
    children: ReactNode
}) => {
    return (
        <ApolloProvider client={client}>
            {children}
        </ApolloProvider>
    )
}

export default ApolloProvider;