import {useState, useCallback } from "react";

import Summary from "./Summary.jsx";
import Question from "./Question.jsx";

import QUESTIONS from '../questions.js';

import logoImg from "../assets/quiz-logo.png";
import quizCompleteImg from "../assets/quiz-complete.png";

export default function Quiz(){
    const [userAnswers, setUserAnswers] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevAnswers) => {
            return [...prevAnswers, selectedAnswer];
        });
    }, []);

    const handleSkipAnswer = useCallback(() => handleSelectAnswer(null), [handleSelectAnswer]);

    const handleClearUserAnswers = () => setUserAnswers([]);

    let headingText = 'Quiz';
    let logoImage = logoImg;
    if (quizIsComplete) {
        headingText = 'Quiz Completed'
        logoImage = quizCompleteImg;
    }

    return(
        <div className="app__container">
            <div className="app__header">
                <img src={ logoImage } alt="Quiz Logo image" className="app__logo" />
                <h1>{ headingText }</h1>
            </div>
            {quizIsComplete ? (
                <Summary userAnswers={userAnswers} />
            ) : (
                <Question
                    key={activeQuestionIndex}
                    questionIndex={activeQuestionIndex}
                    onSelectAnswer={handleSelectAnswer}
                    onSkipAnswer={handleSkipAnswer}
                />
            )}
            <div className="app__actions">
                <button
                    className="button button-primary button-restart"
                    onClick={handleClearUserAnswers}
                >
                    Restart Quiz
                </button>
            </div>
        </div>
    );
}