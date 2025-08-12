import './Select.scss'

const Select = ({ options, defaultValue, value, onChange}) => {

  return (
    <select
      className='select'
      onChange={(e) =>  onChange(e.target.value)}
      value={value}
    >
      <option disabled value="">{defaultValue}</option>
      {options.map(option => (
        <option value={option.value} key={option.name}>
          {option.name}
        </option>
      ))}
    </select>
  )
}

export default Select