"use strict";

import { queryUtilities } from "occam-query";

import { EQUAL_TO, LESS_THAN, GREATER_THAN } from "./constants";

const { nodeQuery } = queryUtilities;

const operatorTerminalNodeQuery = nodeQuery("/operator/@operator");

export default class Operator {
  constructor(equalTo, lessThan, greaterThan) {
    this.equalTo = equalTo;
    this.lessThan = lessThan;
    this.greaterThan = greaterThan;
  }

  isEqualTo() {
    return this.equalTo;
  }

  isLessThan() {
    return this.lessThan;
  }

  isGreaterThan() {
    return this.greaterThan;
  }

  asString() {
    let string;

    if (false) {
      ///
    } else if (this.equalTo) {
      string = EQUAL_TO;
    } else if (this.lessThan) {
      string = LESS_THAN;
    } else if (this.greaterThan) {
      string = GREATER_THAN;
    }

    return string;
  }

  static fromOperatorNode(operatorNode) {
    const opeartorTerminalNode = operatorTerminalNodeQuery(operatorNode),
          content = opeartorTerminalNode.getContent(),
          equalTo = (content === EQUAL_TO),
          lessThan = (content === LESS_THAN),
          greaterThan = (content === GREATER_THAN),
          operator = new Operator(equalTo, lessThan, greaterThan);

    return operator;
  }
}
