const groups = [
  [
    "exhibition",
    "展示与交互",
    "Exhibition & interaction"
  ],
  [
    "app",
    "App 设计",
    "App design"
  ],
  [
    "web",
    "网页设计",
    "Web design"
  ],
  [
    "spatial",
    "VR 设计",
    "Spatial computing"
  ],
  [
    "installation",
    "交互装置设计",
    "Interactive installation"
  ],
  [
    "integrated",
    "综合设计",
    "Integrated design"
  ]
];
const works = [
  {
    "id": "coordinates",
    "group": "exhibition",
    "title": "工业设计坐标",
    "en": "Industrial Coordinates",
    "cover": "pages/coordinates-376c4f75/01.webp",
    "brief": "从一件日用品到一套工业系统，循着尺度变化看设计。",
    "facts": [
      [
        "设计方向",
        "展览叙事、空间与数字导览"
      ],
      [
        "组织线索",
        "六个工业设计坐标"
      ]
    ],
    "text": "展品的大小很直观，背后的设计系统却不容易看见。《工业设计坐标》用尺度组织参观顺序，把生活美学、交通智行、循环经济、医疗科技、未来智造与大国力量串成一条观看路径。",
    "pages": [
      "项目封面",
      "背景调研",
      "用户研究",
      "用户旅程图",
      "展厅平面与轴测图",
      "展厅空间效果",
      "展区符号与视觉延展",
      "导视系统",
      "移动端数字导览",
      "移动端展品详情",
      "面积和配色",
      "生活美学",
      "循环经济",
      "未来智造",
      "医疗科技",
      "交通智行",
      "大国力量"
    ],
    "subtitle": "基于尺度叙事的空间与数字体验系统设计",
    "beadCover": "coordinates-376c4f75",
    "pageDirectory": "coordinates-376c4f75",
    "link": [
      "coordinates-376c4f75.pdf",
      "打开完整 PDF"
    ]
  },
  {
    "id": "coffee",
    "group": "exhibition",
    "title": "%Arabica 品牌展示交互设计",
    "en": "Roast Motion",
    "cover": "pages/coffee/01.webp",
    "brief": "转动手柄，看见一颗咖啡豆在烘焙中发生的变化。",
    "facts": [
      [
        "设计主题",
        "咖啡烘焙知识科普"
      ],
      [
        "共同设计",
        "万清扬、林子文"
      ]
    ],
    "text": "快闪空间把咖啡制作的后台向观众打开。走到 ROAST MOTION 手摇烘焙动画机前，观众可以用手柄推进烘焙阶段，同时观察豆子的颜色、体积和内部化学变化。",
    "link": [
      "arabica.pdf",
      "打开原版 PDF"
    ],
    "pages": [
      "项目封面",
      "由豆成 %，由 % 入杯",
      "功能泡泡图",
      "平面图",
      "三视图与结构分解",
      "手摇交互场景",
      "装置结构",
      "烘焙动画 · 生豆",
      "Green Bean",
      "烘焙动画 · 加热",
      "烘焙动画 · 细节",
      "Yellowing Point",
      "烘焙动画 · 裂变",
      "烘焙动画 · 一爆",
      "First Crack",
      "结束页"
    ]
  },
  {
    "id": "glowher",
    "group": "app",
    "title": "Nike × GlowHer",
    "en": "Find Your Place",
    "cover": "pages/glowher/01.webp",
    "brief": "用场地条件和近期评价，帮女生决定今天去哪里运动。",
    "facts": [
      [
        "用户研究",
        "265 名高中生与大学生"
      ],
      [
        "小组成员",
        "杨一鉴、林子文、温雅"
      ]
    ],
    "text": "从“附近有哪些运动场地”到“这个时间我愿不愿意去”，中间缺少的是具体的体验信息。GlowHer 把开放条件、费用与设施放在地图上，也给近期到访者留下描述照明、拥挤和个人感受的位置。",
    "pages": [
      "项目封面",
      "用户研究",
      "市场分析",
      "产品功能",
      "Glow Map 北京运动地图",
      "App 界面展示",
      "Nike 运动支持与资源连接",
      "评价可信、隐私与运营",
      "产品系统总览"
    ]
  },
  {
    "id": "west-chamber",
    "group": "web",
    "title": "一册画页，二十重西厢",
    "en": "The West Chamber",
    "cover": "opera.jpg",
    "brief": "逐页翻开《西厢记》，让画面细节成为读戏的入口。",
    "facts": [
      [
        "媒介",
        "交互网页"
      ],
      [
        "观看方式",
        "画页浏览、图像热点与批注"
      ]
    ],
    "text": "网页从一册画页进入《西厢记》。读者可以按顺序浏览，也可以在图像上选取细节，展开局部批注，在画面与相应的剧情节点之间来回阅读。",
    "video": [
      "opera.mp4",
      "opera.jpg",
      "网页操作演示"
    ],
    "media": [
      [
        "opera-reading.jpg",
        "读图界面｜在画面内选择细节，展开批注"
      ]
    ]
  },
  {
    "id": "poetry",
    "group": "spatial",
    "title": "空间计算——诗窗",
    "en": "",
    "cover": "poem-hand.webp",
    "brief": "戴上 Vision Pro，在柳岸、亭桥与鸟鸣之间走入古诗。",
    "facts": [
      [
        "平台",
        "Apple Vision Pro"
      ],
      [
        "项目形式",
        "轻交互古诗疗愈游戏"
      ]
    ],
    "text": "诗窗用空间音效、环境意象与手势交互呈现古诗的情绪。体验者置身于柳树、湖石与水榭之间，可以伸手接近飞鸟，让阅读诗句的节奏延伸到身体动作之中。",
    "video": [
      "poem.mp4",
      "poem-hand.webp",
      "第一人称空间体验"
    ],
    "media": [
      [
        "poem-scene.webp",
        "虚拟场景全景｜柳岸、石桥与水榭"
      ],
      [
        "poem-live.webp",
        "2026 中关村“教育+科技”创新周｜Vision Pro 体验现场"
      ],
      [
        "poem-hand.webp",
        "现场记录｜通过双手与虚拟空间互动"
      ]
    ]
  },
  {
    "id": "symphony",
    "group": "installation",
    "title": "元境交响",
    "en": "Symphony of Light",
    "cover": "symphony.jpg",
    "brief": "五个平行时空，在光影与机械运动中重新聚合。",
    "facts": [
      [
        "作品形式",
        "交互装置设计"
      ],
      [
        "材料与媒介",
        "亚克力薄片、彩色玻璃膜、机械传动、灯光与投影"
      ]
    ],
    "text": "在五个平行时空中，细微的选择差异使环境走向极端——荒芜、酷热、迷失、无机与寒寂。为寻找资源，它们强行打开时空隧道，却在碰撞中意外拼合。阴阳调和之下，五界竟以微妙的状态共生，如同五行相生相克，在对抗中重归平衡。追溯源头，它们本是一体，分裂与融合的轮回早已铭刻在宇宙的脉络中。",
    "video": [
      "symphony.mp4",
      "symphony.jpg",
      "《元境交响》完整展示"
    ],
    "media": [
      [
        "symphony-red.webp",
        "现场细节｜红色亚克力薄片与投影"
      ],
      [
        "symphony-yellow.webp",
        "现场细节｜透过筒壁的黄色光影"
      ],
      [
        "symphony-warm.jpg",
        "影像静帧｜暖色光下的蝶翼"
      ]
    ],
    "heading": "设计理念",
    "construction": "装置以五组激光切割的亚克力薄片为基底，覆以彩色玻璃膜，分别象征五界特质。旋转底座与蝴蝶起伏的机械传动赋予装置动态生命力，隐喻时空的交织与能量的流转。当灯光与投影点亮，五界光影交融，配合空灵音乐，营造出既冲突又和谐的意境。最终，聚焦于分散个体的视角重新聚合于形式统一的整体，呼应“分久必合”的宇宙法则，以当代艺术语言诠释东方哲学中“动态平衡”的永恒智慧。"
  },
  {
    "id": "manmao",
    "group": "integrated",
    "title": "蛮猫 IP 设计",
    "en": "Manmao",
    "cover": "cat.webp",
    "brief": "从一双异色眼睛，延展出展厅里的角色与动作。",
    "facts": [
      [
        "展示地点",
        "湖南株洲 N+T 艺术馆"
      ],
      [
        "参与工作",
        "AIGC 辅助视觉生成、IP 视觉延展与展厅空间设计"
      ]
    ],
    "text": "异色瞳、尖耳与一对翅膀构成蛮猫的辨识特征。角色从屏幕走到展台，水墨投影放大了它的凝视，动作模仿互动则邀请观众站到屏幕前，用自己的身体回应角色。",
    "media": [
      [
        "cat.webp",
        "蛮猫造型｜异色瞳、尖耳与翼部细节"
      ],
      [
        "cat-gallery.webp",
        "展厅全景｜水墨投影与角色雕塑"
      ],
      [
        "cat-gesture.webp",
        "现场互动｜观众模仿角色动作"
      ],
      [
        "cat-screen.webp",
        "角色雕塑与动作交互界面"
      ]
    ]
  },
  {
    "id": "before-ascent",
    "group": "integrated",
    "title": "向上之前",
    "en": "Before the Ascent",
    "cover": "before-ascent/choice.webp",
    "brief": "跟随运料车队登塔，寻找天空的另一面。",
    "facts": [
      [
        "设计方向",
        "第一人称叙事游戏"
      ],
      [
        "灵感来源",
        "特德·姜《巴比伦塔》"
      ]
    ],
    "heading": "游戏背景",
    "text": "《向上之前》是一款受特德·姜小说《巴比伦塔》启发的第一人称叙事游戏。巴比伦人修了几百年塔，想知道天空的另一面是什么。玩家扮演受命凿天的矿工，跟随运料的车队向上。一路上，他遇见在同一段坡道推了半辈子车的车夫，也推开过石匠家的一扇旧窗。窗外曾经是天空，如今是邻居家的饭桌。等矿工终于凿穿天穹，从岩洞里爬出来，脚下又是出发时的那片平原。他这才明白，天穹的另一侧，原来就连着故乡的地底。塔脚响起交班的铃声，他侧身让路，车轮沿着石板上两道磨深的旧辙，又往上去了。",
    "media": [
      [
        "before-ascent/choice.webp",
        "云中环道与路线选择"
      ],
      [
        "before-ascent/platform.webp",
        "塔内平台与三处入口"
      ],
      [
        "before-ascent/plan.webp",
        "游戏策划｜登塔主线任务"
      ],
      [
        "before-ascent/anchor.webp",
        "穿过断裂的阶梯，抵达锚点"
      ]
    ]
  }
];
