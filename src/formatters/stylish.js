const spacesCount = 4
const getIndent = (depth, shift = 2) => ' '.repeat(depth * spacesCount - shift)
const getBracketIndent = depth => ' '.repeat((depth - 1) * spacesCount)

const stringify = (value, depth) => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return String(value)
  }

  const lines = Object.entries(value).map(([key, val]) => {
    const formattedVal = stringify(val, depth + 1)
    return `${getIndent(depth, 0)}${key}: ${formattedVal}`
  })

  return ['{', ...lines, `${getBracketIndent(depth)}}`].join('\n')
}

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const lines = nodes.flatMap((node) => {
      switch (node.type) {
        case 'nested':
          return `${getIndent(depth)}  ${node.key}: ${iter(node.children, depth + 1)}`
        case 'added':
          return `${getIndent(depth)}+ ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'deleted':
          return `${getIndent(depth)}- ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'unchanged':
          return `${getIndent(depth)}  ${node.key}: ${stringify(node.value, depth + 1)}`
        case 'changed':
          return [
            `${getIndent(depth)}- ${node.key}: ${stringify(node.oldValue, depth + 1)}`,
            `${getIndent(depth)}+ ${node.key}: ${stringify(node.newValue, depth + 1)}`,
          ]
        default:
          throw new Error(`Unknown node type: '${node.type}'!`)
      }
    })

    return ['{', ...lines, `${getBracketIndent(depth)}}`].join('\n')
  }

  return iter(tree, 1)
}

export default formatStylish
