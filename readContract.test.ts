import { expect, test } from 'bun:test'
import { readMethods } from './readContract'

test('lists local view and pure methods and excludes writes', () => {
  expect(readMethods).toContain('totalSupply()')
  expect(readMethods).toContain('tokenURI(uint256)')
  expect(readMethods).not.toContain('mint()')
  expect(readMethods).not.toContain('mint(uint256)')
  expect(readMethods).not.toContain('transferFrom(address, address, uint256)')
})
