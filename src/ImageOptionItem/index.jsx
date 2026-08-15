import './index.css'

const ImageOptionItem = props => {
  const {option, onOptionClick,isSelected} = props

  return (
    <button onClick={() => onOptionClick(option.id)}  className={isSelected ? "image-option selected" : "image-option"}
    >
      <img src={option.imageUrl} alt={option.text}    className="option-image"/>
    </button>
  )
}

export default ImageOptionItem