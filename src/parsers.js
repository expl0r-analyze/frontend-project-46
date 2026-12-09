export default function parse(data, format) {
  switch (format) {
    case 'json':
      return JSON.parse(data)
    default:
      throw new Error(`Неподдерживаемый формат ${format}`)
  }
}
