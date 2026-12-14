import fs from 'node:fs'
import path from 'node:path'
import _ from 'lodash'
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

  const keys = _.sortBy(_.union(Object.keys(data1), Object.keys(data2)))

  const lines = keys.flatMap((key) => {
    if (!Object.hasOwn(data2, key)) {
      return `  - ${key}: ${data1[key]}`
    }
    if (!Object.hasOwn(data1, key)) {
      return `  + ${key}: ${data2[key]}`
    }
    if (data1[key] !== data2[key]) {
      return [
        `  - ${key}: ${data1[key]}`,
        `  + ${key}: ${data2[key]}`,
      ]
    }
    return `    ${key}: ${data1[key]}`
  })

  return `{\n${lines.join('\n')}\n}`
}
