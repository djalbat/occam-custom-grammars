"use strict";

import withStyle from "easy-with-style";  ///

import Textarea from "../textarea";

class PrecedenceRelationsTextarea extends Textarea {
  getPrecedenceRelations() {
    const value = this.getValue(),
          precedenceRelations = value; ///

    return precedenceRelations;
  }

  setPrecedenceRelations(precedenceRelations) {
    const value = precedenceRelations;  ///

    this.setValue(value);
  }

  parentContext() {
    const getPrecedenceRelations = this.getPrecedenceRelations.bind(this),
          setPrecedenceRelations = this.setPrecedenceRelations.bind(this);

    return ({
      getPrecedenceRelations,
      setPrecedenceRelations
    });
  }

  static defaultProperties = {
    className: "precedence-relations",
    spellCheck: "false"
  };
}

export default withStyle(PrecedenceRelationsTextarea)`

  height: 18rem;
  
`;
