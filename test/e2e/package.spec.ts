import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

const read = (path: string) =>
  readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8')

test.describe('package.json', () => {
  test('declares every package imported by lib/index.js', () => {
    const pkg = JSON.parse(read('package.json'))
    const declared = Object.keys({
      ...pkg.dependencies,
      ...pkg.peerDependencies,
    })
    const imported = [...read('lib/index.js').matchAll(/from "([^."][^"]*)"/g)]
      .map(match => match[1])
      .filter((name, index, names) => names.indexOf(name) === index)

    expect(imported).toContain('vue')
    for (const name of imported) {
      expect(declared).toContain(name)
    }
  })
})
