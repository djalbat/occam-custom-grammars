"use strict";

import { DirectedGraph } from "occam-directed-graphs";
import { CustomGrammarPrecedenceRelationsLexer, CustomGrammarPrecedenceRelationsParser } from "occam-grammars";

import { cycleAsString } from "../utilities/cycle";
import { relationsFromDocumentNode } from "../relation";
import { MINUS_SIGN, EMPTY_STRING, TERM_SUBSTITUTION } from "../constants";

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
    relation.prepare(context);
  });

  relations.forEach((relation) => {
    relation.commit(context);
  });

  const cyclesPresent = directedGraph.areCyclesPresent();

  if (cyclesPresent) {
    const firstCycle = directedGraph.getFirstCycle(),
          firstCycleString = cycleAsString(firstCycle);

    throw new Error(`There is a ${firstCycleString} cycle present, possibly amoung others.`);
  }

  const orderedVertexNames = directedGraph.getOrderedVertexNames(),
        precedenceMap = precedenceMapFromOrderedVertexNames(orderedVertexNames, context);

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

function precedenceMapFromOrderedVertexNames(orderedVertexNames, context) {
  const precedenceMap = {};

  const { vertexMap } = context,
        vertexMapEntries = Object.entries(vertexMap),
        namesMap = {};

  vertexMapEntries.forEach((vertexMapEntry) => {
    const [ name, vertex ] = vertexMapEntry,
          vertexName = vertex.getName(),
          names = namesMap[vertexName] || [];

    names.push(name);

    namesMap[vertexName] = names;
  });

  const { signMap } = context,
        length = orderedVertexNames.length;

  orderedVertexNames.forEach((vertexName, index) => {
    const names = namesMap[vertexName],
          strength = length - index; ///

    names.forEach((name) => {
      const sign = signMap[name],
            precedence = (sign === MINUS_SIGN) ?
                          -strength :
                            strength;

      precedenceMap[name] = precedence;
    });
  });

  precedenceMap[TERM_SUBSTITUTION] = Infinity;

  return precedenceMap;
}
