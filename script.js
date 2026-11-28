/* ==========================================================================
   PRATHAMESH KATE PORTFOLIO — SYSTEMATIC APPLICATION LOGIC (script.js)
   Modules:
   01. Progressive Enhancement & Data Store (Projects, Papers, Role-Fit)
   02. Mobile Menu Controller
   03. Scroll Progress Bar & Active Section Navigation Spy
   04. Project Category Filter & Live Counter
   05. Recruiter Role-Fit Matcher (Interactive Highlighting)
   06. Unified Case Study & Research Paper Modal (<dialog>)
   07. Clipboard Copy Utility & Non-Blocking Toast Banner
   ========================================================================== */

(function () {
  "use strict";

  document.body.classList.add("has-js");

  /* ------------------------------------------------------------------------
     01. Structured Portfolio Data Store
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    attendance: {
      kicker: "Computer Vision / Deep Learning • Published in MJRET (2026)",
      title: "Smart Attendance System",
      summary:
        "A contactless attendance platform that combines real-time camera capture, 128-dimensional biometric face embeddings, and automated SQL record storage to eliminate proxy attendance and manual entry bottlenecks.",
      blocks: [
        {
          title: "Problem",
          text: "Manual roll calls and conventional biometric scanners create queues, administrative overhead, and vulnerability to proxy attendance across classrooms.",
        },
        {
          title: "Objective",
          text: "Capture live multi-face video frames, compute 128D facial embeddings, verify identities under varying lighting conditions, and log timestamped records directly into a SQL database.",
        },
        {
          title: "My Role & Contributions",
          list: [
            "Engineered the real-time OpenCV face detection and preprocessing pipeline.",
            "Integrated deep neural network extraction for 128-dimensional biometric face vectors.",
            "Architected the automated SQL backend for duplicate-safe attendance logging.",
            "Lead author of the peer-reviewed paper published in MJRET (Vol. 13, No. 2S, 2026).",
          ],
        },
        {
          title: "System Architecture",
          list: [
            "Live digital camera stream ingestion",
            "Multi-face frame preprocessing & normalization",
            "128D biometric embedding extraction & distance matching",
            "Automated SQL attendance transaction & reporting view",
          ],
        },
        {
          title: "Engineering Decisions",
          text: "Decoupling frame capture, vector matching, and SQL persistence allows each layer to be benchmarked independently while maintaining low recognition latency.",
        },
        {
          title: "Next Production Milestones",
          text: "Adding anti-spoofing liveness checks, configurable cosine-similarity thresholds, role-based teacher dashboards, and encrypted audit trails.",
        },
      ],
      metrics: [
        ["128D", "Biometric face embeddings"],
        ["Multi-Face", "Simultaneous live detection"],
        ["MJRET '26", "Peer-reviewed publication"],
      ],
      tags: ["Computer Vision", "Deep Learning", "OpenCV", "Python", "SQL"],
      source: "https://github.com/Prathameshkate15/AI_Based_Smart_Attendance_System",
      demo: "https://ai-based-smart-attendance-system-two.vercel.app/",
      paper: "https://journals.mriindia.com/index.php/mjret/article/view/4041",
    },

    nlp: {
      kicker: "Natural Language Processing / Fine-Tuned DistilBERT • Hugging Face Spaces",
      title: "Food or Not Food NLP Classifier (Hugging Face Pipeline)",
      summary:
        "An end-to-end Natural Language Processing text classifier fine-tuned from DistilBERT on LLM-generated food/not_food image captions and deployed interactively with Gradio on Hugging Face Spaces.",
      blocks: [
        {
          title: "Problem",
          text: "Keyword-based filters fail when classifying unstructured sentences that use figurative food idioms (e.g., 'whipped up a fresh batch of code'). Context-aware transformer embeddings are needed to separate literal food descriptions from non-food text.",
        },
        {
          title: "Objective",
          text: "Fine-tune a lightweight DistilBERT transformer model on food/not_food text captions and deploy an interactive, embeddable Gradio web application on Hugging Face Spaces.",
        },
        {
          title: "My Role & Contributions",
          list: [
            "Fine-tuned DistilBERT on a curated dataset of LLM-generated food and not_food image captions.",
            "Engineered the Python tokenization, inference, and probability calibration pipeline.",
            "Deployed the live interactive Gradio 6.30 web application on Hugging Face Spaces.",
            "Integrated both responsive Iframe and <gradio-app> Web Component embedding for live testing.",
          ],
        },
        {
          title: "Pipeline Stages",
          list: [
            "Sentence ingestion via Gradio Textbox or API",
            "DistilBERT subword tokenization & attention encoding",
            "Fine-tuned sequence classification head (food vs. not_food)",
            "Real-time class probability distribution output",
          ],
        },
        {
          title: "Engineering Decisions",
          text: "Choosing DistilBERT retains 97% of BERT's language understanding while cutting parameter count by 40%, enabling fast CPU inference on Hugging Face Spaces with zero cold-start lag.",
        },
        {
          title: "Next Production Milestones",
          text: "Expanding to multi-label cuisine and allergen extraction, ONNX quantization, and batch CSV classification.",
        },
      ],
      metrics: [
        ["DistilBERT", "Fine-tuned transformer model"],
        ["Gradio 6.30", "Live Hugging Face Space UI"],
        ["100% Live", "Embedded Iframe & Web Component"],
      ],
      tags: ["NLP", "DistilBERT", "Hugging Face Spaces", "Gradio", "Python", "Transformers"],
      source: "https://huggingface.co/spaces/prathameshkate15/Food_0r_Not_Food_Classifier",
      demo: "https://prathameshkate15-food-or-not-food-classifier.hf.space",
      sourceLabel: "View Hugging Face Space Repo ->",
      demoLabel: "Open Live Classifier (hf.space) ->",
      paper: "",
    },

    dashboard: {
      kicker: "Data Engineering / PostgreSQL & Streamlit Analytics",
      title: "Analytics & Database Reporting Dashboard",
      summary:
        "A full-stack analytics web application architected on PostgreSQL and Streamlit to securely store, filter, and visualize more than 179,000 discrete records with minimal query latency.",
      blocks: [
        {
          title: "Problem",
          text: "Analyzing 179,000+ rows through ad-hoc spreadsheets or raw SQL scripts creates bottlenecks for non-technical stakeholders and slows down reporting cycles.",
        },
        {
          title: "Objective",
          text: "Architect a normalized PostgreSQL schema paired with an interactive, cloud-ready Streamlit dashboard for real-time filtering, KPI aggregation, and visual exploration.",
        },
        {
          title: "My Role & Contributions",
          list: [
            "Architected relational schemas and indexed SQL queries in PostgreSQL for 179,000+ records.",
            "Built the interactive Streamlit analytics front end in Python with Pandas & NumPy.",
            "Implemented multi-dimensional filtering, statistical summaries, and chart views.",
            "Designed the application for cloud-ready deployment and reproducible data ingestion.",
          ],
        },
        {
          title: "System Architecture",
          list: [
            "PostgreSQL relational storage (179,000+ records)",
            "Parameterized & indexed SQL query layer",
            "Pandas / NumPy statistical aggregation engine",
            "Interactive Streamlit visualization interface",
          ],
        },
        {
          title: "Engineering Decisions",
          text: "Pushing heavy aggregations and filtering into indexed PostgreSQL queries rather than in-memory DataFrame scans keeps the Streamlit UI responsive at 179K+ scale.",
        },
        {
          title: "Next Production Milestones",
          text: "Adding query result caching, role-based access control, automated data-quality assertions, and scheduled CSV/PDF report exports.",
        },
      ],
      metrics: [
        ["179K+", "PostgreSQL records managed"],
        ["SQL", "Indexed low-latency queries"],
        ["Streamlit", "Interactive cloud-ready UI"],
      ],
      tags: ["PostgreSQL", "Streamlit", "Python", "Pandas", "Data Analytics"],
      source: "https://github.com/Prathameshkate15",
      demo: "",
      paper: "",
    },
  };

  const PAPER_DETAILS = {
    mjret4041: {
      kicker: "Peer-Reviewed Journal Paper • MJRET Vol. 13, No. 2S (2026)",
      title: "AI Based Smart Attendance System using Face Recognition",
      summary:
        "Published July 11, 2026 in the Multidisciplinary Journal of Research in Engineering and Technology (MJRET), Special Issue: ICSAIEM, pp. 341–348.",
      blocks: [
        {
          title: "Published Abstract",
          text: "This paper outlines the development of an AI-enabled smart attendance system for automated capture of student attendance records using facial recognition technology. Manual attendance systems or biometric systems are inefficient, prone to errors, and may result in proxy attendance. The proposed system captures live pictures of the student population via a digital camera and matches them with the trained facial data database. Once matched, the system automatically registers attendance and digitizes the information.",
        },
        {
          title: "Key Contributions",
          list: [
            "Lead Author: Prathamesh Kiran Kate (with I. G. Muley, A. A. Yeole, T. Ozarkar, D. Narwade).",
            "Simultaneous multi-person facial recognition from live camera streams.",
            "Robust operation across varying classroom lighting conditions.",
            "Eliminates proxy attendance and manual verification overhead.",
          ],
        },
        {
          title: "Publication Metadata",
          list: [
            "Journal: Multidisciplinary Journal of Research in Engineering and Technology (MJRET)",
            "Volume & Issue: Vol. 13, No. 2S (2026): Special Issue: ICSAIEM",
            "Pages: 341–348 • Published: July 11, 2026",
            "DOI: 10.65521/mjret.v13i2S.4041",
          ],
        },
        {
          title: "APA Citation",
          text: "Kate, P. K., Muley, I. G., Yeole, A. A., Ozarkar, T., & Narwade, D. (2026). AI Based Smart Attendance System using Face Recognition. Multidisciplinary Journal of Research in Engineering and Technology (MJRET), 13(2S), 341–348. https://doi.org/10.65521/mjret.v13i2S.4041",
        },
      ],
      metrics: [
        ["Lead Author", "First-author publication"],
        ["pp. 341–348", "Vol. 13, No. 2S (2026)"],
        ["ICSAIEM", "Special Issue Presentation"],
      ],
      tags: ["Facial Recognition", "Computer Vision", "Smart Attendance", "MJRET"],
      source: "https://journals.mriindia.com/index.php/mjret/article/view/4041",
      demo: "https://doi.org/10.65521/mjret.v13i2S.4041",
      sourceLabel: "Read Journal Article ->",
      demoLabel: "Open Official DOI",
    },

    ijacect595: {
      kicker: "Peer-Reviewed Journal Paper • IJACECT Vol. 14, No. 1 (2025)",
      title: "Securing Voices Against Corruption: A System for Anonymous Whistleblowing",
      summary:
        "Published June 5, 2025 in the International Journal on Advanced Computer Engineering and Communication Technology (IJACECT), Vol. 14, No. 1, pp. 584–588 (P-ISSN: 2278-5140).",
      blocks: [
        {
          title: "Published Abstract",
          text: "Corruption remains a pervasive challenge across the globe, often going unchecked due to fear of retaliation faced by potential whistleblowers. Traditional complaint systems frequently lack mechanisms to ensure the confidentiality of the complainant, discouraging public participation in anti-corruption efforts. This review paper explores the design, development, and significance of a software-based solution that facilitates the anonymous submission of corruption complaints utilizing secure data handling and encryption protocols.",
        },
        {
          title: "Key Contributions",
          list: [
            "Co-Author: Prathmesh Kate (with A. Natkar, I. Muley, Y. Bhor, S. Lanjulkar, A. Mali).",
            "Evaluates encryption protocols and zero-leakage data handling for whistleblower protection.",
            "Compares digital anonymous reporting architectures against conventional complaint systems.",
            "Examines ethical, cryptographic, and legal safeguards for civic transparency.",
          ],
        },
        {
          title: "Publication Metadata",
          list: [
            "Journal: International Journal on Advanced Computer Engineering and Communication Technology (IJACECT)",
            "Volume & Issue: Vol. 14, No. 1 (2025) • P-ISSN: 2278-5140",
            "Pages: 584–588 • Published: June 5, 2025",
            "DOI: 10.65521/ijacect.v14i1.595",
          ],
        },
        {
          title: "APA Citation",
          text: "Natkar, A., Muley, I., Kate, P., Bhor, Y., Lanjulkar, S., & Mali, A. (2025). Securing Voices Against Corruption: A System for Anonymous Whistleblowing. International Journal on Advanced Computer Engineering and Communication Technology (IJACECT), 14(1), 584–588. https://doi.org/10.65521/ijacect.v14i1.595",
        },
      ],
      metrics: [
        ["IJACECT", "ISSN 2278-5140 Journal"],
        ["pp. 584–588", "Vol. 14, No. 1 (2025)"],
        ["Security", "Encryption & Privacy Design"],
      ],
      tags: ["Cybersecurity", "Encryption Protocols", "Privacy Architecture", "IJACECT"],
      source: "https://doi.org/10.65521/ijacect.v14i1.595",
      demo: "https://journals.mriindia.com/index.php/ijacect/article/view/595",
      sourceLabel: "Open Official DOI ->",
      demoLabel: "View on MRI Journals",
    },
  };

  const ROLE_FIT_DATA = {
    all: {
      title: "Full-Spectrum AI & Data Science Undergraduate (Class of 2027)",
      text: "Combines applied machine learning (Computer Vision & Hugging Face NLP), 179K+ record PostgreSQL engineering, 2 peer-reviewed research publications, and Oracle + IBM certifications.",
      evidence: [
        "✓ 3 End-to-End Systems (OpenCV, Hugging Face, PostgreSQL + Streamlit)",
        "✓ 2 Published Journal Papers (MJRET 2026 Lead Author & IJACECT 2025)",
        "✓ Oracle Cloud AI Foundations (2025) & IBM Data Science Certified",
      ],
      clusters: ["prog", "ml", "data", "tools", "db", "style"],
    },
    aiml: {
      title: "Strong Fit for AI / Machine Learning & Computer Vision Internships",
      text: "Hands-on experience building 128D facial embedding pipelines in OpenCV, fine-tuning/inferencing Hugging Face Transformers, and publishing applied AI research.",
      evidence: [
        "✓ Built & deployed Smart Attendance System (128D biometric vectors + live demo)",
        "✓ Engineered Hugging Face Transformer text classification workflow",
        "✓ Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      ],
      clusters: ["prog", "ml", "tools"],
    },
    data: {
      title: "Strong Fit for Data Science, Analytics & BI Roles",
      text: "Trained in statistical modeling, Choice-Based Conjoint Analysis, Pandas/NumPy data wrangling, Power BI, and interactive Streamlit reporting at scale.",
      evidence: [
        "✓ Data Science & Technical Intern at Oasis Infobyte (Jan–Feb 2025)",
        "✓ IBM Certified in Data Science Methodology & Python Tools",
        "✓ Built interactive Streamlit analytics dashboard over 179,000+ records",
      ],
      clusters: ["prog", "data", "db"],
    },
    backend: {
      title: "Strong Fit for Data Engineering, SQL & Full-Stack Python Roles",
      text: "Experienced in designing normalized PostgreSQL/MySQL schemas, automating SQL logging workflows, and connecting database backends to web interfaces.",
      evidence: [
        "✓ Architected PostgreSQL schemas managing 179,000+ discrete records",
        "✓ Automated Python + SQL data logging workflows during Oasis Infobyte internship",
        "✓ Co-authored IJACECT paper on secure, encrypted reporting architectures",
      ],
      clusters: ["prog", "db", "style"],
    },
  };

  /* ------------------------------------------------------------------------
     02. Mobile Menu Controller
     ------------------------------------------------------------------------ */
  const mobileMenu = document.querySelector("#mobile-menu");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileLinks = document.querySelectorAll(".mobile-panel a");

  function setMobileMenu(open) {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.hidden = !open;
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMobileMenu(mobileMenu.hidden);
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMobileMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mobileMenu && !mobileMenu.hidden) {
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     03. Scroll Progress Bar & Active Section Navigation Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.querySelector(".scroll-progress");
  const navLinks = document.querySelectorAll('.site-nav > a[href^="#"]');
  const trackedSections = Array.from(navLinks)
    .map(function (link) {
      const id = link.getAttribute("href");
      return document.querySelector(id);
    })
    .filter(Boolean);

  function updateScrollUI() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
    }

    const scrollPosition = window.scrollY + 180;
    let activeId = "";
    trackedSections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPosition) {
        activeId = "#" + sec.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === activeId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI);
  updateScrollUI();

  /* ------------------------------------------------------------------------
     04. Project Category Filter & Live Counter
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const filterCount = document.querySelector("#filter-count");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filterButtons.forEach(function (item) {
        item.setAttribute("aria-pressed", String(item === button));
      });

      projectCards.forEach(function (card) {
        const categories = (card.dataset.tags || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !shouldShow);
        if (shouldShow) visibleCount += 1;
      });

      if (filterCount) {
        filterCount.textContent =
          "Showing " + visibleCount + " of " + projectCards.length + " systems";
      }
    });
  });

  /* ------------------------------------------------------------------------
     04b. Hugging Face Space Live Embed Mode Switcher (Iframe vs Web Component)
     ------------------------------------------------------------------------ */
  const hfModeButtons = document.querySelectorAll("[data-hf-mode]");
  const hfIframePanel = document.querySelector("#hf-iframe-panel");
  const hfWebcompPanel = document.querySelector("#hf-webcomp-panel");
  const hfIframeEl = document.querySelector("#hf-space-iframe");
  const hfReloadBtn = document.querySelector("#hf-reload-btn");
  let gradioScriptLoaded = false;

  function loadGradioWebComponentScript() {
    if (gradioScriptLoaded) return;
    gradioScriptLoaded = true;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://gradio.s3-us-west-2.amazonaws.com/6.30.0/gradio.js";
    document.head.appendChild(script);
  }

  hfModeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const mode = btn.getAttribute("data-hf-mode");
      hfModeButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      if (mode === "webcomponent") {
        loadGradioWebComponentScript();
        if (hfIframePanel) hfIframePanel.hidden = true;
        if (hfWebcompPanel) hfWebcompPanel.hidden = false;
      } else {
        if (hfIframePanel) hfIframePanel.hidden = false;
        if (hfWebcompPanel) hfWebcompPanel.hidden = true;
      }
    });
  });

  if (hfReloadBtn && hfIframeEl) {
    hfReloadBtn.addEventListener("click", function () {
      hfIframeEl.src = hfIframeEl.src;
      showToast("Reloading live Hugging Face Space...");
    });
  }

  /* ------------------------------------------------------------------------
     05. Recruiter Role-Fit Matcher
     ------------------------------------------------------------------------ */
  const rolePills = document.querySelectorAll(".role-pill");
  const matcherTitle = document.querySelector("#matcher-role-title");
  const matcherText = document.querySelector("#matcher-role-text");
  const matcherEvidence = document.querySelector("#matcher-role-evidence");
  const skillClusters = document.querySelectorAll(".skill-cluster");

  rolePills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      const roleKey = pill.dataset.role || "all";
      const data = ROLE_FIT_DATA[roleKey] || ROLE_FIT_DATA.all;

      rolePills.forEach(function (p) {
        p.setAttribute("aria-pressed", String(p === pill));
      });

      if (matcherTitle) matcherTitle.textContent = data.title;
      if (matcherText) matcherText.textContent = data.text;
      if (matcherEvidence) {
        matcherEvidence.replaceChildren();
        data.evidence.forEach(function (item) {
          const li = document.createElement("li");
          li.textContent = item;
          matcherEvidence.appendChild(li);
        });
      }

      skillClusters.forEach(function (cluster) {
        const key = cluster.dataset.cluster;
        const highlight = roleKey !== "all" && data.clusters.includes(key);
        cluster.classList.toggle("is-highlighted", highlight);
      });
    });
  });

  /* ------------------------------------------------------------------------
     06. Unified Case Study & Research Paper Modal (<dialog>)
     ------------------------------------------------------------------------ */
  const caseStudyDialog = document.querySelector("#case-study-dialog");
  const dialogKicker = document.querySelector("#dialog-kicker");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogSummary = document.querySelector("#dialog-summary");
  const dialogBlocks = document.querySelector("#dialog-blocks");
  const dialogMetrics = document.querySelector("#dialog-metrics");
  const dialogTags = document.querySelector("#dialog-tags");
  const dialogSource = document.querySelector("#dialog-source");
  const dialogDemo = document.querySelector("#dialog-demo");
  const dialogPaper = document.querySelector("#dialog-paper");
  const dialogClose = document.querySelector("[data-dialog-close]");

  function createDialogBlock(block) {
    const element = document.createElement("section");
    element.className = "dialog-block";
    const heading = document.createElement("h3");
    heading.textContent = block.title;
    element.appendChild(heading);

    if (block.text) {
      const paragraph = document.createElement("p");
      paragraph.textContent = block.text;
      element.appendChild(paragraph);
    }

    if (block.list) {
      const list = document.createElement("ul");
      block.list.forEach(function (item) {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        list.appendChild(listItem);
      });
      element.appendChild(list);
    }

    return element;
  }

  function populateAndOpenModal(item) {
    if (!item || !caseStudyDialog) return;

    dialogKicker.textContent = item.kicker;
    dialogTitle.textContent = item.title;
    dialogSummary.textContent = item.summary;

    dialogBlocks.replaceChildren();
    item.blocks.forEach(function (block) {
      dialogBlocks.appendChild(createDialogBlock(block));
    });

    dialogMetrics.replaceChildren();
    item.metrics.forEach(function (metric) {
      const element = document.createElement("div");
      element.className = "dialog-metric";
      const value = document.createElement("strong");
      value.textContent = metric[0];
      const label = document.createElement("span");
      label.textContent = metric[1];
      element.appendChild(value);
      element.appendChild(label);
      dialogMetrics.appendChild(element);
    });

    dialogTags.replaceChildren();
    item.tags.forEach(function (tag) {
      const element = document.createElement("span");
      element.className = "tag";
      element.textContent = tag;
      dialogTags.appendChild(element);
    });

    // Properly hide buttons when a URL is absent instead of redirecting to #contact
    if (item.source) {
      dialogSource.hidden = false;
      dialogSource.href = item.source;
      dialogSource.target = "_blank";
      dialogSource.rel = "noreferrer";
      dialogSource.textContent = item.sourceLabel || "View GitHub Repository ->";
    } else {
      dialogSource.hidden = true;
    }

    if (item.demo) {
      dialogDemo.hidden = false;
      dialogDemo.href = item.demo;
      dialogDemo.target = "_blank";
      dialogDemo.rel = "noreferrer";
      dialogDemo.textContent = item.demoLabel || "Open Live Demo ->";
    } else {
      dialogDemo.hidden = true;
    }

    if (dialogPaper) {
      if (item.paper) {
        dialogPaper.hidden = false;
        dialogPaper.href = item.paper;
        dialogPaper.target = "_blank";
        dialogPaper.rel = "noreferrer";
        dialogPaper.textContent = "Read Published Paper (MJRET) ->";
      } else {
        dialogPaper.hidden = true;
      }
    }

    if (typeof caseStudyDialog.showModal === "function") {
      caseStudyDialog.showModal();
    } else {
      caseStudyDialog.setAttribute("open", "");
    }
  }

  document.querySelectorAll("[data-project]").forEach(function (button) {
    button.addEventListener("click", function () {
      populateAndOpenModal(PROJECT_DETAILS[button.dataset.project]);
    });
  });

  document.querySelectorAll("[data-paper]").forEach(function (button) {
    button.addEventListener("click", function () {
      populateAndOpenModal(PAPER_DETAILS[button.dataset.paper]);
    });
  });

  function closeProjectDialog() {
    if (!caseStudyDialog) return;
    if (typeof caseStudyDialog.close === "function") {
      caseStudyDialog.close();
    } else {
      caseStudyDialog.removeAttribute("open");
    }
  }

  if (dialogClose) {
    dialogClose.addEventListener("click", closeProjectDialog);
  }

  if (caseStudyDialog) {
    caseStudyDialog.addEventListener("click", function (event) {
      if (event.target === caseStudyDialog) {
        closeProjectDialog();
      }
    });
  }

  /* ------------------------------------------------------------------------
     07. Clipboard Copy Utility & Non-Blocking Toast Banner
     ------------------------------------------------------------------------ */
  const toastBanner = document.querySelector("#toast-banner");
  let toastTimer = null;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastBanner.classList.remove("is-visible");
    }, 3200);
  }

  function copyTextToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMessage);
        })
        .catch(function () {
          fallbackCopy(text, successMessage);
        });
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch (err) {
      showToast("Copy ready: " + text);
    }
    document.body.removeChild(input);
  }

  document.querySelectorAll("[data-copy-text]").forEach(function (button) {
    button.addEventListener("click", function () {
      const value = button.getAttribute("data-copy-text") || "";
      const label = button.getAttribute("data-copy-label") || "Copied to clipboard";
      copyTextToClipboard(value, label);
    });
  });

  /* ------------------------------------------------------------------------
     08. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }
})();
