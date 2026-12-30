// 外部资料保留页码和出处。双击 HTML 打开本地资料时，仍沿用原来的相对路径。
(() => {
  if (location.protocol === 'file:') return;
  for (const a of document.querySelectorAll('a[href^="../"]')) {
    // 只处理本地资料目录。保留站内章节、锚点和跨站 URL。
    const href = a.getAttribute('href');
    if (!/^(?:\.\.\/)+(?:张宇系列_分章易识别版|真题复盘中心易识别版)\//.test(href)) continue;
    const ref = document.createElement('span');
    ref.className = a.className;
    ref.title = '本地资料索引，在线版只显示出处';
    ref.append(...a.childNodes);
    a.replaceWith(ref);
  }
})();
