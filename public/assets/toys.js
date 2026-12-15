// The collection: one entry per prompt, one run per model that has answered it.
//
// Adding a run:  public/works/<prompt-id>/<model-id>.html
//                public/covers/<prompt-id>/<model-id>.webp   (1200px wide, 16:10)
//                then add it under that prompt's `runs` below.
// Adding a prompt: prompts/zh/<prompt-id>.md + prompts/en/<prompt-id>.md, then a new entry.
// Adding a model:  add it to MODELS; every prompt without a run shows an empty frame for it.

// color: the model's identifying colour in legends, tabs and filters.
window.MODELS = [
  { id: 'opus-5.5-max', name: 'Claude Opus 5.5 Max', short: 'Opus 5.5', vendor: 'Anthropic', color: '#c8553d' },
  { id: 'gemini-4-carbon-high', name: 'Gemini 4 Carbon High', short: 'Carbon 4', vendor: 'Google', color: '#3d8b5a' },
  { id: 'gpt-6.3-astra-persistent', name: 'GPT 6.3 Astra Persistent', short: 'Astra 6.3 Persistent', vendor: '', color: '#532d8d', accentText: true },
  { id: 'gpt-6.3-astra-ultra', name: 'GPT 6.3 Astra Ultra', short: 'Astra 6.3', vendor: '', color: '#b8741a' },
  { id: 'gpt-6.2-astra-max', name: 'GPT 6.2 Astra Max', short: 'Astra 6.2', vendor: '', color: '#2f6fb3' },
];

// The page and scripts/prepare-gallery.mjs share these sizes so the preloads
// and the rendered cards select the same cover. Keep gaps in sync with index.html.
window.GALLERY_GRID = (() => {
  const isRail = window.MODELS.length > 4;
  const columns = Math.min(window.MODELS.length, 4);
  const compactColumns = Math.min(columns, 2);
  const gaps = (columns - 1) * 20;
  const compactGaps = (compactColumns - 1) * 20;
  const mobileGaps = (compactColumns - 1) * 12;
  const wide = isRail
    ? 'clamp(285px, calc((92vw - 80px) / 4.2), 332px)'
    : `min(calc(${92 / columns}vw - ${gaps / columns}px), ${(1440 - gaps) / columns}px)`;
  const tablet = isRail
    ? '(max-width: 1100px) calc((92vw - 40px) / 2.25)'
    : `(max-width: 1100px) calc(${92 / compactColumns}vw - ${compactGaps / compactColumns}px)`;
  const mobile = isRail
    ? 'calc((100vw - 44px) / 1.28)'
    : `calc(${100 / compactColumns}vw - ${(32 + mobileGaps) / compactColumns}px)`;
  const loupeWide = 'min(calc(30.67vw - 13.33px), 467px)';
  const loupeTablet = '(max-width: 1100px) calc(46vw - 10px)';
  return {
    isRail, columns, compactColumns,
    sizes: `(max-width: 760px) ${mobile}, ${tablet}, ${wide}`,
    comparisonSizes: `(max-width: 760px) calc(100vw - 32px), ${loupeTablet}, ${loupeWide}`,
  };
})();

window.PROMPTS = [
  {
    id: 'win95-os',
    brief: { zh: 'Windows 95 复古桌面系统', en: 'Windows 95 retro OS' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '微风 95', en: 'Breeze 95' },
        medium: { zh: 'HTML、CSS、Canvas 2D 与合成音效', en: 'HTML, CSS, Canvas 2D, synthesized sound' },
        blurb: {
          zh: '带海岸日夜壁纸的复古桌面系统，内置虚拟磁盘、终端、画板、音乐播放、计算器、扫雷、贪吃蛇与系统自检。',
          en: 'A retro desktop with coastal day-to-night wallpaper, persistent virtual drive, Terminal, Paint, Music, Calculator, Minesweeper, Snake, and System Check.',
        },
      },
      'opus-5.5-max': {
        title: { zh: 'Halcyon 95', en: 'Halcyon 95' },
        medium: { zh: 'HTML、CSS、Canvas 2D 与合成音效', en: 'HTML, CSS, Canvas 2D, synthesized sound' },
        blurb: {
          zh: '从 BIOS 自检到经典蓝绿桌面，内置文件管理器、终端、像素画板、扫雷、贪吃蛇、磁盘扫描与任务管理器。',
          en: 'From BIOS POST to a classic teal desktop, with File Explorer, Terminal, Pixel Paint, Mines, Snake, ScanDisk, and Task Manager.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: 'RetroDesk 95', en: 'RetroDesk 95' },
        medium: { zh: 'HTML、CSS、Canvas 2D 与合成音效', en: 'HTML, CSS, Canvas 2D, synthesized sound' },
        blurb: {
          zh: '单文件复古像素桌面，配备虚拟磁盘、多级开始菜单、系统监视器、记事本、像素画板、扫雷与贪吃蛇。',
          en: 'A single-file pixel desktop featuring a persistent virtual drive, cascading Start Menu, System Monitor, Notepad, Pixel Paint, Minesweeper, and Snake.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: 'Retro 95', en: 'Retro 95' },
        medium: { zh: 'HTML、CSS、Canvas 2D 与合成音效', en: 'HTML, CSS, Canvas 2D, synthesized sound' },
        blurb: {
          zh: '在像素画板里给落日添几颗星，存进虚拟磁盘，再到终端里找出刚改过的文件。',
          en: 'Paint a few stars over the sunset in Pixel Paint, save it to the virtual disk, then find your file in the terminal.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: 'Gemini 95', en: 'Gemini 95' },
        medium: { zh: 'HTML、CSS、Canvas 2D 与合成音效', en: 'HTML, CSS, Canvas 2D, synthesized sound' },
        blurb: {
          zh: '怀旧 BIOS 启动进入 Windows 95 桌面，共享虚拟文件系统，畅玩 MS-DOS 终端、像素画板、扫雷与贪吃蛇 95。',
          en: 'Boots from a retro BIOS into a Windows 95 desktop with a shared virtual filesystem, MS-DOS Prompt, Pixel Paint, Minesweeper, and Snake 95.',
        },
      },
    },
  },
  {
    id: 'tangram-menagerie',
    brief: { zh: '七巧板拼图', en: 'Tangram puzzle' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '七巧动物园', en: 'Tangram Menagerie' },
        medium: { zh: 'SVG 与合成音效', en: 'SVG, synthesized sound' },
        blurb: {
          zh: '纸纹拼片伴随木块敲击声落到拼图垫上，带磁吸对齐、剪影提示与印章回放册，逐一解开八幅动物与物件。',
          en: 'Paper-grained tans land with wooden knocks, magnetic snapping, stroke hints, and a stamp album that replays all eight solved figures.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '七巧动物园', en: 'Tangram Menagerie' },
        medium: { zh: 'SVG 与合成音效', en: 'SVG, synthesized sound' },
        blurb: {
          zh: '七块带纸纹的彩色拼片从正方形弹开，在暖白拼图垫上拼出八只动物，解开后看它们活过来。',
          en: 'Seven paper-grained tans burst from a square onto a warm mat. Solve eight silhouettes and watch each animal come alive.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '七巧动物园', en: 'Tangram Menagerie' },
        medium: { zh: 'SVG 与合成音效', en: 'SVG, synthesized sound' },
        blurb: {
          zh: '绘本风拼图垫配底部印章册，拖动、旋转、翻面拼满八幅剪影，收集每一关的动物印章。',
          en: 'A picture-book puzzle mat with a stamp booklet below. Drag, rotate, and flip the seven tans to solve all eight silhouettes.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '七巧动物园', en: 'Tangram Menagerie' },
        medium: { zh: 'SVG 与合成音效', en: 'SVG, synthesized sound' },
        blurb: {
          zh: '从天鹅到飞鸟，八幅剪影里还藏着舞者、帆船和小屋。每拼好一幅，就能在下方集到一枚印章。',
          en: 'Fit seven pieces into eight silhouettes, from a swan to a dancer and a sailboat. Each puzzle earns a stamp.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '七巧动物园', en: 'Tangram Menagerie' },
        medium: { zh: 'SVG 与合成音效', en: 'SVG, synthesized sound' },
        blurb: {
          zh: '在清爽的拼图垫上拖动七块拼片，支持旋转把手、双指扭转与键盘操控，通关后触发动物动画。',
          en: 'Arrange seven textured SVG tans on a clean mat with rotation handles, touch gestures, and keyboard controls, then watch each solved figure animate.',
        },
      },
    },
  },
  {
    id: 'sky-brick-isles',
    brief: { zh: '积木风空中世界', en: 'Brick-built sky world' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '晴空小环线', en: 'Skyline Loop' },
        medium: { zh: 'Three.js（WebGL2）与合成环境声', en: 'Three.js (WebGL2), synthesized ambience' },
        blurb: {
          zh: '积木小火车穿过云层，在风车农场、钟楼车站与雪山之间巡游；可切换自动运镜、全景与跟车视角，打开环境声听铁轨与风声。',
          en: 'A brick train threads the clouds past a windmill farm, clock-tower station, and snowy peaks, with auto-camera, overview, follow view, and synthesized sound.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '云端积木群岛', en: 'Sky Brick Isles' },
        medium: { zh: 'WebGL2', en: 'WebGL2' },
        blurb: {
          zh: '一列小火车穿过云层，在四座积木浮岛之间往返。岛上的居民各有各的一天。',
          en: 'A little train threads the clouds between four floating brick islands, each with its own small stories.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '云海邮班', en: 'Cloudpost Railway' },
        medium: { zh: 'Three.js（WebGL）', en: 'Three.js (WebGL)' },
        blurb: {
          zh: '一列蒸汽小火车在风车岛、邮政总站和灯塔湾三座积木浮岛之间往返，热气球在云间飘过。',
          en: 'A little steam train runs between three brick islands, the windmill, the post office and the lighthouse, while a balloon drifts through the clouds.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '云上邮车', en: 'Sky Mail Express' },
        medium: { zh: 'Three.js（WebGL2）', en: 'Three.js (WebGL2)' },
        blurb: {
          zh: '小火车驶出钟楼车站，沿着云间铁桥开往风车和灯塔。拖动环看三座积木岛，双击回到跟拍镜头。',
          en: 'Follow a mail train from the clock tower across cloud bridges to a windmill and a lighthouse. Drag to orbit the islands and double-click to rejoin the ride.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '穿云号', en: 'Cloudpiercer Railway' },
        medium: { zh: 'Three.js（WebGL）', en: 'Three.js (WebGL)' },
        blurb: {
          zh: '跟着蒸汽小火车穿过四座积木浮岛，也可以坐进驾驶舱看云海。',
          en: 'Follow a steam train between four floating brick islands, or watch the clouds from the driver’s cab.',
        },
      },
    },
  },
  {
    id: 'lighthouse-painting',
    brief: { zh: '风暴中的灯塔油画', en: 'Lighthouse oil painting' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '风暴引航灯', en: 'Storm Beacon' },
        medium: { zh: 'Canvas 2D', en: 'Canvas 2D' },
        blurb: {
          zh: '二十五秒逐层画完黄昏风暴中的石砌灯塔与逆浪帆船，支持多档倍速、逐笔步进，成画后可原地放大细看厚涂笔触。',
          en: 'Paints a dusk storm lighthouse and lone sail in twenty-five seconds with speed controls, single-stroke stepping, and click-to-zoom brushwork inspection.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '风暴中的灯塔', en: 'Lighthouse in a Storm' },
        medium: { zh: 'WebGL2 着色器', en: 'WebGL2 shaders' },
        blurb: {
          zh: '二十五秒里，从打底、起稿到厚涂高光和落款，一笔一笔画完一幅油画。',
          en: 'Twenty-five seconds from primed canvas to signature, painted one stroke at a time.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '岬角余光', en: 'Cape Afterglow' },
        medium: { zh: 'Canvas 2D', en: 'Canvas 2D' },
        blurb: {
          zh: '二十五秒里，一幅风暴中的灯塔油画从底稿一路画到完成，灯塔的光束扫过翻涌的海面。',
          en: 'In twenty-five seconds a storm-lit lighthouse is painted from underdrawing to finish, its beam sweeping across the heaving sea.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '风暴中的灯塔', en: 'Lighthouse in a Storm' },
        medium: { zh: 'Canvas 2D', en: 'Canvas 2D' },
        blurb: {
          zh: '从炭笔起稿到最后一束灯光，二十五秒画出暗礁、碎浪与逆风的帆船。暂停后可逐笔细看。',
          en: 'In twenty-five seconds, charcoal lines give way to breaking waves, a lone sail and a beam of light. Pause to step through each brushstroke.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '暮色狂澜 · 孤塔破雾', en: 'Twilight Storm · A Beacon in the Mist' },
        medium: { zh: 'WebGL2 着色器', en: 'WebGL2 shaders' },
        blurb: {
          zh: '拖动时间轴，看灯塔从炭笔起稿到厚涂成画。打开微距可以细看油彩的笔触。',
          en: 'Scrub from charcoal sketch to finished oil painting, then use the loupe to see the brushwork up close.',
        },
      },
    },
  },
  {
    id: 'plotter-2',
    brief: { zh: '笔式绘图仪', en: 'Pen plotter' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '2号绘图仪', en: 'Plotter No. 2' },
        medium: { zh: 'Canvas 2D、SVG 与合成音效', en: 'Canvas 2D, SVG, synthesized sound' },
        blurb: {
          zh: '蓝色圆珠笔伴随双轴步进电机声逐层排线，可调速、点纸面补画飞鸟，成图后还能逐层前后回看每一道笔迹。',
          en: 'A blue ballpoint shades layered mountain ridges with twin-axis stepper sounds; dial the speed, tap to add birds, and inspect completed sheets layer by layer.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '2号绘图仪', en: 'Plotter No. 2' },
        medium: { zh: 'Canvas 2D 与合成音效', en: 'Canvas 2D, synthesized sound' },
        blurb: {
          zh: '绘图仪握着蓝色圆珠笔，在白纸上画一幅虚构的山水。每换一张纸，就是一幅新构图。',
          en: 'A pen plotter draws an imaginary landscape in blue ballpoint. Every new sheet is a new composition.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '2号绘图仪', en: 'Plotter No. 2' },
        medium: { zh: 'Canvas 2D 与合成音效', en: 'Canvas 2D, synthesized sound' },
        blurb: {
          zh: '绘图仪用蓝色圆珠笔在白纸上画出一幅山水，右侧清单逐层记录笔数与里程。',
          en: 'A pen plotter draws a mountain landscape in blue ballpoint while a ledger on the right tallies strokes and distance, layer by layer.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '2号绘图仪', en: 'Plotter No. 2' },
        medium: { zh: 'Canvas 2D、SVG 与合成音效', en: 'Canvas 2D, SVG, synthesized sound' },
        blurb: {
          zh: '转动旋钮，听步进电机换挡，蓝色圆珠笔沿着山脊排线。点一下纸面，笔头会折回来补一只飞鸟。',
          en: 'Turn the speed dial and listen to the motors as a blue ballpoint shades the ridges. Tap the paper and the pen doubles back to add a bird.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '2号绘图仪', en: 'Plotter No. 2' },
        medium: { zh: 'Canvas 2D 与合成音效', en: 'Canvas 2D, synthesized sound' },
        blurb: {
          zh: '蓝色圆珠笔逐层画出山水。点纸面加飞鸟，换一张纸就有新构图。',
          en: 'A blue ballpoint draws a landscape in layers. Tap the paper to add a bird, or load a fresh sheet for a new composition.',
        },
      },
    },
  },
  {
    id: 'softwell-player',
    brief: { zh: '新拟态音乐播放器', en: 'Neumorphic music player' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '索芙维尔播放器', en: 'Softwell Player' },
        medium: { zh: 'CSS、SVG 与 Canvas 2D', en: 'CSS, SVG, Canvas 2D' },
        blurb: {
          zh: '五首插画曲目配新拟态无声唱机，支持随机、循环与频谱强度调节，频谱随每首歌的鼓点包络实时律动。',
          en: 'A silent neumorphic turntable with five illustrated tracks, shuffle, repeat, and an intensity slider driving a beat-synthesized visualizer.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '索芙维尔播放器', en: 'Softwell Player' },
        medium: { zh: 'CSS 与 Canvas 2D', en: 'CSS, Canvas 2D' },
        blurb: {
          zh: '整页没有一秒音频，频谱却跟着曲目的节拍起伏。',
          en: 'There is no audio at all, yet the visualizer keeps time with each track.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '索芙维尔播放器', en: 'Softwell Player' },
        medium: { zh: 'CSS、SVG 与 Canvas 2D', en: 'CSS, SVG, Canvas 2D' },
        blurb: {
          zh: '一台新拟态唱机和一份五首曲目的播放队列，没有声音，频谱却随节拍起伏。',
          en: 'A neumorphic turntable with a five-track queue. There is no sound, yet the spectrum moves with the beat.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '索芙维尔播放器', en: 'Softwell Player' },
        medium: { zh: 'CSS、SVG 与 Canvas 2D', en: 'CSS, SVG, Canvas 2D' },
        blurb: {
          zh: '五张插画封面对应五种节拍。切换曲目，唱片标签和频谱跟着变色，整台唱机始终无声。',
          en: 'Five illustrated covers, five rhythms. Pick a track to change the record label and the pulse of the visualizer on this silent turntable.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '索芙维尔播放器', en: 'Softwell Player' },
        medium: { zh: 'CSS、SVG 与 Canvas 2D', en: 'CSS, SVG, Canvas 2D' },
        blurb: {
          zh: '五首曲目配一台新拟态唱机。播放时唱片转动，模拟频谱随节拍起伏。',
          en: 'A neumorphic turntable with five tracks. The record spins and the simulated spectrum moves to the beat.',
        },
      },
    },
  },
  {
    id: 'solarpunk-city',
    brief: { zh: '太阳朋克城市', en: 'Solarpunk city' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '晴汐港', en: 'Sunwake Bay' },
        medium: { zh: 'Canvas 2D 像素画', en: 'Canvas 2D pixel art' },
        blurb: {
          zh: '环形太阳能帆在大树后缓缓转动，列车穿过花园与瀑布；拖动环看海湾，点天空换时段，点水面惊起飞鱼，点猫看它回头。',
          en: 'Ring solar sails turn behind a giant tree as trains cross garden waterfalls; drag to pan, tap the sky to shift light, tap the sea for flying fish, or tap the cat.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '绿湾城', en: 'Verdant Bay' },
        medium: { zh: 'Canvas 2D 像素画', en: 'Canvas 2D pixel art' },
        blurb: {
          zh: '藤蔓爬满高楼，轻轨与渡船载着人们穿过一天的光线。画面全部由代码逐像素画出。',
          en: 'Vines climb the towers while trams and ferries carry people through the day. Every pixel is drawn in code.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '潮汐温室', en: 'Tide Greenhouse' },
        medium: { zh: '预绘像素图层与 WebGL', en: 'Pre-painted pixel layers, WebGL' },
        blurb: {
          zh: '一座随潮汐与天光呼吸的海港。黎明、午后和夜晚是三幅预先画好的图层，船、飞艇和行人在其间来往。',
          en: 'A harbour that breathes with the tide. Dawn, afternoon and night are three pre-painted layers, with boats, an airship and people moving across them.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '风栖湾', en: 'Helio Bay' },
        medium: { zh: 'Canvas 2D 像素画', en: 'Canvas 2D pixel art' },
        blurb: {
          zh: '树荫下，一位旅人和猫望向海湾。列车穿过花园城市的拱桥，飞艇从高处缓缓飞过。',
          en: 'A traveler and a cat watch the bay from the shade. A train crosses the arches of a garden city as an airship drifts overhead.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '翠曦港城', en: 'Heliosia' },
        medium: { zh: 'Canvas 2D 像素画', en: 'Canvas 2D pixel art' },
        blurb: {
          zh: '看悬空轻轨和光帆船穿过像素港城，也可以切换昼夜和天气。',
          en: 'Watch elevated trains and sails cross a pixel-art harbour, and change the time of day or weather.',
        },
      },
    },
  },
  {
    id: 'spirograph-studio',
    brief: { zh: '齿轮万花尺', en: 'Geared spirograph' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '万花尺工作室', en: 'Spirograph Studio' },
        medium: { zh: 'Canvas 2D 与 SVG', en: 'Canvas 2D, SVG' },
        blurb: {
          zh: '在 Orbis 第 7 号绘图盘上以正片叠底墨色叠画朱红与普鲁士蓝花纹，拖动齿数与笔孔旋钮，实时看到旋转齿轮与成稿。',
          en: 'Layers multiply-blended vermilion and Prussian blue rosettes on Orbis Plate No. 7 with tactile tooth and pen-hole dials.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '万花尺工作室', en: 'Spirograph Studio' },
        medium: { zh: 'SVG 与 Canvas 2D', en: 'SVG, Canvas 2D' },
        blurb: {
          zh: '小齿轮沿着大齿圈滚动，笔尖画出花纹。拖滑杆调齿数和笔孔，换一种墨色叠着画。',
          en: 'A small gear rolls inside a ring and the pen draws a rosette. Drag the sliders, then layer another ink.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '万花尺工作室', en: 'Spirograph Studio' },
        medium: { zh: 'Canvas 2D', en: 'Canvas 2D' },
        blurb: {
          zh: 'Orbis 第 7 号绘图盘：带刻度的齿圈、可直接输入的参数卡，一层层叠出多色花纹。',
          en: 'Orbis Drawing Plate No. 7: a graduated ring, a parameter card you can type into, and rosettes layered in several inks.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '万花尺工作室', en: 'Spirograph Studio' },
        medium: { zh: 'Canvas 2D 与 SVG', en: 'Canvas 2D, SVG' },
        blurb: {
          zh: '朱红与普鲁士蓝的花纹在 Orbis 第 7 号绘图盘上交叠。调节齿数和笔孔，叠画新图层，再隐藏齿轮看成稿。',
          en: 'Vermilion and Prussian blue overlap on Orbis Drawing Plate No. 7. Change the teeth and pen position, add a layer, then hide the gears to see the print.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '万花尺工作室', en: 'Spirograph Studio' },
        medium: { zh: 'Canvas 2D', en: 'Canvas 2D' },
        blurb: {
          zh: '调节第 7 号绘图盘的齿数和笔孔，用不同颜色的墨水叠画花纹。',
          en: 'Adjust the gear teeth and pen hole on Drawing Plate No. 7, then layer rosettes in different inks.',
        },
      },
    },
  },
  {
    id: 'koi-pond',
    brief: { zh: '锦鲤池', en: 'Koi pond' },
    runs: {
      'gpt-6.3-astra-persistent': {
        title: { zh: '锦鲤池', en: 'Koi Pond' },
        medium: { zh: 'Three.js（WebGL2）与合成水声', en: 'Three.js (WebGL2), synthesized water sounds' },
        blurb: {
          zh: '三维池塘配实时水底折射、水面倒影与动态涟漪；轻点水面即可撒下鱼食，打开环境声听瀑布与水花声。',
          en: 'A 3D koi pond with underwater refraction, reflections, and live ripples; tap the water to scatter feed and turn on ambient waterfall audio.',
        },
      },
      'opus-5.5-max': {
        title: { zh: '锦鲤池', en: 'Koi Pond' },
        medium: { zh: 'Three.js', en: 'Three.js' },
        blurb: {
          zh: '瀑布、睡莲和十几尾花色各异的锦鲤。按下投喂，看它们转身游去抢食。',
          en: 'A waterfall, lily pads and a dozen koi. Press Feed and watch them turn and race for it.',
        },
      },
      'gpt-6.2-astra-max': {
        title: { zh: '听泉池', en: 'Listening Spring Pond' },
        medium: { zh: 'Three.js', en: 'Three.js' },
        blurb: {
          zh: '苔石、枫叶和瀑布围着一池清水，锦鲤在睡莲间游动。点「投喂锦鲤」，看它们聚拢过来。',
          en: 'Mossy rocks, maples and a waterfall frame a clear pond where koi drift among lilies. Press Feed and they gather round.',
        },
      },
      'gpt-6.3-astra-ultra': {
        title: { zh: '锦鲤池 · 听泉', en: 'Koi Pond · Listening to the Spring' },
        medium: { zh: 'Three.js（WebGL2）与合成水声', en: 'Three.js (WebGL2), synthesized water sounds' },
        blurb: {
          zh: '沿着睡莲和苔石环看池塘，打开水声听瀑布落下。撒一把鱼食，看锦鲤游到水面。',
          en: 'Orbit a pond edged with lilies and mossy stones. Turn on the waterfall sounds and scatter food to bring the koi to the surface.',
        },
      },
      'gemini-4-carbon-high': {
        title: { zh: '翠微锦池', en: 'Jade Garden Pond' },
        medium: { zh: 'Three.js', en: 'Three.js' },
        blurb: {
          zh: '十六尾锦鲤在叠石瀑布旁巡游。切换视角俯瞰池塘，或投喂看它们聚拢。',
          en: 'Sixteen koi cruise past a rock waterfall. Switch to an overhead view or feed them and watch them gather.',
        },
      },
    },
  },
];
