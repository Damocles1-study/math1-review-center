/* 仅适用于第 13 章的五个函数。先代入路径，再取 t → 0+。
   图下七个采样值用于观察，不能用最后一次采样代替极限。 */
function pathLimit(fn, path, k) {
  const finite = value => ({ kind: 'conv', v: value });
  if (!['A','B','C','D','E'].includes(fn) || !Number.isFinite(k)) {
    throw new RangeError('函数或参数不在实验范围内');
  }
  if (path === 'lin') {
    if (fn === 'A') return finite((1-k*k)/(1+k*k));
    if (fn === 'B') return finite(k/(1+k*k));
    return finite(0);
  }
  if (path === 'par') {
    if (fn === 'A') return finite(1);
    if (fn === 'D') return finite(k/(1+k*k));
    if (fn === 'E' && k === -1) return {kind:'undef', v:NaN};
    return finite(0);
  }
  if (path !== 'varo' || k <= 2) throw new RangeError('变阶路径要求 m > 2');
  // y = t²(-1 + t^(m-2))；D 的极限等同于抛物线 k=-1。
  if (fn === 'A') return finite(1);
  if (fn === 'D') return finite(-.5);
  if (fn !== 'E') return finite(0);
  // E = t^(3-m) · [1 + t³(-1+t^(m-2))³]，方括号趋于 1。
  if (k > 3) return {kind:'div', v:Infinity};
  return finite(k === 3 ? 1 : 0);
}
if (typeof module !== 'undefined') module.exports = pathLimit;
