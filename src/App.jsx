import { useReducer, useState } from "react";
import DigitButton from "./digitButton";
import OperationButton from "./OperationButton";
import "./App.css";

export const ACTION = {
  ADD_DIGIT: "add-digit",
  CHOOSE_OPERATION: "choose-operation",
  CLEAR: "clear",
  DELETE_DIGIT: "delete-digit",
  EVALUATE: "evaluate",
};

function App() {

  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    {},
  );
  
function evaluate({ currentOperand, previousOperand, operation }) {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return "";
  
  let computation = "";

  switch (operation) {
    case "+" :
      computation = prev + current;
      break;
    case "-" :
      computation = prev - current;
      break;
    case "*" :
      computation = prev * current;
      break;
    case "÷" :
      if (current === 0) return "Error";
      computation = (prev / current).toFixed();
      break;
    default :
      return "";
  }

  return computation.toString();

}

const INTEGER_FORMATTER = Intl.NumberFormat('en-us', {
  maximumFractionDigits: 0,
})

function formatOperand (operand) {
  if (operand == null) return;
  const [integer, decimal] = operand.split('.');
  if (decimal == null) return INTEGER_FORMATTER.format(integer);
  return `${INTEGER_FORMATTER.format(integer)}.${decimal}`;
}

function reducer(state, { type, payload }) {
  switch (type) {
    case ACTION.ADD_DIGIT:
      if (state.override) {
        return {
          ...state,
          currentOperand: payload.digit,
          override: false,
        }
      }

      if (payload.digit === "0" && state.currentOperand === "0") return state;

      if (payload.digit === "." && state.currentOperand.includes("."))
        return state;

      if (payload.digit === "0" && state.currentOperand === "") return state;

      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload.digit}`,
      };

    case ACTION.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null)
        return state;

      if (state.currentOperand == null) {
        return {
          ...state,
          operation: payload.operation,
        }
      }

      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        previousOperand: evaluate(state),
        operation: payload.operation,
        currentOperand: null,
      };
    case ACTION.EVALUATE: 
      if (state.currentOperand == null || state.previousOperand == null || state.operation == null ) return state;

      return {
        ...state, 
        previousOperand: null,
        operation: null,
        override: true,
        currentOperand: evaluate(state),
      }
    case ACTION.DELETE_DIGIT: 
      if (state.override) return {
        ...state,
        override: false,
        currentOperand: null,
      }

      if (state.currentOperand == null) return state;

      if (state.currentOperand === 1) {
        return { ...state, currentOperand: null }
      }

      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1)
      }
    case ACTION.CLEAR:
      return {};
  }
}

  return (
    <section className="calculator-grid">
      <div className="output">
        <div className="previous-operand">
          {formatOperand(previousOperand)} {operation}
        </div>
        <div className="current-operand">{formatOperand(currentOperand)}</div>
      </div>
      <button
        className="span-two"
        onClick={() => dispatch({ type: ACTION.CLEAR })}
      >
        AC
      </button>
      <button onClick={() => dispatch({ type: ACTION.DELETE_DIGIT })}>DEL</button>

      <OperationButton operation={"÷"} dispatch={dispatch} />
      <DigitButton digit={"1"} dispatch={dispatch} />
      <DigitButton digit={"2"} dispatch={dispatch} />
      <DigitButton digit={"3"} dispatch={dispatch} />
      <OperationButton operation={"+"} dispatch={dispatch} />
      <DigitButton digit={"4"} dispatch={dispatch} />
      <DigitButton digit={"5"} dispatch={dispatch} />
      <DigitButton digit={"6"} dispatch={dispatch} />
      <OperationButton operation={"*"} dispatch={dispatch} />
      <DigitButton digit={"7"} dispatch={dispatch} />
      <DigitButton digit={"8"} dispatch={dispatch} />
      <DigitButton digit={"9"} dispatch={dispatch} />
      <OperationButton operation={"-"} dispatch={dispatch} />
      <DigitButton digit={"."} dispatch={dispatch} />
      <DigitButton digit={"0"} dispatch={dispatch} />
      <button className="span-two" onClick={() => dispatch({ type: ACTION.EVALUATE })}>=</button>
    </section>
  );
}

export default App;
