(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentLang = "en";
  try {
    const saved = localStorage.getItem("eeafford_lang");
    if (saved === "zh" || saved === "en") currentLang = saved;
  } catch {}

  const I18N = {
    en: {
      _title: "EEAfford: A Benchmark for Multi-End-Effector 3D Affordance Grounding",
      _toggleLabel: "中文",
      _toggleAria: "Switch to Chinese",
      _feasible: "Feasible",
      _infeasible: "Infeasible",
      _copyBib: "Copy BibTeX",
      _copiedBib: "Copied ✓",
      _toastCopied: "BibTeX copied to clipboard",
      "nav.abstract": "Abstract",
      "nav.benchmark": "Benchmark",
      "nav.interactive": "Interactive",
      "nav.method": "Method",
      "nav.experiments": "Experiments",
      "nav.citation": "Citation",
      "hero.status": "Accepted · Camera-Ready",
      "hero.title": "EEAfford: A Benchmark for<br /><span class=\"accent-word\">Multi-End-Effector</span> 3D Affordance Grounding",
      "hero.authors": "Zeqi Liu<sup>1,2</sup><span class=\"author-sep\">·</span>Rongjiang Zhu<sup>1,2</sup><span class=\"author-sep\">·</span>Junyu Chen<sup>1</sup><span class=\"author-sep\">·</span>Shuo Yang<sup>2*</sup><span class=\"author-sep\">·</span>Xinxiao Wu<sup>1,2*</sup>",
      "hero.affiliations": "<div><sup>1</sup>Beijing Laboratory of Intelligent Information Technology, School of Computer Science and Technology, Beijing Institute of Technology</div><div><sup>2</sup>Guangdong Provincial Laboratory of Machine Perception and Intelligent Computing, Shenzhen MSU-BIT University</div><div><sup>*</sup>Corresponding authors: <a href=\"mailto:yangshuo@smbu.edu.cn\">yangshuo@smbu.edu.cn</a> · <a href=\"mailto:wuxinxiao@bit.edu.cn\">wuxinxiao@bit.edu.cn</a></div>",
      "btn.paper": "Paper",
      "btn.code": "Code",
      "btn.dataset": "Dataset",
      "btn.checkpoints": "Checkpoints",
      "fig1.caption": "<strong>Figure 1.</strong> Comparison of conventional single-region grounding and multi-end-effector grounding on the same knife point cloud. (a) The conventional source dataset provides a single grasp-affordance mask. (b) For the task <em>lift</em>, EEAfford provides an end-effector-specific target mask and feasibility state for each candidate type. Point clouds are subsampled for visualization only.",
      "abstract.heading": "Abstract",
      "abstract.text": "Existing methods for 3D affordance grounding typically assume a fixed end-effector and predict only a single object region relevant to a specific task. However, in real-world robotic manipulation scenarios, different end-effectors may need to interact with different regions of the same object, and for certain end-effectors, there may be no valid manipulation targets for a given task. Existing benchmarks typically provide only a single target region for each object-task pair, failing to support the joint evaluation of multiple candidate end-effectors for practical applications. In this paper, we propose a new task, <em>multi-end-effector 3D affordance grounding</em>, which requires predicting a point-level affordance mask and a feasibility score for each candidate end-effector. To address this task, we construct the End-Effector Affordance Benchmark (EEAfford), containing four common end-effector types, 1,558 objects, five manipulation tasks, and 24,928 aligned object-task-end-effector records. Of these, 6,816 are feasible records with valid target regions, whereas 18,112 are infeasible records with empty target masks. We provide a compact reference model, EECF-Net, built upon PointNeXt, and evaluate the impact of key design choices through controlled variants. Experimental results demonstrate the importance of modeling both &ldquo;where each end-effector can act&rdquo; and &ldquo;whether a valid target exists&rdquo; for multi-end-effector robotic manipulation. The code is available at <a href=\"https://github.com/N6isy/EEAfford\" target=\"_blank\" rel=\"noopener noreferrer\">https://github.com/N6isy/EEAfford</a>.",
      "benchmark.heading": "Benchmark",
      "benchmark.intro": "We construct EEAfford by aligning end-effector-specific affordance masks and feasibility labels under the same object-task condition, consisting of two stages: source and scope alignment and record-level supervision.",
      "fig2.caption": "<strong>Figure 2.</strong> The pipeline for EEAfford data generation. Source and scope alignment filters source objects and selects the retained task-end-effector combinations. Record-level supervision then annotates each retained record with either an end-effector-specific target mask or an infeasibility label.",
      "fig3.caption": "<strong>Figure 3.</strong> EEAfford dataset characteristics. <strong>(a)</strong> Feasibility rate across task-end-effector combinations. Hatched cells denote combinations outside the benchmark scope. <strong>(b)</strong> Distribution of mask area among feasible records, measured over the 2,048 input points. <strong>(c)</strong> Mean pairwise mask IoU on object-task pairs where both end-effectors are feasible.",
      "tbl1.col.dataset": "Dataset",
      "tbl1.col.objects": "3D<br />objects",
      "tbl1.col.ann": "Native<br />annotations",
      "tbl1.col.query": "External<br />query",
      "tbl1.col.mask": "Point-level<br />mask",
      "tbl1.col.multiee": "Multi-EE<br />support",
      "tbl1.col.feas": "EE<br />feasibility",
      "tbl1.col.aligned": "Aligned EE<br />masks",
      "tbl1.col.neg": "Explicit<br />negatives",
      "tbl1.caption": "<strong>Table 1.</strong> Comparison with representative object-level 3D part, affordance, and grounding datasets (EE: end-effector).",
      "tbl2.col.stat": "Statistic",
      "tbl2.col.num": "Number",
      "tbl2.r1": "Objects",
      "tbl2.r2": "Categories",
      "tbl2.r3": "Manipulation tasks",
      "tbl2.r4": "End-effector types",
      "tbl2.r5": "Object-task pairs",
      "tbl2.r6": "Object-task-end-effector records",
      "tbl2.r7": "Feasible records",
      "tbl2.r8": "Infeasible records",
      "tbl2.caption": "<strong>Table 2.</strong> Dataset statistics of EEAfford.",
      "viewer.heading": "Interactive Examples",
      "viewer.intro": "Drag to rotate real subsampled point clouds (task: <em>lift</em>) and switch candidate end-effectors.",
      "obj.suitcase": "Suitcase",
      "obj.kettle": "Kettle",
      "obj.mug": "Mug",
      "obj.scissors": "Scissors",
      "viewer.hint": "Drag to rotate · Scroll disabled",
      "ee.gripper": "Gripper",
      "ee.suction": "Suction",
      "ee.hook": "Hook",
      "ee.dex": "Dex. hand",
      "viewer.note": "Subsampled visualization-only examples from the train/validation splits (no held-out evaluation samples; not a downloadable dataset release).",
      "method.intro": "We propose EECF-Net, a PointNeXt-based reference model consisting of a point-cloud encoder, a task encoder, an end-effector encoder, a point-query compatibility module, and separate localization and feasibility branches. The point-cloud encoder extracts point-level geometric features and global object representations, while the query encoder combines task and end-effector representations into candidate queries for mask prediction and feasibility estimation.",
      "fig4.caption": "<strong>Figure 4.</strong> Overview of EECF-Net.",
      "exp.heading": "Experiments",
      "fig5.caption": "<strong>Figure 5.</strong> Qualitative EECF-Net outputs across object&ndash;task and end-effector combinations, showing ground-truth (GT) and predicted (Pred) masks, point-level IoU, and feasibility decisions. FR indicates false rejection, and <em>p</em> denotes the predicted feasibility probability.",
      "tbl3.col.method": "Method",
      "tbl4.col.setting": "Setting",
      "tbl.group.loc": "Localization",
      "tbl.group.feas": "Feasibility",
      "tbl3.caption": "<strong>Table 3.</strong> Comparison of EECF-Net with OpenAD-adapted and All-at-Once on EEAfford. The best performance in each column is highlighted in <strong>bold</strong>.",
      "tbl4.caption": "<strong>Table 4.</strong> Comparison of EECF-Net with No-EE, Task-Union and Mask-Statistics on EEAfford. The best performance in each column is highlighted in <strong>bold</strong>.",
      "cite.heading": "Citation",
      "footer.funding": "This work was supported by the Shenzhen Science and Technology Program under Grant No. JCYJ20241202130548062, Guangdong Provincial Key Area Project of General Universities under Grant No. 2025ZDZX3049 and Grant No. 2024ZDZX1017.",
      "footer.links": "Code: <a href=\"https://github.com/N6isy/EEAfford\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/N6isy/EEAfford</a> · Dataset: <a href=\"https://huggingface.co/datasets/liuzhuoqing/EEAfford-Dataset\" target=\"_blank\" rel=\"noopener noreferrer\">HuggingFace</a> · Checkpoints: <a href=\"https://huggingface.co/liuzhuoqing/EEAfford-EECF-Net\" target=\"_blank\" rel=\"noopener noreferrer\">HuggingFace</a>",
    },
    zh: {
      _title: "EEAfford：面向多末端执行器的三维可供性定位基准",
      _toggleLabel: "EN",
      _toggleAria: "切换为英文",
      _feasible: "可行",
      _infeasible: "不可行",
      _copyBib: "复制 BibTeX",
      _copiedBib: "已复制 ✓",
      _toastCopied: "BibTeX 已复制到剪贴板",
      "nav.abstract": "摘要",
      "nav.benchmark": "基准数据集",
      "nav.interactive": "交互示例",
      "nav.method": "方法",
      "nav.experiments": "实验",
      "nav.citation": "引用",
      "hero.status": "已接收 · Camera-Ready",
      "hero.title": "EEAfford：面向<span class=\"accent-word\">多末端执行器</span>的<br />三维可供性定位基准",
      "hero.authors": "刘泽琦<sup>1,2</sup><span class=\"author-sep\">·</span>朱荣江<sup>1,2</sup><span class=\"author-sep\">·</span>陈俊宇<sup>1</sup><span class=\"author-sep\">·</span>杨硕<sup>2*</sup><span class=\"author-sep\">·</span>吴心筱<sup>1,2*</sup>",
      "hero.affiliations": "<div><sup>1</sup>北京理工大学 计算机学院 智能信息技术北京市重点实验室</div><div><sup>2</sup>深圳北理莫斯科大学 广东省机器感知与智能计算重点实验室</div><div><sup>*</sup>通讯作者：<a href=\"mailto:yangshuo@smbu.edu.cn\">yangshuo@smbu.edu.cn</a> · <a href=\"mailto:wuxinxiao@bit.edu.cn\">wuxinxiao@bit.edu.cn</a></div>",
      "btn.paper": "论文",
      "btn.code": "代码",
      "btn.dataset": "数据集",
      "btn.checkpoints": "模型权重",
      "fig1.caption": "<strong>图 1.</strong> 同一刀具点云上传统单区域定位与多末端执行器定位的对比。(a) 传统来源数据集仅提供单一抓取可供性掩码。(b) 对于 <em>lift</em>（提起）任务，EEAfford 为每类候选末端执行器分别提供专属目标掩码与可行性状态。点云仅作可视化降采样。",
      "abstract.heading": "摘要",
      "abstract.text": "现有的三维可供性定位方法通常假设末端执行器固定不变，仅预测与特定任务相关的单一物体区域。然而，在实际机器人操作场景中，不同的末端执行器往往需要与同一物体的不同区域交互，且对于特定末端执行器，给定任务下可能不存在有效的操作目标。现有基准通常仅为每个物体–任务对提供单一目标区域，难以支持多种候选末端执行器的联合评估。为此，我们提出一项新任务——<em>多末端执行器三维可供性定位</em>，要求为每类候选末端执行器预测点级可供性掩码与可行性得分。为支持该任务，我们构建了末端执行器可供性基准 EEAfford，涵盖 4 类常见末端执行器、1,558 个物体、5 类操作任务以及 24,928 条对齐的“物体–任务–末端执行器”记录，其中包含 6,816 条具有有效目标区域的可行记录和 18,112 条带空目标掩码的不可行记录。我们还基于 PointNeXt 提出了紧凑的参考模型 EECF-Net，并通过受控变体评估关键设计选择的影响。实验结果表明，同时建模“每个末端执行器可作用于何处”以及“是否存在有效目标”，对于多末端执行器机器人操作至关重要。代码已开源于 <a href=\"https://github.com/N6isy/EEAfford\" target=\"_blank\" rel=\"noopener noreferrer\">https://github.com/N6isy/EEAfford</a>。",
      "benchmark.heading": "基准数据集",
      "benchmark.intro": "我们在同一物体–任务条件下对齐各末端执行器的专属可供性掩码与可行性标签，以此构建 EEAfford。构建流程包含两个阶段：数据源与范围对齐、记录级监督。",
      "fig2.caption": "<strong>图 2.</strong> EEAfford 数据生成流程。数据源与范围对齐阶段筛选来源物体并确定保留的任务–末端执行器组合；记录级监督阶段为每条保留记录标注专属目标掩码或不可行性标签。",
      "fig3.caption": "<strong>图 3.</strong> EEAfford 数据集统计特性。<strong>(a)</strong> 各任务–末端执行器组合的可行率；斜线单元格表示超出基准范围的组合。<strong>(b)</strong> 可行记录的掩码面积分布（基于 2,048 个输入点统计）。<strong>(c)</strong> 双末端执行器同时可行时物体–任务对的平均成对掩码 IoU。",
      "tbl1.col.dataset": "数据集",
      "tbl1.col.objects": "三维<br />物体数",
      "tbl1.col.ann": "原生<br />标注数",
      "tbl1.col.query": "外部<br />查询",
      "tbl1.col.mask": "点级<br />掩码",
      "tbl1.col.multiee": "多执行器<br />支持",
      "tbl1.col.feas": "执行器<br />可行性",
      "tbl1.col.aligned": "对齐的<br />专属掩码",
      "tbl1.col.neg": "显式<br />负样本",
      "tbl1.caption": "<strong>表 1.</strong> 与代表性物体级三维部件、可供性及定位数据集的对比（EE：末端执行器）。",
      "tbl2.col.stat": "统计项",
      "tbl2.col.num": "数量",
      "tbl2.r1": "物体实例",
      "tbl2.r2": "物体类别",
      "tbl2.r3": "操作任务",
      "tbl2.r4": "末端执行器类型",
      "tbl2.r5": "物体–任务对",
      "tbl2.r6": "物体–任务–末端执行器记录",
      "tbl2.r7": "可行记录",
      "tbl2.r8": "不可行记录",
      "tbl2.caption": "<strong>表 2.</strong> EEAfford 数据集统计信息。",
      "viewer.heading": "交互示例",
      "viewer.intro": "拖拽可旋转真实降采样点云（任务：<em>lift</em> / 提起），并切换候选末端执行器查看专属掩码。",
      "obj.suitcase": "行李箱",
      "obj.kettle": "水壶",
      "obj.mug": "马克杯",
      "obj.scissors": "剪刀",
      "viewer.hint": "拖拽旋转 · 已禁用滚轮缩放",
      "ee.gripper": "夹爪",
      "ee.suction": "吸盘",
      "ee.hook": "挂钩",
      "ee.dex": "灵巧手",
      "viewer.note": "仅取自训练/验证集的降采样可视化示例（不包含留出评估集样本，亦不构成可下载的数据集发布）。",
      "method.intro": "我们提出基于 PointNeXt 的参考模型 EECF-Net，由点云编码器、任务编码器、末端执行器编码器、点–查询兼容性模块以及相互独立的定位分支与可行性分支组成。点云编码器提取点级几何特征与全局物体表征；查询编码器融合任务与末端执行器表征生成候选查询，分别用于点级掩码预测与可行性估计。",
      "fig4.caption": "<strong>图 4.</strong> EECF-Net 整体架构。",
      "exp.heading": "实验",
      "fig5.caption": "<strong>图 5.</strong> EECF-Net 在不同物体–任务与末端执行器组合下的定性结果，展示真值（GT）与预测（Pred）掩码、点级 IoU 及可行性判定。FR 表示误拒，<em>p</em> 表示预测的可行性概率。",
      "tbl3.col.method": "方法",
      "tbl4.col.setting": "设置",
      "tbl.group.loc": "定位性能",
      "tbl.group.feas": "可行性判定",
      "tbl3.caption": "<strong>表 3.</strong> EECF-Net 与 OpenAD-adapted、All-at-Once 在 EEAfford 上的性能对比。各列最优结果以<strong>粗体</strong>标出。",
      "tbl4.caption": "<strong>表 4.</strong> EECF-Net 与 No-EE、Task-Union 及 Mask-Statistics 在 EEAfford 上的受控变体对比。各列最优结果以<strong>粗体</strong>标出。",
      "cite.heading": "引用",
      "footer.funding": "本研究受深圳市科技计划项目（JCYJ20241202130548062）及广东省普通高校重点领域专项（2025ZDZX3049、2024ZDZX1017）资助。",
      "footer.links": "代码：<a href=\"https://github.com/N6isy/EEAfford\" target=\"_blank\" rel=\"noopener noreferrer\">github.com/N6isy/EEAfford</a> · 数据集：<a href=\"https://huggingface.co/datasets/liuzhuoqing/EEAfford-Dataset\" target=\"_blank\" rel=\"noopener noreferrer\">HuggingFace</a> · 模型权重：<a href=\"https://huggingface.co/liuzhuoqing/EEAfford-EECF-Net\" target=\"_blank\" rel=\"noopener noreferrer\">HuggingFace</a>",
    },
  };

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = dict._title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = dict._toggleLabel;
      toggle.setAttribute("aria-label", dict._toggleAria);
    }

    const bibCopy = document.getElementById("bibtex-copy-btn");
    if (bibCopy) bibCopy.textContent = dict._copyBib;

    if (typeof window.__eeaffordUpdateStatus === "function") {
      window.__eeaffordUpdateStatus();
    }

    try {
      localStorage.setItem("eeafford_lang", currentLang);
    } catch {}
  }

  /* =========================================================
     Toast Helper
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-toast]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.getAttribute("data-toast")));
  });

  /* =========================================================
     Sticky Header & Active Nav Spy
     ========================================================= */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    let current = sections[0]?.id;
    if (nearBottom && sections.length) {
      current = sections[sections.length - 1].id;
    } else {
      const y = window.scrollY + 120;
      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     Scroll Reveal
     ========================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* =========================================================
     Hero Background: Static Regular Point-Cloud Lattice
     Light gray by default -> Navy highlight on hover -> smooth fade back
     ========================================================= */
  (function initRegularGrid() {
    const canvas = document.getElementById("hero-pointcloud");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const hero = canvas.closest(".hero");
    if (!ctx || !hero) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let points = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;

    function buildGrid() {
      points = [];
      const spacing = width < 640 ? 28 : 30;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;
          points.push({ x, y, heat: 0 });
        }
      }
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      drawFrame(0.016);
    }

    hero.addEventListener(
      "pointermove",
      (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      },
      { passive: true }
    );

    hero.addEventListener(
      "pointerleave",
      () => {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true }
    );

    let last = performance.now();

    function drawFrame(dt) {
      ctx.clearRect(0, 0, width, height);

      const radius = 152;
      const decayPerSec = 0.62; // ~1.6s smooth fade back to light gray

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        let target = 0;
        if (pointer.active) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < radius) {
            target = Math.pow(1 - dist / radius, 0.82);
          }
        }

        if (target > p.heat) {
          p.heat += (target - p.heat) * Math.min(1, dt * 18);
        } else {
          p.heat = Math.max(0, p.heat - dt * decayPerSec);
        }

        const h = p.heat;
        // Static regular grid dots: #c7d1e0 (199,209,224) -> Deep Navy #081733 (8,23,51)
        const r = Math.round(199 + (8 - 199) * h);
        const g = Math.round(209 + (23 - 209) * h);
        const b = Math.round(224 + (51 - 224) * h);
        const alpha = 0.78 + (1.0 - 0.78) * h;
        const dotR = 2.2 + h * 2.5;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(loop);
    window.addEventListener("pagehide", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  })();

  /* =========================================================
     Interactive Real 3D Object Point Cloud Viewer (train/val only)
     ========================================================= */
  (function initRealPointCloudViewer() {
    const canvas = document.getElementById("real-pc-canvas");
    const data = window.EEAFFORD_DEMO_CLOUDS;
    if (!canvas || !data) return;
    const ctx = canvas.getContext("2d");

    const EE_COLORS = [
      { rgb: [0, 114, 178], name: "Gripper" },   // matches paper Figure 1/5 blue
      { rgb: [230, 159, 0], name: "Suction" },   // orange
      { rgb: [0, 158, 115], name: "Hook" },      // green
      { rgb: [204, 121, 167], name: "Dex. hand" } // magenta-purple
    ];

    const DEFAULT_VIEW = {
      suitcase: { yaw: 0.42, pitch: -0.18 },
      kettle: { yaw: 0.25, pitch: -0.16 },
      mug: { yaw: 0.35, pitch: -0.18 },
      scissors: { yaw: 0.18, pitch: -0.12 },
    };

    let currentObj = "suitcase";
    let currentEE = 0;
    let yaw = DEFAULT_VIEW.suitcase.yaw;
    let pitch = DEFAULT_VIEW.suitcase.pitch;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function updateStatus() {
      const obj = data[currentObj];
      const statusEl = document.getElementById("viewer-status");
      if (!obj || !statusEl) return;
      const feas = obj.feasibility[currentEE] === 1;
      const dict = I18N[currentLang] || I18N.en;
      statusEl.textContent = feas ? dict._feasible : dict._infeasible;
      statusEl.classList.toggle("infeasible", !feas);
    }

    window.__eeaffordUpdateStatus = updateStatus;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    function render() {
      const obj = data[currentObj];
      if (!obj) return;
      ctx.clearRect(0, 0, width, height);

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const scaleBase = Math.min(width, height) * 0.44;
      const cx = width * 0.5;
      const cy = height * 0.52;
      const fov = 3.2;

      const pts = obj.pts;
      const masks = obj.masks;
      const maskColor = EE_COLORS[currentEE].rgb;

      const projected = new Array(pts.length);
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0, z0] = pts[i];
        // Rotate Y (yaw), then X (pitch)
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosP - z1 * sinP;
        const z2 = y0 * sinP + z1 * cosP;

        const persp = fov / (fov + z2 + 0.4);
        projected[i] = {
          sx: cx + x1 * scaleBase * persp,
          sy: cy - y2 * scaleBase * persp,
          z: z2,
          persp,
          on: masks[i][currentEE] === 1,
        };
      }

      projected.sort((a, b) => b.z - a.z);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const shade = Math.max(0.45, Math.min(1.0, 0.86 - p.z * 0.25));
        if (p.on) {
          ctx.fillStyle = `rgba(${maskColor[0]}, ${maskColor[1]}, ${maskColor[2]}, ${(0.95 * shade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.75 * p.persp + 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(155, 169, 189, ${(0.72 * shade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.0 * p.persp, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw += dx * 0.0085;
      pitch = Math.max(-1.25, Math.min(1.25, pitch + dy * 0.0085));
      render();
    });

    function stopDrag(e) {
      dragging = false;
      if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }

    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);

    document.querySelectorAll(".pill[data-obj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".pill[data-obj]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentObj = btn.getAttribute("data-obj");
        const v = DEFAULT_VIEW[currentObj] || { yaw: 0.3, pitch: -0.16 };
        yaw = v.yaw;
        pitch = v.pitch;
        updateStatus();
        render();
      });
    });

    document.querySelectorAll(".ee-btn[data-ee]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".ee-btn[data-ee]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentEE = Number(btn.getAttribute("data-ee"));
        updateStatus();
        render();
      });
    });

    updateStatus();
    resize();
    window.addEventListener("resize", resize);
  })();

  /* =========================================================
     Copy BibTeX
     ========================================================= */
  const bibBtn = document.getElementById("bibtex-copy-btn");
  if (bibBtn) {
    bibBtn.addEventListener("click", async () => {
      const text = document.getElementById("bibtex-text")?.innerText.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const dict = I18N[currentLang] || I18N.en;
      bibBtn.textContent = dict._copiedBib;
      showToast(dict._toastCopied);
      setTimeout(() => (bibBtn.textContent = (I18N[currentLang] || I18N.en)._copyBib), 1800);
    });
  }

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "zh" : "en");
    });
  }

  applyLanguage(currentLang);
})();
