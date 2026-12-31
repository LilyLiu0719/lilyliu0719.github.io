// All copy outside of posts, in both languages.

// Leave a value empty to hide it from the site.
export const links = {
  email: 'lily.ylliu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lily-liu0719/',
  github: 'https://github.com/lilyliu0719',
};

const paper = 'https://www.sciencedirect.com/science/article/abs/pii/S1364815225004724';

const credly = (id) => `https://www.credly.com/badges/${id}`;
const certs = {
  infra: credly('819e95d9-fce4-4f17-bd43-017b65e830f1'),
  advisor: credly('de9ad429-c6ea-4cf8-8830-8a5b1d7eb87d'),
  junos: credly('eb43a539-c310-4581-8bcb-fbe503ea8a9d'),
};

export const text = {
  en: {
    name: 'Lily Liu',
    htmlLang: 'en',
    writing: 'Writing',
    life: 'Life',
    ask: 'Ask me',
    about: 'About',
    switchTo: '中文',
    theme: 'Switch between light and dark',
    description: 'Lily Liu, solutions architect in Silicon Valley. AI strategy, infrastructure and writing.',
    hero: 'I help companies figure out where AI is useful, and test it before they commit.',
    role: 'Solutions Architect at Equinix',
    school: 'Stanford MS, Electrical Engineering',
    where: 'Redwood City, California',
    readWriting: 'Read my writing',
    readAbout: 'See my experience', // shown until the first post is out
    portrait: 'Portrait of Lily Liu',
    workTitle: 'What I work on',
    work: [
      ['Agentic AI', 'RAG, agents, evaluation, and when each stops being worth it.'],
      ['AI infrastructure', 'Gateways, model routing, and what inference costs under real traffic.'],
      ['Enterprise AI strategy', 'What it costs, what could go wrong, and what to try first.'],
    ],
    madeTitle: 'Selected work',
    made: [
      ['Distributed AI Hub', 'A vendor-neutral reference architecture for secure AI gateways on Equinix Fabric. I started it, built its partner ecosystem, and run its hands-on lab.'],
      ['Medical document recognition', 'Built at BravoAI for 14 insurance companies. Processing went from 10 days to 30 minutes, at 95% accuracy.'],
      ['PyPES', 'A data and metadata schema for portable water system models. Co-author, Environmental Modelling & Software, 2026.', paper],
    ],
    allMade: 'All experience',
    writingIntro: 'Notes on AI, and on whatever else I am reading.',
    allWriting: 'All writing',
    lifeIntro: 'Cheese I have tried, everyday things, and notes on culture.',
    allLife: 'All life notes',
    toc: 'In this post',
    inOther: 'In Chinese', // shown on posts that have no English version
    empty: 'The first post is on its way.',
    draft: 'Draft',
    askLead: 'People often ask me for help when they are stuck, and I enjoy it. Mostly resumes and applications.',
    askTypes: [
      ['A resume or application', 'I tell you what is unclear, what is buried, and what to cut.'],
      ['An AI question', 'What a term means, whether a vendor’s claim holds up, or where your team should start.'],
      ['A decision with too many options', 'We put the tradeoffs side by side and compare.'],
      ['Finding the right person', 'If I can’t help, I may know someone who can.'],
    ],
    howTitle: 'What to send me',
    how: ['What you are trying to do, in one or two sentences.', 'What you have tried, and where it got stuck.', 'When you need it by.'],
    contactTitle: 'Get in touch',
    contactEmpty: 'Contact details are coming soon.',
    bio: [
      'I am a solutions architect at Equinix, in the Solution Validation Center. I work on agentic AI, secure AI gateways, and what inference really costs across clouds. Most weeks that means talking to customers, building something with them, and seeing if it holds up.',
      'Before that I spent four years in Taipei as a data scientist, and started a small teaching business on the side. Then I came to Stanford for a master’s in electrical engineering.',
      'I am from Taiwan, live in Silicon Valley, and work in Mandarin and English. My paper and some certifications are under Yin-Li Liu.',
    ],
    expTitle: 'Experience',
    exp: [
      ['Equinix', 'Solutions Architect, 2025 to now. I started the Distributed AI Hub, a vendor-neutral reference architecture for secure AI gateways on Equinix Fabric. I also built its partner ecosystem, which includes F5, Palo Alto Networks, Zscaler, and Tenstorrent, and I run its hands-on lab.'],
      ['Equinix', 'Global Technical Sales Intern, 2024 to 2025. Built a RAG assistant that prepares sellers for AI customer meetings.'],
      ['ApooEdu', 'Founder, 2020 to 2023, Taipei. Grew it to profitability with more than 100 students. Taught deep learning for fintech at NYCU.'],
      ['BravoAI', 'Data Scientist, 2019 to 2023, Taipei. Built a medical document recognition system for 14 insurance companies. Processing went from 10 days to 30 minutes, at 95% accuracy.'],
    ],
    certsTitle: 'Certifications',
    certs: [
      ['AI Infrastructure and Operations', 'NVIDIA-Certified Associate, March 2026', certs.infra],
      ['AI Advisor, Technical Sales', 'NVIDIA, September 2025', certs.advisor],
      ['JNCIA-Junos', 'Juniper Networks Certified Associate, September 2026', certs.junos],
    ],
    factsTitle: 'Education and research',
    facts: [
      ['Stanford University', 'MS in Electrical Engineering, 2025'],
      ['National Taiwan University', 'BS in Electrical Engineering, 2021'],
      ['Paper', 'Chapin, Liu, Mauter. PyPES: A data and metadata schema for portable water system models. Environmental Modelling & Software, 2026.', paper],
    ],
    offTitle: 'Away from work',
    off: [
      ['Rereading', 'All of Jin Yong, in the order it was published. I am on Demi-Gods and Semi-Devils. The favorites are still The Smiling, Proud Wanderer and The Deer and the Cauldron.'],
      ['Studying', 'Modern East Asian history, through an open course from National Taiwan University.'],
      ['Outside', 'Hiking around the Bay Area and working out what the plants and animals are called.'],
    ],
    disclaimer: 'Opinions here are mine, not my employer’s.',
    skip: 'Skip to content',
  },
  zh: {
    name: 'Lily Liu',
    htmlLang: 'zh-Hant-TW',
    writing: '文章',
    life: '生活札記',
    ask: 'Ask me',
    about: '關於',
    switchTo: 'English',
    theme: '切換深色或淺色',
    description: 'Lily Liu，矽谷的 Solutions Architect。寫 AI，也寫其他有興趣的東西。',
    hero: '我幫企業評估 AI 可以用在哪裡，再做 PoC 驗證。',
    role: 'Equinix Solutions Architect',
    school: 'Stanford 電機碩士',
    where: 'Redwood City, California',
    readWriting: '看文章',
    readAbout: '看我的經歷', // 還沒有文章時顯示這個
    portrait: 'Lily Liu 的照片',
    workTitle: '工作內容',
    work: [
      ['Agentic AI', 'RAG、agent、evaluation，還有什麼情況不值得用。'],
      ['AI infrastructure', 'Gateway、model routing，還有實際上線後 inference 要花多少錢。'],
      ['企業 AI 策略', '要花多少錢、有什麼風險、先試哪一個。'],
    ],
    madeTitle: '代表作品',
    made: [
      ['Distributed AI Hub', '建在 Equinix Fabric 上、不綁廠商的 secure AI gateway 參考架構。由我發起，也負責找合作夥伴和維運 hands-on lab。'],
      ['醫療文件辨識系統', '在 BravoAI 幫 14 家保險公司做的。處理時間從 10 天縮短到 30 分鐘，準確率 95%。'],
      ['PyPES', '讓供水系統模型可以通用的 data 和 metadata schema。論文共同作者，Environmental Modelling & Software，2026。', paper],
    ],
    allMade: '完整經歷',
    writingIntro: '寫 AI，也寫最近在讀的東西。',
    allWriting: '所有文章',
    lifeIntro: '起司開箱、日常，還有一些文化觀察。',
    allLife: '所有札記',
    toc: '本文章節',
    inOther: '英文', // 只有英文版的文章會標這個
    empty: '第一篇還在寫。',
    draft: '草稿',
    askLead: '常有朋友遇到問題來找我，我也喜歡幫忙。最常見的是看履歷和申請資料。',
    askTypes: [
      ['履歷和申請資料', '告訴你哪裡看不懂、哪個重點沒寫出來、哪些可以刪。'],
      ['AI 的問題', '某個名詞是什麼意思、廠商說的可不可信、團隊該從哪裡開始。'],
      ['選項太多的決定', '一起把 tradeoff 列出來比較。'],
      ['找對的人', '我幫不上忙的話，可能認識幫得上的人。'],
    ],
    howTitle: '來信請寫',
    how: ['你想做到什麼，一兩句就好。', '試過什麼，卡在哪裡。', '什麼時候需要。'],
    contactTitle: '聯絡我',
    contactEmpty: '聯絡方式準備中。',
    bio: [
      '我是 Equinix 的 Solutions Architect，在 Solution Validation Center。主要做 agentic AI、secure AI gateway，還有跨雲的 inference 成本。平常就是跟客戶開會、一起把東西做出來，看行不行得通。',
      '之前在台北當了四年 data scientist，同時自己開了一個小的教學事業，後來到 Stanford 念電機碩士。',
      '台灣人，住在矽谷，中英文都用。論文和部分證照用的名字是 Yin-Li Liu。',
    ],
    expTitle: '工作經歷',
    exp: [
      ['Equinix', 'Solutions Architect，2025 到現在。發起 Distributed AI Hub，一套建在 Equinix Fabric 上、不綁廠商的 secure AI gateway 參考架構。也負責找合作夥伴，包括 F5、Palo Alto Networks、Zscaler、Tenstorrent，還有維運它的 hands-on lab。'],
      ['Equinix', 'Global Technical Sales Intern，2024 到 2025。做了一個 RAG 助理，幫業務準備 AI 客戶會議。'],
      ['ApooEdu', '創辦人，2020 到 2023，台北。做到獲利，教過 100 多位學生。也在陽明交大教過 deep learning for fintech。'],
      ['BravoAI', 'Data Scientist，2019 到 2023，台北。幫 14 家保險公司做醫療文件辨識系統，處理時間從 10 天縮短到 30 分鐘，準確率 95%。'],
    ],
    certsTitle: '證照',
    certs: [
      ['AI Infrastructure and Operations', 'NVIDIA-Certified Associate，2026 年 3 月', certs.infra],
      ['AI Advisor, Technical Sales', 'NVIDIA，2025 年 9 月', certs.advisor],
      ['JNCIA-Junos', 'Juniper Networks Certified Associate，2026 年 9 月', certs.junos],
    ],
    factsTitle: '學歷和研究',
    facts: [
      ['Stanford University', '電機工程碩士，2025'],
      ['國立台灣大學', '電機工程學士，2021'],
      ['論文', 'Chapin, Liu, Mauter. PyPES: A data and metadata schema for portable water system models. Environmental Modelling & Software, 2026.', paper],
    ],
    offTitle: '工作以外',
    off: [
      ['重讀', '照出版順序把金庸全部重看一遍，現在到《天龍八部》。最喜歡的還是《笑傲江湖》和《鹿鼎記》。'],
      ['在學', '台大開放課程的東亞現代史。'],
      ['戶外', '在灣區爬山，順便認植物和動物。'],
    ],
    disclaimer: '這裡是我個人的意見，不代表公司立場。',
    skip: '跳到內容',
  },
};
