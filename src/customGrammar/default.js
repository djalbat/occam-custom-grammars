"use strict";

import CustomGrammar from "../customGrammar";

import { DEFAULT_CUSTOM_GRAMMAR_NAME } from "../grammarNames";
import { EMPTY_STRING, TERM_SUBSTITUTION } from "../constants";

export const termBNF = `term                                 ::=  "(" (argument) ")"

                                       |  variable
                                       
                                       ;`;

export const statementBNF = `statement                            ::=  "(" (metaArgument) ")" 
                                                  
                                       |  equality

                                       |  typeAssertion 
                                                  
                                       |  definedAssertion  

                                       |  containedAssertion  
                                       
                                       |  signatureAssertion

                                       |  subproofAssertion         

                                       |  propertyAssertion  

                                       |  metavariable termSubstitution? - ${TERM_SUBSTITUTION}

                                       ;`;

export const typeVocabulary = EMPTY_STRING;

export const symbolVocabulary = EMPTY_STRING;

export const precedenceRelations = `

  +TERM_SUBSTITUTION

`;

const name = DEFAULT_CUSTOM_GRAMMAR_NAME,
      json = {
        name,
        termBNF,
        statementBNF,
        typeVocabulary,
        symbolVocabulary,
        precedenceRelations
      };

const defaultCustomGrammar = CustomGrammar.fromJSON(json);

export default defaultCustomGrammar;
