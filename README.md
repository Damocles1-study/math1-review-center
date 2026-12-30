# 数学一复盘中心

[按章节精读](https://damocles1-study.github.io/math1-review-center/) · [动手试二重极限](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html#t1-fn) · [读重读报](https://damocles1-study.github.io/math1-review-center/重读报/) · [套卷练习](https://damocles1-study.github.io/math1-review-center/重读报/真题套卷.html)

这是我长期用来备考数学一的网页笔记和实验台。我借助 AI 把高数、线代和概率里容易看懂却做错的步骤，整理成能改参数、看图和回到真题的练习。

[![选函数 D，沿抛物线靠近原点，读数保持在 0.50000。再换一条直线，看看结果是否相同。](./docs-preview/screen.jpg)](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html#t1-fn)

*页面截图 · 选函数 D，沿抛物线靠近原点，读数保持在 0.50000。再换一条直线，看看结果是否相同。 点击图片进入页面。*

<details>
<summary>展开图解</summary>

[![从直线和抛物线靠近原点，得到不同极限](./docs-preview/guide.svg)](https://damocles1-study.github.io/math1-review-center/精读版/第13章_多元函数微分学.html#t1-fn)

</details>

**沿每条直线趋近原点，结果全是 0。能断定二重极限等于 0 吗？**

在第 13 章「特殊路径法实验台」选习题 13.1 的 D 项，先拖动直线斜率，再换成抛物线，把参数设为 1。右图会显示这条路径上的极限为 1/2。两条路径就足够推翻原来的猜想。试着在纸上代入这两条路径，把图里的现象写成证明。

## 备考中逐步调整的功能

这里起初只有公式排版样例和专题卡。加入交互实验后，还得处理数值计算容易混淆的情况。例如，一条路径上函数根本没有定义，不能把它计作发散。后来的一轮复习材料整理成 37 期「重读报」，把历年试题对应到具体期数。做完一套，可以沿着失分项回到原来的讲解，再用每期末尾的实战题检查是否掌握了同一个方法。

[专题卡样板](https://github.com/Damocles1-study/math1-review-center/commit/733c103d075dc0a5c60ee07055cfb5ed562eee9d) · [路径实验修正](https://github.com/Damocles1-study/math1-review-center/commit/d2c7258fea4a5c3bd232420f20aada6304e7cd7f) · [试题对应到期](https://github.com/Damocles1-study/math1-review-center/commit/6a360bdd955d6271536d4381eb052b5e2588bee2) · [套卷知识点](https://github.com/Damocles1-study/math1-review-center/commit/725d444526b0cce5af24019ffadaa91fae73af2f)

## 试一试，部分和几乎不变就能判收敛吗？

打开[第 16 章「分界线实验台」](https://damocles1-study.github.io/math1-review-center/精读版/第16章_无穷级数.html#tl-edge)，比较通项为 `1 / (n · g(n))` 的两条级数，都从 `n = 2` 开始求和。

1. 选择 `g = ln n`，把滑块从 3 拖到 6，观察求和上限从一千增至一百万时，部分和如何变化。
2. 换成 `g = (ln n)²`，重复操作，再用积分判别法核对两组结果。
3. 第一组发散，第二组收敛。有限项的计算能展示增长有多慢，要判断无穷多项的行为，还需说明判别法为什么适用。

再打开[中值定理与级数判别卡](https://damocles1-study.github.io/math1-review-center/卡库_中值定理与级数判别.html)，点「抽 5 张自测」，先说出适用条件，再对照结论。

## 本地打开

下载并解压整个仓库，用浏览器打开根目录的 `index.html`，保留讲义、脚本、图片及字体的目录结构。

部分精读页通过网络加载 KaTeX。若公式显示为带美元符号的源码，先检查资源是否加载成功。「备考手记」中的答题记录用于演示复习过程，个人成绩请以自己的作答和自评为准。

## 同一套备考工具

[408](https://damocles1-study.github.io/kaoyan-408/) · [英语一](https://damocles1-study.github.io/kaoyan-english/) · [政治](https://damocles1-study.github.io/kaoyan-politics/)
