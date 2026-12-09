"use strict";

import { CustomGrammarPrecedenceRelationsLexer, CustomGrammarPrecedenceRelationsParser } from "occam-grammars";

import { relationsFromDocumentNode } from "../relation";

import { EMPTY_STRING } from "../constants";

const customGrammarPrecedenceRelationsLexer = CustomGrammarPrecedenceRelationsLexer.fromNothing(),
      customGrammarPrecedenceRelationsParser = CustomGrammarPrecedenceRelationsParser.fromNothing();

export function precedenceMapFromCustomGrammars(customGrammars) {
  const precedenceMap = {},
        documentNode = documentNodeFromCustomGrammars(customGrammars),
        relations = relationsFromDocumentNode(documentNode);

  relations.forEach((relation) => {
    debugger
  });

  return precedenceMap;
}

function contentFromCustomGrammars(customGrammars) {
  let precedenceRelations = EMPTY_STRING;

  customGrammars.forEach((customGrammar) => {
    const customGrammarPrecedenceRelations = customGrammar.getPrecedenceRelations();

    precedenceRelations = `${precedenceRelations}
    
${customGrammarPrecedenceRelations}    
    
    `;
  });

  const content = precedenceRelations;  ///

  return content;
}

function documentNodeFromCustomGrammars(customGrammars) {
  const content = contentFromCustomGrammars(customGrammars),
        tokens = customGrammarPrecedenceRelationsLexer.tokenise(content),
        node = customGrammarPrecedenceRelationsParser.parse(tokens),
        documentNode = node;  ///

  return documentNode;
}
