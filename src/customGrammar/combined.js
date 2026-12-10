"use strict";

import { eliminateLeftRecursion } from "occam-grammar-utilities";

import defaultCustomGrammar from "../customGrammar/default";

import { rulesFromCustomGrammars } from "../utilities/rules";
import { entriesFromCustomGrammars } from "../utilities/entries";
import { precedenceMapFromCustomGrammars } from "../utilities/precedenceMap";

export default class CombinedCustomGrammar {
  constructor(rules, entries, precedenceMap) {
    this.rules = rules;
    this.entries = entries;
    this.precedenceMap = precedenceMap;
  }
  
  getRules() {
    return this.rules;
  }

  getEntries() {
    return this.entries;
  }

  getPrecedenceMap() {
    return this.precedenceMap;
  }

  postProcess(rules) {
    rules = [ ///
      ...rules,
      ...this.rules
    ];

    rules = eliminateLeftRecursion(rules);  ///

    return rules;
  }

  static fromNothing(includeDefault = true) {
    let customGrammars = [];

    if (includeDefault) {
      customGrammars = [  ///
        ...customGrammars,
        defaultCustomGrammar
      ];
    }

    const precedenceMap = precedenceMapFromCustomGrammars(customGrammars),
          entries = entriesFromCustomGrammars(customGrammars),
          rules = rulesFromCustomGrammars(customGrammars, precedenceMap),
          combinedCustomGrammar = new CombinedCustomGrammar(rules, entries, precedenceMap);

    return combinedCustomGrammar;
  }

  static fromCustomGrammars(customGrammars, includeDefault = true) {
    if (includeDefault) {
      customGrammars = [  ///
        ...customGrammars,
        defaultCustomGrammar
      ];
    }

    const precedenceMap = precedenceMapFromCustomGrammars(customGrammars),
          entries = entriesFromCustomGrammars(customGrammars),
          rules = rulesFromCustomGrammars(customGrammars, precedenceMap),
          combinedCustomGrammar = new CombinedCustomGrammar(rules, entries, precedenceMap);
    
    return combinedCustomGrammar;
  }
}
