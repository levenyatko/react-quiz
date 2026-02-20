import { useState, useEffect } from "react";

export default function QuestionTimer({timeout, onTimeout, mode}) {
    const [remainingTime, setRemainingTime] = useState(timeout);

    useEffect(() => {
        const timer = setTimeout(onTimeout, timeout);

        return () => {
            clearTimeout(timer);
        };
    }, [timeout, onTimeout]);

    useEffect(() => {
        setRemainingTime(timeout);
        const interval = setInterval(() => {
            setRemainingTime(prevRemainingTime => prevRemainingTime - 100);
        }, 100);

         return () => {
             clearInterval(interval);
         };
    }, [timeout]);

    return <progress
        max={timeout}
        value={remainingTime}
        className={"quiz__timer " + mode}
    />;
}