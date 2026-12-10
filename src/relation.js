"use strict";

import { queryUtilities } from "occam-query";

import Entry from "./entry";

import { EMPTY_STRING } from "./constants";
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

  prepare(context) {
    if (this.entry !== null) {
      this.entry.prepare(context);
    }

    this.comparisons.forEach((comparison) => {
      comparison.prepare(context);
    });
  }

  commit(context) {
    this.comparisons.forEach((comparison) => {
      comparison.commit(context);
    });
  }

  asString() {
    let string;

    if (this.entry !== null) {
      const entryString = this.entry.asString();

      string = entryString; ///
    } else {
      let comparisonsString = EMPTY_STRING;

      this.comparisons.reduce((comparison, index) => {
        const truncated = (index > 0),
              comparisonString = comparison.asString(truncated);

        comparisonsString = `${comparisonsString}${comparisonString}`;
      });

      string = comparisonsString; ///
    }

    return string;
  }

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
