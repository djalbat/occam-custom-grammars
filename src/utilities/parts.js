"use strict";

import { partTypes } from "occam-parsers";

const { IsolatedPartPartType,
        OptionalPartPartType,
        ChoiceOfPartsPartType,
        BranchingPartsPartType,
        OneOrMorePartsPartType,
        ZeroOrMorePartsPartType,
        SequenceOfPartsPartType } = partTypes;

export function forEachRuleNamaPart(rule, callback) {
  const definitions = rule.getDefinitions();

  definitions.forEach((definition) => {
    const parts = definition.getParts();

    parts.forEach((part) => {
      forEachPart(part, (part) => {
        const partRuleNamePart = isPartRuleNamePart(part);

        if (partRuleNamePart) {
          const ruleNamePart = part;  ///

          callback(ruleNamePart);
        }
      });
    });
  });
}

function forEachPart(part, callback) {
  callback(part);

  const partNonTerminalPart = part.isNonTerminalPart();

  if (partNonTerminalPart) {
    const nonTerminalPart = part, ///
          type = nonTerminalPart.getType();

    switch (type) {
      case OptionalPartPartType: {
        const optionalPart = nonTerminalPart, ///
              part = optionalPart.getPart();

        forEachPart(part, callback);

        break;
      }

      case ZeroOrMorePartsPartType: {
        const zeroOfMorePartsPart = nonTerminalPart, ///
              part = zeroOfMorePartsPart.getPart();

        forEachPart(part, callback);

        break;
      }

      case OneOrMorePartsPartType: {
        const oneOrMorePartsPart = nonTerminalPart,  ///
              part = oneOrMorePartsPart.getPart();

        forEachPart(part, callback);

        break;
      }

      case IsolatedPartPartType: {
        const isolatedPartPart = nonTerminalPart,  ///
              part = isolatedPartPart.getPart();

        forEachPart(part, callback);

        break;
      }

      case SequenceOfPartsPartType: {
        const sequenceOfPartsPart = nonTerminalPart, ///
              parts = sequenceOfPartsPart.getParts();

        parts.forEach((part) => {
          forEachPart(part, callback);
        });

        break;
      }

      case BranchingPartsPartType: {
        const branchingPartsPart = nonTerminalPart, ///
              parts = branchingPartsPart.getParts();

        parts.forEach((part) => {
          forEachPart(part, callback);
        });

        break;
      }

      case ChoiceOfPartsPartType: {
        const choiceOfPartsPart = nonTerminalPart, ///
              parts = choiceOfPartsPart.getParts();

        parts.forEach((part) => {
          forEachPart(part, callback);
        });

        break;
      }
    }
  }
}

function isPartRuleNamePart(part) {
  let partRuleNamePart = false;

  const partNonTerminalPart = part.isNonTerminalPart();

  if (partNonTerminalPart) {
    const nonTerminalPart = part, ///
      nonTerminalPartRuleNamePart = nonTerminalPart.isRuleNamePart();

    if (nonTerminalPartRuleNamePart) {
      partRuleNamePart = true;
    }
  }

  return partRuleNamePart;
}

