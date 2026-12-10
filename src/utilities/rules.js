"use strict";

import { arrayUtilities } from "necessary";

import { ruleFromBNF } from "../utilities/bnf";
import { validateBNF, validateRule } from "../utilities/validate";
import { DEFAULT_CUSTOM_GRAMMAR_NAME } from "../grammarNames";
import { TERM_RULE_NAME, STATEMENT_RULE_NAME } from "../ruleNames";

const { push, tail, first } = arrayUtilities;

export function rulesFromCustomGrammars(customGrammars, precedenceMap = {}) {
  const ruleNames = [
          TERM_RULE_NAME,
          STATEMENT_RULE_NAME,
        ],
        rules = ruleNames.map((ruleName) => {
          const rule = ruleFromCustomGrammars(customGrammars, ruleName, precedenceMap);

          return rule;
        });

  return rules;
}

function ruleFromCustomGrammars(customGrammars, ruleName, precedenceMap) {
  const rules = [];

  customGrammars.forEach((customGrammar) => {
    const bnf = customGrammar.getBNF(ruleName);

    validateBNF(bnf, ruleName);

    const rule = ruleFromBNF(bnf, precedenceMap);

    if (rule !== null) {
      const customGrammarName = customGrammar.getName();

      if (customGrammarName !== DEFAULT_CUSTOM_GRAMMAR_NAME) {
        validateRule(rule);
      }

      rules.push(rule);
    }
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
