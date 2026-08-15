import './index.css'

const Select = props => {
  const {options, selectedOption, onOptionClick} = props

  return (
    <select
      value={selectedOption}
      onChange={event => onOptionClick(event.target.value)}
    >
      {options.map(option => (
        <option key={option.id} value={option.id}>
          {option.text}
        </option>
      ))}
    </select>
  )
}

export default Select