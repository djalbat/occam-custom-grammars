"use strict";

import { arrayUtilities } from "necessary";
import { queryUtilities } from "occam-query";

import Entry from "./entry";
import Operator from "./operator";
import Reference  from "./reference";

const { nodesQuery } = queryUtilities,
      { first, second, third } = arrayUtilities;

const entryReferenceOperatorNodewQuery = nodesQuery("/relation/entry|reference|operator");

export default class Comparison {
  constructor(operator, leftEntryOrRefernece, rightEntryOrRefernece) {
    this.operator = operator;
    this.leftEntryOrRefernece = leftEntryOrRefernece;
    this.rightEntryOrRefernece = rightEntryOrRefernece;
  }

  getName() {
    return this.operator;
  }

  getLeftEntryOrRefernece() {
    return this.leftEntryOrRefernece;
  }

  getRightEntryOrRefernece() {
    return this.rightEntryOrRefernece;
  }

  static fromComparisonChildNodes(comparisonChildNodes) {
    const firstComparisonChildNode = first(comparisonChildNodes),
          secondComparisonChildNode = second(comparisonChildNodes),
          thirdComparisonChildNode = third(comparisonChildNodes),
          leftEntryOrReferenceNode = firstComparisonChildNode, ///
          operatorNode = secondComparisonChildNode, ///
          rightEntryOrReferenceNode = thirdComparisonChildNode,  ///
          operator = Operator.fromOperatorNode(operatorNode),
          leftEntryOrRefernece = entryOrReferenceFromEntryOrReferenceNode(leftEntryOrReferenceNode),
          rightEntryOrRefernece = entryOrReferenceFromEntryOrReferenceNode(rightEntryOrReferenceNode),
          comparison = new Comparison(operator, leftEntryOrRefernece, rightEntryOrRefernece);

    return comparison;
  }
}

export function comparisonsFromRelationNode(relationNode) {
  const comparisons = [],
        entryReferenceOperatorNodes = entryReferenceOperatorNodewQuery(relationNode),
        length = entryReferenceOperatorNodes.length;

  for (let index = 0; index < length - 2; index += 2) {
    const start = index,
          end = start + 3,
          comparisonChildNodes = entryReferenceOperatorNodes.slice(start, end),
          comparison = Comparison.fromComparisonChildNodes(comparisonChildNodes);

    comparisons.push(comparison);
  }

  return comparisons;
}

function entryOrReferenceFromEntryOrReferenceNode(entryOrReferenceNode) {
  const entryOrReference = Entry.fromEntryOrReferenceNode(entryOrReferenceNode)
                        || Reference.fromEntryOrReferenceNode(entryOrReferenceNode);

  return entryOrReference;
}