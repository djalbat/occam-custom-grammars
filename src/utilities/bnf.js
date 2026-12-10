"use strict";

import { BNFLexer } from "occam-lexers";
import { arrayUtilities } from "necessary";
import { BNFParser, Rule } from "occam-parsers";

const bnfLexer = BNFLexer.fromNothing(),
      bnfParser = BNFParser.fromNothing();

const { first } = arrayUtilities;

export function ruleFromBNF(bnf, rules, precedenceMap = defaultPrecedenceMap) {
  let rule = null;

  const content = bnf,  ///
        tokens = bnfLexer.tokenise(content),
        bnfNode = bnfParser.parse(tokens);

  if (bnfNode !== null) {
    const rules = bnfNode.generateRules(Rule, precedenceMap),
          rulesLength = rules.length;

    if (rulesLength === 1) {
      const firstRule = first(rules);

      rule = firstRule; ///
    }
  }

  if (rule !== null) {
    rules.push(rule);
  }

  return rule;
}

const defaultPrecedenceMap = {
  TERM_SUBSTITUTION: Infinity
};