#!/usr/bin/env node

import { parseArgs } from 'node:util'

const options = {
    help: {
        type: 'boolean',
        short: 'h',
    },
    version: {
        type: 'boolean',
        short: 'V',
    },
}

const { values } = parseArgs({ options, strict: false })

const helpInfo = `Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command`

if (values.help) {
    console.log(helpInfo)
}

if (values.version) {
    console.log('1.0.0')
}