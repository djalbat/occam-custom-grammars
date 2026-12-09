"use strict";

import { queryUtilities } from "occam-query";

const { nodeQuery } = queryUtilities;

const referenceNodeQuery = nodeQuery("/reference"),
      nameTerminalNodeQuery = nodeQuery("/reference/@name");

export default class Reference {
  constructor(name) {
    this.name = name;
  }

  getName() {
    return this.name;
  }

  process(context) {
    const { vertexMap } = context,
          vertex = vertexMap[this.name] || null;

    if (vertex === null) {
      const referenceString = this.asString();

      throw new Error(`There is no existing entry for the '${referenceString}' refernece.`);
    }
  }

  asString() {
    const string = this.name; ///

    return string;
  }

  static fromEntryOrReferenceNode(entryOrReferenceNode) {
    let entry = null;

    const referenceNode = referenceNodeQuery(entryOrReferenceNode);

    if (referenceNode !== null) {
      const name = nameFromReferenceNode(referenceNode);

      entry = new Reference(name);
    }

    return entry;
  }
}

function nameFromReferenceNode(referenceNode) {
  const nameTerminalNode = nameTerminalNodeQuery(referenceNode),
        content = nameTerminalNode.getContent(),
        name = content; ///

  return name;
}
