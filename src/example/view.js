"use strict";

import withStyle from "easy-with-style";  ///

import { Element } from "easy";
import { NominalLexer, NominalParser } from "occam-grammars";
import { RowsDiv, ColumnDiv, ColumnsDiv, VerticalSplitterDiv } from "easy-layout";
import { lexersUtilities, parsersUtilities, CombinedCustomGrammar } from "../index";  ///

import SubHeading from "./subHeading";
import NameSelect from "./select/name";
import SizeableDiv from "./div/sizeable";
import BNFTextarea from "./textarea/bnf";
import RuleNameSelect from "./select/ruleName";
import ContentTextarea from "./textarea/content";
import ParseTreeTextarea from "./textarea/parseTree";
import StartRuleNameInput from "./input/startRuleName";
import VocabularyTextarea from "./textarea/vocabulary";
import VocabularyNameSelect from "./select/vocabularyName";
import defaultCustomGrammar from "../customGrammar/default";
import userDefinedCustomGrammar from "./customGrammar/userDefined";
import PrecedenceRelationsTextarea from "./textarea/precedenceRelations";

import { DEFAULT_CUSTOM_GRAMMAR_NAME, USER_DEFINED_CUSTOM_GRAMMAR_NAME } from "./grammarNames";

const { lexerFromCombinedCustomGrammar } = lexersUtilities,
      { parserFromCombinedCustomGrammar } = parsersUtilities;

class View extends Element {
  keyUpHandler = (event, element) => {
    // try {
      const bnf = this.getBNF(),
            name = this.getName(),
            ruleName = this.getRuleName(),
            vocabulary = this.getVocabulary(),
            vocabularyName = this.getVocabularyName(),
            precedenceRelations = this.getPrecedenceRelations(),
            customGrammar = (name === DEFAULT_CUSTOM_GRAMMAR_NAME) ?
                              defaultCustomGrammar :
                                userDefinedCustomGrammar;

      customGrammar.setBNF(ruleName, bnf);

      customGrammar.setVocabulary(vocabularyName, vocabulary);

      customGrammar.setPrecedenceRelations(precedenceRelations);

      const customGrammars = [
              userDefinedCustomGrammar,
              defaultCustomGrammar,
            ],
            includeDefault = false,
            combinedCustomGrammar = CombinedCustomGrammar.fromCustomGrammars(customGrammars, includeDefault),
            nominalLexer = lexerFromCombinedCustomGrammar(NominalLexer, combinedCustomGrammar),
            nominalParser = parserFromCombinedCustomGrammar(NominalParser, combinedCustomGrammar);

      const ruleMap = nominalParser.getRuleMap(),
            startRuleName = this.getStartRuleName(),
            startRule = ruleMap[startRuleName], ///
            content = this.getContent(),
            tokens = nominalLexer.tokenise(content),
            node = nominalParser.parse(tokens, startRule);

      let parseTree = null;

      if (node !== null) {
        parseTree = node.asParseTree(tokens);
      }

      this.setParseTree(parseTree);
    // } catch (error) {
    //   console.log(error);
    //
    //   this.clearParseTree();
    //
    //   this.clearNominalBNF();
    // }
  }

  changeHandler = (event, element) => {
    const name = this.getName(),
          ruleName = this.getRuleName(),
          vocabularyName = this.getVocabularyName(),
          customGrammar = (name === DEFAULT_CUSTOM_GRAMMAR_NAME) ?
                            defaultCustomGrammar :
                              userDefinedCustomGrammar,
          bnf = customGrammar.getBNF(ruleName),
          vocabulary = customGrammar.getVocabulary(vocabularyName),
          precedenceRelations = customGrammar.getPrecedenceRelations();

    this.setBNF(bnf);

    this.setVocabulary(vocabulary);

    this.setPrecedenceRelations(precedenceRelations);
  }

  childElements() {
    const keyUpHandler = this.keyUpHandler.bind(this),
          changeHandler = this.changeHandler.bind(this);

    return ([

      <ColumnsDiv>
        <SizeableDiv>
          <RowsDiv>
            <SubHeading>
              Custom grammar
            </SubHeading>
            <NameSelect onChange={changeHandler} />
            <SubHeading>
              Vocabulary
            </SubHeading>
            <VocabularyNameSelect onChange={changeHandler} />
            <VocabularyTextarea onKeyUp={keyUpHandler} />
            <SubHeading>
              BNF
            </SubHeading>
            <RuleNameSelect onChange={changeHandler} />
            <BNFTextarea onKeyUp={keyUpHandler} />
            <SubHeading>
              Precedence relations
            </SubHeading>
            <PrecedenceRelationsTextarea/>
            <SubHeading>
              Start rule
            </SubHeading>
            <StartRuleNameInput onKeyUp={keyUpHandler} />
          </RowsDiv>
        </SizeableDiv>
        <VerticalSplitterDiv />
        <ColumnDiv>
          <RowsDiv>
            <SubHeading>
              Content
            </SubHeading>
            <ContentTextarea onKeyUp={keyUpHandler} />
            <SubHeading>
              Parse tree
            </SubHeading>
            <ParseTreeTextarea />
          </RowsDiv>
        </ColumnDiv>
      </ColumnsDiv>

    ]);
  }

  initialise() {
    this.assignContext();

    const { initialContent, initialStartRuleName } = this.constructor;

    const content = initialContent, ///
          startRuleName = initialStartRuleName; ///

    this.setContent(content);

    this.setStartRuleName(startRuleName);

    this.changeHandler();

    this.keyUpHandler();
  }

  static initialStartRuleName = "step";

  static initialContent = `x^y = x_y
`;

  static tagName = "div";

  static defaultProperties = {
    className: "view"
  };
}

export default withStyle(View)`

  padding: 1rem;
  
`;
