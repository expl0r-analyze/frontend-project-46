import formatStylish from './stylish.js'
import formatPlain from './plain.js'
import formatJson from './json.js'

const formatters = {
  stylish: formatStylish,
  plain: formatPlain,
  json: formatJson,
}

export default (tree, formatName = 'stylish') => {
  const format = formatters[formatName]
  if (!format) {
    throw new Error(`Неизвестный формат: '${formatName}'!`)
  }
  return format(tree)
}
