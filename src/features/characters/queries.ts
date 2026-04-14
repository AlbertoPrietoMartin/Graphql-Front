import { gql } from "@apollo/client";


export const GET_SIMPLE_CHATACTERS = gql`
  query GetSimpleCharacter{
    characters{
      results{
        id
        name
      }
    }
  }
`;