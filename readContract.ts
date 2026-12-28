import { ExampleNFT } from './ExampleNFT.sol'

// Read the compiled ABI locally. Overloaded functions have distinct signatures.
export const readMethods = ExampleNFT.abi.flatMap((item) => {
  if (
    item.type !== 'function' ||
    (item.stateMutability !== 'view' && item.stateMutability !== 'pure')
  ) {
    return []
  }

  const types = item.inputs.map((input) => input.type)
  return [`${item.name}(${types.join(', ')})`]
})

if (import.meta.main) {
  console.log('ExampleNFT read-only methods')
  console.log(readMethods.join('\n'))
}
