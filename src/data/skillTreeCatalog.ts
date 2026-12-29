// Native crawled catalog from MIT-licensed 107-episode AI Skill Tree curriculum
export interface SkillTreePracticeFile {
  label: string;
  url: string;
  isHtml: boolean;
}

export interface SkillTreeEpisode {
  num: string;
  title: string;
  stageIndex: number;
  stageTitle: string;
  videoUrl: string;
  scriptUrl: string;
  practiceFiles: SkillTreePracticeFile[];
}

export interface SkillTreeStage {
  id: string;
  index: number;
  title: string;
  episodes: SkillTreeEpisode[];
}

export const SKILL_TREE_STAGES: SkillTreeStage[] = [
  {
    "id": "stage-1",
    "index": 1,
    "title": "认识 AI",
    "episodes": [
      {
        "num": "01",
        "title": "用大白话告诉你，AI 到底是什么？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/01.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/01.txt",
        "practiceFiles": []
      },
      {
        "num": "02",
        "title": "大语言模型是怎么工作的？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/02.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/02.txt",
        "practiceFiles": []
      },
      {
        "num": "03",
        "title": "AI 和搜索引擎有什么区别？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/03.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/03.txt",
        "practiceFiles": []
      },
      {
        "num": "04",
        "title": "这么多 AI，怎么选？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/04.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/04.txt",
        "practiceFiles": []
      },
      {
        "num": "05",
        "title": "Token 到底怎么算？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/05.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/05.txt",
        "practiceFiles": []
      },
      {
        "num": "06",
        "title": "AI 一次能看多少内容？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/06.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/06.txt",
        "practiceFiles": []
      },
      {
        "num": "07",
        "title": "AI 为什么会一本正经地胡说八道？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/07.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/07.txt",
        "practiceFiles": []
      },
      {
        "num": "08",
        "title": "多模态 AI 能看懂什么？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/08.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/08.txt",
        "practiceFiles": []
      },
      {
        "num": "09",
        "title": "能下载，就算开源吗？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/09.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/09.txt",
        "practiceFiles": []
      },
      {
        "num": "10",
        "title": "哪些信息别直接发给 AI？",
        "stageIndex": 1,
        "stageTitle": "认识 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/10.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/10.txt",
        "practiceFiles": []
      }
    ]
  },
  {
    "id": "stage-2",
    "index": 2,
    "title": "学会使用 AI",
    "episodes": [
      {
        "num": "11",
        "title": "我该装哪个 AI？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/11.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/11.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/11.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "12",
        "title": "第一句话，到底怎么问？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/12.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/12.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/12.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "13",
        "title": "上传了文件，怎么知道它读对了？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/13.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/13.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/13.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "14",
        "title": "怎么查到今天还有效的消息？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/14.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/14.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/14.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "15",
        "title": "资料这么多，怎么做一份靠谱的比较？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/15.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/15.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/15.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "16",
        "title": "什么时候值得多想一会儿？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/16.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/16.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/16.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "17",
        "title": "怎么让 AI 记住你的偏好？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/17.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/17.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/17.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "18",
        "title": "怎么让一个长期任务不串台？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/18.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/18.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/18.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "19",
        "title": "越改越乱，怎么救回来？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/19.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/19.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/19.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "20",
        "title": "两份答案，怎么选出更好的？",
        "stageIndex": 2,
        "stageTitle": "学会使用 AI",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/20.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/20.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/20.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-3",
    "index": 3,
    "title": "提示词工程",
    "episodes": [
      {
        "num": "21",
        "title": "怎么把一句模糊的话说清楚？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/21.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/21.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/21.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "22",
        "title": "让 AI 扮演老师，有什么用？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/22.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/22.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/22.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "23",
        "title": "背景要交代到什么程度？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/23.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/23.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/23.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "24",
        "title": "什么叫把目标说具体？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/24.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/24.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/24.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "25",
        "title": "怎么让回答直接贴进表格？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/25.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/25.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/25.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "26",
        "title": "说了半天风格，为什么不如给个例子？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/26.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/26.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/26.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "27",
        "title": "一段长要求，怎样写才好改？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/27.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/27.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/27.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "28",
        "title": "一整份小报，先做哪一步？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/28.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/28.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/28.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "29",
        "title": "怎么让 AI 用对手里的资料？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/29.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/29.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/29.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "30",
        "title": "为什么越改提示词，结果越不稳定？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/30.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/30.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/30.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "31",
        "title": "一段回答里，哪句话最该查？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/31.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/31.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/31.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "32",
        "title": "好用的问法，下次怎么直接拿来用？",
        "stageIndex": 3,
        "stageTitle": "提示词工程",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/32.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/32.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/32.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-4",
    "index": 4,
    "title": "AI 实际应用",
    "episodes": [
      {
        "num": "33",
        "title": "一大段文字，怎么变成清楚的文档？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/33.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/33.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/33.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "34",
        "title": "让 AI 写公式，怎么知道算对了？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/34.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/34.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/34.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "35",
        "title": "怎么让每一页只讲一个重点？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/35.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/35.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/35.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "36",
        "title": "开完会，谁来做，什么时候交？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/36.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/36.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/36.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "37",
        "title": "人多了，活动就更受欢迎吗？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/37.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/37.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/37.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "38",
        "title": "写文章，怎么去掉空话？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/38.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/38.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/38.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "39",
        "title": "忙了一周，报告到底写什么？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/39.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/39.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/39.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "40",
        "title": "怎么写一封让人好回复的邮件？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/40.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/40.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/40.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "41",
        "title": "写给嘴巴念的稿子，怎么改？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/41.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/41.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/41.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "42",
        "title": "怎么让故事里的意外有来由？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/42.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/42.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/42.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "43",
        "title": "只说画漂亮一点，哪里不够？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/43.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/43.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/43.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "44",
        "title": "上传参考图，怎样只改想改的？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/44.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/44.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/44.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "45",
        "title": "画面只错了一小块，要整张重画吗？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/45.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/45.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/45.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "46",
        "title": "怎么让同一只猫演完三张图？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/46.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/46.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/46.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "47",
        "title": "一句话，怎么让画面动起来？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/47.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/47.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/47.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "48",
        "title": "怎样让一张静图动得自然？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/48.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/48.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/48.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "49",
        "title": "一段故事，怎么拆成三个镜头？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/49.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/49.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/49.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "50",
        "title": "画面靠近，是杯子动还是镜头动？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/50.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/50.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/50.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "51",
        "title": "三个镜头，怎么让主角一直是它？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/51.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/51.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/51.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "52",
        "title": "怎样让 AI 旁白听起来像在聊天？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/52.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/52.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/52.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "53",
        "title": "语音转文字，最容易错在哪儿？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/53.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/53.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/53.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "54",
        "title": "录音里有嗡嗡声，怎么处理？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/54.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/54.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/54.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "55",
        "title": "怎样让 AI 陪你开口说外语？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/55.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/55.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/55.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "56",
        "title": "论文说有效，真的对所有人都有效吗？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/56.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/56.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/56.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "57",
        "title": "怎么让 AI 找到你卡住的那一步？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/57.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/57.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/57.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "58",
        "title": "一天排六个景点，真的走得完吗？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/58.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/58.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/58.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "59",
        "title": "两个书包，怎么选才不后悔？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/59.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/59.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/59.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "60",
        "title": "家里总找不到东西，AI 能帮什么忙？",
        "stageIndex": 4,
        "stageTitle": "AI 实际应用",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/60.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/60.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/60.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-5",
    "index": 5,
    "title": "AI 实际应用 · 自媒体",
    "episodes": [
      {
        "num": "61",
        "title": "怎么找到大家真想看的题目？",
        "stageIndex": 5,
        "stageTitle": "AI 实际应用 · 自媒体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/61.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/61.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/61.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "62",
        "title": "开头哪句话能让人看下去？",
        "stageIndex": 5,
        "stageTitle": "AI 实际应用 · 自媒体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/62.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/62.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/62.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "63",
        "title": "封面缩到手机上还能看懂吗？",
        "stageIndex": 5,
        "stageTitle": "AI 实际应用 · 自媒体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/63.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/63.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/63.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "64",
        "title": "怎样让数字人说话和画面对上？",
        "stageIndex": 5,
        "stageTitle": "AI 实际应用 · 自媒体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/64.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/64.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/64.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "65",
        "title": "一条短视频，从想法到成片怎么走？",
        "stageIndex": 5,
        "stageTitle": "AI 实际应用 · 自媒体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/65.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/65.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/65.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-6",
    "index": 6,
    "title": "AI 知识库",
    "episodes": [
      {
        "num": "66",
        "title": "怎么让 AI 按我们自己的规定回答？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/66.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/66.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/66.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "67",
        "title": "它记得我的习惯，就知道新规定吗？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/67.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/67.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/67.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "68",
        "title": "AI 怎么从一堆材料里找答案？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/68.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/68.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/68.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "69",
        "title": "没写同一个词，也能搜到吗？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/69.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/69.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/69.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "70",
        "title": "有一万张卡，怎么挑出最像的几张？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/70.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/70.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/70.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "71",
        "title": "引用旁边有个小数字，就能放心了吗？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/71.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/71.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/71.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "72",
        "title": "笔记攒了几百条，怎么开始整理？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/72.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/72.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/72.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "73",
        "title": "大家共用一个资料库，谁能看什么？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/73.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/73.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/73.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "74",
        "title": "换了资料，怎么知道回答真变好了？",
        "stageIndex": 6,
        "stageTitle": "AI 知识库",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/74.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/74.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/74.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-7",
    "index": 7,
    "title": "AI 自动化",
    "episodes": [
      {
        "num": "75",
        "title": "两个软件怎么互相问问题？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/75.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/75.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/75.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "76",
        "title": "为什么书号零七要加引号？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/76.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/76.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/76.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "77",
        "title": "表单一提交，另一个软件怎么知道？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/77.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/77.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/77.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "78",
        "title": "怎样把一件常做的事变成固定步骤？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/78.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/78.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/78.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "79",
        "title": "一次来三本书，怎么逐本判断？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/79.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/79.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/79.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "80",
        "title": "怎样把一句通知改写做成可重复的流程？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/80.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/80.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/80.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "81",
        "title": "输入一段话，怎么只拿到想要的结果？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/81.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/81.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/81.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "82",
        "title": "不接外部账号，能试出一条自动化吗？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/82.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/82.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/82.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "83",
        "title": "报名表里有两条小林，到底算几人？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/83.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/83.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/83.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "84",
        "title": "怎么让 AI 每周出草稿，又不乱编？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/84.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/84.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/84.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "85",
        "title": "周报系统怎样才算可以交给同事？",
        "stageIndex": 7,
        "stageTitle": "AI 自动化",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/85.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/85.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/85.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-8",
    "index": 8,
    "title": "AI 智能体",
    "episodes": [
      {
        "num": "86",
        "title": "一个能自己找办法的助手，怎么工作？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/86.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/86.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/86.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "87",
        "title": "每件事都要让 AI 自己决定吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/87.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/87.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/87.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "88",
        "title": "AI 说查过了，真的查了吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/88.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/88.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/88.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "89",
        "title": "换一个助手，工具要从头接一遍吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/89.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/89.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/89.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "90",
        "title": "怎样把常用做法教给下一位助手？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/90.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/90.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/90.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "91",
        "title": "只说过一次的要求，下次还要照做吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/91.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/91.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/91.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "92",
        "title": "两个助手一起写，怎么反而更容易检查？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/92.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/92.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/92.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "93",
        "title": "能帮我写邮件，就能替我发吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/93.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/93.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/93.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "94",
        "title": "能不能做个只回答换书会问题的助手？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/94.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/94.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/94.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "95",
        "title": "说一句你是优秀编辑，就能交活吗？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/95.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/95.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/95.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "96",
        "title": "三位助手各写一份，最后听谁的？",
        "stageIndex": 8,
        "stageTitle": "AI 智能体",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/96.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/96.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/96.txt",
            "isHtml": false
          }
        ]
      }
    ]
  },
  {
    "id": "stage-9",
    "index": 9,
    "title": "AI 编程与产品开发",
    "episodes": [
      {
        "num": "97",
        "title": "没写过代码，第一步要懂什么？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/97.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/97.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/97.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "98",
        "title": "把想法说出来，怎样让 AI 做出第一版？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/98.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/98.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/98.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "99",
        "title": "打开编程助手，第一句话该说什么？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/99.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/99.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/99.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "100",
        "title": "改坏了网页，怎么找回昨天的版本？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/100.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/100.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/100.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "101",
        "title": "一个网页里，哪部分负责让按钮动起来？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/101.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/101.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/101.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "102",
        "title": "网页能用，怎么把同一个功能搬进小程序？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/102.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/102.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/102.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "103",
        "title": "点浏览器上的小图标，怎么弹出借书卡？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/103.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/103.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/103.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "104",
        "title": "刷新以后，怎样让借书记录还在？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/104.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/104.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/104.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "105",
        "title": "怎么把偶尔不对，变成能修的问题？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/105.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/105.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/105.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "106",
        "title": "自己能打开的网页，别人为什么打不开？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/106.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/106.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/106.txt",
            "isHtml": false
          }
        ]
      },
      {
        "num": "107",
        "title": "什么时候可以说，我做出了一个产品？",
        "stageIndex": 9,
        "stageTitle": "AI 编程与产品开发",
        "videoUrl": "https://zarockfat.github.io/zhanggungun-ai-course/%E8%A7%86%E9%A2%91/107.mp4",
        "scriptUrl": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E8%AE%B2%E7%A8%BF/107.txt",
        "practiceFiles": [
          {
            "label": "练习卡",
            "url": "https://raw.githubusercontent.com/zarockfat/zhanggungun-ai-course/main/%E7%BB%83%E4%B9%A0/107.txt",
            "isHtml": false
          }
        ]
      }
    ]
  }
];

export const SKILL_TREE_ALL_EPISODES: SkillTreeEpisode[] = SKILL_TREE_STAGES.flatMap((s) => s.episodes);

export const PRELOADED_SCRIPTS: Record<string, string> = {
  "11": "我该装哪个 AI？\n\n你刚装了三个 AI，结果手里一段录音，\n打开第一个，找半天都没找到往哪儿放。\n咱们从这件事倒着选。\n来，我是张滚滚。\n\n今天用的是一个模拟场景。\n任务是整理读书会录音。\n只有手机，想导出文字。\n先用自己的十秒试录。\n\n在安静的地方，录一句周四改到周六。\n看看工具能不能接收这类音频文件。\n把转出来的字复制到备忘录，检查星期几。\n\n想跟着做的话，这里可以暂停。\n把这段录音转成文字。\n单独写出最后约定的时间。\n听不清就标为待确认。\n\n看一下屏幕上的成品示例。\n原话是周四改到周六。\n最后定在周六。\n没说几点，时间待确认。\n\n有的工具只接收文字，\n你也可以先用手机转成文字再交给它。\n还有个容易忽略的地方，试用够不够你平时的用量？\n先拿小样跑通，再决定要不要付费。\n别把未经同意的会议录音拿去测试。\n\n你当一次评委。\n每周要整理五场，先查哪项？\n甲，首页有多少写作模板。\n乙，音频时长限制和可用次数。\n给你三秒，你选哪个？\n\n这道题选乙。\n模板再多，录音放不进去也白搭。\n只有先确认一次能放多长、每周能用几次，\n你才知道它能不能接下这份活。\n\n课后就试一件事。\n拿一段自己录的改期消息试两款工具，\n记下导入、识别、复制三步各花多久。\n\n咱们把这节课收成一句话。\n先试一小段，再决定用哪个。",
  "21": "怎么把一句模糊的话说清楚？\n\n帮我写一段介绍。\n你看这句话，连介绍谁都没说，\nAI 怎么知道你想让谁来看呢？\n咱们一起试一次。\n我是张滚滚。\n\n今天手里有这三条信息。\n社区开了一个旧书角。\n读者是附近的邻居。\n希望大家带一本旧书来交换。\n\n先把原材料交代清楚，别让它替你补故事。\n再说希望别人看完做什么。\n最后告诉它成品放哪儿，需要多长。\n\n我会这样跟 AI 说。\n旧书角周日开放，地点是社区大厅。\n邀请邻居带一本旧书来交换。\n写成一句群消息，别编具体时间。\n\n来，看看改完是什么样。\n周日来社区大厅的旧书角吧。\n带上一本读过的书。\n换一本你没读过的。\n\n把刚才那句话拆开看，材料决定哪些能写，\n任务决定往哪儿写，格式决定拿到手能不能用。\n所谓提示词，就是你交给 AI 的这些话。\n并不需要每次都写一大段，短短几句也能把要求说明白。\n\n来，看看这两项。\n缺少开放时间时，应该怎么做？\n甲，习惯性补上早上九点。\n乙，只写已知的周日。\n给你三秒，你选哪个？\n\n这次选乙。\n早上九点听着挺合理，可谁能保证志愿者那会儿已经到了？\n想把时间写得更细，得先去问清楚。\n\n你可以马上做一次。\n把练习里的群消息改成一张门口告示，\n看看哪条要求需要换，哪些事实不用动。\n\n记住这句话。\n材料、任务、格式说清楚。",
  "01": "你打开手机相册，试着搜一个字，猫。\n你看，这几张就全出来了，对吧？\n哎，奇怪了。\n我可从来没告诉过手机，哪张照片里有猫。\n它怎么知道的？\n我是张滚滚。\n今天咱们就从这只猫，聊聊人工智能。\n换你来教电脑认猫，你会怎么教？\n你可能会说，这还不简单，耳朵尖尖的就是猫！\n那你看这位，耳朵也挺尖的吧？\n这不是邻居家的小狗吗？光看耳朵还真不行。\n咱们换个办法，拿一大堆照片，让电脑看图猜动物。\n把照片翻过来，背后写着答案，是猫还是狗。\n电脑先猜，再对答案，猜错了就调一调，下回再试。\n多练几次，耳朵、鼻子、胡须，它就能放在一块儿看了。\n刚才这样反复练习，就叫训练。\n练出来的这个认猫小帮手，就叫模型。\n好，现在换张新照片，这回背后可没写答案啊。\n它拿刚才学到的本领一看，嗯，这个很像猫。\n用学到的本领来判断新照片，这就叫推断。\n所以你一搜猫，这张照片就能被找出来。\n让电脑从一堆例子里找规律，就叫机器学习。\n认猫，就可以用这个办法。\n那咱们常说的 AI，也就是人工智能，到底是什么呢？\n简单说，就是让电脑也能做一些平时需要人动脑筋的事。\n比如看照片认出猫，听一段声音就知道你说了什么，\n甚至还能帮你写一条通知。\n来，你听听，朋友给你发了条语音。\n周六下午三点，老地方见，记得带水。\n在图书馆不方便听，怎么办？点一下转文字。\n你看，刚才说的那句话就出来了。这叫语音识别。\n可要是新来的朋友，他哪知道老地方在哪儿啊？\n咱们把这条留言发给 AI，让它写条群通知。\n你看，它得换个说法，把留言写成新的句子。\n这种能写出新内容的 AI，咱们叫它生成式 AI。\n来，你帮我看一下，这条通知能直接发吗？\n给你三秒钟，看看哪儿有问题。\n发现没有？这公园南门，谁说的呀？\n你往左边看，朋友只说了老地方，可没说是公园南门。\n所以啊，AI 写得挺像那么回事，也可能是猜的。\n再来一遍，这次咱们给它补一句。\n只用留言里的信息，没说清在哪儿，你就先问我。\n你看，这回它问了，老地方具体是哪里？\n我跟朋友一确认，才知道是市图书馆东门。\n再核对一下。周六下午三点，市图书馆东门，记得带水。\n这回，新朋友也能找着地方了。\n下次用 AI，记住这三句话，我管它叫滚滚三问。\n第一，给它看什么？刚才咱们给了它一条留言。\n第二，请它做什么？把留言写成通知。\n第三，怎么知道对不对？跟原话比一比，没说的就问本人。\n现在换你试试。把老地方换成老时间，看它会不会问你几点见。\n我是张滚滚。下一课，咱们来聊聊大语言模型，\n看看它到底是怎么把一句话接着写下去的。",
  "02": "大语言模型是怎么工作的？\n\n我说半句话，你接一下啊。\n外面下雨了，出门记得带什么？\n你第一反应是不是，伞？\n那我在前面加一句，你再试试。\n\n今天走路去学校，外面下雨了，出门记得带伞。\n可要是妈妈说，校门口有人来接你，\n上回你就忘了那张接送卡。\n这回接在后面的，很可能就变成了接送卡。\n\n我是张滚滚。今天咱们拆开看看，大语言模型。\n平时你让 AI 写一封信，它一下就给你写了好几段。\n可要是把这个过程放慢，你会发现，\n它有个很重要的本领，跟刚才的接话特别像。\n\n咱们先看训练。拿一句话，先让模型看前半句。\n比如，小猫饿了，围着饭碗。接下来是什么？\n它猜了个跑，可原文里写的是叫。\n训练时就根据这样的差别，一点点调整。\n看过很多例子以后，它就能学到词和词之间的关系。\n\n再来看它回答你的时候。\n它会给不同的接法分配不同的可能性。\n下雨天，接伞或者雨衣，都挺说得通。\n接个枕头，就有点奇怪了。\n这几根条只是打个比方，长一点表示更有可能。\n\n接出一小段以后，它会把刚写的内容也算进去，\n再看看下一小段怎么接，就这样一步步写下去。\n这一小段有个名字，叫词元。\n有时候是一个字，有时候是一个词的一部分。\n\n好，现在轮到你。两句话，后半句完全一样。\n我要去游泳，别忘了带。我要去画画，别忘了带。\n给你三秒，想两个不同的答案。\n\n游泳你可能会带泳镜，画画呢，就换成了画笔。\n当然了，你接泳帽或者颜料也没问题。\n你看，合适的接法可以有好几种。\n有些模型在生成时还会从几种接法里抽选，\n所以同一个问题问两遍，措辞有可能不一样。\n\n打开你常用的 AI，试试这句。\n把这句话补完，只写一种答案。去野餐，我带上了。\n然后只把野餐换成画画，其他字都别动。\n看两次回答，哪个词跟着变了？\n这就能看出，你给的线索有没有起作用。\n\n有一点得记住，接得顺，不保证事情是真的。\n你问明天学校放不放假，它就算写得特别肯定，\n也得看看学校到底发没发通知。\n下一课，咱们就聊聊，什么时候该搜，什么时候该问 AI。"
};
