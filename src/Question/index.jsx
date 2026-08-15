import ButtonOptionItem from '../ButtonOptionItem'
import ImageOptionItem from '../ImageOptionItem'
import Select from '../Select'
import './index.css'


const Question =props=>{
    const{question, onOptionClick,answers,activeQuestionindex}=props

  

       if (question.optionsType === 'SINGLE_SELECT') {
  return (
    <div  className="question-container">
      <h1  className="question-text">{question.questionText}</h1>
      <div className="options-container">
    <Select
      key={question.id}
      options={question.options}
      selectedOption={
        answers[activeQuestionindex] || question.options[0].id
      }
      onOptionClick={onOptionClick}
    />
    </div>
    </div>
  )
}

return(
   <div  className="question-container">
      <h1  className="question-text">{question.questionText}</h1>
<div className="options-container">
      {question.options.map(option => {
        if (question.optionsType === 'DEFAULT') {
          return (
            <ButtonOptionItem
              key={option.id}
              option={option}
              onOptionClick={onOptionClick}
               isSelected={answers[activeQuestionindex] === option.id}
          
            />
          )
        }

        if (question.optionsType === 'IMAGE') {
          return (
            <ImageOptionItem
              key={option.id}
              option={option}
              onOptionClick={onOptionClick}
               isSelected={answers[activeQuestionindex] === option.id}
            />
          )
        }

   
          
        

        return null
      })
    }

</div>
</div>
    )
}

export default Question