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

## AILA 纸带插图

以原版 AILA 流程图为内容参考，使用 OpenAI ImageGen 生成[无字插图](src/assets/aila-workflow.webp)。放大镜标出错例，纸带分出多条候选路径，三块仪表并行评测，末端滚轮输出选中的版本。底部连线表示将评测结果反馈给下一轮。插图采用淡藤紫纸色与靛紫线条，只用一点珊瑚红标记错误。

[ProjectImage](src/components/ProjectImage.jsx) 负责排版中英文步骤和准确率。列表缩略图保留名称和数字，项目详情展示完整图注，快速介绍保留步骤并把准确率放入正文。

### AILA 生成提示词

Reimagine the supplied AILA infographic as a piece of original high-end scientific editorial illustration. The source is ONLY to understand what this algorithm does. DELIVER ONLY TEXT-FREE ARTWORK for the new figure, not a titled chart. All titles, Chinese labels, numbers, statistics, and captions will be typeset later in HTML outside your image. No words, no letters, no numbers anywhere, not even a logo. No cards or panels. Panoramic composition, width 2.75 times height. The horizontal image will appear on a lavender academic website.

Draw one charming and meticulously engineered small analog machine for refining prompts, seen in a very shallow isometric three-quarter view as if from an illustrated field guide to imaginary computing instruments. A long continuous lilac punched paper tape physically winds from left to right through FOUR equally spaced distinct operations. Arrange them on ONE level, as a single horizontal automation line. A crisp diagram immediately readable small. Give the four clusters breathing space but join them by the looping tape. At 13 percent width, a large tilted circular jeweler’s magnifying lens with an indigo rim and short handle examines a tiny coral cross on a punched paper tape unwinding from a spool. At 38 percent width, a neat branching paper guide and rollers split the tape into three flowing lavender paper ribbons. At 62 percent width, exactly three parallel tapes pass on three separate levels through a beautifully crafted open mechanical test rack with three simple analog meter dials, one per level. At 87 percent width the ribbons converge through a final pair of rollers: a SINGLE elegantly curled paper ticket emerges on the right with one bold dark violet checkmark on its front, symbol of the winning prompt. Subtle fine return cable along the base visually reconnects the end to the beginning. Tape marked only with sparse rows of punched holes, occasional short hatch marks, no writing. Preserve the silhouette of each of the four actions, all objects fully inside the image with 4% side margins, aligned on an invisible base. Nothing cut off.

A carefully art-directed vintage scientific engraving meets modern Japanese technical illustration. Precise, fine but confident midnight indigo ink outlines, delicate sparse crosshatching, subtle stippled shading, restrained two-color risograph on clean very pale lavender-white paper #f8f7fe. Distinct graphic blocks of rich iris violet #7059ac ink on rollers and frames, light periwinkle and soft Monet wisteria purple ink for tape and shadows, white paper highlights. Tiny muted coral only on the one error symbol. Elegant, clear, slightly whimsical, authentic physical joins and rollers, calm light negative space, richly considered details with strong legible silhouettes. Absolutely no header, border, footer, numbers, labels, text, UI, metric, rectangular enclosing panels, gradients, glossy 3D, neon, glassmorphism, robots, lightbulbs, sparkles, floating decoration, human hands, landscape, people or watermarks. Fill the horizontal composition with the machinery.
