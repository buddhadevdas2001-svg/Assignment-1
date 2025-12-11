import {useState} from 'react'

 const questions = [
  {
    question: "What is React?",
    options: ["Library", "Framework", "Language"],
    answer: 0,
  },
  {
    question: "What hook manages state?",
    options: ["useClass", "useState", "useFetch"],
    answer: 1,
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook (Meta)", "Microsoft"],
    answer: 1,
  },
  {
    question: "JSX stands for?",
    options: ["Java Syntax Extension", "JavaScript XML", "JSON Syntax Extra"],
    answer: 1,
  },
  {
    question: "Which method renders UI in React?",
    options: ["render()", "display()", "show()"],
    answer: 0,
  }
];
export default function Quiz() {
    const [current,setCurrent] = useState(0);
    const [score, setScore] = useState(0)
    const [finished, setFinished] = useState(false)

    function handleAnswer(index){
        if(index === questions[current].answer){
            setScore(prev => prev + 1);
        }
        const next = current + 1;
        if(next < questions.length){
            setCurrent(next);
        } else{
            setFinished(true);
        }
    }
    function resetQuiz(){
        setCurrent(0);
        setScore(0);
        setFinished(false);
    }
    if (finished){
        return (
            <div>
                <h3>Your Score: {score}/{questions.length}</h3>
                <button onClick={resetQuiz}>Restart Quiz</button>
            </div>
        )
    }

    return (
    <div>
        <h3>{questions[current].question}</h3>
        {questions[current].options.map((opt,i)=>(
        <button key = {i} onClick={()=>handleAnswer(i)}>{opt}</button>
      ))}
    </div>
  )
}
