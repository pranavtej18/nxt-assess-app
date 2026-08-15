import './index.css'
const QuestionNumberItem=props=>{

    const{number,onClick,isAnswered}=props

    return(
<div className="question-number-item">

<button onClick={onClick} className={`question-number ${isAnswered ? "answered" : ""}`}>{number}</button>


</div>


    )
}

export default QuestionNumberItem

