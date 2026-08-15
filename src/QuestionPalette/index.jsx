
import QuestionNumberItem from '../QuestionNumberItem'
import './index.css'

const QuestionPalette =props=>{
const {questions,setactiveQuestionindex,answers,onSubmit}=props 

const  answeredCount=Object.keys(answers).length
const unansweredCount=questions.length-answeredCount
return(
    <div className="question-palette">

        <div  className="question-palette">
                  <div className="status-item">
  <span className="answered-count">{answeredCount}</span>
          <p>Answered Questions</p>
        </div>

        <div className="status-item">
          <span className="unanswered-count">{unansweredCount}</span>
          <p>Unanswered Questions</p>
        </div>
 <div className="questions-section">
        <h2>Questions ({questions.length})</h2>

{questions.map((question,index)=>{
  const isAnswered=answers[index] !==undefined
  return(
<QuestionNumberItem key={question.id}  number={index+1} isAnswered={isAnswered}
onClick={()=>setactiveQuestionindex(index)}/>
)
})}
</div>
</div>
<button type="button" onClick={onSubmit}     className="submit-button">
        Submit Assessment
      </button>


    </div>
)



}

export default  QuestionPalette