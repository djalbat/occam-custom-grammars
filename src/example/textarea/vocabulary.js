"use strict";

import withStyle from "easy-with-style";  ///

import Textarea from "../textarea";

class VocabularyTextarea extends Textarea {
  getVocabulary() {
    const value = this.getValue(),
          vocabulary = value; ///

    return vocabulary;
  }

  setVocabulary(vocabulary) {
    const value = vocabulary; ///

    this.setValue(value);
  }

  parentContext() {
    const getVocabulary = this.getVocabulary.bind(this),
          setVocabulary = this.setVocabulary.bind(this);

    return ({
      getVocabulary,
      setVocabulary
    });
  }

  static defaultProperties = {
    className: "vocabulary",
    spellCheck: "false"
  };
}

export default withStyle(VocabularyTextarea)`

  height: 8rem;
  
`;
