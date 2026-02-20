import QUESTIONS from '../questions.js';

export default function Summary({ userAnswers }){
    const skippedAnswers = userAnswers.filter(answer => answer === null);
    const correctAnswers = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);

    const skippedAnswersShare = Math.round((skippedAnswers.length / userAnswers.length) * 100);
    const correctAnswersShare = Math.round((correctAnswers.length / userAnswers.length) * 100);
    const wrongAnswersShare = 100 - skippedAnswersShare - correctAnswersShare;

    return (
        <div className="quiz__summary-block">
            <div className="summary__stats">
                <div className="summary__stat">
                    <span className="summary__stat-number">{skippedAnswersShare}%</span>
                    <span className="summary__stat-label">Skipped</span>
                </div>
                <div className="summary__stat">
                    <span className="summary__stat-number">{correctAnswersShare}%</span>
                    <span className="summary__stat-label">Correct</span>
                </div>
                <div className="summary__stat">
                    <span className="summary__stat-number">{wrongAnswersShare}%</span>
                    <span className="summary__stat-label">Wrong</span>
                </div>
            </div>
            <ol className="summary__list">
                {userAnswers.map((answer, index) => {
                    let cssClass = 'summary__answer';
                    if (answer === null) {
                        cssClass += ' summary__answer--skipped';
                    } else if (answer === QUESTIONS[index].answers[0]) {
                        cssClass += ' summary__answer--correct';
                    } else {
                        cssClass += ' summary__answer--wrong';
                    }

                    return (
                        <li key={index} className="summary__item">
                            <h3 className="summary__index">{index + 1}</h3>
                            <p className="summary__question">{QUESTIONS[index].text}</p>
                            <p className={cssClass}>{answer ?? 'Skipped'}</p>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}