/*
  只需要修改这个文件里的引号内容，然后保存并刷新网页。
  不要修改等号左边的英文名称。
*/

const content = {
  name: "夏语婕",
  heroIntro: "从财务逻辑到智能工作流。我用数据、模型和清晰表达，将复杂的业务问题转化为可以行动的判断。",
  profileRole: "财务分析 · 数据可视化 · AI 应用",
  profileSchool: "西交利物浦大学 · 会计学（ACCA）",
  aboutTitle: "把财务视角<br>变成行动判断。",
  aboutFirst: "我是夏语婕，主修会计学（ACCA），对财务的兴趣不止于报表本身，更在于理解数字背后的业务逻辑。我的经历覆盖审计、共享服务、经营分析和财务控制；我也持续将 Power BI、Python 与 AI 工作流用于提升分析和沟通效率。",
  aboutSecond: "我希望成为能理解业务、能建立模型，也能用清晰故事推动决策的财务分析者。",
  capabilityTitle: "数据工具与方法",
  capabilityIntro: "展示数据分析的技术过程：从数据提取、清洗、查询到可复现的分析输出。",
  profileStats: [
    { value: "GPA 3.86 / 4.0", label: "成绩　专业前 5%" },
    { value: "一等奖学金", label: "学术荣誉" },
    { value: "IELTS 7.0", label: "英语沟通与协作" }
  ],
  skills: [
    { name: "Python & WRDS", detail: "DATA EXTRACTION / CLEANING / ANALYSIS" },
    { name: "SQL", detail: "QUERY / JOIN / AGGREGATION" },
    { name: "R", detail: "STATISTICS / VISUALIZATION" }
  ],
  capabilityDetails: [
    {
      title: "Python & WRDS", label: "数据提取 · 清洗 · 映射", text: "使用 Python、pandas 和 WRDS 提取财务数据，完成字段映射、时间筛选、清洗与可复现的分析处理。", tools: "Python · pandas · WRDS", image: "assets/portfolio/page-07-image-1.png", caption: "Python / WRDS 财务数据处理代码截图"
    },
    {
      title: "SQL", label: "查询 · 连接 · 汇总", text: "基于订单、用户与访问记录等业务数据表，完成基础查询、去重、聚合统计、多表关联与分组分析，并输出可复核的查询结果。", tools: "SELECT · DISTINCT · JOIN · GROUP BY", images: [
        { src: "assets/portfolio/page-03-image-1.png", caption: "SQL 基础查询与聚合统计" },
        { src: "assets/portfolio/page-03-image-2.png", caption: "SQL 去重与多表连接" },
        { src: "assets/portfolio/page-03-image-3.png", caption: "SQL 分组汇总与结果输出" },
        { src: "assets/portfolio/page-03-image-4.png", caption: "SQL 条件筛选与业务标签" }
      ]
    },
    {
      title: "R", label: "统计 · 回归 · 预测", text: "使用 R 完成 OLS 简单线性回归，通过 lm() 建模并解读系数、p 值与 R²；再使用 predict() 进行单点和批量样本外预测，完成实证建模与结果分析。", tools: "lm() · summary() · predict() · OLS", image: "assets/portfolio/page-07-image-3.png", caption: "R 语言：OLS 回归建模、统计输出与样本外预测"
    }
  ],
  works: [
    { number: "01 / DATA VISUALIZATION", title: "预算与成本<br>控制看板", description: "Actual · Forecast · Budget 三维复盘，服务滚动预测与预算评审。", tag: "POWER BI · SIEMENS" },
    { number: "02 / AI APPLICATION", title: "AI 驱动的<br>分析工作流", description: "三个 Coze Agent 覆盖研究、杜邦分析与可视化，并延伸至真实网页交付。", tag: "COZE · WORKBUDDY" },
    { number: "03 / FINANCIAL MODELING", title: "经营预测与<br>盈利模型", description: "整合项目收入、成本结构与毛利假设，支撑经营目标拆解。", tag: "EXCEL · COMAC" },
    { number: "04 / DATA VISUALIZATION", title: "AP KPI<br>Dashboard", description: "准时付款、逾期发票与 GR/IR 核心指标，一屏掌握运营表现。", tag: "POWER BI · MERCK" }
  ],
  honors: [
    { year: "2026", title: "德勤 A&A<br>项目参与者、最佳个人奖、2027届校招Offer获得者" },
    { year: "2025", title: "ERP 商业模拟竞赛<br>第一名" },
    { year: "2025", title: "上海市“信保杯”<br>二等奖" },
    { year: "2023 — 2025", title: "校内<br>学术一等奖学金" },
    { year: "LEADERSHIP", title: "西交利物浦大学<br>万事通社团外联部长" },
    { year: "LANGUAGE", title: "IELTS<br>7.0" }
  ],
  honorDetails: [
    {
      title: "德勤 A&A 最佳个人奖", label: "2026 · 德勤 A&A 项目", text: "针对 IPO 存货盘点设计 60 分钟现场执行方案，覆盖 5 类高风险场景，搭建涵盖双向抽样测试、封签控制及仓库台账核查的三方控制框架，强化存货盘点的完整性与准确性。", images: [{ src: "assets/portfolio/page-09-image-1.png", caption: "德勤 A&A 项目展示" }, { src: "assets/portfolio/page-09-image-2.png", caption: "德勤 A&A 活动现场" }, { src: "assets/portfolio/page-09-image-3.png", caption: "德勤 A&A 团队合影" }]
    },
    {
      title: "ERP 商业模拟竞赛 · 第一名", label: "2025 · 团队商业模拟", text: "通过商业模拟完成团队经营决策与分析展示，获得第一名。", image: "assets/erp-business-simulation.png", caption: "ERP 商业模拟竞赛：经营数据与团队对比界面"
    },
    {
      title: "上海市“信保杯”二等奖", label: "2025 · 保险设计大赛", text: "上海市大学生风险管理与保险创新创意“信保杯”大赛，围绕商业健康险驱动生物医药产业创新、提升创新药可及性主题完成保险产品完整方案设计，斩获上海市二等奖。", images: [{ src: "assets/portfolio/page-09-image-7.png", caption: "保险产品方案：竞品对比分析" }, { src: "assets/portfolio/page-09-image-8.png", caption: "保险产品方案：服务体系与发展规划" }, { src: "assets/portfolio/page-09-image-9.png", caption: "“信保杯”项目展示现场" }, { src: "assets/portfolio/page-09-image-10.png", caption: "“信保杯”二等奖获奖证书" }]
    },
    {
      title: "校内一等奖学金", label: "2025/26 · 2026/27", text: "西交利物浦大学学术卓越奖，表彰专业年级前 5% 的持续学术表现。", images: [{ src: "assets/portfolio/page-11-image-6.png", caption: "2025/26 University Academic Excellence Award" }, { src: "assets/portfolio/page-11-image-7.png", caption: "2026/27 University Academic Excellence Award" }]
    },
    {
      title: "万事通社团 · 外联部主管", label: "LEADERSHIP", text: "统筹 200+ 学生社团的对接与活动支持，并推动校外合作及资源拓展；通过招募机制与成员培训优化，完成 60+ 候选人面试、10+ 成员培养，助力组织跻身校内规模前五，成员满意度保持 95% 以上。", image: "assets/portfolio/page-12-image-2.jpg", caption: "外联部主管任职证明"
    },
    {
      title: "IELTS 7.0", label: "LANGUAGE", text: "IELTS Academic 总分 7.0：阅读 8.0，听力 6.5，写作 6.5，口语 6.0。", image: "assets/portfolio/page-11-image-3.png", caption: "IELTS Academic Test Report Form"
    }
  ],
  contact: {
    title: "一起把想法<br>变成洞见。",
    text: "如需查看完整作品、获取尚未公开的项目材料或展开交流，欢迎通过邮件或手机联系。",
    email: "yujiexiaaa@163.com",
    phone: "13858377824",
    portfolioUrl: "https://www.kdocs.cn/l/cqldFpKOmtGY"
  },
  experiences: [
    {
      company: "西门子（中国）有限公司",
      role: "财务控制实习生",
      date: "2026.04 — 2026.10",
      location: "苏州",
      bullets: [
        "基于实际发生费用，支持月度、季度Forecast及年度Budget编制，持续滚动更新全年Forecast；统筹100+个财务科目费用及现金流数据，跟踪预算执行进度，提示预算执行风险，为业务部门决策提供支持。",
        "通过核对SAP、Smart Report和V8数据，追踪成本中心、会计科目及分摊依据，分析30+个部门的成本结构及费用分摊情况，主动联动业务部门拆解偏差根因并提供说明，确保费用合理支出有效，提升预测可靠性。",
        "与IT部门协作搭建Power BI预算与控制看板，建立Actual–Forecast–Budget分析框架，通过Cost Bridge拆解人员、采购、差旅及其他运营成本变动，替代Excel手工报表，提升资源配置效率。"
      ]
    },
    {
      company: "中国商飞 · 5G 工业创新中心",
      role: "战略研究与经营分析实习生",
      date: "2026.01 — 2026.03",
      location: "上海",
      bullets: [
        "搭建2026年经营预测及盈利模型，整合项目收入、成本结构及毛利率假设，按项目类型拆解收入与成本并测算项目盈利水平，推动年度预算编制与经营目标拆解落地。",
        "基于历史成本分摊比例、项目排期及薪资基准，协助编制月度成本预测，并结合项目工作量测算人力需求，识别产能缺口，支撑项目资源调配与招聘规划决策。",   
      ]
    },
    {
      company: "默克集团 Merck",
      role: "应付账款财务实习生",
      date: "2025.07 — 2025.10",
      location: "上海",
      bullets: [
        " 参与P2P采购付款流程合规质量，熟练使用SAP跟进300+笔供应商发票，执行PO‑GR‑IR三方校验，处理多PO与发票交叉匹配类复杂异常，规避账务错配风险，确保供应商账务与付款准确合规。",
        "设计并维护Power BI费用管理看板，跟踪1000+份发票的按时付款率、逾期未清发票、GR/IR余额及发票处理量，帮助团队识别流程瓶颈并优先处理异常事项。",
        "基于 K2 完成发票流转、单据归档与税务申报，保障处理结果可追溯。"
      ]
    },
    {
      company: "容诚会计师事务所",
      role: "IPO 审计实习生",
      date: "2025.05 — 2025.07",
      location: "北京",
      bullets: [
        "独立核查医疗企业及高管银行流水3000+笔，追踪大额及异常资金流向，重点核查关联方交易，并结合函证结果、财务数据及IPO申报材料进行交叉验证，确保申报材料真实性。",
        "审阅100+份合同及相关凭证，核查交易背景、合同条款及支持性材料；独立开展管理层访谈，并协调证券中介、律师及客户管理层完成资料核验，强化审计证据充分性与结论可信度。",
      ]
    },
    {
      company: "中兴华会计师事务所",
      role: "年度审计实习生",
      date: "2024.12 — 2025.02",
      location: "上海 ",
      bullets: [
        "编制涵盖700+笔账务记录的审计工作底稿，抽查500+份凭证，执行合同、发票及审批材料的勾稽核对，识别异常事项并提交高级项目成员复核。",
        "执行存货及固定资产、银行存款等审计程序，包括业务流程穿行测试及资产盘点；设计审计进度跟踪清单，跟踪待获取资料及各项程序完成情况，提升项目执行效率。",
      ]
    }
  ],
  projects: {
    "project-budget.html": {
      title: "预算与成本控制看板｜夏语婕", label: "01 / DATA VISUALIZATION · SIEMENS", heading: "预算与成本<br>控制看板", intro: "将多财年 Actual、Forecast、Budget 放入同一套业务语境，帮助管理层从成本变化中快速识别问题、讨论行动。",
      meta: [["角色", "财务控制实习生"], ["工具", "Power BI · Excel · Cost Bridge"], ["可见性", "内部项目，截图展示"]],
      summary: "在西门子财务控制实习期间，联合 IT 部门协作开发。后台 Excel 数据更新驱动自动刷新；看板一体化完成多财年 Actual、Forecast、Budget 的成本桥趋势拆解、人员编制变化与人效指标复盘，支撑年度预算评审、滚动预测与跨职能成本管控决策。",
      images: [{ src: "assets/powerbi-0.jpg", caption: "Power BI 预算与成本控制看板（已脱敏）" }],
      captions: ["Power BI 看板截图 · 已对敏感数字做模糊处理"]
    },
    "project-agent.html": {
      title: "AI 驱动的分析工作流｜夏语婕", label: "02 / AI           APPLICATION · COZE", heading: "AI 驱动的<br>分析工作流", intro: "以三个 Coze Agent 覆盖研究、财务分析与可视化，并将 AI 初稿转化为可交付的独立网页成果。",
      meta: [["角色", "独立完成 Agent 设计与网页交付"], ["工具", "Coze · Python · WorkBuddy"], ["范围", "财务研究 · 杜邦分析 · 数据可视化 · 网页交付"]],
      summary: "项目由三个功能明确的 Coze Agent 构成：行业与公司研究、杜邦分析及预测、图表制作及数据可视化。除 Agent 设计外，我还将 WorkBuddy 生成的旅行方案初稿进行业务校正，并完成可编辑网页与方案对比模块的交付。",
      cases: [
        { number: "AGENT 01", title: "行业与公司研究", text: "面向投研与财务分析场景，完成行业概览、主要参与者、竞争格局与公司基本面研究，并输出结构化中英文分析报告。", image: "assets/portfolio/page-04-image-1.png", caption: "行业与公司研究 Agent：工作流配置与中英文输出" },
        { number: "AGENT 02", title: "杜邦分析及预测", text: "调用财务比率分析工具，提取上市公司及可比公司的关键指标，完成 ROE、利润率等维度的杜邦拆解、对比与预测分析。", image: "assets/portfolio/page-05-image-1.png", caption: "杜邦分析 Agent：财务比率表与预测输出" },
        { number: "AGENT 03", title: "图表制作及数据可视化", text: "读取 Excel 财务数据并生成趋势图和可视化解读，将数据处理、图表输出与分析表达连接为可复用的工作步骤。", image: "assets/portfolio/page-05-image-2.png", caption: "图表制作 Agent：Excel 数据输入与趋势图输出" },
        { number: "DELIVERY PRACTICE", title: "多方案旅行出行设计", text: "在西门子实习项目中，为业务导师制作多套旅行方案。使用 WorkBuddy 处理初稿后，修正路线、时间与预算的不合理之处；再获取可编辑源文件，完成页面及方案横向对比模块设计，最终输出独立网页交付成果并获得导师认可。", image: "assets/travel-plan-delivery.png", caption: "多方案旅行出行网页：行程、住宿与费用明细的横向比对", url: "https://f1d3e22f9fb04e80aa72a1dc7dedc2e4.app.workbuddy.host", urlLabel: "查看旅行方案成品 ↗" }
      ]
    },
    "project-forecast.html": {
      title: "经营预测与盈利模型｜夏语婕", label: "03 / FINANCIAL MODELING · COMAC", heading: "经营预测与<br>盈利模型", intro: "从项目收入、成本结构与毛利率假设出发，将年度经营目标转化为可追踪、可讨论的量化模型。",
      meta: [["角色", "战略研究与经营分析实习生"], ["工具", "Excel · Financial Modeling"], ["可见性", "内部项目，暂不公开"]],
      summary: "在中国商飞 5G 工业创新中心实习期间搭建。模型结合历史收入数据与当前成本支出结构，对全年收入、成本费用、利润水平进行量化测算；并呈现不同业务模块的成本分摊逻辑，为管理层判断经营效益、资源分配提供数据依据。",
      images: [{ src: "assets/operating-forecast-model.png", caption: "2026 年利润测算表：收入、成本分摊与利润测算" }],
      captions: ["2026 年利润测算表：收入、成本分摊与利润测算"]
    },
    "project-merck.html": {
      title: "AP KPI Dashboard｜夏语婕", label: "04 / DATA VISUALIZATION · MERCK", heading: "AP KPI<br>Dashboard", intro: "将应付账款的关键运营指标放在同一视图，帮助团队快速定位付款与发票处理流程中的异常。",
      meta: [["角色", "财务 AP 实习生"], ["工具", "Power BI · SAP · Excel"], ["可见性", "内部项目，截图展示"]],
      summary: "在默克财务共享中心设计并维护。看板聚焦准时付款率、逾期未结发票率、GR/IR 不平衡率等核心指标，并按公司代码呈现已处理发票数量、付款延迟原因、未结发票数量及超 90 天的 GR/IR 不平衡金额。",
      images: [{ src: "assets/portfolio/page-02-image-1.png", caption: "AP KPI Dashboard 截图" }],
      captions: ["AP KPI Dashboard 截图"]
    }
  }
};

function setText(selector, value, html = false) {
  const element = document.querySelector(selector);
  if (!element) return;
  if (html) element.innerHTML = value;
  else element.textContent = value;
  if (element.dataset.zh !== undefined) element.dataset.zh = value;
}

function addExpandablePanels(triggerSelector, details, parentSelector, panelClass, inline = false) {
  const triggers = Array.from(document.querySelectorAll(triggerSelector));
  const parent = document.querySelector(parentSelector);
  if (!triggers.length || !parent) return;

  const panel = document.createElement("div");
  panel.className = `expand-panel ${panelClass}`;
  panel.hidden = true;
  if (!inline) parent.insertAdjacentElement("afterend", panel);

  triggers.forEach((trigger, index) => {
    const detail = details[index];
    if (!detail) return;
    trigger.classList.add("expand-trigger");
    trigger.tabIndex = 0;
    trigger.setAttribute("role", "button");
    trigger.setAttribute("aria-expanded", "false");

    const toggle = () => {
      const isOpen = trigger.classList.contains("is-open");
      triggers.forEach((item) => {
        item.classList.remove("is-open");
        item.setAttribute("aria-expanded", "false");
      });
      if (isOpen) {
        panel.stopGalleries?.();
        panel.hidden = true;
        panel.innerHTML = "";
        return;
      }
      trigger.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      if (inline) trigger.insertAdjacentElement("afterend", panel);
      panel.hidden = false;
      const images = detail.images || (detail.image ? [{ src: detail.image, caption: detail.caption }] : []);
      const gallery = images.length ? `
        <div class="gallery" data-gallery>
          <div class="gallery-viewport">
            ${images.map((image, imageIndex) => `<figure class="gallery-slide" ${imageIndex ? "hidden" : ""}><img src="${image.src}" alt="${image.caption}"><figcaption>${image.caption}</figcaption></figure>`).join("")}
          </div>
          ${images.length > 1 ? `<div class="gallery-controls"><button type="button" class="gallery-arrow" data-prev aria-label="上一张">←</button><div class="gallery-dots">${images.map((_, imageIndex) => `<button type="button" class="gallery-dot ${imageIndex ? "" : "is-current"}" data-dot="${imageIndex}" aria-label="第 ${imageIndex + 1} 张"></button>`).join("")}</div><button type="button" class="gallery-arrow" data-next aria-label="下一张">→</button></div>` : ""}
        </div>` : `<div class="expand-empty">相关项目材料待补充</div>`;
      panel.innerHTML = `
        <div class="expand-copy">
          <div class="expand-label">${detail.label}</div>
          <h3>${detail.title}</h3>
          <p>${detail.text}</p>
          <div class="expand-tools">${detail.tools || "项目与认可"}</div>
        </div>
        ${gallery}
      `;
      panel.stopGalleries?.();
      const stopGalleries = [];
      panel.querySelectorAll("[data-gallery]").forEach((galleryElement) => {
        const slides = Array.from(galleryElement.querySelectorAll(".gallery-slide"));
        const dots = Array.from(galleryElement.querySelectorAll(".gallery-dot"));
        let current = 0;
        const show = (next) => {
          current = (next + slides.length) % slides.length;
          slides.forEach((slide, slideIndex) => { slide.hidden = slideIndex !== current; });
          dots.forEach((dot, dotIndex) => dot.classList.toggle("is-current", dotIndex === current));
        };
        galleryElement.querySelector("[data-prev]")?.addEventListener("click", () => show(current - 1));
        galleryElement.querySelector("[data-next]")?.addEventListener("click", () => show(current + 1));
        dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => show(dotIndex)));
        if (slides.length > 1) {
          let timer;
          const start = () => { timer = window.setInterval(() => show(current + 1), 1000); };
          const stop = () => { window.clearInterval(timer); };
          galleryElement.addEventListener("mouseenter", stop);
          galleryElement.addEventListener("mouseleave", start);
          galleryElement.addEventListener("focusin", stop);
          galleryElement.addEventListener("focusout", start);
          start();
          stopGalleries.push(stop);
        }
      });
      panel.stopGalleries = () => stopGalleries.forEach((stop) => stop());
    };
    trigger.addEventListener("click", toggle);
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
}

function addProjectViewer() {
  const cards = Array.from(document.querySelectorAll(".work"));
  const keys = ["project-budget.html", "project-agent.html", "project-forecast.html", "project-merck.html"];
  if (!cards.length || document.querySelector(".project-viewer")) return;
  const viewer = document.createElement("div");
  viewer.className = "project-viewer";
  viewer.hidden = true;
  viewer.innerHTML = '<div class="viewer-backdrop"></div><section class="viewer-sheet" role="dialog" aria-modal="true"></section>';
  document.body.appendChild(viewer);
  const sheet = viewer.querySelector(".viewer-sheet");
  let active = 0;
  const close = () => { viewer.hidden = true; document.body.classList.remove("viewer-open"); };
  const render = (index) => {
    active = (index + keys.length) % keys.length;
    const project = content.projects[keys[active]];
    const media = project.cases
      ? `<div class="viewer-cases">${project.cases.map((item) => `<article class="viewer-case"><div><span>${item.number}</span><h3>${item.title}</h3><p>${item.text}</p>${item.url ? `<a class="viewer-external" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.urlLabel}</a>` : ""}</div>${item.image ? `<figure><img src="${item.image}" alt="${item.caption}"><figcaption>${item.caption}</figcaption></figure>` : `<div class="viewer-case-placeholder">INDEPENDENT<br>WEB DELIVERY</div>`}</article>`).join("")}</div>`
      : `<div class="viewer-gallery">${(project.images || []).map((item) => `<figure><img src="${item.src}" alt="${item.caption}"><figcaption>${item.caption}</figcaption></figure>`).join("")}</div>`;
    sheet.innerHTML = `<div class="viewer-top"><span>${project.label}</span><button class="viewer-close" type="button">×</button></div><div class="viewer-heading"><h2>${project.heading}</h2><p>${project.intro}</p></div><div class="viewer-meta">${project.meta.map((item) => `<div><b>${item[0]}</b><br>${item[1]}</div>`).join("")}</div><div class="viewer-summary"><h3>项目简介</h3><p>${project.summary}</p></div>${media}<div class="viewer-nav"><button type="button" data-prev>← 上一个</button><span>${active + 1} / ${keys.length}</span><button type="button" data-next>下一个 →</button></div>`;
    sheet.querySelector(".viewer-close").addEventListener("click", close);
    sheet.querySelector("[data-prev]").addEventListener("click", () => render(active - 1));
    sheet.querySelector("[data-next]").addEventListener("click", () => render(active + 1));
  };
  cards.forEach((card, index) => card.addEventListener("click", (event) => { event.preventDefault(); render(index); viewer.hidden = false; document.body.classList.add("viewer-open"); }));
  viewer.querySelector(".viewer-backdrop").addEventListener("click", close);
  document.addEventListener("keydown", (event) => { if (!viewer.hidden && event.key === "Escape") close(); });
}

function applyContent() {
  setText(".brand", content.name);
  setText(".name-mark", content.name);
  setText(".lead", content.heroIntro);
  setText(".profile p", content.profileRole);
  setText("#about h2", content.aboutTitle, true);
  setText("#about .intro", content.aboutFirst);
  const aboutParagraphs = document.querySelectorAll("#about .intro");
  if (aboutParagraphs[1]) aboutParagraphs[1].textContent = content.aboutSecond;
  setText("#capabilities h2", content.capabilityTitle);
  setText("#capabilities .intro", content.capabilityIntro);

  const profileStatItems = Array.from(document.querySelectorAll(".profile-stats div"));
  profileStatItems.forEach((stat, index) => {
    const item = content.profileStats[index];
    if (item) stat.innerHTML = `<strong>${item.value}</strong>${item.label}`;
  });
  profileStatItems.slice(content.profileStats.length).forEach((stat) => stat.remove());
  document.querySelectorAll(".skill").forEach((skill, index) => {
    const item = content.skills[index];
    if (!item) {
      skill.remove();
      return;
    }
    skill.querySelector("span").textContent = item.name;
    skill.querySelector("small").textContent = item.detail;
  });
  document.querySelectorAll(".work").forEach((work, index) => {
    const item = content.works[index];
    if (!item) return;
    work.querySelector(".num").textContent = item.number;
    work.querySelector("h3").innerHTML = item.title;
    work.querySelector("p").textContent = item.description;
    work.querySelector(".tag").textContent = item.tag;
  });
  document.querySelectorAll(".honor").forEach((honor, index) => {
    const item = content.honors[index];
    if (!item) return;
    honor.querySelector("small").textContent = item.year;
    honor.querySelector("strong").innerHTML = item.title;
  });
  setText(".contact h2", content.contact.title, true);
  setText(".contact p", content.contact.text);
  const email = document.querySelector(".contact .primary");
  if (email) email.href = `mailto:${content.contact.email}`;
  const actions = document.querySelector(".contact .actions");
  if (actions && content.contact.phone && !actions.querySelector(".phone-contact")) {
    const phone = document.createElement("a");
    phone.className = "button phone-contact";
    phone.href = `tel:${content.contact.phone}`;
    phone.dataset.zh = `电话 · ${content.contact.phone}`;
    phone.dataset.en = `PHONE · ${content.contact.phone}`;
    phone.textContent = phone.dataset.zh;
    actions.insertBefore(phone, email ? email.nextSibling : actions.firstChild);
  }
  const portfolio = document.querySelector(".contact .button:not(.primary):not(.phone-contact)");
  if (portfolio) {
    portfolio.href = "#works";
    portfolio.removeAttribute("target");
    portfolio.textContent = "查看代表作品";
    portfolio.dataset.zh = "查看代表作品";
    portfolio.dataset.en = "VIEW SELECTED WORK";
  }

  refineHomepageHeader();

  addExpandablePanels(".skill", content.capabilityDetails, ".skills", "capability-panel", true);
  addExpandablePanels(".honor", content.honorDetails, ".honors", "honor-panel");
  addProjectViewer();

  const timeline = document.querySelector("#experience .timeline");
  let roles = Array.from(document.querySelectorAll("#experience .role"));
  while (timeline && roles.length < content.experiences.length) {
    const duplicate = roles[roles.length - 1].cloneNode(true);
    timeline.appendChild(duplicate);
    roles.push(duplicate);
  }

  roles.forEach((role, index) => {
    const item = content.experiences[index];
    if (!item) return;
    role.querySelector(".date").textContent = item.date;
    role.querySelector("h3").textContent = item.company;
    let roleTitle = role.querySelector(".role-title");
    if (!roleTitle) {
      roleTitle = document.createElement("div");
      roleTitle.className = "role-title";
      role.querySelector("h3").insertAdjacentElement("afterend", roleTitle);
    }
    roleTitle.textContent = item.role;
    role.querySelector(".place").textContent = item.location;
    const list = role.querySelector("ul");
    if (list) list.innerHTML = item.bullets.map((bullet) => `<li>${bullet}</li>`).join("");
  });
}

function refineHomepageHeader() {
  const profile = document.querySelector(".profile");
  const links = document.querySelector(".links");
  if (!profile || !links) return;

  if (!document.querySelector("#homepage-header-refinement")) {
    const style = document.createElement("style");
    style.id = "homepage-header-refinement";
    style.textContent = `
      .profile{justify-content:flex-start;text-align:left}
      .profile .name-mark{font-size:clamp(76px,9.5vw,138px);line-height:.8;letter-spacing:0;text-align:left}
      .profile .profile-role{margin:30px 0 0;font:600 clamp(20px,1.85vw,26px)/1.45 Arial;color:var(--i);letter-spacing:-.04em}
      .profile .profile-summary{margin:22px 0 0;padding:22px 0 0;border-top:1px solid #9aa89f;color:var(--i)}
      .profile .profile-summary span{display:block;font:600 10px/1.4 Arial;letter-spacing:.14em;color:var(--a)}
      .profile .profile-summary strong{display:block;margin-top:7px;font:600 clamp(20px,2vw,28px)/1.18 Arial;letter-spacing:-.04em;color:inherit}
      .profile .profile-summary em{display:block;margin-top:6px;font:14px/1.45 Arial;color:#42504a;font-style:normal}
      .profile .profile-stats{margin-top:42px;border-top:0;grid-template-columns:repeat(3,1fr)}
      .profile .profile-stats div{padding:0 12px;font-size:11px}
      .profile .profile-stats div:first-child{padding-left:0}
      .profile .profile-stats div+div{border-left:1px solid #9aa89f}
      .profile .profile-stats strong{font-size:15px;letter-spacing:-.03em}
      .role .role-title{margin:0 0 12px;font:600 11px/1.4 Arial;letter-spacing:.1em;color:var(--a)}
      .viewer-external{display:inline-block;margin-top:20px;padding:10px 12px;border:1px solid var(--i);font:600 11px/1.4 Arial;letter-spacing:.06em;text-decoration:none}
      .viewer-external:hover{background:var(--i);color:var(--p)}
      .viewer-case-placeholder{min-height:210px;display:grid;place-items:center;background:#e6e9e1;border:1px solid var(--l);color:var(--a);font:600 14px/1.5 Arial;letter-spacing:.12em;text-align:center}
      .profile .quick{margin-top:22px}
      @media(max-width:760px){.profile .name-mark{font-size:18vw}.profile .profile-role{font-size:20px}.profile .profile-stats{grid-template-columns:repeat(3,1fr);margin-top:30px}.profile .profile-stats div{padding:0 8px}.profile .profile-stats strong{font-size:13px}}
    `;
    document.head.appendChild(style);
  }

  const profileBody = profile.lastElementChild;
  const role = profileBody.querySelector("p");
  role.classList.add("profile-role");

  if (!profileBody.querySelector(".profile-summary")) {
    const summary = document.createElement("div");
    summary.className = "profile-summary";
    summary.innerHTML = `<span data-zh="教育背景" data-en="EDUCATION">教育背景</span><strong data-zh="西交利物浦大学" data-en="Xi'an Jiaotong-Liverpool University">西交利物浦大学</strong><em data-zh="会计学（ACCA）　2023—2027" data-en="Accounting (ACCA)　2023—2027">会计学（ACCA）　2023—2027</em>`;
    role.insertAdjacentElement("afterend", summary);
  }

  profile.querySelector(".quick")?.remove();

  links.querySelectorAll("a").forEach((link) => link.remove());
  const languageButton = links.querySelector("#lang");
  [
    ["#experience", "经历", "EXPERIENCE"],
    ["#direction", "方向", "DIRECTION"],
    ["#works", "作品", "WORK"],
    ["#capabilities", "能力", "CAPABILITIES"],
    ["#honors", "认可", "RECOGNITION"],
    ["#contact", "联系", "CONTACT"]
  ].forEach(([href, zh, en]) => {
    const link = document.createElement("a");
    link.href = href;
    link.dataset.zh = zh;
    link.dataset.en = en;
    link.textContent = zh;
    links.insertBefore(link, languageButton);
  });
}

function applyProjectContent() {
  const project = content.projects[location.pathname.split("/").pop()];
  if (!project) return false;
  document.title = project.title;
  setText(".label", project.label);
  setText("h1", project.heading, true);
  setText(".intro", project.intro);
  document.querySelectorAll(".meta div").forEach((block, index) => {
    const item = project.meta[index];
    if (item) block.innerHTML = `<strong>${item[0]}</strong><br>${item[1]}`;
  });
  setText(".body p", project.summary);
  document.querySelectorAll("figcaption").forEach((caption, index) => {
    if (project.captions && project.captions[index]) caption.textContent = project.captions[index];
  });
  const showcase = document.querySelector(".showcase");
  if (showcase && project.images && project.images.length) {
    showcase.innerHTML = `<h2>作品展示</h2>${project.images.map((item) => `<figure class="image"><img src="${item.src}" alt="${item.caption}"><figcaption class="caption">${item.caption}</figcaption></figure>`).join("")}`;
  }
  if (project.cases) {
    const oldCases = document.querySelector(".project-cases");
    if (oldCases) oldCases.remove();
    const cases = document.createElement("section");
    cases.className = "project-cases";
    cases.innerHTML = `<h2>AI 应用案例</h2>${project.cases.map((item) => `
      <article class="ai-case">
        <div class="case-copy"><div class="case-number">${item.number}</div><h3>${item.title}</h3><p>${item.text}</p>${item.url ? `<a class="link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.urlLabel}</a>` : ""}</div>
        ${item.image ? `<figure><img src="${item.image}" alt="${item.caption}"><figcaption>${item.caption}</figcaption></figure>` : `<div class="case-delivery">INDEPENDENT<br>WEB DELIVERY</div>`}
      </article>`).join("")}`;
    document.querySelector(".body")?.insertAdjacentElement("afterend", cases);
    const showcase = document.querySelector(".showcase");
    if (showcase) showcase.hidden = true;
  }
  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  if (!applyProjectContent()) applyContent();
});
