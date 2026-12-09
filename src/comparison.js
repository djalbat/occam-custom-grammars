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

  getVertexName(name, context) {
    const { vertexMap } = context,
          vertex = vertexMap[name],
          vertexName = vertex.getName();

    return vertexName;
  }

  getSourceVertexName(context) {
    const lessThan = this.isLessThan(),
          sourceName = lessThan ?
                         this.leftEntryOrReference.getName() :  ///
                           this.rightEntryOrReference.getName(),  ///
          sourceVertexName = this.getVertexName(sourceName, context);

    return sourceVertexName;
  }

  getTargetVertexName(context) {
    const lessThan = this.isLessThan(),
          targetName = lessThan ?
                         this.rightEntryOrReference.getName() :  ///
                           this.leftEntryOrReference.getName(),  ///
          targetVertexName = this.getVertexName(targetName, context);

    return targetVertexName;
  }

  process(context) {
    this.leftEntryOrReference.process(context);

    this.rightEntryOrReference.process(context);

    const equality = this.isEquality();

    if (equality) {
      debugger
    } else {
      const { directedGraph } = context,
            sourceVertexName = this.getSourceVertexName(context),
            targetVertexName = this.getTargetVertexName(context);

      directedGraph.addEdgeBySourceVertexNameAndTargetVertexName(sourceVertexName, targetVertexName);
    }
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