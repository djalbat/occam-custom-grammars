"use strict";

import { queryUtilities } from "occam-query";

import { SINGULAR_RELATION_MULTIPLICITY } from "./constants";

const { nodeQuery } = queryUtilities;

const entryNodeQuery = nodeQuery("/entry"),
      signTerminalNodeQuery = nodeQuery("/entry/@sign"),
      nameTerminalNodeQuery = nodeQuery("/entry/@name"),
      relationEntryNodeQuery = nodeQuery("/relation/entry!");

export default class Entry {
  constructor(sign, name) {
    this.sign = sign;
    this.name = name;
  }

  getSign() {
    return this.sign;
  }

  getName() {
    return this.name;
  }

  static fromRelatiounNode(relationNode) {
    let entry = null;

    const multiplicity = relationNode.getMultiplicity();

    if (multiplicity === SINGULAR_RELATION_MULTIPLICITY) {
      const relationEntryNode = relationEntryNodeQuery(relationNode),
            entryNode = relationEntryNode,  ///
            sign = signFromEntryNode(entryNode),
            name = nameFromEntryNode(entryNode);

      entry = new Entry(sign, name);
    }

    return entry;
  }

  static fromEntryOrReferenceNode(entryOrReferenceNode) {
    let entry = null;

    const entryNode = entryNodeQuery(entryOrReferenceNode);

    if (entryNode !== null) {
      const sign = signFromEntryNode(entryNode),
            name = nameFromEntryNode(entryNode);

      entry = new Entry(sign, name);
    }

    return entry;
  }
}

function signFromEntryNode(entryNode) {
  const signTerminalNode = signTerminalNodeQuery(entryNode),
        content = signTerminalNode.getContent(),
        sign = content; ///

  return sign;
}

function nameFromEntryNode(entryNode) {
  const nameTerminalNode = nameTerminalNodeQuery(entryNode),
        content = nameTerminalNode.getContent(),
        name = content; ///

  return name;
}
