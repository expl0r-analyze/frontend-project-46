import { load } from 'js-yaml'

const parsers = {
  json: JSON.parse,
  yml: load,
  yaml: load,
}

export default function parse(data, format) {
  const parse = parsers[format]
  if (!parse) {
    throw new Error(`Неподдерживаемый формат ${format}`)
  }
  return parse(data)
}
