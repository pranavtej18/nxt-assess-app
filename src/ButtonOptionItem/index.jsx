

import './index.css'
const ButtonOptionItem=props=>{
     const {option, onOptionClick,isSelected} = props

  return (
    <button onClick={() => onOptionClick(option.id)} checked={isSelected}
        className={isSelected ? 'option-button selected' : 'option-button'}>
      {option.text}
    </button>
  )
}


export default ButtonOptionItem