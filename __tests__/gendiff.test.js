import path from 'node:path'
import fs from 'node:fs'
import { expect, test } from 'vitest'
import genDiff from '../src/index.js'

const getFixturePath = filename => path.join(import.meta.dirname, '..', '__fixtures__', filename)
const readFile = filename => fs.readFileSync(getFixturePath(filename), 'utf-8').replaceAll('\r\n', '\n')

const expected = readFile('expected.txt').trim()
const expectedPlain = readFile('expected_plain.txt').trim()

test.each(['json', 'yml'])('gendiff flat %s stylish', (ext) => {
  const filepath1 = getFixturePath(`file1.${ext}`)
  const filepath2 = getFixturePath(`file2.${ext}`)

  expect(genDiff(filepath1, filepath2)).toEqual(expected)
  expect(genDiff(filepath1, filepath2, 'stylish')).toEqual(expected)
  expect(genDiff(filepath1, filepath2, 'plain')).toEqual(expectedPlain)
  expect(() => JSON.parse(genDiff(filepath1, filepath2, 'json'))).not.toThrow()
})
