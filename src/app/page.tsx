"use client";

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { GET_SIMPLE_CHATACTERS } from "@/features/characters/queries";
import { GetSimpleCharacterQuery, GetSimpleCharacterQueryVariables } from "@/gql/graphql";

const Home = ()=>{

  const {data, loading} = useQuery<
    GetSimpleCharacterQuery, 
    GetSimpleCharacterQueryVariables
  >(GET_SIMPLE_CHATACTERS);
  
  if(loading) return <p>Loading...</p>;

  return (
    <div>
      {data?.characters?.results?.map((c) => (
        <li key={c?.id}>{c?.name}</li>
      ))}
    </div>
  );
};

export default Home;
