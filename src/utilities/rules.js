"use strict";

import { arrayUtilities } from "necessary";


import { ruleFromBNF } from "../utilities/bnf";
import { validateBNF } from "../utilities/validate";
import { TERM_RULE_NAME, STATEMENT_RULE_NAME } from "../ruleNames";

const { push, tail, first } = arrayUtilities;

export function rulesFromCustomGrammars(customGrammars) {
  const ruleNames = [
          TERM_RULE_NAME,
          STATEMENT_RULE_NAME,
        ],
        rules = ruleNames.map((ruleName) => {
          const rule = ruleFromCustomGrammars(customGrammars, ruleName);

          return rule;
        });

  return rules;
}

function ruleFromCustomGrammars(customGrammars, ruleName) {
  const rules = [];

  customGrammars.forEach((customGrammar) => {
    const bnf = customGrammar.getBNF(ruleName);

    validateBNF(bnf, ruleName);

    ruleFromBNF(bnf, rules);
  });

  const rule = combineRules(rules);

  return rule;
}

function combineRules(rules) {
  const firstRule = first(rules),
        rulesTail = tail(rules),
        definitions = firstRule.getDefinitions(),
        remainingRules = rulesTail; ///

  remainingRules.forEach((remainingRule) => {
    const remainingRuleDefinitions = remainingRule.getDefinitions();

    push(definitions, remainingRuleDefinitions);
  });

  const rule = firstRule; ///

  return rule;
}
