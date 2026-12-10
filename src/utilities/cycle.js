"use strict";

import { arrayUtilities } from "necessary";

import { EMPTY_STRING } from "../constants";

const { first } = arrayUtilities;

export function cycleAsString(cycle) {
  let string = EMPTY_STRING;

  const vertexNames = cycle.getVertexNames();

  vertexNames.forEach((vertexName) => {
    string = `${string} '${vertexName} -> '`;
  });

  const firstVertexName = first(vertexNames);

  string = `${string} '${firstVertexName}'`;

  return string;
}
