# 徐程林的个人主页

## 视觉主题
以研究者的个人介绍开篇，照片和小幅游动的字符锦鲤给暖白的学术页面增添生活气息。参考 [王荣胜的主页](https://w-r-s.github.io/) 的悬浮导航、快速介绍、研究列表和风景页尾，以及 [旧版模板](https://github.com/w-r-s/academic-homepage-template) 的琥珀色和右侧照片。

## 色彩
日间用暖白画布、炭黑文字、棕色链接与琥珀色标记。夜间换成暖黑画布、米白正文和金色链接。颜色由 src/index.css 定义。

## 字体
英文选用参考站的 Outfit，中文用苹方与系统无衬线字体。姓名 48px，章名 26px，正文字号 15 至 17px，中文行高 1.8。日期使用等宽数字。

## 控件
导航和筛选使用胶囊形选中态。照片下沿悬浮快捷栏，图标可用键盘访问。点击介绍按钮播放可暂停的图文简介。案例面板支持 Escape 和焦点恢复。

## 布局
正文最大宽度 860px，首屏左文右图，后续沿同一边线排列。依次为简介、动态、研究与项目、实习、教育、荣誉和联系。

## 层次
正文按细线和留白分组，仅悬浮导航、照片栏和对话框需要层次阴影。

## 内容原则
保留原作者信息、学术链接、成果口径与日期。只在作品详情展开长列表和技术细节。中英内容共用顺序与交互。不加入样例身份、统计数字或无关外链。图形不遮挡正文。

## 响应式
窄屏先显示姓名和照片，导航紧凑排列。两侧留白不足时隐藏锦鲤，降低动态效果时暂停装饰动画。验证 320、375、768、1280 和 1440px。

## 维护示例
新增论文时补齐双语简介、作者、原图、期刊和链接。新增动态时以年月开头，相关工作用原有锚点。新增教育经历时使用完整校名、学位、时间与城市。

## 配图来源

MGAL 采用本地论文第 5 页图 2，PaperDraw 采用本地论文第 12 页图 9，均按图形区域从原始 PDF 渲染。生活照沿用原站的 profile-lifestyle.webp。

页尾和分享图采用内置 ImageGen 生成的深圳湾示意插画，以 WebP 格式保存在 [public/shenzhen-bay.webp](public/shenzhen-bay.webp)。这是美术创作，建筑位置仅作构图参考。生成提示词如下。

> Original panoramic web footer artwork, 3:1 very wide landscape format. A quiet, cinematic editorial illustration of Shenzhen Bay in China at dusk seen from a high wooded park, looking across layered forested headlands and the bay towards a distant skyline including the slender tapered Ping An Finance Centre on the right third and one or two recognizable Shenzhen silhouettes. A glowing, perfectly round pale amber sun in the left third just above hazy hills, golden reflections on the water, tiny silhouettes of a few birds in the sky, calm layered atmospheric perspective. Restrained Japanese screen print meets contemporary Chinese ink landscape with fine paper grain and carefully observed architectural details, limited palette of ivory, amber, smoky taupe and very deep warm charcoal. Full bleed edge to edge. Composition built for type overlay: upper 25% is empty luminous warm near-white ivory sky fading smoothly into a soft apricot horizon. Dark foreground silhouettes of wooded hills covering the bottom 40%, darkest at the bottom, flowing from left to right, with rich details at edges but the bottom center must be a quiet very dark uninterrupted area, no bright reflections there. Sophisticated and spacious. No letters, no typography, no interface, no logo, no border, no watermark.
