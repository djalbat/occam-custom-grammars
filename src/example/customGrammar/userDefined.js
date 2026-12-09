"use strict";

import { CustomGrammar } from "../../index"; ///

import { USER_DEFINED_CUSTOM_GRAMMAR_NAME } from "../grammarNames";

export const termBNF = `

  term  ::=  argument ( "^" | "_" ) argument ;

`;

export const statementBNF = ``;

export const typeVocabulary = ``;

export const symbolVocabulary = `/(0|[1-9][0-9]*)/
^
_
`;

export const precedenceRelations = `

  +HAT < -UNDERSCORE
  
  HAT = +PERIOD

`;

const name = USER_DEFINED_CUSTOM_GRAMMAR_NAME,
      json = {
        name,
        termBNF,
        statementBNF,
        typeVocabulary,
        symbolVocabulary,
        precedenceRelations
      };

const userDefinedCustomGrammar = CustomGrammar.fromJSON(json);

export default userDefinedCustomGrammar;
