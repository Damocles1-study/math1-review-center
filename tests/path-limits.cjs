'use strict'
const assert = require('node:assert/strict')
const limit = require('../精读版/path-limits.js')

// 逐个代入路径化简所得。有限数值使用明确的解析期望，避免把近似样本当作答案。
const cases = [
  ['lin', -2, [-3/5, -2/5, 0, 0, 0]],
  ['lin',  0, [1, 0, 0, 0, 0]],
  ['lin',  1, [0, .5, 0, 0, 0]],
  ['par', -1, [1, 0, 0, -.5, NaN]],
  ['par',  0, [1, 0, 0, 0, 0]],
  ['par',  1, [1, 0, 0, .5, 0]],
  ['varo', 2.2,  [1, 0, 0, -.5, 0]],
  ['varo', 2.99, [1, 0, 0, -.5, 0]],
  ['varo', 3,    [1, 0, 0, -.5, 1]],
  ['varo', 3.01, [1, 0, 0, -.5, Infinity]],
  ['varo', 3.1,  [1, 0, 0, -.5, Infinity]],
  ['varo', 6,    [1, 0, 0, -.5, Infinity]],
]
for (const [path, k, values] of cases) {
  values.forEach((v, i) => {
    const kind = Number.isNaN(v) ? 'undef' : v === Infinity ? 'div' : 'conv'
    assert.deepEqual(limit('ABCDE'[i], path, k), {kind, v}, ['ABCDE'[i], path, k].join(' '))
  })
}
for (const args of [['E','varo',2],['X','par',2],['A','x',1],['E','lin',NaN]]) {
  assert.throws(() => limit(...args), RangeError)
}
console.log('路径极限通过', cases.length * 5, '组，非法参数通过 4 组')
