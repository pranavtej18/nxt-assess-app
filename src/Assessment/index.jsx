import Header from '../Header'
import{useState,useEffect} from 'react'
import Question from '../Question'
import QuestionPalette from '../QuestionPalette'
import Timer from '../Timer'
import {BeatLoader} from 'react-spinners'
import { useNavigate } from 'react-router-dom'

import './index.css'

const Assessment=()=>{
const[questions,setquestions]=useState([])
const[activeQuestionindex,setactiveQuestionindex]=useState(0)
const[answers,setanswers]=useState({})
 const [score, setScore] = useState(0)
 const[isloading,setisloading]=useState(true)
 const[issuccess,setsuccess]=useState(true)
 const[isfailure,setisfailure]=useState(false)
 const[retry,setretry]=useState(0)
 
 const navigate=useNavigate()

  const handleOptionClick = optionId => {
    setanswers(prev => ({
      ...prev,
      [activeQuestionindex]: optionId,
    }))
  }

useEffect(()=>{
const spark =async()=>{
  setsuccess(true)
  setisfailure(false)
  try{
const response=await fetch("https://apis.ccbp.in/assess/questions")

if(!response.ok){
  throw new Error('Failed to fetch questions')
}
const data=await response.json()
console.log(data)
const updatedData=data.questions.map(question=>({
    id:question.id ,
optionsType:question.options_type,
questionText:question.question_text,
options:question.options.map(options=>({
    id:options.id,
    text:options.text,
    imageUrl:options.image_url,
    isCorrect:options.is_correct

}))
}))
setquestions(updatedData)
  }catch(error){
    setisfailure(true)
  }
setisloading(false)
}
spark()



},[retry])


if (isfailure) {
return (
<div>
<img
src="/images/failuree.jpg"
alt="failure"
/>

<h1>Something went wrong</h1>

<p>Unable to fetch questions</p>

<button
type="button"
onClick={() => setRetry(prev => prev + 1)}
>
Retry
</button>
</div>
)
}

const calculateScore = () => {
    let finalScore = 0

    questions.forEach((question, index) => {
      const selectedOptionId = answers[index]

      const selectedOption = question.options.find(
        option => option.id === selectedOptionId,
      )

      if (selectedOption?.isCorrect) {
        finalScore += 1
      }
    })

    return finalScore
  }

 const handleSubmit = () => {
    const finalScore = calculateScore()

    setScore(finalScore)

    navigate('/results', {
       replace:true,
      state: {
        score: finalScore,
        timeUp: false,
      },
    })
  }

  const handleTimeUp = () => {
    const finalScore = calculateScore()

    setScore(finalScore)

    navigate('/results', {
      replace:true,
      state: {
        score: finalScore,
        timeUp: true,
      },
    })
  }

return(
  <div className='assessment-page'>
    <Header/>
    {isloading ? (<div className='loader-container'>
      <BeatLoader/>
    </div>):(
<div className='assessment-container'>
   
    <div className='question-section'>
<Question question={questions[activeQuestionindex]}     onOptionClick={handleOptionClick} answers={answers} activeQuestionindex={activeQuestionindex}/>
<div className='next-button-container'>
<button
  type="button"
  disabled={activeQuestionindex === questions.length - 1}
  onClick={() => setactiveQuestionindex(prev => prev + 1)}
>
  Next Question
</button>
 </div>
  </div>
  <div className='sidebar'>
    <div className='timer-box'>
    <p>Time Left</p>
     <Timer   onTimeUp={handleTimeUp}/>

      </div>

      <div className='palette-box'>
        <QuestionPalette questions={questions} setactiveQuestionindex={setactiveQuestionindex} onSubmit={handleSubmit} answers={answers} />
      </div>
      </div>
      </div>
  )}


</div>


)



}


    export default Assessment
