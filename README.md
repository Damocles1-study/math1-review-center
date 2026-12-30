# 数学一复盘中心

**[立即在线体验 · 换一条路径](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html?example=parabola#t1-fn)** · [全部章节](https://damocles1-study.github.io/math1-review-center/) · [重读报](https://damocles1-study.github.io/math1-review-center/重读报/) · [套卷练习](https://damocles1-study.github.io/math1-review-center/重读报/真题套卷.html)

这是我备考时长期使用的数学笔记。遇到一句「显然」却写不出下一步，我会把它拆成一个可以改参数的实验，再回到纸上补全证明。页面和验证脚本借助 AI 开发。

[![选择抛物线后，左边画出靠近原点的路径，右边显示不同参数对应的极限](docs/screenshots/parabola.png)](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html?example=parabola#t1-fn)

同一个函数，沿 [直线](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html?example=line#t1-fn) 靠近原点得到 0，换成图中的抛物线却得到 1/2。只要这两条路径的结果不同，就能断定二重极限不存在。

## 采样表最后一格，能当作极限吗？

在 [变阶路径实验](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html?example=critical#t1-fn) 中，把滑块从 2.99 调到 3，再调到 3.10。七个有限样本看起来相差不远，极限却依次为 0、1 和正无穷。

[![变阶路径参数为 3.10，采样表的末项为 6.30957，解析结果为正无穷](docs/screenshots/critical.png)](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html?example=critical#t1-fn)

在图中的路径上令 `x = t > 0`，分母恰好等于 `t^m`，分子与 `t³` 等价。决定极限的是 `t^(3-m)`。表中 6.30957 是在 `t = 10⁻⁸` 处算出的函数值。

这也是实验台修过的一个错误。早期版本已将[整条路径无定义的情况](https://github.com/Damocles1-study/math1-review-center/commit/d2c7258fea4a5c3bd232420f20aada6304e7cd7f)单独处理，但仍有慢收敛或慢发散的路径会把最后一个样本当成极限。现在[解析判定](精读版/path-limits.js)负责图上的结论，采样表保留原始读数。它只覆盖页面给出的五个函数和三族路径。

## 再试三个实验

### 拖一根向量，找矩阵的特征方向

[![选择实对称矩阵并吸附到特征方向，左边比较向量，右边显示单位圆变形](docs/screenshots/symmetric.png)](https://damocles1-study.github.io/math1-review-center/精读版/线代_第05章_特征值与特征向量.html?example=symmetric#tool-geo)

图里的红色向量和蓝色向量同向，长度是它的 4 倍。取消「吸附到特征方向」，拖离绿色虚线，观察夹角和右侧椭圆。

### 把一块面积搬到标准正态分布上

[![正态分布标准化前后，两张图的阴影面积均约为 0.818595](docs/screenshots/normal.png)](https://damocles1-study.github.io/math1-review-center/精读版/概率_第02章_一维随机变量及其分布.html?example=normal#normal)

均值为 2、标准差为 1.5 时，区间 `[-1, 3.5]` 对应标准化后的 `[-2, 1]`。把右端点拖到 5，页面会提示怎样用对称性少查一次表。

### 求到一百万，部分和小的反而发散

[![级数实验台列出六种增长速度，选中对数项后显示积分判别的推导](docs/screenshots/series.png)](https://damocles1-study.github.io/math1-review-center/精读版/第16章_无穷级数.html?example=log#tl-edge)

从第 2 项加到第 1,000,000 项，`1/(n ln n)` 的部分和约为 3.4205，`1/n^1.01` 却达到 12.4816。前者发散，后者收敛。换成 `g = (ln n)²`，再看积分判别法给出的理由。

## 做错以后，怎样找到漏掉的那一步

最初的[专题卡](https://github.com/Damocles1-study/math1-review-center/commit/733c103d075dc0a5c60ee07055cfb5ed562eee9d)收了 22 张中值定理与级数判别卡。查结论很快，但读过完整解答后，很难再判断自己能否想出第一步。后来把部分大题的讲解拆成[先想、再写、最后校对](https://github.com/Damocles1-study/math1-review-center/commit/7a794ba47a2330ad4295a0248e1c7a1f12f99680)，读完思路就能合上页面试写。

复习到套卷阶段，问题又变成了「这一分该回哪儿补」。[重读报的 37 期内容和套卷建立了对应关系](https://github.com/Damocles1-study/math1-review-center/commit/6a360bdd955d6271536d4381eb052b5e2588bee2)。做完一套，沿失分项回到相关期数，翻到当期实战，再做一次同类练习。

## 本地查看与复算

在已有源码根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，浏览器打开 `http://127.0.0.1:8000/`。网页使用原生 JavaScript、Canvas 和 SVG。部分章节从 jsDelivr 加载 KaTeX，首次打开需联网。

- `node tests/path-limits.cjs` 检查路径极限和非法参数，无需安装依赖。
- 可选的浏览器回归需 Node.js、Chrome 和 Playwright。在独立工作副本中执行 `npm install --no-save --package-lock=false playwright`，保持本地服务运行，再执行 `node tests/experiments.cjs`。
- 另有两组 Python 复算。新建虚拟环境后运行 `python3 -m pip install -r requirements-checks.txt`，分别执行 `python3 重读报/_build/verify.py` 和 `python3 重读报/_build/verify_q.py`。它们检查部分例题和练习的计算结果，无法替代概念判断与证明的人工核对。

重读报的进度存在当前浏览器的 localStorage 中，切换设备或站点地址后不会自动同步。「备考手记」采用模拟学习记录。截图取自 Chrome 中实际操作的实验台。站内引用的教材与试题归原权利人所有，外部本地资料在线仅显示出处。
