import { useState } from "react";
import QuestionList from "./QuestionList.jsx";
import "./Quiz.css";

export default function Quiz() {
    const questions = [
        {
            question: "What is React?",
            options: ["CSS Framework", "React Library", "React Framework", "React tools"],
            answer: "React Library"
        },
        {
            question: "What is 2 + 2?",
            options: ["2", "4", "6", "8"],
            answer: "4"
        },
        {
            question: "Which language is used in React?",
            options: ["Python", "Java", "JavaScript", "PHP"],
            answer: "JavaScript"
        },
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "Home Tool Markup Language",
                "Hyperlinks Text Mark Language",
                "Hyper Tool Multi Language"
            ],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which company developed React?",
            options: ["Google", "Facebook", "Microsoft", "Apple"],
            answer: "Facebook"
        },
        {
            question: "Which hook is used for state in React?",
            options: ["useRef", "useState", "useEffect", "useContext"],
            answer: "useState"
        },
        {
            question: "Which symbol is used for comments in JavaScript?",
            options: ["//", "<!-- -->", "#", "**"],
            answer: "//"
        },
        {
            question: "What is CSS used for?",
            options: ["Database", "Styling", "Backend", "Hosting"],
            answer: "Styling"
        },
        {
            question: "Which tag is used for headings in HTML?",
            options: ["<p>", "<div>", "<h1>", "<span>"],
            answer: "<h1>"
        },
        {
            question: "Which method is used to print in console?",
            options: ["print()", "console.log()", "echo()", "write()"],
            answer: "console.log()"
        },
        {
            question: "What is JSX?",
            options: [
                "Java Syntax Extension",
                "JavaScript XML",
                "JSON XML",
                "Java Extension"
            ],
            answer: "JavaScript XML"
        },
        {
            question: "Which hook is used for side effects?",
            options: ["useState", "useEffect", "useMemo", "useRef"],
            answer: "useEffect"
        },
        {
            question: "Which keyword is used to declare variable?",
            options: ["let", "define", "varies", "int"],
            answer: "let"
        },
        {
            question: "What is the default port of Vite?",
            options: ["3000", "8080", "5173", "5500"],
            answer: "5173"
        },
        {
            question: "Which company created JavaScript?",
            options: ["Microsoft", "Netscape", "Google", "Apple"],
            answer: "Netscape"
        },
        {
            question: "Which operator checks equality and type?",
            options: ["==", "=", "===", "!="],
            answer: "==="
        },
        {
            question: "Which array method is used to loop?",
            options: ["map()", "push()", "filter()", "find()"],
            answer: "map()"
        },
        {
            question: "Which hook is used for references?",
            options: ["useRef", "useState", "useReducer", "useEffect"],
            answer: "useRef"
        },
        {
            question: "What is DOM?",
            options: [
                "Document Object Model",
                "Data Object Management",
                "Digital Ordinance Model",
                "Desktop Object Model"
            ],
            answer: "Document Object Model"
        },
        {
            question: "Which function converts JSON to object?",
            options: [
                "JSON.stringify()",
                "JSON.parse()",
                "JSON.object()",
                "JSON.convert()"
            ],
            answer: "JSON.parse()"
        },
        {
            question: "Which hook runs after component render?",
            options: ["useRef", "useEffect", "useState", "useMemo"],
            answer: "useEffect"
        },
        {
            question: "What is npm?",
            options: [
                "Node Package Manager",
                "New Package Manager",
                "Node Program Manager",
                "Next Package Method"
            ],
            answer: "Node Package Manager"
        }
    ];

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentAnswer, setCurrentAnswer] = useState(null);
    const [socre, setScore] = useState(0);
    const [wrongSelect, setWrongSelect] = useState(0);

    let handleClick = (option) => {
        setCurrentAnswer(option);
    }

    let handlNextQuestion = () => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setCurrentAnswer(null);
        if (currentAnswer === questions[currentQuestionIndex].answer) {
            setScore(socre + 1);
        } else {
            setWrongSelect(wrongSelect + 1);
        }
    }
    return (
        <div>
            {currentQuestionIndex < questions.length ? <div>
                <QuestionList question={questions[currentQuestionIndex].question}
                    options={questions[currentQuestionIndex].options}
                    handleClick={handleClick}
                    currentAnswer={currentAnswer}
                />
                <button disabled={currentAnswer === null}
                    className={currentAnswer === null ?
                        "button-disable" : "button"
                    }
                    onClick={handlNextQuestion}
                >Next Question</button>
            </div>
                : <div>
                    <p>Your correct score is <b>{socre}</b></p>
                    <p>Your wrong scrore is <b>{wrongSelect}</b></p>
                </div>}

        </div>
    );
}