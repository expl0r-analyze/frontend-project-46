import fs from 'node:fs'
import path from 'node:path'
import parse from './parsers.js'
import buildDiff from './buildDiff.js'
import format from './formatters/index.js'

const getFullPath = filepath => path.resolve(process.cwd(), filepath)
const getData = filepath => fs.readFileSync(getFullPath(filepath), 'utf-8')
const getFormat = filepath => path.extname(filepath).slice(1)

export default function genDiff(filepath1, filepath2, formatName = 'stylish') {
  const data1 = parse(getData(filepath1), getFormat(filepath1))
  const data2 = parse(getData(filepath2), getFormat(filepath2))
  const diffTree = buildDiff(data1, data2)

  return format(diffTree, formatName)
}
