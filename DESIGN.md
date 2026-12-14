# 徐程林的个人主页

## 视觉主题
以研究者的个人介绍开篇，照片和小幅游动的字符锦鲤给淡藤紫色的学术页面增添生活气息。参考 [王荣胜的主页](https://w-r-s.github.io/) 的悬浮导航、快速介绍、研究列表和风景页尾，以及 [旧版模板](https://github.com/w-r-s/academic-homepage-template) 的右侧照片布局。

## 色彩
整体色调采用柔和的莫奈紫，页尾用淡紫色的云雾衔接雪山全景，白色的中英文标题和半透明按钮叠在深色山脊上。日间以淡藤紫为底，搭配深靛色正文和紫罗兰色链接。夜间使用深靛紫背景、浅紫白正文和丁香紫链接。主题色由 src/index.css 定义。

## 字体
英文选用参考站的 Outfit，中文用苹方与系统无衬线字体。姓名 48px，章名 26px，正文字号 15 至 17px，中文行高 1.8。日期使用等宽数字。

## 控件
导航和筛选使用胶囊形选中态。照片下沿悬浮快捷栏，图标可用键盘访问。点击介绍按钮播放可暂停的图文简介。案例面板支持 Escape 和焦点恢复。

## 布局
正文最大宽度 860px，首屏左文右图，后续沿同一边线排列。依次为简介、动态、研究与项目、实习、教育、荣誉和联系。

## 层次
正文按细线和留白分组，仅悬浮导航、照片栏和对话框需要层次阴影。

## 内容原则
保留原作者信息、学术链接、成果口径与日期。用第一人称介绍研究与生活，动态简短分享近况。首屏用带图标的链接介绍日常使用的 AI 工具，删除线标注目前无法使用的 Claude。只在作品详情展开长列表和技术细节。中英内容共用顺序与交互。不加入样例身份、统计数字或无关外链。图形不遮挡正文。

## 响应式
窄屏先显示姓名和照片，导航紧凑排列。两侧留白不足时隐藏锦鲤，降低动态效果时暂停装饰动画。验证 320、375、768、1280 和 1440px。

## 维护示例
新增论文时补齐双语简介、作者、原图、期刊和链接。新增动态时以年月开头，相关工作用原有锚点。新增教育经历时使用完整校名、学位、时间与城市。

## 配图来源

MGAL 采用本地论文第 5 页图 2，PaperDraw 采用本地论文第 12 页图 9，均按图形区域从原始 PDF 渲染。生活照沿用原站的 profile-lifestyle.webp。

「认识我」和分享图使用内置 ImageGen 生成的点阵山峦，以 WebP 格式保存在 [public/violet-waves.webp](public/violet-waves.webp)。两侧的光线和粒子向中间逐渐淡去。

### 点阵插画生成提示词

> An original panoramic, edge-to-edge digital art landscape in soft Monet purples for the full-width footer of a personal AI researcher’s website. Ultra-wide 3:1 horizontal composition. A serene, airy computational dreamscape. Build a flowing 3D topographic landscape ENTIRELY out of a precise point cloud: thousands of tiny luminous lavender, pearl and icy periwinkle data particles arranged in gracefully curling rows and very fine continuous spline threads. They form a beautifully sculpted, billowing high ridge entering from the left edge, and a separate slightly higher curling ridge folding back into space on the far right. Asymmetric, stylish, strongly three-dimensional flowing abstract digital dunes with partly translucent layers and beautiful parallax-like depth. Have the most detailed sculptural wisps, filaments and softly glowing nodes on the mid-left and mid-right, framed by negative space. The central third is a very quiet, smooth, darker violet valley with a soft atmospheric gradient and only sparse particles. Soft color transitions inspired by Monet’s purple palette: powder lilac, light wisteria purple, pale lavender haze, cornflower periwinkle, iris violet and a subtle hint of blue. The upper 20% seamlessly dissolves into extremely pale misty lilac near-white. The lower area is rich, smooth muted twilight indigo-violet with soft purple depth, quite dark in the lower center so white contact text can be overlaid later. Elegant restrained luminous technology art, computational generative design, a sophisticated calm high-end 3D render, precise hair-thin linework and tiny lights in sharp focus in front, slightly out of focus in the distance. A few glimmering dust motes above the side ridges. No typography, no text, no letters, no logos, no watermarks, no frames. Absolutely no botanical elements, no flowers, no water lilies or leaves, no water or real mountains, no sun, no moon, no sunset or sunrise, no horizon line, no warm tones, no gold, no orange, no hot pink, no black background, no hard neon cyberpunk, no sci-fi HUD, no objects, no people, no oil paint textures.

## 雪山页脚

[雪山全景](public/violet-summit.webp) 由内置 ImageGen 参考用户提供的页脚截图生成，画面为虚构场景。中英文标题、联系按钮和日期均由网页排版。点击「下场雪吧」后，画布模拟远近不同的雪花。开启减少动态效果时显示静态雪景。

### 雪山生成提示词

> Produce only the clean background photograph for the panoramic footer of an academic homepage. The attached website screenshot is a reference for the proportions and overall composition only. Create a new, original, exceptionally realistic alpine panorama, aspect ratio 2.75:1. No lettering, interface, people, buttons, text, symbols, logos or frames anywhere. Show a majestic alpine glaciated massif above the clouds with a distinct beautifully sculpted central summit very slightly to the left of center, snow-blown spindrift coming off its left edge. Summit apex approximately 20 percent down from the top. Lower rocky buttresses are layered on both sides, a dark serrated foreground ridge rising on the left, snowfields descending towards a distant chain of rugged peaks on the right. Frame filled with mountain in lower two thirds, horizontal composition with depth. Full bleed. Documentary-quality high altitude landscape photography on a very clear yet misty day, natural light, fine sharp crags and windblown snow, smooth atmospheric perspective. A serene cool Monet violet color grade across the entire photograph: powder lilac mist, periwinkle atmospheric haze, pearly lavender-white snow catching the cold daylight on the summit, deep muted indigo-violet shadows and dark violet-blue slate lower slopes, no green, no orange, no gold, no warm sunset. Upper quarter shows a luminous misty cloud sky fading gently almost to white at top, a little deeper soft violet behind the summit. Middle center in even moderate shade, lower 45% deeply in shade, with natural shadow detail and enough dark quiet tones that white lettering can be placed over it separately later. A moving, understated yet awe-inspiring climb, like a National Geographic telephoto panorama. Not an illustration, no fantasy effects, no graphics, no data curves, no particles, no trees, no flowers, no lake, no sun or moon, no visible buildings. Deliver a clean full-width photograph alone, WITHOUT ANY TEXT.

## AILA 系统架构图

使用内置 ImageGen 根据项目说明绘制[中文架构图](src/assets/aila-architecture-zh.webp)，校正数据流和反馈路径后生成[英文版](src/assets/aila-architecture-en.webp)。两版均为 1568 × 1003 像素的 WebP 图片。页面按当前语言加载对应版本。

输入和任务编排位于上方。中间由左至右依次展示基线评测、提示词优化和候选评测。实线表示错例分析、候选生成和数据集验证的顺序，虚线表示未满足早停条件时的反馈路径。底部列出调度、检索、评测记录与版本回滚。图内样本和柱状图用于解释流程，实测指标由详情页独立展示。

[项目配图组件](src/components/ProjectImage.jsx) 在项目详情中提供大图浏览。窄屏默认放大，可滑动查看局部或切回全图。按 Escape 先关闭大图，再按一次关闭详情。
