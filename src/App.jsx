import "./App.css";

import { useReducer } from "react";

const initialScore = {
  background: "light",
  field: "front-end",
  years: 3,
  count: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
      return { ...state, field: action.nowValue };
    case "CHANGE_BACKGROUND":
      return { ...state, backend: action.nowValue };
    case "CHANGE_YEARS":
      return { ...state, years: action.nowValue };
    case "CHANGE_COUNT":
      return { ...state, count: action.nowValue };
    default:
      return state;
  }
};

function App() {
  const [AllData, dispatch] = useReducer(reducer, initialScore);

  return (
    <div className={`App ${AllData.background}`}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_BACKGROUND",
              nowValue: (AllData.background = "light"),
            });
          }}
        >
          Light
        </button>
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_BACKGROUND",
              nowValue: (AllData.background = "dark"),
            });
          }}
        >
          Dark
        </button>
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_BACKGROUND",
              nowValue: (AllData.background = "pink"),
            });
          }}
        >
          Pink
        </button>
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_BACKGROUND",
              nowValue: (AllData.background = "gray"),
            });
          }}
        >
          Gray
        </button>
      </div>
      <div>
        <h2>M field is {AllData.field}</h2>
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_FIELD",
              nowValue: AllData.field == "back-end" ? "front-end" : "back-end",
            });
          }}
        >
          change field
        </button>
      </div>
      <div style={{ marginBottom: 30 }}>
        <p>my exprerice year is {AllData.years}</p>
        <button
          onClick={() => {
            dispatch({
              type: "CHANGE_YEARS",
              nowValue: (AllData.years = AllData.years + 1),
            });
          }}
        >
          change years
        </button>
      </div>
      <button
        onClick={() => {
          dispatch({
            type: "CHANGE_COUNT",
            nowValue: (AllData.count = AllData.count + 1),
          });
        }}
      >
        count is {AllData.count}
      </button>
    </div>
  );
}

export default App;
