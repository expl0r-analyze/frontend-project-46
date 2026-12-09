import fs from 'node:fs'
import path from 'node:path'
import parse from './parsers.js'

const getFullPath = filepath => path.resolve(process.cwd(), filepath)
const getDataFormat = filepath => path.extname(filepath).slice(1)

const getFileData = (filepath) => {
  const fullPath = getFullPath(filepath)
  const content = fs.readFileSync(fullPath, 'utf-8')
  const format = getDataFormat(filepath)

  return parse(content, format)
}

export default function genDiff(filepath1, filepath2) {
  const data1 = getFileData(filepath1)
  const data2 = getFileData(filepath2)

  console.log(data1, data2)
  return ''
}
