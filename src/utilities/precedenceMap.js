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
        namesMap = {},
        signMap = {},
        context = {
          signMap,
          namesMap,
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

  const strandedVertexNames = directedGraph.removeStrandedVertexes(),
        orderedVertexNames = directedGraph.getOrderedVertexNames(),
        precedenceMap = precedenceMapFromOrderedVertexNamesAndStandedVertexNames(orderedVertexNames, strandedVertexNames, context);

  return precedenceMap;
}

function contentFromCustomGrammars(customGrammars) {
  let precedenceRelations = EMPTY_STRING;

  customGrammars.forEach((customGrammar) => {
    const customGrammarPrecedenceRelations = customGrammar.getPrecedenceRelations();

    precedenceRelations = `${customGrammarPrecedenceRelations}    

${precedenceRelations}`;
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

function precedenceMapFromOrderedVertexNamesAndStandedVertexNames(orderedVertexNames, strandedVertexNames, context) {
  const precedenceMap = {};

  updateNamesMap(context);

  strandedVertexNames.forEach((strandedVertexName) => {
    const strength = 1; ///

    uupdatePrecedenceMap(precedenceMap, strandedVertexName, strength, context);
  });

  orderedVertexNames.forEach((orderedVertexName, index) => {
    const length = orderedVertexNames.length,
          strength = length - index + 1;

    uupdatePrecedenceMap(precedenceMap, orderedVertexName, strength, context);
  });

  precedenceMap[TERM_SUBSTITUTION] = Infinity;

  return precedenceMap;
}

function updateNamesMap(context) {
  const { namesMap, vertexMap } = context,
        vertexMapEntries = Object.entries(vertexMap);

  vertexMapEntries.forEach((vertexMapEntry) => {
    const [ name, vertex ] = vertexMapEntry,
          vertexName = vertex.getName(),
          names = namesMap[vertexName] || [];

    names.push(name);

    namesMap[vertexName] = names;
  });
}

function uupdatePrecedenceMap(precedenceMap, vertexName, strength, context) {
  const { signMap } = context,
        names = namesMap[vertexName];

  names.forEach((name) => {
    const sign = signMap[name],
          precedence = (sign === MINUS_SIGN) ?
                          -strength :
                            strength;

    precedenceMap[name] = precedence;
  });
}