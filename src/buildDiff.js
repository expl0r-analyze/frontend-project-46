const isPlainObject = value => typeof value === 'object' && value !== null && !Array.isArray(value)

const buildDiff = (data1, data2) => {
  const keys = Array.from(new Set([...Object.keys(data1), ...Object.keys(data2)])).sort()

  return keys.map((key) => {
    if (!Object.hasOwn(data1, key)) {
      return { key, type: 'added', value: data2[key] }
    }
    if (!Object.hasOwn(data2, key)) {
      return { key, type: 'deleted', value: data1[key] }
    }

    const val1 = data1[key]
    const val2 = data2[key]

    if (isPlainObject(val1) && isPlainObject(val2)) {
      return { key, type: 'nested', children: buildDiff(val1, val2) }
    }
    if (val1 !== val2) {
      return {
        key,
        type: 'changed',
        oldValue: val1,
        newValue: val2,
      }
    }

    return { key, type: 'unchanged', value: val1 }
  })
}

export default buildDiff
