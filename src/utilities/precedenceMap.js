"use strict";

import { DirectedGraph } from "occam-directed-graphs";
import { CustomGrammarPrecedenceRelationsLexer, CustomGrammarPrecedenceRelationsParser } from "occam-grammars";

import { relationsFromDocumentNode } from "../relation";

import { EMPTY_STRING } from "../constants";

const customGrammarPrecedenceRelationsLexer = CustomGrammarPrecedenceRelationsLexer.fromNothing(),
      customGrammarPrecedenceRelationsParser = CustomGrammarPrecedenceRelationsParser.fromNothing();

export function precedenceMapFromCustomGrammars(customGrammars) {
  const documentNode = documentNodeFromCustomGrammars(customGrammars),
        relations = relationsFromDocumentNode(documentNode),
        directedGraph = DirectedGraph.fromNothing(),
        vertexCount = 0,
        vertexMap = {},
        signMap = {},
        context = {
          signMap,
          vertexMap,
          vertexCount,
          directedGraph
        };

  relations.forEach((relation) => {
    relation.process(context);
  });

  const precedenceMap = {};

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
