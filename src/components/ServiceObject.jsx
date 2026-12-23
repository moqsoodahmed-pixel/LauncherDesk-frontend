import objects from '../assets/service-objects.svg?no-inline'
import './ServiceObject.css'

const types = ['formation', 'licence', 'deed', 'finance', 'tech', 'workspace', 'address']

export default function ServiceObject({ index, type = types[index] }) {
  return (
    <span className="service-object" aria-hidden="true" style={index == null ? undefined : { '--sequence': index }}>
      <svg viewBox="0 0 200 140" focusable="false">
        <use href={objects + '#' + type + '-back'} />
        <g className="object-front"><use href={objects + '#' + type + '-front'} /></g>
      </svg>
    </span>
  )
}
