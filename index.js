
console.log("Page loaded.");

// =======================
//   Paper Data (Homepage)
// =======================

const papers = [
    // ===== 2026 Q-Align =====
    {
        title: "Q-Align: Query-Boundary Multilingual Alignment for LLM Safety Guardrails",
        authors: "Jiaqi Weng, Meizhen Liu, Xu Guo+, Junyu Lin, Jinfeng Li+, Jialing Tao+, YueFeng Chen, Hui Xue ",
        venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP 2026)",
        oral: true,
        year: 2026,
        category: ["Responsible AI", "LLM Safety"],
        img: "./image/pub/qalign.png",
        link: "https://aclanthology.org/2026.emnlp-main.240.pdf",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2026.emnlp-main.240.pdf" },
            { name: "Code", url: "https://github.com/Alibaba-AAIG/Q-Align" },
        ]
    },
    
    // ===== 2026 AnomSeer =====
    {
        title: "AnomSeer: Reinforcing Multimodal LLMs to Reason for Time-Series Anomaly Detection",
        authors: "Junru Zhang, Lang Feng, Haoran Shi, Xu Guo+, Han Yu, Yabo Dong+, Duanqing Xu",
        venue: "Proceedings of the 43rd International Conference on Machine Learning (ICML 2026) ",
        year: 2026,
        category: ["Vision-Language Models", "LLM Reasoning", "Multimodal LLMs", "Agentic AI", "LLM Agents", "Reinforcement Learning",],
        img: "./image/pub/anomseer1.png",
        link: "https://arxiv.org/abs/2602.08868",
        buttons: [
            { name: "PDF", url: "https://arxiv.org/pdf/2602.08868" },
            { name: "Code", url: "https://github.com/jrzhang33/AnomSeer" },
        ]
    },

    // ===== 2025 Slim-SC =====
    {
        title: "Slim-SC: Thought Pruning for Efficient Scaling with Self-Consistency",
        authors: "Colin Hong, Xu Guo+, Anand Chaanan Singh, Esha Choukse, Dmitrii Ustiugov",
        venue: "Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing (EMNLP 2025). Oral",
        year: 2025,
        category: ["LLM", "Efficiency", "Reasoning"],
        img: "./image/pub/slimsc.png",
        link: "https://aclanthology.org/2025.emnlp-main.1750/",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2025.emnlp-main.1750.pdf" },
            { name: "Code", url: "https://github.com/hyscale-lab/slimsc" },
            { name: "Poster", url: "./poster/slimsc.pdf" }
        ]
    },

    // ===== 2025 SoftCoT =====
    {
        title: "SoftCoT: Soft Chain-of-Thought for Efficient Reasoning with LLMs",
        authors: "Yige Xu*, Xu Guo*, Zhiwei Zeng, Chunyan Miao",
        venue: "Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (ACL 2025)",
        year: 2025,
        category: ["LLM", "Efficiency", "Reasoning"],
        img: "./image/pub/softcot.png",
        link: "https://aclanthology.org/2025.acl-long.1137/",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2025.acl-long.1137.pdf" },
            { name: "Code", url: "https://github.com/xuyige/SoftCoT" },
            { name: "Data", url: "https://huggingface.co/datasets/xuyige/ASDiv-Aug" },
            { name: "Poster", url: "./poster/softcot.jpeg" }
        ]
    },


    // ===== 2024 RevMUX =====
    {
        title: "RevMUX: Data Multiplexing with Reversible Adapters for Efficient LLM Batch Inference",
        authors: "Yige Xu, Xu Guo+, Zhiwei Zeng+, Chunyan Miao",
        venue: "Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing (EMNLP 2024). Oral. Accepted with scores 5,5,5,3.5.",
        year: 2024,
        category: ["LLM", "Efficiency"],
        img: "./image/pub/revmux.png",
        link: "https://aclanthology.org/2024.emnlp-main.1232/",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2024.emnlp-main.1232.pdf" },
            { name: "Code", url: "https://github.com/xuyige/RevMUX" },
            { name: "Lecture", url: "https://www.youtube.com/watch?v=ZVZszfrKngE" },
            { name: "Poster", url: "./poster/revmux.pdf" }
        ]
    },

    // ===== 2024 COLM =====
    {
        title: "Generating Synthetic Datasets for Few-shot Prompt Tuning",
        authors: "Xu Guo, Zilin Du, Boyang Li, Chunyan Miao",
        venue: "Conference on Language Modeling (COLM 2024)",
        year: 2024,
        category: ["LLM", "Parameter-Efficient Fine-Tuning", "Synthetic Data"],
        img: "./image/pub/colm.png",
        link: "#",
        buttons: [
            { name: "PDF", url: "https://openreview.net/pdf/22a35aecb8e57c14e0f014a23df9807ab7d1a1e1.pdf" },
            { name: "Poster", url: "./poster/colm_24.pdf" },
            { name: "Slides", url: "./slides/colm_24.pdf" }
        ]
    },


    // ===== 2022 FedHumor =====
    {
        title: "Federated Learning for Personalized Humor Recognition",
        authors: "Xu Guo, Han Yu, Boyang Li, Hao Wang, Pengwei Xing, Siwei Feng, Zaiqing Nie, and Chunyan Miao",
        venue: "ACM Transactions on Intelligent Systems and Technology, 2022",
        year: 2022,
        category: ["Federated Learning", "Sentiment Analysis", "LLM"],
        img: "./image/pub/fedhumor.png",
        link: "https://dl.acm.org/doi/10.1145/3511710",
        buttons: [
            { name: "PDF", url: "https://arxiv.org/pdf/2012.01675" },
            { name: "Slides", url: "./slides/fedhumor.pdf" },
        ]
    },

    // ===== 2022 OPTIMA =====
    {
        title: "Improving the Sample Efficiency of Prompt Tuning with Domain Adaptation",
        authors: "Xu Guo, Boyang Li, Han Yu",
        venue: "Findings of the Association for Computational Linguistics: EMNLP 2022",
        year: 2022,
        category: ["Parameter-Efficient Fine-Tuning", "Transfer Learning", "LLM", "Efficiency"],
        img: "./image/pub/optima.png",
        link: "https://aclanthology.org/2022.findings-emnlp.258/",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2022.findings-emnlp.258.pdf" },
            { name: "Code", url: "https://github.com/guoxuxu/soft-prompt-transfer/tree/main/optima" },
            {
                name: "Lecture",
                url: "https://underline.io/lecture/65547-improving-the-sample-efficiency-of-prompt-tuning-with-domain-adaptation"
            }
        ]
    },

    // ===== 2021 LOANT =====
    {
        title: "Latent-Optimized Adversarial Neural Transfer for Sarcasm Detection",
        authors: "Xu Guo, Boyang Li, Han Yu, Chunyan Miao",
        venue: "Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies (NAACL 2021). Oral",
        year: 2021,
        category: ["Sentiment Analysis", "Transfer Learning", "LLM"],
        img: "./image/pub/loant.png",
        link: "https://aclanthology.org/2021.naacl-main.425/",
        buttons: [
            { name: "PDF", url: "https://aclanthology.org/2021.naacl-main.425.pdf" },
            { name: "Code", url: "https://github.com/guoxuxu/LOANT" },
            {
                name: "Lecture",
                url: "https://underline.io/lecture/19731-latent-optimized-adversarial-neural-transfer-for-sarcasm-detection"
            },
        ]
    },

];


function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function renderHomePapers() {
    const container = document.getElementById('homePublication');
    if (!container) return;
    container.innerHTML = '';
    papers.forEach((p, index) => {
        const number = index + 1;
        const oral = p.oral || /\. Oral\b/.test(p.venue);
        const venue = p.venue.replace(/\. Oral.*$/, '').trim();
        const link = p.link && p.link !== '#' ? p.link : p.buttons.find(b => b.name === 'PDF')?.url;
        const item = document.createElement('article');
        item.className = 'paper';
        item.id = `pub-${number}`;
        item.setAttribute('aria-labelledby', `paper-title-${number}`);
        const buttons = p.buttons.filter(b => b.url && b.url !== '#').map(b =>
            `<a href="${escapeHTML(b.url)}" target="_blank" rel="noopener">${escapeHTML(b.name)}</a>`).join('');
        item.innerHTML = `
            <div class="paper-visual">${p.img ? `<img src="${escapeHTML(p.img)}" alt="${escapeHTML(p.title.split(':')[0])} research overview" loading="lazy">` : ''}</div>
            <div class="paper-copy">
                <h3 id="paper-title-${number}">${link ? `<a href="${escapeHTML(link)}" target="_blank" rel="noopener">${escapeHTML(p.title)}</a>` : escapeHTML(p.title)}</h3>
                <p class="paper-authors">${escapeHTML(p.authors).replace(/Xu Guo/g, '<strong>Xu Guo</strong>').replace(/\+/g, '<sup class="author-marker" title="Corresponding author">†</sup>').replace(/\*/g, '<sup class="author-marker" title="Equal contribution">*</sup>')}</p>
                <div class="paper-venue"><em>${escapeHTML(venue)}</em>${oral ? ' <span class="badge">Oral</span>' : ''}</div>
                <div class="paper-links">${buttons}</div>
            </div>`;
        container.appendChild(item);
    });
}
renderHomePapers();


// Native anchor links provide smooth scrolling and browser history support.
// Highlight the section passing below the fixed navigation, including deep links.
function setupSectionNavigation() {
    const header = document.querySelector('.home-header');
    if (!header) return;
    const links = [...header.querySelectorAll('.home-nav-links a[href^="#"]')];
    const entries = links.map(link => ({link, section: document.getElementById(link.hash.slice(1))}))
        .filter(entry => entry.section);
    if (!entries.length) return;
    let clickedEntry = null;
    function updateActiveSection() {
        const threshold = header.getBoundingClientRect().height + 28;
        let active = entries[0];
        for (const entry of entries) {
            if (entry.section.getBoundingClientRect().top <= threshold) active = entry;
        }
        if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
            active = clickedEntry || entries[entries.length - 1];
        }
        for (const entry of entries) {
            if (entry === active) entry.link.setAttribute('aria-current', 'location');
            else entry.link.removeAttribute('aria-current');
        }
    }
    let scheduled = false;
    function scheduleUpdate() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { scheduled = false; updateActiveSection(); });
    }
    function measureHeader() {
        const height = header.getBoundingClientRect().height;
        document.documentElement.style.setProperty('--home-nav-offset', `${height + 24}px`);
        document.body.style.paddingTop = `${height}px`;
        scheduleUpdate();
    }
    for (const entry of entries) {
        entry.link.addEventListener('click', () => { clickedEntry = entry; scheduleUpdate(); });
    }
    header.querySelector('.home-brand').addEventListener('click', () => { clickedEntry = entries[0]; });
    function resumeScrollTracking() { clickedEntry = null; scheduleUpdate(); }
    window.addEventListener('wheel', resumeScrollTracking, {passive:true});
    window.addEventListener('touchstart', resumeScrollTracking, {passive:true});
    window.addEventListener('pointerdown', event => {
        if (!header.contains(event.target)) resumeScrollTracking();
    }, {passive:true});
    window.addEventListener('keydown', event => {
        if (['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key)) resumeScrollTracking();
    });
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', measureHeader);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('pageshow', measureHeader);
    document.querySelectorAll('img').forEach(img => img.addEventListener('load', scheduleUpdate));
    if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header);
    measureHeader();
    updateActiveSection();
}
setupSectionNavigation();
