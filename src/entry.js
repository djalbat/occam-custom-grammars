"use strict";

import { queryUtilities } from "occam-query";

import { TERM_SUBSTITUTION, SINGULAR_RELATION_MULTIPLICITY } from "./constants";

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

  prepare(context) {
    if (this.name === TERM_SUBSTITUTION) {
      const entryString = this.asString();  ///

      throw new Error(`The '${entryString}' entry's '${this.name}' name is reserved.`);
    }

    const { signMap } = context,
          sign = signMap[this.name] || null;

    if (sign === null) {
      signMap[this.name] = this.sign;
    } else {
      if (this.sign !== sign) {
        const entryString = this.asString();  ///

        throw new Error(`The '${entryString}' entry's '${this.sign}' sign is different to an existing entry of the same name.`);
      }
    }

    const { vertexMap } = context;

    let vertex = vertexMap[this.name] || null;

    if (vertex === null) {
      let { vertexCount } = context;

      const { directedGraph } = context,
            vertexName = `vertex_${vertexCount}`;

      vertex = directedGraph.addVertexByVertexName(vertexName);

      vertexCount++;

      Object.assign(context, {
        vertexCount
      });

      vertexMap[this.name] = vertex;
    }
  }

  commit(context) {
    ///
  }

  asString() {
    const string = `${this.sign}${this.name}`;

    return string;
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
