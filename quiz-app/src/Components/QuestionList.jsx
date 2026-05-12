export default function QuestionList({question, options, handleClick, currentAnswer}) {
    return (
        <div>
            <h1 style={{paddingBottom: "10px"}}>{question}</h1>
            <ul>
                {options.map((option, index) => (
                     <li key={index} onClick={() => handleClick(option)} 
                     className={currentAnswer === option 
                        ? "selected" : ""
                     }>{option}</li>
                ))}
            </ul>
        </div>
    );
}