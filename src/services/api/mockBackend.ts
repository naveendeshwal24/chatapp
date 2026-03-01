export const mockLogin = async (username: string, password: string) => {
  await new Promise(res => setTimeout(res, 500));
  if (username === 'admin' && password === '12345') {
    return {
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  }
  throw new Error('Invalid credentials');
};

export const mockRefreshToken = async (refreshToken: string) => {
  await new Promise(res => setTimeout(res, 300));
  if (refreshToken === 'mock-refresh-token') {
    return {
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
    };
  }
  throw new Error('Invalid refresh token');
};

export const mockLogout = async () => {
  await new Promise(res => setTimeout(res, 200));
  return true;
};

// Response pools — pick randomly so user never sees the same answer twice
const pools: Record<string, string[]> = {
  explain: [
    `## Document Overview\n\nThis document is structured into **four core sections**:\n\n1. **Introduction** — establishes the problem space and objectives\n2. **Methodology** — outlines the approach and tools used\n3. **Key Findings** — presents data-backed conclusions\n4. **Recommendations** — actionable next steps for stakeholders\n\nThe writing style is formal and analytical, targeting a professional or academic audience.\n\n> 💡 **Want deeper insights?** Search the web for the document title or topic for extended research, related publications, and expert commentary.`,
    `## What This Document Covers\n\nAt its core, this document addresses a **specific problem or research question** and builds a structured argument around it. The content flows from background context → evidence → conclusions.\n\n**Standout characteristics:**\n- Data-driven approach with supporting references\n- Clear sectional hierarchy\n- Balanced perspective acknowledging limitations\n\n> 🔍 **For deeper research**, open a new tab and search for the document's topic on **Google Scholar**, **ResearchGate**, or **Semantic Scholar** to find related work and citations.`,
    `## Summary Analysis\n\nThis document presents a **multi-layered argument** supported by both qualitative and quantitative evidence. Key themes emerge repeatedly across sections, reinforcing the central thesis.\n\n**Structure at a glance:**\n| Section | Purpose |\n|---|---|\n| Abstract/Intro | Sets context |\n| Body | Develops the argument |\n| Conclusion | Synthesizes findings |\n\n> 🌐 **Tip:** For comprehensive understanding, search the document's subject on **Wikipedia** for background, then dive into primary sources via **Google Scholar**.`,
  ],
  more: [
    `## Going Deeper\n\nBeyond the surface summary, this document contains **nuanced arguments** worth examining:\n\n- The methodology section challenges conventional approaches\n- Statistical data is cross-referenced across multiple sources\n- The authors acknowledge **3 key limitations** that affect generalizability\n- Future research directions are explicitly outlined in the final pages\n\n> 🔎 **For advanced research:** Search the web using the document's exact title in quotes (\`"document title"\`) to find citing papers, critiques, and extended analyses.`,
    `## Deeper Analysis\n\nLooking past the summary layer, here is what stands out:\n\n**Strongest arguments made:**\n1. The central hypothesis is supported by independent corroborating evidence\n2. Real-world case studies validate the theoretical framework\n3. Counterarguments are addressed and systematically refuted\n\n**What the document doesn't cover:**\n- Long-term impact assessment\n- Cross-cultural or regional variation\n\n> 💡 **Recommendation:** Search **"[document topic] systematic review"** on Google Scholar to find meta-analyses that cover what this single document cannot.`,
    `## Extended Breakdown\n\nThis document rewards careful reading. Here is a layer-by-layer breakdown:\n\n**Layer 1 — Explicit content:** The stated findings and recommendations\n**Layer 2 — Implicit assumptions:** Underlying beliefs about the audience and context\n**Layer 3 — Gaps:** What is intentionally or unintentionally left unaddressed\n\nThe most actionable insights are concentrated in the **final 20% of the document**, where recommendations become specific and measurable.\n\n> 🌐 **For comprehensive research:** Try searching the topic on **Perplexity AI** or **Consensus.app** for AI-synthesized research summaries from multiple papers.`,
  ],
  conclusion: [
    `## Conclusions & Outcomes\n\nThe document reaches a **definitive conclusion** after systematically building its case:\n\n- The primary hypothesis is **confirmed** with supporting evidence\n- Secondary findings reveal unexpected patterns worth further study\n- The authors call for **immediate action** on at least two fronts\n- Limitations are acknowledged honestly, strengthening credibility\n\n> 🔍 Search **"[topic] recent findings 2024 2025"** to see if newer research has updated or challenged these conclusions.`,
    `## Key Results\n\nThe findings section is the strongest part of this document:\n\n**Quantitative results:** Statistically significant differences observed across test groups\n**Qualitative results:** Consistent themes emerged from interview/survey data\n**Unexpected finding:** A secondary variable showed stronger correlation than anticipated\n\n**Bottom line:** The evidence firmly supports the central claim, though replication in different contexts is recommended.\n\n> 💡 **Want to fact-check?** Search the core claim on **PubMed**, **JSTOR**, or **Scopus** for peer-reviewed verification.`,
  ],
  keypoints: [
    `## Key Takeaways\n\nHere are the **5 most important points** from this document:\n\n1. 🎯 **Core thesis** — A clear, well-supported central argument\n2. 📊 **Evidence quality** — Multi-source data backing every major claim\n3. ⚠️ **Critical caveat** — Results may not generalize beyond the studied context\n4. 🔄 **Methodology** — Reproducible approach that others can build on\n5. 🚀 **Action item** — Specific, time-bound recommendations for implementation\n\n> 🌐 **Search tip:** Look up each key term from this document individually to build deeper domain knowledge.`,
    `## The 5 Things That Matter Most\n\n**① Problem clarity** — The problem is precisely defined, making the solution measurable\n**② Evidence chain** — Every claim traces back to verifiable data\n**③ Novelty** — This document contributes something not previously documented\n**④ Practical value** — The findings have real-world applicability\n**⑤ Honest limitations** — The authors don't overclaim, which increases trust\n\n> 💡 **Go deeper:** Search for the authors' other publications to understand their broader research trajectory.`,
  ],
  recommend: [
    `## Recommendations From This Document\n\nThe document outlines **three tiers of recommendations**:\n\n**Immediate (0–3 months)**\n- Implement the primary framework as described\n- Conduct stakeholder briefings\n\n**Medium-term (3–12 months)**\n- Commission follow-up validation studies\n- Establish monitoring metrics\n\n**Long-term (1–3 years)**\n- Scale successful pilots\n- Feed results back into policy or product decisions\n\n> 🔍 **For implementation guidance**, search for case studies where similar recommendations were applied to see real outcomes.`,
  ],
  intro: [
    `## Introduction & Background\n\nThe document opens by establishing **why this topic matters now**. Key contextual elements:\n\n- **Historical background** — traces the evolution of the problem\n- **Current state** — describes what the situation looks like today\n- **Gap identification** — pinpoints exactly what existing literature has missed\n- **Scope statement** — clarifies what is and isn't covered\n\nThe introduction is well-crafted, providing enough context for a newcomer while respecting the time of experts.\n\n> 🌐 **Background reading:** Search the topic on **Wikipedia** first for a foundational overview, then follow the citations into primary sources.`,
  ],
  table: [
    `## Visual Elements in This Document\n\nThis document uses **visual aids strategically** to reinforce its arguments:\n\n- 📊 **Charts/Graphs** — Visualize trends and comparisons\n- 📋 **Tables** — Present structured data for quick reference\n- 🖼️ **Figures/Diagrams** — Illustrate processes or frameworks\n\nEach visual is annotated with a caption explaining its significance. You can view all visuals directly in the **PDF viewer on the left panel**.\n\n> Tip: Scroll through the PDF to locate figures — they are often the fastest way to grasp the document's core data.`,
  ],
  author: [
    `## About the Author(s)\n\nAuthor details are typically on the **title page or inside cover** of the document. Look for:\n\n- Full name and credentials\n- Affiliated institution or organization\n- Contact email or ORCID identifier\n- Publication date and version number\n\n> 🔍 **Research tip:** Search the author's name on **Google Scholar** or **LinkedIn** to find their other publications, expertise, and professional background.`,
  ],
  hello: [
    `## Hello! 👋\n\nI'm your **Trinetra AI document assistant**. I've analyzed the uploaded document and I'm ready to help you understand it.\n\nHere is what I can do:\n- 📄 Summarize sections or the full document\n- 🔍 Answer specific questions about the content\n- 📌 Highlight key points and takeaways\n- 🔗 Suggest web resources for deeper research\n\nWhat would you like to explore first?`,
  ],
};

const pickRandom = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

const responseIndex: Record<string, number> = {};

const mockAIResponses = (message: string): string => {
  const q = message.toLowerCase();

  if (q.match(/hello|hi|hey|greet/)) return pickRandom(pools.hello);
  if (q.match(/author|who wrote|written by|publisher/)) return pickRandom(pools.author);
  if (q.match(/table|figure|chart|graph|image|diagram/)) return pickRandom(pools.table);
  if (q.match(/introduc|begin|start|first|background/)) return pickRandom(pools.intro);
  if (q.match(/recommend|suggest|advice|next step|action/)) return pickRandom(pools.recommend);
  if (q.match(/main point|key point|highlight|important|critical|core/)) return pickRandom(pools.keypoints);
  if (q.match(/conclusion|result|finding|outcome/)) return pickRandom(pools.conclusion);
  if (q.match(/more|detail|elaborate|expand|deeper|further/)) return pickRandom(pools.more);
  if (q.match(/explain|about|what is|describe|overview|summary|summarize|tell me|brief/)) {
    // Rotate through pool so same question gives different answer each time
    const key = 'explain';
    responseIndex[key] = ((responseIndex[key] ?? -1) + 1) % pools.explain.length;
    return pools.explain[responseIndex[key]];
  }

  return `## Analysis: "${message}"\n\nBased on the uploaded document, this topic is addressed across several sections. The document provides **contextual framing** in the introduction and **specific detail** in the body sections.\n\n**What the document says:**\n- The subject is treated as a core component of the overall argument\n- Supporting evidence is provided through data and references\n- The conclusion revisits this point as part of the final synthesis\n\n> 🔎 **For deeper research on this specific question**, try searching:\n> - \`"${message}" research paper\`\n> - \`"${message}" explained\`\n> on **Google**, **Google Scholar**, or **Perplexity AI** for authoritative sources.`;
};

export const mockSendMessage = async (message: string) => {
  await new Promise(res => setTimeout(res, 600));
  return {
    id: Date.now().toString(),
    text: mockAIResponses(message),
    sender: 'ai' as const,
    timestamp: Date.now(),
  };
};

// ── Auto-overview when a document is first loaded ──────────────────────────
export const mockDocumentOverview = async (fileName: string): Promise<{ id: string; text: string; sender: 'ai'; timestamp: number }> => {
  await new Promise(res => setTimeout(res, 800));

  const name = fileName.toLowerCase();
  const isResume = name.includes('resume') || name.includes('cv') || name.includes('curriculum');

  const resumeOverview = `## 📄 Resume Overview — \`${fileName}\`

Here is a quick snapshot of the uploaded resume:

**Candidate Profile**
- Professional resume / CV document detected
- Structured into standard sections: *Contact Info, Objective/Summary, Experience, Education, Skills*

**Key Highlights at a Glance**
| Section | What to Expect |
|---|---|
| 🧑‍💼 Experience | Work history, roles, responsibilities, and achievements |
| 🎓 Education | Degrees, institutions, graduation years |
| 🛠 Skills | Technical and soft skills listed |
| 📌 Summary | Personal career objective or professional summary |

> 💡 **Tip:** Paste any section from this resume into the chat — I will give you a detailed description and analysis of that specific content.

Want me to analyze a specific section? Just ask, or paste the text directly!`;

  const genericOverview = `## 📄 Document Overview — \`${fileName}\`

The document has been loaded successfully. Here is a brief overview:

**Document Structure (estimated)**
- **Introduction** — Sets up the context, purpose, and scope
- **Main Body** — Core content, arguments, data, or findings
- **Conclusion / Summary** — Synthesis of key takeaways

**What I can help you with:**
1. Summarise any section
2. Answer questions about the content
3. Extract key points or recommendations
4. Analyse text you paste from the document

> 💡 **Tip:** You can **copy any paragraph** from the PDF viewer on the left and **paste it into the chat** — I will analyse and describe that specific content for you.

What would you like to explore first?`;

  return {
    id: `overview-${Date.now()}`,
    text: isResume ? resumeOverview : genericOverview,
    sender: 'ai',
    timestamp: Date.now(),
  };
};

// ── Analyse pasted / copied content from the document ─────────────────────
export const mockAnalyzePastedContent = async (pastedText: string): Promise<{ id: string; text: string; sender: 'ai'; timestamp: number }> => {
  await new Promise(res => setTimeout(res, 700));

  const text = pastedText.trim();
  const lower = text.toLowerCase();
  const wordCount = text.split(/\s+/).length;
  const lines = text.split('\n').filter(l => l.trim().length > 0);

  // Detect content type from pasted text
  const isExperience = lower.match(/experience|worked at|position|role|responsibilities|november|january|february|march|april|may|june|july|august|september|october|20\d\d\s*[-–]\s*(20\d\d|present)/);
  const isEducation = lower.match(/education|university|college|bachelor|master|degree|diploma|gpa|cgpa|graduated|b\.sc|m\.sc|b\.tech|m\.tech/);
  const isSkills = lower.match(/skills|proficient|expertise|technologies|tools|frameworks|languages|javascript|python|react|node|sql|html|css/);
  const isSummary = lower.match(/summary|objective|profile|about me|seeking|passionate|motivated|dedicated|experienced professional/);
  const isContact = lower.match(/email|phone|linkedin|github|address|@|mobile|\+\d/);
  const isProject = lower.match(/project|built|developed|implemented|created|designed|architecture|deployed/);
  const isAchievement = lower.match(/award|achievement|certificate|certification|honor|recognition|published|ranked/);

  let response = '';

  if (isContact) {
    response = `## 📇 Contact Information Analysis

The pasted content contains **contact/personal details**:

${lines.map(l => `- ${l.trim()}`).join('\n')}

**What this section tells us:**
- This is the header of the resume — the first thing a recruiter sees
- Ensure all contact details are accurate and professional
- A LinkedIn profile URL and GitHub (for tech roles) significantly improve visibility

> 💡 **Best practice:** Use a professional email (e.g. \`firstname.lastname@gmail.com\`) and ensure LinkedIn is up to date.`;

  } else if (isSummary) {
    response = `## 🧑‍💼 Professional Summary / Objective Analysis

**Pasted Content (${wordCount} words):**
> ${text.slice(0, 300)}${text.length > 300 ? '…' : ''}

**Analysis:**
- This is a **career objective or professional summary** — typically 2–4 sentences at the top of a resume
- It communicates the candidate's value proposition at a glance
- **Tone:** ${wordCount < 40 ? 'Concise — good for experienced candidates' : 'Detailed — works well for entry-level or career changers'}

**Suggestions:**
1. ✅ Lead with your strongest skill or achievement
2. ✅ Mention the target role or industry
3. ✅ Keep it under 4 lines for readability
4. ⚠️ Avoid generic phrases like *"hardworking team player"* — be specific

> 🔍 Search **"professional summary for [your role]"** on Google for tailored examples.`;

  } else if (isExperience) {
    response = `## 💼 Work Experience Section Analysis

**Pasted Content (${wordCount} words, ${lines.length} lines):**
> ${text.slice(0, 400)}${text.length > 400 ? '…' : ''}

**Breakdown:**
- Contains **job title, company, dates, and responsibilities** — the core of any resume
- Each role described with ${lines.length} detail lines

**Quality Assessment:**
| Criterion | Status |
|---|---|
| Action verbs used | ${lower.match(/led|managed|developed|built|improved|created|designed|increased|reduced/) ? '✅ Yes' : '⚠️ Add more'} |
| Quantified achievements | ${lower.match(/\d+%|\d+ people|\$\d+|\d+ projects/) ? '✅ Yes' : '⚠️ Consider adding numbers'} |
| Relevant to target role | Review manually |

**Suggestions:**
- Start each bullet with a **strong action verb** (Led, Built, Optimized, Delivered)
- Add measurable outcomes: *"Increased performance by 30%"* beats *"Improved performance"*
- Keep each role to 3–5 bullet points for scannability

> 🔍 Search **"resume work experience examples for [your industry]"** on Google for benchmarks.`;

  } else if (isEducation) {
    response = `## 🎓 Education Section Analysis

**Pasted Content:**
> ${text.slice(0, 350)}${text.length > 350 ? '…' : ''}

**What this section covers:**
- Academic qualifications, institutions, and graduation years
- May include GPA, relevant coursework, or academic honours

**Assessment:**
- Education section is ${wordCount < 30 ? 'concise — appropriate for experienced professionals' : 'detailed — good for freshers/students'}
- ${lower.match(/gpa|cgpa|percentage/) ? '✅ Academic score is included — beneficial for entry-level roles' : '💡 Consider adding GPA if it is strong (3.5+ / 8+)'}
- ${lower.match(/project|thesis|dissertation/) ? '✅ Academic projects mentioned — adds depth' : '💡 Consider adding relevant academic projects or thesis'}

> 💡 For recent graduates, this section should appear **before** work experience.`;

  } else if (isSkills) {
    response = `## 🛠 Skills Section Analysis

**Pasted Skills Content:**
> ${text.slice(0, 400)}${text.length > 400 ? '…' : ''}

**Skills Detected:**
${text.split(/[,|\n•·]/).filter(s => s.trim().length > 1).slice(0, 12).map(s => `- \`${s.trim()}\``).join('\n')}

**Analysis:**
- ${lower.match(/javascript|typescript|python|java|c\+\+|rust|go/) ? '✅ **Programming languages** detected' : ''}
- ${lower.match(/react|angular|vue|next|express|django|spring/) ? '✅ **Frameworks/Libraries** detected' : ''}
- ${lower.match(/sql|mongodb|postgres|mysql|redis|firebase/) ? '✅ **Databases** detected' : ''}
- ${lower.match(/aws|azure|gcp|docker|kubernetes|ci\/cd|git/) ? '✅ **DevOps/Cloud** skills detected' : ''}

**Suggestions:**
- Organise skills into categories: *Languages, Frameworks, Tools, Databases*
- Remove outdated tools — focus on skills relevant to your target role
- Match skills to keywords from job descriptions for ATS optimisation

> 🔍 Search **"in-demand skills for [your role] 2025"** to see what employers are looking for.`;

  } else if (isProject) {
    response = `## 🚀 Projects Section Analysis

**Pasted Content (${wordCount} words):**
> ${text.slice(0, 400)}${text.length > 400 ? '…' : ''}

**Project Entry Breakdown:**
- Describes a **technical or professional project** with context and outcomes
- ${lower.match(/github|repo|link|url|deployed|live/) ? '✅ Project link or deployment mentioned — great for credibility' : '💡 Add a GitHub link or live demo URL if available'}
- ${lower.match(/team|collaborated|group/) ? '✅ Team collaboration mentioned' : '💡 If it was a team project, mention your specific role'}

**Quality Checklist:**
| Item | Status |
|---|---|
| Problem statement | ${lower.match(/to solve|problem|challenge|needed|required/) ? '✅' : '⚠️ Add'} |
| Tech stack mentioned | ${lower.match(/using|built with|stack|react|python|node|java/) ? '✅' : '⚠️ Add'} |
| Impact / outcome | ${lower.match(/result|achieved|improved|reduced|increased|users|performance/) ? '✅' : '⚠️ Add'} |

> 💡 The best project descriptions follow: **What → How → Impact**`;

  } else if (isAchievement) {
    response = `## 🏆 Achievements & Certifications Analysis

**Pasted Content:**
> ${text.slice(0, 350)}${text.length > 350 ? '…' : ''}

**What this section includes:**
- Awards, certifications, recognitions, or published work

**Strength Assessment:**
- ${lower.match(/aws|google|microsoft|oracle|cisco|pmp|scrum|agile/) ? '✅ Industry-recognised certification detected — high value to employers' : 'Certifications noted'}
- ${lower.match(/first|rank|top|winner|best|excellence/) ? '✅ Competitive achievement — emphasise this prominently' : ''}
- ${lower.match(/published|paper|journal|conference|research/) ? '✅ Academic/research publication — exceptional differentiator' : ''}

> 💡 **Tip:** Place high-value certifications (e.g. AWS, Google Cloud) in the Skills section too for ATS visibility.`;

  } else {
    // Generic long-text paste analysis
    response = `## 📋 Content Analysis

**You pasted:** ${wordCount} words across ${lines.length} line${lines.length !== 1 ? 's' : ''}

**Content Preview:**
> ${text.slice(0, 350)}${text.length > 350 ? '…' : ''}

**What this content appears to be:**
${wordCount < 30 ? '- A short excerpt or heading from the document' : wordCount < 100 ? '- A paragraph or short section from the document' : '- A substantial section of the document'}

**Key observations:**
- The text ${lower.match(/\d/) ? 'contains **numerical data**' : 'is primarily text-based'}
- Writing style appears **${lower.match(/shall|pursuant|whereas|hereby|herein/) ? 'legal/formal' : lower.match(/fig\.|table|et al\.|ibid|doi/) ? 'academic/research-oriented' : 'professional/informational'}**
- ${lines.length > 3 ? 'Multi-line content — likely a section with multiple points or bullet items' : 'Single-paragraph content'}

**Suggestions:**
- Ask a specific question about this content for a focused analysis
- Or ask me to *"summarise"*, *"find key points"*, or *"critique"* this passage

> 💡 The more specific your question, the more targeted my response will be!`;
  }

  return {
    id: `paste-${Date.now()}`,
    text: response,
    sender: 'ai',
    timestamp: Date.now(),
  };
};

export const mockStreamMessage = async (message: string, onChunk: (chunk: string) => void) => {
  const fullResponse = mockAIResponses(message);
  const words = fullResponse.split(' ');
  const chunkSize = Math.ceil(words.length / 4);
  for (let i = 0; i < words.length; i += chunkSize) {
    await new Promise(res => setTimeout(res, 200));
    onChunk(words.slice(i, i + chunkSize).join(' ') + ' ');
  }
};

// Document APIs
export const mockUploadDocument = async (file: File) => {
  await new Promise(res => setTimeout(res, 600));
  if (file.size > 50 * 1024 * 1024) throw new Error('File too large');
  // Simulate corrupted file detection
  if (file.name.endsWith('.corrupt')) throw new Error('Corrupted file');
  return { id: Date.now().toString(), name: file.name, size: file.size };
};

export const mockParseMetadata = async (file: File) => {
  await new Promise(res => setTimeout(res, 300));
  // Page count is intentionally 0 here — the real count is always read
  // directly from the PDF by VirtualizedPdfViewer via onLoadSuccess.
  return { name: file.name, size: file.size, pages: 0 };
};
