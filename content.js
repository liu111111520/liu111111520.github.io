const profile = {
  en: {
    name: "Yanlin Liu",
    title: "Yanlin Liu | Academic Homepage",
    language: "English",
    skip: "Skip to content",
    navigation: "Page sections",
    affiliation: "Qiqihar University",
    role: "Fourth-year undergraduate in Communication Engineering",
    about: [
      "I study Communication Engineering at the School of Communication and Electronic Engineering, Qiqihar University.",
      "My current work focuses on pixel-level artifact localization in AI-generated images, identifying where perceptual artifacts occur within an image."
    ],
    sections: {
      about: { title: "About Me", nav: "About" },
      education: { title: "Education", nav: "Education" },
      interests: { title: "Research Interests", nav: "Interests" },
      publications: { title: "Publications", nav: "Publications" },
      patents: { title: "Patents", nav: "Patents" },
      projects: { title: "Research Projects", nav: "Projects" },
      honors: { title: "Honors & Awards", nav: "Honors" }
    },
    education: [
      {
        institution: "Qiqihar University",
        school: "School of Communication and Electronic Engineering",
        program: "Undergraduate · Communication Engineering",
        dates: "Aug 2023 – Present · Expected graduation Jun 2027",
        status: "Current"
      },
      {
        institution: "Shanghai University",
        school: "School of Communication and Information Engineering",
        program: "Professional master’s program · Electronic Information",
        dates: "Expected entry Sep 2027",
        status: "Provisional admission",
        note: "Through the recommendation-based admission pathway with exemption from the entrance examination."
      }
    ],
    interests: [
      "Computer Vision",
      "Deep Learning",
      "AI-Generated Image Detection",
      "Perceptual Artifact Localization",
      "Multimodal Large Language Models"
    ],
    publications: [
      {
        title: "A Zero-Shot Learning System for Shantytown Recognition in High-Resolution Remote Sensing Imagery",
        originalTitle: "基于零样本学习的高分遥感影像棚户区识别系统",
        titleNote: "English title translated from Chinese",
        details: "《电子制作》 · 2026 · First author",
        status: "Published",
        link: "DOI 10.16589/j.cnki.cn11-3571/tn.2026.03.020",
        url: "https://doi.org/10.16589/j.cnki.cn11-3571/tn.2026.03.020"
      }
    ],
    patents: [
      {
        title: "Method and System for Remote Sensing Image Extraction in Urban Scenes",
        originalTitle: "一种面向城市场景的遥感影像提取方法及系统",
        titleNote: "English title translated from Chinese",
        details: "First inventor",
        status: "Published Patent Application",
        link: "CN121962634A",
        url: "https://patents.google.com/patent/CN121962634A/zh"
      }
    ],
    projects: [
      {
        title: "Artifact Detection in AI-Generated Images Using Pretrained Models",
        type: "Undergraduate thesis",
        status: "In progress",
        topics: [
          "Localizing artifacts in AI-generated images with pretrained vision models.",
          "Pixel-level prediction using Swin Transformer and UPerNet.",
          "Reproducing the PAL model and running artifact localization experiments.",
          "Exploring multimodal large language models for visual semantic anomaly analysis."
        ]
      }
    ],
    honorsSummary: "My work in these competitions focused on embedded systems.",
    honors: [
      ["National Second Prize", "National Undergraduate Electronic Design Contest"],
      ["National First Prize", "Lanqiao Cup · Microcontroller event"],
      ["Provincial First Prize (1st Place in the Heilongjiang Division)", "Lanqiao Cup · Microcontroller event"]
    ]
  },
  "zh-CN": {
    name: "刘炎林",
    title: "刘炎林 | 个人学术主页",
    language: "中文",
    skip: "跳转到正文",
    navigation: "页面导航",
    affiliation: "齐齐哈尔大学",
    role: "通信工程专业大四本科生",
    about: [
      "我目前就读于齐齐哈尔大学通信与电子工程学院通信工程专业。",
      "我目前关注生成图像中的像素级伪影定位，研究如何在图像中识别视觉伪影出现的位置。"
    ],
    sections: {
      about: { title: "个人简介", nav: "简介" },
      education: { title: "教育经历", nav: "教育" },
      interests: { title: "研究兴趣", nav: "研究兴趣" },
      publications: { title: "学术论文", nav: "论文" },
      patents: { title: "发明专利", nav: "专利" },
      projects: { title: "科研项目", nav: "科研项目" },
      honors: { title: "获奖经历", nav: "获奖" }
    },
    education: [
      {
        institution: "齐齐哈尔大学",
        school: "通信与电子工程学院",
        program: "本科 · 通信工程",
        dates: "2023 年 8 月入学 · 预计 2027 年 6 月毕业",
        status: "在读"
      },
      {
        institution: "上海大学",
        school: "通信与信息工程学院",
        program: "专业硕士 · 电子信息",
        dates: "预计 2027 年 9 月入学",
        status: "拟录取",
        note: "已通过推荐免试获得拟录取资格。"
      }
    ],
    interests: [
      "计算机视觉",
      "深度学习",
      "生成图像检测",
      "感知伪影定位",
      "多模态大语言模型"
    ],
    publications: [
      {
        title: "基于零样本学习的高分遥感影像棚户区识别系统",
        details: "《电子制作》 · 2026 年 · 第一作者",
        status: "已发表",
        link: "DOI 10.16589/j.cnki.cn11-3571/tn.2026.03.020",
        url: "https://doi.org/10.16589/j.cnki.cn11-3571/tn.2026.03.020"
      }
    ],
    patents: [
      {
        title: "一种面向城市场景的遥感影像提取方法及系统",
        details: "第一发明人",
        status: "专利申请已公开",
        link: "CN121962634A",
        url: "https://patents.google.com/patent/CN121962634A/zh"
      }
    ],
    projects: [
      {
        title: "基于预训练模型的生成图像伪影检测",
        type: "本科毕业设计",
        status: "进行中",
        topics: [
          "基于预训练视觉模型定位生成图像伪影。",
          "使用 Swin Transformer 和 UPerNet 进行像素级预测。",
          "复现 PAL 模型并开展生成图像伪影定位实验。",
          "探索多模态大模型在视觉语义异常分析中的应用。"
        ]
      }
    ],
    honorsSummary: "我在这些竞赛中主要从事嵌入式系统相关实践。",
    honors: [
      ["国家二等奖", "全国大学生电子设计竞赛"],
      ["国家一等奖", "蓝桥杯 · 单片机相关赛项"],
      ["黑龙江赛区一等奖（第 1 名）", "蓝桥杯 · 单片机相关赛项"]
    ]
  }
};
