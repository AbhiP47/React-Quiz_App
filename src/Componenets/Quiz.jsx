import React, { useRef } from "react";
import "./Quiz.css";
import { useState } from "react";
import { data } from "../assets/data";

const Quiz = () => {
  const [index, setindex] = useState(0);
  const [question, setquestion] = useState(data[index]);
  const [lock, setlock] = useState(false);
  const [score, setscore] = useState(0);
  const [result, setresult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let option_array = [option1, option2, option3, option4];

  let checkAnswer = (e, ans) => {
    if (lock === false) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setscore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setlock(true);
    }
  };

  const next = () => {
    if (index == data.length - 1) {
      setresult(true);
      return 0;
    }
    if (lock) {
      let nextIndex = index + 1;
      setindex(nextIndex);
      setquestion(data[index]);
      setlock(false);
      option_array.map((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
      });
    }
  };

  const reset = () => {
    setindex(0);
    setquestion(data[0]);
    setscore(0);
    setlock(false);
    setresult(false);
  };

  return (
    <div className="Container">
      <h1>Quiz</h1>
      <hr />
      {result ? (
        <>
          <h2>
            You Scored {score} out of {data.length}
          </h2>
          <button onClick={reset}>Reset</button>
        </>
      ) : (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li
              ref={option1}
              onClick={(e) => {
                checkAnswer(e, 1);
              }}
            >
              {question.option1}
            </li>
            <li
              ref={option2}
              onClick={(e) => {
                checkAnswer(e, 2);
              }}
            >
              {question.option2}
            </li>
            <li
              ref={option3}
              onClick={(e) => {
                checkAnswer(e, 3);
              }}
            >
              {question.option3}
            </li>
            <li
              ref={option4}
              onClick={(e) => {
                checkAnswer(e, 4);
              }}
            >
              {question.option4}
            </li>
          </ul>
          <button onClick={next}>Next</button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
