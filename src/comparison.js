"use strict";

import { arrayUtilities } from "necessary";
import { queryUtilities } from "occam-query";

import Entry from "./entry";
import Operator from "./operator";
import Reference  from "./reference";

const { nodesQuery } = queryUtilities,
      { first, second, third } = arrayUtilities;

const entryReferenceOperatorNodesQuery = nodesQuery("/relation/entry|reference|operator");

export default class Comparison {
  constructor(operator, leftEntryOrReference, rightEntryOrReference) {
    this.operator = operator;
    this.leftEntryOrReference = leftEntryOrReference;
    this.rightEntryOrReference = rightEntryOrReference;
  }

  getOperator() {
    return this.operator;
  }

  getLeftEntryOrReference() {
    return this.leftEntryOrReference;
  }

  getRightEntryOrReference() {
    return this.rightEntryOrReference;
  }

  isLessThan() { return this.operator.isLessThan(); }

  isGreaterThan() { return this.operator.isGreaterThan(); }

  isEquality() {
    const equalTo = this.operator.isEqualTo(),
          equality = equalTo; ///

    return equality;
  }

  prepare(context) {
    this.leftEntryOrReference.prepare(context);

    this.rightEntryOrReference.prepare(context);

    const equality = this.isEquality();

    if (!equality) {
      return;
    }

    const { vertexMap, directedGraph } = context,
          leftName = this.leftEntryOrReference.getName(), ///
          rightName = this.rightEntryOrReference.getName(); ///

    let leftVertex = vertexMap[leftName],
        rightVertex = vertexMap[rightName];

    const rightVertexName = rightVertex.getName();

    directedGraph.removeVertexByVertexName(rightVertexName);

    rightVertex = leftVertex; ///

    vertexMap[rightName] = rightVertex; ///
  }

  commit(context) {
    const equality = this.isEquality();

    if (equality) {
      return;
    }

    const { vertexMap, directedGraph } = context,
          greaterThan = this.isGreaterThan(),
          sourceName = greaterThan ?
                          this.leftEntryOrReference.getName() :   ///
                            this.rightEntryOrReference.getName(), ///
          targetName = greaterThan ?
                          this.rightEntryOrReference.getName() :  ///
                            this.leftEntryOrReference.getName(),  ///
          sourceVertex = vertexMap[sourceName],
          targetVertex = vertexMap[targetName],
          sourceVertexName = sourceVertex.getName(),
          targetVertexName = targetVertex.getName();

    directedGraph.addEdgeBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName);
  }

  asString(truncated) {
    let string;

    const operatorString = this.operator.asString(),
          rightEntryOrReferenceString = this.rightEntryOrReference.asString();

    string = ` ${operatorString} ${rightEntryOrReferenceString}`;

    if (!truncated) {
      const leftEntryOrReferenceString = this.leftEntryOrReference.asString();

      string = `${leftEntryOrReferenceString} ${string}`;
    }

    return string;
  }

  static fromComparisonChildNodes(comparisonChildNodes) {
    const firstComparisonChildNode = first(comparisonChildNodes),
          secondComparisonChildNode = second(comparisonChildNodes),
          thirdComparisonChildNode = third(comparisonChildNodes),
          leftEntryOrReferenceNode = firstComparisonChildNode, ///
          operatorNode = secondComparisonChildNode, ///
          rightEntryOrReferenceNode = thirdComparisonChildNode,  ///
          operator = Operator.fromOperatorNode(operatorNode),
          leftEntryOrReference = entryOrReferenceFromEntryOrReferenceNode(leftEntryOrReferenceNode),
          rightEntryOrReference = entryOrReferenceFromEntryOrReferenceNode(rightEntryOrReferenceNode),
          comparison = new Comparison(operator, leftEntryOrReference, rightEntryOrReference);

    return comparison;
  }
}

export function comparisonsFromRelationNode(relationNode) {
  const comparisons = [],
        entryReferenceOperatorNodes = entryReferenceOperatorNodesQuery(relationNode),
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