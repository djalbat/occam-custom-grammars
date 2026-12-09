"use strict";

import { VERTICAL_BAR } from "../constants";
import { validateVocabulary } from "../utilities/validate";
import { expressionsFromVocabulary } from "../utilities/vocabulary";
import { TYPE_VOCABULARY_NAME, SYMBOL_VOCABULARY_NAME } from "../vocabularyNames";

export function entriesFromCustomGrammars(customGrammars) {
  const vocabularyNames = [
          TYPE_VOCABULARY_NAME,
          SYMBOL_VOCABULARY_NAME
        ],
        entries = vocabularyNames.map((vocabularyName) => {
          const entry = entryFromCustomGrammars(customGrammars, vocabularyName);

          return entry;
        });

  return entries;
}

function entryFromCustomGrammars(customGrammars, vocabularyName) {
  const expressions = [];

  customGrammars.forEach((customGrammar) => {
    const vocabulary = customGrammar.getVocabulary(vocabularyName);

    validateVocabulary(vocabulary);

    expressionsFromVocabulary(vocabulary, expressions);
  });

  const entry = combineExpressions(expressions, vocabularyName);

  return entry;
}

function combineExpressions(expressions, vocabularyName) {
  const pattern = expressions.join(VERTICAL_BAR),
        entryName = vocabularyName,  ///
        entryValue = `^(?:${pattern})`,
        entry = {
          [entryName]: entryValue
        };

  return entry;
}
