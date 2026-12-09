"use strict";

import { queryUtilities } from "occam-query";

import Entry from "./entry";

import { comparisonsFromRelationNode } from "./comparison";

const { nodesQuery } = queryUtilities;

const relationNodesQuery = nodesQuery("/document/relation");

export default class Relation {
  constructor(entry, comparisons) {
    this.entry = entry;
    this.comparisons = comparisons;
  }

  getEntry() {
    return this.entry;
  }

  getComparisons() {
    return this.comparisons;
  }

  isSinglar() {
    const singular = (this.entry !== null);

    return singular;
  }

  forEachComparison(callback) { this.comparisons.forEach(callback); }

  static fromRelationNode(relationNode) {
    const entry = Entry.fromRelatiounNode(relationNode),
          comparisons = comparisonsFromRelationNode(relationNode),
          relation = new Relation(entry, comparisons);

    return relation;
  }
}

export function relationsFromDocumentNode(documentNode) {
  const relationNodes = relationNodesQuery(documentNode),
        relations = relationNodes.map((relationNode) => { ///
          const relation = Relation.fromRelationNode(relationNode);

          return relation;
        });

  return relations;
}
