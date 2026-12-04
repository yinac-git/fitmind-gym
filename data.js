const FITDATA = {
  "exercises": [
    {
      "id": "bench",
      "name": "杠铃卧推",
      "group": "胸",
      "equipment": "杠铃",
      "level": "中阶",
      "muscles": "胸大肌 · 肱三头肌",
      "art": "press",
      "steps": [
        "躺稳于卧推凳，双脚踩实地面。",
        "握距以手腕和前臂稳定为准，控制下放。",
        "在可控幅度内推起；大重量时安排保护。"
      ],
      "caution": "避免弹胸借力或手腕过度后折。"
    },
    {
      "id": "dbpress",
      "name": "哑铃平板卧推",
      "group": "胸",
      "equipment": "哑铃",
      "level": "中阶",
      "muscles": "胸大肌 · 肱三头肌",
      "art": "press",
      "steps": [
        "先将哑铃安全就位，平躺踩稳。",
        "保持前臂稳定，缓慢下放。",
        "在可控制的范围内推起，结束时安全卸重。"
      ],
      "caution": "避免左右失衡或放下时直接甩落。"
    },
    {
      "id": "incline",
      "name": "上斜哑铃卧推",
      "group": "胸",
      "equipment": "哑铃",
      "level": "中阶",
      "muscles": "胸大肌上部 · 三角肌前束",
      "art": "press",
      "steps": [
        "调节上斜凳并确认锁定。",
        "哑铃就位后保持躯干稳定。",
        "在舒适幅度内控制推起与下放。"
      ],
      "caution": "避免凳角过大、耸肩或盲目加重。"
    },
    {
      "id": "chestmachine",
      "name": "坐姿器械推胸",
      "group": "胸",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "胸大肌 · 肱三头肌",
      "art": "press",
      "steps": [
        "调节座椅，使把手大致与胸部同高。",
        "背部贴稳靠垫，肩部保持稳定。",
        "平稳推出和还原，保留关节控制。"
      ],
      "caution": "避免耸肩、撞击配重或锁死肘部。"
    },
    {
      "id": "cablefly",
      "name": "绳索夹胸",
      "group": "胸",
      "equipment": "绳索",
      "level": "中阶",
      "muscles": "胸大肌",
      "art": "press",
      "steps": [
        "调整滑轮并以较轻重量开始。",
        "双脚站稳，手肘保持微屈。",
        "用可控幅度向身体前方合拢并缓慢还原。"
      ],
      "caution": "避免身体前后摆动或过度牵拉肩部。"
    },
    {
      "id": "latpull",
      "name": "高位下拉",
      "group": "背",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "背阔肌 · 肱二头肌",
      "art": "row",
      "steps": [
        "调整腿垫，让身体稳定。",
        "保持胸部自然展开，下拉至身体前方。",
        "控制回程，避免突然放松。"
      ],
      "caution": "避免颈后下拉和大幅摆动借力。"
    },
    {
      "id": "row",
      "name": "坐姿绳索划船",
      "group": "背",
      "equipment": "绳索",
      "level": "入门",
      "muscles": "背阔肌 · 菱形肌",
      "art": "row",
      "steps": [
        "坐稳并保持脊柱自然位置。",
        "用肘部带动把手靠近躯干。",
        "缓慢回程，保持躯干稳定。"
      ],
      "caution": "避免腰部反复后仰或耸肩。"
    },
    {
      "id": "dbrow",
      "name": "单臂哑铃划船",
      "group": "背",
      "equipment": "哑铃",
      "level": "中阶",
      "muscles": "背阔肌 · 三角肌后束",
      "art": "row",
      "steps": [
        "用凳子或支撑面稳定身体。",
        "保持躯干平稳，肘部向后拉动。",
        "控制哑铃下放后换侧。"
      ],
      "caution": "避免扭转躯干或提肩代偿。"
    },
    {
      "id": "supportedrow",
      "name": "胸托划船",
      "group": "背",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "背阔肌 · 菱形肌",
      "art": "row",
      "steps": [
        "调整胸垫和座椅，双脚踩稳。",
        "胸部保持支撑，平稳向后拉。",
        "按自身肩部活动范围控制回程。"
      ],
      "caution": "避免离开胸垫借力。"
    },
    {
      "id": "assistedpull",
      "name": "辅助引体向上",
      "group": "背",
      "equipment": "固定器械",
      "level": "中阶",
      "muscles": "背阔肌 · 肱二头肌",
      "art": "row",
      "steps": [
        "确认辅助机构和上下器械方式。",
        "保持躯干稳定，平稳向上拉起。",
        "控制下降，不突然跳下。"
      ],
      "caution": "辅助重量越大通常越容易，先确认器械说明。"
    },
    {
      "id": "squat",
      "name": "杠铃深蹲",
      "group": "腿",
      "equipment": "杠铃",
      "level": "进阶",
      "muscles": "股四头肌 · 臀大肌",
      "art": "squat",
      "steps": [
        "调节深蹲架保护杆，先使用轻重量。",
        "稳定躯干，在可控制的范围内下蹲。",
        "双脚均匀发力起身。"
      ],
      "caution": "避免疲劳时冒险加重，建议先接受现场指导。"
    },
    {
      "id": "legpress",
      "name": "坐姿腿举",
      "group": "腿",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "股四头肌 · 臀大肌",
      "art": "squat",
      "steps": [
        "调整座位与靠背，确认保险装置。",
        "双脚踩稳，在腰背不离垫的范围内屈伸。",
        "控制速度，完成后锁好保险。"
      ],
      "caution": "避免膝关节锁死或追求过深幅度。"
    },
    {
      "id": "rdl",
      "name": "罗马尼亚硬拉",
      "group": "腿",
      "equipment": "杠铃",
      "level": "进阶",
      "muscles": "腘绳肌 · 臀大肌",
      "art": "squat",
      "steps": [
        "轻重量起步，保持膝部微屈。",
        "以髋向后移动带动躯干前倾，重量靠近身体。",
        "控制回到站姿，不向后过度伸展。"
      ],
      "caution": "避免弓背或把动作做成腰部反复屈伸。"
    },
    {
      "id": "legcurl",
      "name": "坐姿腿弯举",
      "group": "腿",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "腘绳肌",
      "art": "squat",
      "steps": [
        "按器械说明调整转轴与腿垫。",
        "稳定躯干，缓慢屈膝。",
        "控制回程，不让配重突然落下。"
      ],
      "caution": "避免座位不合适或用惯性甩动。"
    },
    {
      "id": "legext",
      "name": "坐姿腿屈伸",
      "group": "腿",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "股四头肌",
      "art": "squat",
      "steps": [
        "调整座椅与小腿垫，膝轴对齐器械。",
        "平稳伸膝，保留关节控制。",
        "缓慢还原，不撞击配重。"
      ],
      "caution": "避免疼痛中坚持或快速甩腿。"
    },
    {
      "id": "hipthrust",
      "name": "器械臀推",
      "group": "腿",
      "equipment": "固定器械",
      "level": "中阶",
      "muscles": "臀大肌",
      "art": "bridge",
      "steps": [
        "确认脚位、支撑垫及固定方式。",
        "以髋伸展抬起，保持肋骨与骨盆稳定。",
        "缓慢回落并控制全程。"
      ],
      "caution": "避免以腰部过度后仰代替髋伸展。"
    },
    {
      "id": "calf",
      "name": "坐姿提踵",
      "group": "腿",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "小腿三头肌",
      "art": "squat",
      "steps": [
        "调整腿垫，前脚掌稳定踩在踏板上。",
        "控制抬起脚跟。",
        "缓慢回落至舒适范围。"
      ],
      "caution": "避免快速弹震或使用过大负重。"
    },
    {
      "id": "shoulderpress",
      "name": "坐姿哑铃推举",
      "group": "肩",
      "equipment": "哑铃",
      "level": "中阶",
      "muscles": "三角肌 · 肱三头肌",
      "art": "press",
      "steps": [
        "调整靠背并将哑铃安全就位。",
        "保持躯干稳定，在舒适范围内推举。",
        "缓慢下降，不耸肩。"
      ],
      "caution": "避免腰部大幅反弓或肩部疼痛时强行推举。"
    },
    {
      "id": "lateral",
      "name": "哑铃侧平举",
      "group": "肩",
      "equipment": "哑铃",
      "level": "入门",
      "muscles": "三角肌中束",
      "art": "press",
      "steps": [
        "以轻重量站稳，肘部微屈。",
        "控制向身体两侧抬起。",
        "缓慢还原，幅度以肩部舒适为准。"
      ],
      "caution": "避免耸肩或甩动躯干。"
    },
    {
      "id": "rearfly",
      "name": "反向飞鸟机",
      "group": "肩",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "三角肌后束 · 上背部",
      "art": "row",
      "steps": [
        "调整座位和把手，胸部贴稳支撑。",
        "在可控制范围内展开双臂。",
        "缓慢回程，保持颈部自然。"
      ],
      "caution": "避免耸肩或把动作幅度拉得过大。"
    },
    {
      "id": "facepull",
      "name": "绳索面拉",
      "group": "肩",
      "equipment": "绳索",
      "level": "中阶",
      "muscles": "三角肌后束 · 上背部",
      "art": "row",
      "steps": [
        "把滑轮调到适合的高度，轻重量起步。",
        "站稳，将绳端向面部两侧拉开。",
        "控制回程，保持肘肩舒适。"
      ],
      "caution": "避免后仰借力或强行外旋。"
    },
    {
      "id": "curl",
      "name": "哑铃弯举",
      "group": "手臂",
      "equipment": "哑铃",
      "level": "入门",
      "muscles": "肱二头肌",
      "art": "row",
      "steps": [
        "双脚站稳，手肘靠近躯干。",
        "控制屈肘抬起。",
        "缓慢还原，保持手腕自然。"
      ],
      "caution": "避免耸肩和晃动腰背。"
    },
    {
      "id": "preachercurl",
      "name": "牧师凳弯举",
      "group": "手臂",
      "equipment": "固定器械",
      "level": "中阶",
      "muscles": "肱二头肌",
      "art": "row",
      "steps": [
        "调整座位和上臂支撑。",
        "轻重量控制屈伸。",
        "在舒适范围内还原。"
      ],
      "caution": "避免肘部到底时突然承受冲击。"
    },
    {
      "id": "pushdown",
      "name": "绳索下压",
      "group": "手臂",
      "equipment": "绳索",
      "level": "入门",
      "muscles": "肱三头肌",
      "art": "press",
      "steps": [
        "站稳，肘部保持靠近躯干。",
        "控制伸肘下压。",
        "缓慢回程，保持肩部稳定。"
      ],
      "caution": "避免用整个身体下压重量。"
    },
    {
      "id": "overhead",
      "name": "绳索过顶臂屈伸",
      "group": "手臂",
      "equipment": "绳索",
      "level": "中阶",
      "muscles": "肱三头肌",
      "art": "press",
      "steps": [
        "确认绳索固定，轻重量就位。",
        "保持躯干稳定，控制肘部屈伸。",
        "在肩肘舒适的范围内完成。"
      ],
      "caution": "避免腰部反弓或出现疼痛时继续。"
    },
    {
      "id": "cablecrunch",
      "name": "绳索卷腹",
      "group": "核心",
      "equipment": "绳索",
      "level": "中阶",
      "muscles": "腹直肌",
      "art": "plank",
      "steps": [
        "确认滑轮与绳索，先选轻重量。",
        "稳定髋部，在可控范围内收缩腹部。",
        "缓慢回到起始位置。"
      ],
      "caution": "避免用手臂拉绳或大幅摆动髋部。"
    },
    {
      "id": "abmachine",
      "name": "器械卷腹",
      "group": "核心",
      "equipment": "固定器械",
      "level": "入门",
      "muscles": "腹直肌",
      "art": "plank",
      "steps": [
        "按器械说明调整座位与支撑。",
        "呼吸自然，控制躯干卷曲。",
        "缓慢还原，避免撞击配重。"
      ],
      "caution": "不要为了幅度牺牲颈部与腰部舒适。"
    },
    {
      "id": "pallof",
      "name": "绳索抗旋转推",
      "group": "核心",
      "equipment": "绳索",
      "level": "中阶",
      "muscles": "腹部稳定肌群",
      "art": "plank",
      "steps": [
        "滑轮调至胸部附近高度，侧向站稳。",
        "双手向前推出，抵抗身体转动。",
        "控制收回并换侧。"
      ],
      "caution": "避免选过大重量导致身体旋转。"
    },
    {
      "id": "plank",
      "name": "平板支撑",
      "group": "核心",
      "equipment": "训练垫",
      "level": "入门",
      "muscles": "核心稳定肌群",
      "art": "plank",
      "steps": [
        "双肘置于肩部附近下方。",
        "以可维持的时间保持躯干稳定。",
        "自然呼吸，出现不适时结束。"
      ],
      "caution": "避免塌腰、憋气或只追求时长。"
    },
    {
      "id": "goblet",
      "name": "高脚杯深蹲",
      "group": "腿",
      "equipment": "哑铃",
      "level": "入门",
      "muscles": "股四头肌 · 臀大肌",
      "art": "squat",
      "steps": [
        "轻哑铃贴近胸前，双脚站稳。",
        "在舒适和可控范围内下蹲。",
        "双脚均匀发力起身。"
      ],
      "caution": "避免脚跟抬起或重量远离身体。"
    }
  ],
  "foods": [
    {
      "id": "rice",
      "name": "熟米饭",
      "kcal": 130,
      "protein": 2.7
    },
    {
      "id": "oats",
      "name": "干燕麦",
      "kcal": 389,
      "protein": 16.9
    },
    {
      "id": "chicken",
      "name": "熟鸡胸肉",
      "kcal": 165,
      "protein": 31
    },
    {
      "id": "egg",
      "name": "全鸡蛋",
      "kcal": 155,
      "protein": 13
    },
    {
      "id": "tofu",
      "name": "豆腐",
      "kcal": 76,
      "protein": 8
    },
    {
      "id": "salmon",
      "name": "熟三文鱼",
      "kcal": 206,
      "protein": 22
    },
    {
      "id": "beef",
      "name": "熟瘦牛肉",
      "kcal": 200,
      "protein": 27
    },
    {
      "id": "potato",
      "name": "熟土豆",
      "kcal": 87,
      "protein": 1.9
    },
    {
      "id": "banana",
      "name": "香蕉",
      "kcal": 89,
      "protein": 1.1
    },
    {
      "id": "apple",
      "name": "苹果",
      "kcal": 52,
      "protein": 0.3
    },
    {
      "id": "broccoli",
      "name": "西兰花",
      "kcal": 34,
      "protein": 2.8
    },
    {
      "id": "yogurt",
      "name": "原味酸奶",
      "kcal": 63,
      "protein": 5.3
    },
    {
      "id": "milk",
      "name": "全脂牛奶",
      "kcal": 61,
      "protein": 3.2
    },
    {
      "id": "bread",
      "name": "全麦面包",
      "kcal": 247,
      "protein": 13
    },
    {
      "id": "almond",
      "name": "杏仁",
      "kcal": 579,
      "protein": 21
    },
    {
      "id": "oil",
      "name": "食用油",
      "kcal": 884,
      "protein": 0
    }
  ],
  "templates": {
    "full3": {
      "name": "全身基础 · 每周3练",
      "schedule": [
        0,
        -1,
        1,
        -1,
        2,
        -1,
        -1
      ],
      "sessions": [
        {
          "name": "全身 A",
          "ids": [
            "chestmachine",
            "latpull",
            "legpress",
            "legcurl",
            "lateral"
          ]
        },
        {
          "name": "全身 B",
          "ids": [
            "supportedrow",
            "incline",
            "goblet",
            "hipthrust",
            "pushdown"
          ]
        },
        {
          "name": "全身 C",
          "ids": [
            "chestmachine",
            "row",
            "legpress",
            "rearfly",
            "abmachine"
          ]
        }
      ]
    },
    "ppl3": {
      "name": "推 / 拉 / 腿 · 每周3练",
      "schedule": [
        0,
        -1,
        1,
        -1,
        2,
        -1,
        -1
      ],
      "sessions": [
        {
          "name": "推 · 胸肩三头",
          "ids": [
            "bench",
            "incline",
            "shoulderpress",
            "lateral",
            "pushdown"
          ]
        },
        {
          "name": "拉 · 背部二头",
          "ids": [
            "latpull",
            "row",
            "supportedrow",
            "rearfly",
            "curl"
          ]
        },
        {
          "name": "腿 · 下肢核心",
          "ids": [
            "legpress",
            "rdl",
            "legcurl",
            "calf",
            "abmachine"
          ]
        }
      ]
    },
    "upper4": {
      "name": "上下肢分化 · 每周4练",
      "schedule": [
        0,
        1,
        -1,
        2,
        3,
        -1,
        -1
      ],
      "sessions": [
        {
          "name": "上肢 A",
          "ids": [
            "bench",
            "latpull",
            "row",
            "lateral",
            "pushdown"
          ]
        },
        {
          "name": "下肢 A",
          "ids": [
            "legpress",
            "legcurl",
            "hipthrust",
            "calf",
            "abmachine"
          ]
        },
        {
          "name": "上肢 B",
          "ids": [
            "incline",
            "supportedrow",
            "shoulderpress",
            "rearfly",
            "curl"
          ]
        },
        {
          "name": "下肢 B",
          "ids": [
            "goblet",
            "rdl",
            "legext",
            "legcurl",
            "pallof"
          ]
        }
      ]
    }
  }
};
if(typeof module !== 'undefined') module.exports=FITDATA;
