(() => {
  "use strict";

  const CONTACT_EMAIL = "xiantao647@gmail.com";
  const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  const contactReady = emailPattern.test(CONTACT_EMAIL) && !/\.example$/i.test(CONTACT_EMAIL);
  if (CONTACT_EMAIL && !contactReady) {
    console.error("XianTao: CONTACT_EMAIL is invalid or is a reserved example address.");
  }

  const app = document.querySelector("#app");
  const mobileNavigation = window.matchMedia("(max-width: 1120px)");
  const languageFromUrl = () => new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh";
  let language = languageFromUrl();
  let keyboardNavigation = false;
  const pair = (zh, en) => language === "zh" ? zh : en;
  const translated = (values) => pair(values[0], values[1]);
  const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
  const svgOrnament = {
    hero: `<svg class="hero-ornament" viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <circle cx="210" cy="210" r="196" stroke="#d9be8d" stroke-width=".75" stroke-dasharray="3 6"/>
      <circle cx="210" cy="210" r="152" stroke="#d9be8d" stroke-width=".75"/>
      <circle cx="210" cy="210" r="98" stroke="#d9be8d" stroke-width=".6" stroke-opacity=".6"/>
      <path d="M210 8V412M8 210H412" stroke="#d9be8d" stroke-width=".6" stroke-opacity=".45"/>
      <path d="M210 44L216 204L376 210L216 216L210 376L204 216L44 210L204 204Z" stroke="#e2cb9f" stroke-width=".85"/>
    </svg>`,
    crest: `<svg class="page-hero-crest" viewBox="0 0 220 220" fill="none" aria-hidden="true">
      <circle cx="110" cy="110" r="106" stroke="currentColor" stroke-width=".85" stroke-opacity=".65"/>
      <circle cx="110" cy="110" r="97" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 5" stroke-opacity=".6"/>
      <path d="M110 18L113 27L122 30L113 33L110 42L107 33L98 30L107 27Z" stroke="currentColor" stroke-width=".9"/>
      <path d="M52 170C70 186 90 194 110 194C130 194 150 186 168 170" stroke="currentColor" stroke-width=".85" stroke-opacity=".75"/>
    </svg>`,
    beliefs: `<svg class="beliefs-ornament" viewBox="0 0 540 540" fill="none" aria-hidden="true">
      <circle cx="270" cy="270" r="250" stroke="currentColor" stroke-width="1"/>
      <circle cx="270" cy="270" r="185" stroke="currentColor" stroke-width=".8" stroke-dasharray="4 8"/>
      <circle cx="270" cy="270" r="115" stroke="currentColor" stroke-width=".75"/>
      <path d="M270 12V528M12 270H528" stroke="currentColor" stroke-width=".6" stroke-opacity=".5"/>
      <path d="M270 218L278 262L322 270L278 278L270 322L262 278L218 270L262 262Z" stroke="currentColor" stroke-width="1"/>
    </svg>`,
    ny: `<svg class="city-illustration" viewBox="0 0 420 180" fill="none" aria-hidden="true">
      <path d="M10 179H410M36 179V132H62V179M74 179V98H106V179M118 179V74L133 58L148 74V179M162 179V44L174 28V12M174 28L186 44V179M198 179V92H232V179M246 179V64H260V46H272V22M272 46H284V64H298V179M312 179V106H348V179M360 179V126H386V179" stroke="currentColor" stroke-width="1.1"/>
      <path d="M84 114H96M84 128H96M84 142H96M133 78V162M260 76H284M260 92H284M260 108H284M208 108H222M208 122H222" stroke="currentColor" stroke-width=".8" stroke-opacity=".65"/>
    </svg>`,
    sh: `<svg class="city-illustration" viewBox="0 0 420 180" fill="none" aria-hidden="true">
      <path d="M10 179H410M28 179V132C28 122 38 114 48 114C58 114 68 122 68 132V179M48 114V102M80 179V124H132V179M146 179V84H168V179M196 179V148M220 179V148M208 132V62M208 42V14" stroke="currentColor" stroke-width="1.1"/>
      <circle cx="208" cy="126" r="18" stroke="currentColor" stroke-width="1.1"/>
      <circle cx="208" cy="68" r="10" stroke="currentColor" stroke-width="1.1"/>
      <path d="M196 140L184 179M220 140L232 179M252 179V44L276 34L296 44V179M264 52H284L278 68H270Z" stroke="currentColor" stroke-width="1.1"/>
      <path d="M312 179C318 118 326 68 338 22C348 68 354 118 358 179M368 179V108H396V179" stroke="currentColor" stroke-width="1.1"/>
    </svg>`,
    star: `<svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" stroke-width="1" stroke-opacity=".45"/>
      <path d="M18 5L20.5 15.5L31 18L20.5 20.5L18 31L15.5 20.5L5 18L15.5 15.5Z" stroke="currentColor" stroke-width="1.15"/>
    </svg>`,
    roles: [
      `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="12.5" stroke="currentColor" stroke-width="1.2"/><path d="M16 7.5L18.2 13.8L24.5 16L18.2 18.2L16 24.5L13.8 18.2L7.5 16L13.8 13.8Z" stroke="currentColor" stroke-width="1.2"/></svg>`,
      `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4L23 14L19 23H13L9 14L16 4Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 4V14" stroke="currentColor" stroke-width="1.2"/><circle cx="16" cy="15" r="1.4" fill="currentColor"/><path d="M11 27H21" stroke="currentColor" stroke-width="1.2"/></svg>`,
      `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M4.5 8.5C8.5 7 13 7.8 16 10C19 7.8 23.5 7 27.5 8.5V23.5C23.5 22 19 22.8 16 25C13 22.8 8.5 22 4.5 23.5V8.5Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 10V25" stroke="currentColor" stroke-width="1.2"/></svg>`,
      `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="6" y="4.5" width="20" height="23" stroke="currentColor" stroke-width="1.2"/><circle cx="16" cy="14" r="4.5" stroke="currentColor" stroke-width="1.2"/><path d="M10.5 22.5H21.5" stroke="currentColor" stroke-width="1.2"/></svg>`,
      `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 27H27M7 27V14C7 9 11 5.5 16 5.5C21 5.5 25 9 25 14V27" stroke="currentColor" stroke-width="1.2"/><path d="M12 27V17C12 14.8 13.8 13 16 13C18.2 13 20 14.8 20 17V27" stroke="currentColor" stroke-width="1.2"/></svg>`
    ]
  };
  const pathHref = (path) => `#/${path}`;
  const routeLink = (path, label, className = "") =>
    `<a class="${className}" href="${pathHref(path)}">${label}</a>`;
  const eyebrow = (label) => `<span class="eyebrow">${label}</span>`;
  const contactLabel = () => pair("预约咨询", "Book a Consultation");
  const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  // Chapter 5: Our Services (5 core modules from XianTao_Website_中英双语.docx)
  const services = [
    {
      path: "admissions/boarding", number: "01", image: "campus.jpg",
      tag: ["中学与寄宿学校", "SECONDARY & BOARDING"],
      title: ["寄宿中学申请", "Boarding School Admissions"],
      description: [
        "面向美国、英国等地优质中学与寄宿学校，提供择校定位、校园匹配与申请策略",
        "School fit, positioning, and application strategy for leading secondary and boarding schools"
      ],
      intro: [
        "低龄留学不只是选一所学校，而是选一个让孩子安全成长的环境。我们从孩子的性格、学术基础与家庭期待出发，梳理目标院校的招生偏好与寄宿生活形态，再落到申请节奏、面试准备与监护人安排。",
        "Early-stage study abroad is not just about picking a school — it is about choosing an environment where a child can grow safely. We start from the student's temperament, academic foundation, and family expectations, map them against each school's admission preferences and residential life, and then build the application timeline, interview preparation, and guardianship arrangements."
      ]
    },
    {
      path: "admissions/college", number: "02", image: "editorial-study.jpg",
      tag: ["本科申请", "UNDERGRADUATE"],
      title: ["本科申请", "College Admissions"],
      description: [
        "选校规划、活动与背景塑造、文书辅导、面试培训、奖学金申请全流程",
        "School-list strategy, profile building, essay coaching, interview preparation, and scholarships"
      ],
      intro: [
        "四年规划，一份叙事。我们用评估体系先看清孩子的起点，再围绕专业方向设计课程、活动与暑期安排，让文书里的每一段经历都有出处，而不是临时拼凑。",
        "Four years of planning, one coherent narrative. Our assessment systems establish where a student truly stands; from there we design coursework, activities, and summer plans around a chosen direction, so that every line in the essay has a real source rather than a last-minute patch."
      ]
    },
    {
      path: "admissions/graduate", number: "03", image: "library.jpg",
      tag: ["硕士与博士", "MASTER'S & DOCTORAL"],
      title: ["研究生申请", "Graduate Admissions"],
      description: [
        "面向全球竞争性院校的硕士与博士项目，提供专业方向与研究路径规划",
        "Tailored planning for master's and doctoral programs at competitive universities"
      ],
      intro: [
        "目标明确的申请者，需要的是精准而不是堆砌。我们帮助学生在专业细分方向、导师与项目资源、职业出口之间做出取舍，并把科研与实习经历组织成有说服力的申请材料。",
        "Applicants with clear goals need precision, not volume. We help students choose between sub-fields, faculty, and program resources, weigh career outcomes, and organize research and internship experience into persuasive application materials."
      ]
    },
    {
      path: "services/scholarship-visa", number: "04", image: "scholarship-visa.jpg",
      tag: ["资金与签证", "FUNDING & VISAS"],
      title: ["奖学金与签证", "Scholarships and Visa"],
      description: [
        "奖学金申请策略与签证准备，降低每一步的不确定性",
        "Application strategy and visa preparation to reduce uncertainty"
      ],
      intro: [
        "资金规划与签证准备往往决定一个家庭能否安心开始。我们提供奖学金申请策略、材料准备与签证面谈辅导，把不确定性提前解决。",
        "Funding and visa preparation often determine whether a family can begin with peace of mind. We provide scholarship strategy, document preparation, and visa interview coaching to resolve uncertainty early."
      ]
    },
    {
      path: "services/post-arrival", number: "05", image: "post-arrival-living.jpg",
      tag: ["录取之后", "BEYOND ADMISSION"],
      title: ["落地延伸服务", "Post-Arrival Services"],
      description: [
        "实习、房产、投资咨询，服务延续到录取之后",
        "Internship, real estate, and investment advisory beyond admission"
      ],
      intro: [
        "录取只是开始。针对已在美国就读的学生，我们提供实习机会对接、房产与投资咨询，让家长在万里之外也能放心。",
        "Admission is only the beginning. For students already in the U.S., we connect internship opportunities and advise on real estate and investment — so parents can feel confident from ten thousand miles away."
      ]
    }
  ];

  const transferAdmissionsService = {
    path: "services/transfer-admissions",
    tag: ["转学申请", "TRANSFER ADMISSIONS"],
    title: ["转学申请", "Transfer Admissions"],
    description: [
      "为已在大学就读并希望转到更匹配院校的学生，提供策略清晰、细致负责的转学申请支持。",
      "Transfer admissions for students already at college — new school, same standards of strategy and care."
    ],
    intro: [
      "针对已在美国或海外大学就读、希望转到更匹配院校的学生，我们负责转学时间线规划、学分与课程对接评估、“为什么转学”文书主线，以及转学院校名单策略，并特别关注转学生与新生在规则、名额和截止日期上的差异。",
      "For students already enrolled in a U.S. or overseas college who want a better fit, we manage the transfer timeline, credit and course-mapping review, transfer-specific essays (“why transfer” narrative), and school-list strategy — with attention to the different rules and deadlines that apply to transfer applicants versus first-year applicants."
    ],
    points: [
      {
        title: ["转学时间线", "TRANSFER TIMELINE"],
        description: ["规划转学申请节奏，并留意适用于转学生的截止日期。", "Plan the transfer timeline with attention to transfer-applicant deadlines."]
      },
      {
        title: ["学分与课程对接", "CREDIT & COURSE MAPPING"],
        description: ["评估已有学分与课程对接情况，为转学规划提供依据。", "Review existing credits and course mapping as part of the transfer plan."]
      },
      {
        title: ["“为什么转学”文书", "“WHY TRANSFER” ESSAYS"],
        description: ["围绕转学申请的具体背景，梳理专属文书主线。", "Develop an essay narrative specific to the student's reasons for transferring."]
      },
      {
        title: ["转学院校名单", "TRANSFER SCHOOL LIST"],
        description: ["制定转学院校策略，并关注转学生与新生申请规则的差异。", "Build a transfer-specific school list, accounting for differences from first-year admissions."]
      }
    ]
  };

  const collegeSchoolDirectory = [
    {
      title: ["服务过的国内学生就读高中", "HIGH SCHOOLS ATTENDED BY STUDENTS IN CHINA"],
      groups: [
        { title: ["上海", "Shanghai"], schools: ["上海美国学校", "上海中学", "上中国际", "上海包玉刚", "WLSA", "上海平和", "上外附中", "复旦附中", "交大附中", "华二", "华二国际部", "七宝德怀特", "耀中", "耀华", "上海世外", "上海领科", "延安中学", "UWC常熟", "上海星河湾", "上海光剑", "Concordia", "德威", "英国学校"] },
        { title: ["杭州", "Hangzhou"], schools: ["杭州外国语", "杭州学军中学"] },
        { title: ["宁波", "Ningbo"], schools: ["宁波镇海", "宁波效实"] },
        { title: ["无锡", "Wuxi"], schools: ["无锡一中", "无锡天一"] },
        { title: ["深圳", "Shenzhen"], schools: ["深国交", "深圳梅沙书院", "深圳中学"] },
        { title: ["北京", "Beijing"], schools: ["人大附中", "北京四中", "北京101中学", "北师大实验", "北师大二实验"] },
        { title: ["南京", "Nanjing"], schools: ["南京外国语", "南京外国语国际部", "南京金陵中学国际部"] },
        { title: ["常州", "Changzhou"], schools: ["常州高级中学"] },
        { title: ["苏州", "Suzhou"], schools: ["苏州外国语", "苏州中学国际部"] }
      ]
    },
    {
      title: ["服务过的境外中国学生就读高中", "HIGH SCHOOLS ATTENDED BY STUDENTS ABROAD"],
      groups: [
        { title: ["美国、加拿大、澳大利亚", "UNITED STATES, CANADA & AUSTRALIA"], schools: ["Phillips Academy Andover", "Phillips Exeter Academy", "St. Paul's School", "The Lawrenceville School", "Groton School", "Milton Academy", "Deerfield Academy", "The Hotchkiss School", "Choate Rosemary Hall", "The Hockaday School", "Concord Academy", "The Taft School", "Cate School", "Peddie School", "Episcopal High School", "The Webb School", "Brooks School", "Blair Academy", "The Masters School", "Emma Willard School", "The Madeira School", "Cranbrook School", "The Hill School", "Northfield Mount Hermon School", "Western Reserve Academy", "Mercersburg Academy", "Miss Porter's School", "Stevenson School", "Indian Springs School", "Asheville School", "Tabor Academy", "Kent School", "St. Stephen's Episcopal School", "Woodside Priory School", "Oregon Episcopal School", "Westtown School", "The Athenian School", "Dana Hall School", "Portsmouth Abbey School", "George School", "Lake Forest Academy", "The Hun School of Princeton", "The Stony Brook School", "Miss Hall's School", "Saint John's Preparatory School", "Cushing Academy", "Foxcroft School", "Culver Academies", "Fountain Valley School of Colorado", "Grier School", "Trinity-Pawling School", "Avon Old Farms School", "Annie Wright School", "The Pennington School", "Wyoming Seminary College Prep School", "Worcester Academy", "Germantown Friends School", "Friends' Central School", "The Pingry School", "Baldwin school", "The Agnes Irwin School", "The Knox School", "St. Croix High School", "Washington Academy", "Norwich Free", "boston university academy", "westover school"] },
        { title: ["公立高中", "PUBLIC HIGH SCHOOLS"], schools: [["加州公立高中", "California Public High Schools"], ["西雅图公立高中", "Seattle Public High Schools"], ["麻省公立高中", "Massachusetts Public High Schools"], ["宾州公立高中", "Pennsylvania Public High Schools"], ["温哥华公立高中", "Vancouver Public High Schools"], ["多伦多公立高中", "Toronto Public High Schools"], ["墨尔本公立高中", "Melbourne Public High Schools"]] },
        { title: ["英国", "UNITED KINGDOM"], schools: ["Harrow School", "Charterhouse School", "Shrewsbury School", "Brighton College", "Eton College", "Cheltenham Ladies’ College", "St. Paul’s School", "Bradfield College", "Bedford School", "Downe House", "Queen Anne’s School", "Abbey DLD", "Badminton School", "Ashfold School", "Abbotsholme School", "Repton School", "Canford School", "Wycliffe College", "Winchester College", "Haileybury", "Queenswood", "Benenden School", "Dulwich College"] },
        { title: ["新加坡", "SINGAPORE"], schools: [["新加坡华侨中学", "Hwa Chong Institution"], ["StamfordAmerican International School", "Stamford American International School"], ["UWC South East Asia", "UWC South East Asia"]] },
        { title: ["中国香港", "HONG KONG"], schools: ["HKIS（香港国际学校）", "香港美国学校", "弘立书院", "耀中国际", "UWC香港"] },
        { title: ["其他", "OTHER"], schools: [["柬埔寨：金边国际学校", "Cambodia: International School of Phnom Penh"], ["UWC校区：英国、波黑、新加坡、中国香港、荷兰、德国", "UWC campuses: United Kingdom, Bosnia and Herzegovina, Singapore, Hong Kong, the Netherlands, and Germany"]] }
      ]
    }
  ];

  const graduateUniversityDirectory = [
    {
      title: ["服务过的国内学生就读大学", "UNIVERSITIES ATTENDED BY STUDENTS IN CHINA"],
      groups: [{
        title: ["中国", "CHINA"],
        schools: [
          ["清华大学", "清华大学"], ["北京大学", "北京大学"], ["北京航空航天大学", "北京航空航天大学"],
          ["北京邮电大学", "北京邮电大学"], ["北京语言大学", "北京语言大学"], ["北京理工大学", "北京理工大学"],
          ["上海交通大学", "上海交通大学"], ["复旦大学", "复旦大学"], ["同济大学", "同济大学"],
          ["上海财经大学", "上海财经大学"], ["华东师范大学", "华东师范大学"], ["上海外国语大学", "上海外国语大学"],
          ["东华大学", "东华大学"], ["华东理工大学", "华东理工大学"], ["上海大学", "上海大学"],
          ["上海对外经贸大学", "上海对外经贸大学"], ["上海海洋大学", "上海海洋大学"], ["上海海事大学", "上海海事大学"],
          ["上海理工大学", "上海理工大学"], ["华东政法大学", "华东政法大学"], ["上海政法大学", "上海政法大学"],
          ["南京大学", "南京大学"], ["南京邮电大学", "南京邮电大学"], ["东南大学", "东南大学"],
          ["江南大学", "江南大学"], ["厦门大学", "厦门大学"], ["东北财经大学", "东北财经大学"],
          ["大连理工大学", "大连理工大学"], ["宁波诺丁汉大学", "宁波诺丁汉大学"], ["温州肯恩大学", "温州肯恩大学"],
          ["苏州大学", "苏州大学"]
        ]
      }]
    },
    {
      title: ["服务过的境外中国学生就读大学", "UNIVERSITIES ATTENDED BY STUDENTS ABROAD"],
      groups: [
        {
          title: ["美国", "UNITED STATES"],
          schools: [
            ["哥伦比亚大学", "Columbia University"], ["宾夕法尼亚大学", "University of Pennsylvania"],
            ["耶鲁大学", "Yale University"], ["约翰霍普金斯大学", "Johns Hopkins University"],
            ["杜克大学", "Duke University"], ["芝加哥大学", "University of Chicago"],
            ["纽约大学", "New York University"], ["罗彻斯特大学", "University of Rochester"],
            ["里海大学", "Lehigh University"], ["密歇根大学安娜堡分校", "University of Michigan–Ann Arbor"],
            ["波士顿学院", "Boston College"], ["波士顿大学", "Boston University"],
            ["FordhamUniversity", "Fordham University"], ["伊利诺伊大学香槟分校", "University of Illinois Urbana-Champaign"],
            ["罗格斯大学", "Rutgers University"], ["UCBerkeley", "UC Berkeley"], ["UCLA", "UCLA"],
            ["UCSD", "UC San Diego"], ["UCSB", "UC Santa Barbara"], ["UCDavis", "UC Davis"],
            ["UCIrvine", "UC Irvine"], ["UCSanta Cruz", "UC Santa Cruz"], ["南加州大学", "University of Southern California"],
            ["Pepperdine University", "Pepperdine University"], ["埃默里大学", "Emory University"],
            ["密歇根州立大学", "Michigan State University"], ["俄亥俄州立大学", "The Ohio State University"],
            ["凯斯西储大学", "Case Western Reserve University"], ["迈阿密大学牛津分校", "Miami University"],
            ["ClaremontMcKennaCollege", "Claremont McKenna College"], ["PomonaCollege", "Pomona College"],
            ["Lafayette College", "Lafayette College"], ["Wellesley College", "Wellesley College"],
            ["Barnard College", "Barnard College"], ["曼荷莲学院", "Mount Holyoke College"],
            ["旧金山大学", "University of San Francisco"], ["圣克拉拉大学", "Santa Clara University"],
            ["圣何塞州立大学", "San José State University"], ["圣地亚哥州立大学", "San Diego State University"],
            ["德州大学奥斯汀分校", "The University of Texas at Austin"], ["德州农工大学", "Texas A&M University"],
            ["乔治华盛顿大学", "George Washington University"], ["西雅图社区学院", "Seattle Community College"],
            ["Foothill-DeAnza", "Foothill–De Anza"], ["Santa Monica College", "Santa Monica College"],
            ["San Antonio College", "San Antonio College"]
          ]
        },
        {
          title: ["加拿大", "CANADA"],
          schools: [
            ["UBC（英属哥伦比亚大学）", "The University of British Columbia"], ["多伦多大学", "University of Toronto"],
            ["西蒙菲莎大学", "Simon Fraser University"], ["麦吉尔大学", "McGill University"],
            ["阿尔伯塔大学", "University of Alberta"]
          ]
        },
        {
          title: ["英国", "UNITED KINGDOM"],
          schools: [
            ["剑桥大学", "University of Cambridge"], ["牛津大学", "University of Oxford"],
            ["帝国理工学院", "Imperial College London"], ["UCL", "UCL"],
            ["曼彻斯特大学", "The University of Manchester"], ["爱丁堡大学", "The University of Edinburgh"],
            ["华威大学", "The University of Warwick"]
          ]
        },
        {
          title: ["港澳新", "HONG KONG, MACAU & SINGAPORE"],
          schools: [
            ["香港大学", "The University of Hong Kong"], ["香港科技大学", "The Hong Kong University of Science and Technology"],
            ["香港中文大学", "The Chinese University of Hong Kong"], ["香港城市大学", "City University of Hong Kong"],
            ["香港理工大学", "The Hong Kong Polytechnic University"], ["香港浸会大学", "Hong Kong Baptist University"],
            ["澳门大学", "University of Macau"], ["澳门科技大学", "Macau University of Science and Technology"],
            ["新加坡国立大学", "National University of Singapore"], ["南洋理工大学", "Nanyang Technological University"]
          ]
        }
      ]
    }
  ];

  const g5G11Schools = `001|菲利普斯埃克塞特学院|Phillips Exeter Academy
002|菲利普斯学院安多弗分校|Phillips Academy Andover
003|格罗顿学校|Groton School
004|圣安德鲁学校（特拉华州）|St. Andrew's School (DE)
005|圣保罗学校|St. Paul's School
006|乔特罗斯玛丽霍尔学校|Choate Rosemary Hall
007|霍奇基斯学校|The Hotchkiss School
008|劳伦斯维尔学校|The Lawrenceville School
009|迪尔菲尔德学院|Deerfield Academy
010|凯特学校|Cate School
011|塔夫脱学校|The Taft School
012|卢米斯查菲学校|The Loomis Chaffee School
013|伍德贝里森林学校|Woodberry Forest School
014|米德尔塞克斯学校|Middlesex School
015|米尔顿学院|Milton Academy
016|主教高中|Episcopal High School
017|布莱尔学院|Blair Academy
018|康科德学院|Concord Academy
019|希尔学校（宾夕法尼亚州）|The Hill School (PA)
020|波特女子学校|Miss Porter's School
021|默瑟斯堡学院|Mercersburg Academy
022|佩迪学校|The Peddie School
023|克兰布鲁克学校|Cranbrook Schools
024|撒切尔学校|The Thacher School
025|印第安斯普林斯学校|Indian Springs School
026|湖林学院|Lake Forest Academy
027|北菲尔德芒特赫蒙学校（NMH）|Northfield Mount Hermon (NMH)
028|弗雷德里克·冈恩学校|The Frederick Gunn School
029|库尔弗学院|Culver Academies
030|马德拉学校|The Madeira School
031|圣马克学校|St. Mark's School
032|圣斯蒂芬圣公会学校（德克萨斯州）|St. Stephen's Episcopal School (TX)
033|肯特学校（康涅狄格州）|Kent School (CT)
034|萨菲尔德学院|Suffield Academy
035|庞弗雷特学校|Pomfret School
036|伯克希尔学校|Berkshire School
037|伍德赛德修道院学校|Woodside Priory School
038|亚太国际学校|Asia Pacific International School
039|韦伯学校（加利福尼亚州）|The Webb Schools (CA)
040|麦卡利学校|McCallie School
041|因特洛肯艺术学院|Interlochen Arts Academy
042|俄勒冈圣公会学校|Oregon Episcopal School
043|威斯敏斯特学校|Westminster School
044|圣安德鲁学校（佛罗里达州）|St. Andrew's School (FL)
045|圣詹姆斯学校|Saint James School
046|布鲁克斯学校|Brooks School
047|伍德兰兹圣心学院|Woodlands Academy Of The Sacred Heart
048|普特尼学校|The Putney School
049|乔治敦预备学校|Georgetown Preparatory School
050|米德兰学校|Midland School
051|圣卡塔利娜学校|Santa Catalina School
052|基督学校|Christ School
053|韦斯托弗学校|Westover School
054|佛得谷学校|Verde Valley School
055|索尔兹伯里学校|Salisbury School
056|艾文老农场学校|Avon Old Farms School
057|西储学院|Western Reserve Academy
058|威利斯顿北安普顿学校|Williston Northampton School
059|圣乔治学校（罗德岛州）|St. George's School (RI)
060|基斯基学校|The Kiski School
061|太阳谷社区学校|Sun Valley Community School
062|戈弗纳学院|The Governor's Academy
063|河滨预备学院|Riverside Preparatory Academy
064|桑迪赛德学院|Shady Side Academy
065|艾玛·威拉德学校|Emma Willard School
066|蓝岭学校|Blue Ridge School
067|圣玛丽学校（北卡罗来纳州）|Saint Mary's School (NC)
068|托马斯·杰斐逊学校|Thomas Jefferson School
069|霍尔德内斯学校|Holderness School
070|TMI 圣公会学校|TMI Episcopal
071|加里森森林学校|Garrison Forest School
072|埃塞尔·沃克学校|The Ethel Walker School
073|维拉诺瓦预备学校|Villanova Preparatory School
074|韦兰学院|Wayland Academy
075|伊奥拉尼学校|Iolani School
076|史蒂文森学校|Stevenson School
077|福克斯克罗夫特学校|Foxcroft School
078|斯托姆国王学校|The Storm King School
079|金博尔联合学院|Kimball Union Academy
080|乔治学校|George School
081|圣蒂莫西学校|St. Timothy's School
082|蒙特维德学院|Montverde Academy
083|塔博尔学院|Tabor Academy
084|塞勒姆学院|Salem Academy
085|阿什维尔学校|Asheville School
086|林登霍尔女子学校|Linden Hall School for Girls
087|彭宁顿学校|The Pennington School
088|教堂农场学校|Church Farm School
089|剑桥韦斯顿学校|The Cambridge School Of Weston
090|斯通利-伯纳姆学校|Stoneleigh-Burnham School
091|都柏林学校|Dublin School
092|哈克利学校|Hackley School
093|马斯特斯学校|The Masters School
094|圣约翰西北学院|St. John's Northwestern Academy
095|IMG学院|IMG Academy
096|奥德菲尔兹学校|Oldfields School
097|基督城学校|Christchurch School
098|拉本加普-纳科奇学校|Rabun Gap-Nacoochee School
099|格里尔学校|Grier School
100|查塔姆霍尔学校|Chatham Hall
101|斯卡特古德友谊学校|Scattergood Friends School
102|艾迪怀尔德艺术学院|Idyllwild Arts Academy
103|瓦萨奇学院|Wasatch Academy
104|圣托马斯莫尔学校|St. Thomas More School
105|米尔布鲁克学校|Millbrook School
106|威尔布里厄姆与蒙森学院|Wilbraham & Monson Academy
107|西北学校|The Northwest School
108|朴茨茅斯修道院学校|Portsmouth Abbey School
109|库欣学院|Cushing Academy
110|列克星敦基督教学院|Lexington Christian Academy
111|布鲁克希尔学校|The Brook Hill School
112|罗斯学校|Ross School
113|达纳霍尔学校|Dana Hall School
114|三一珀林学校|Trinity-Pawling School
115|劳伦斯学院|Lawrence Academy
116|南肯特学校|South Kent School
117|德尔菲学校|Delphian School
118|布克斯顿学校|Buxton School
119|科罗拉多方廷谷学校|Fountain Valley School Of Colorado
120|新汉普顿学校|New Hampton School
121|奥海谷学校|Ojai Valley School
122|坎特伯雷学校|Canterbury School
123|普林斯顿胡恩学校|The Hun School Of Princeton
124|伍斯特学院|Worcester Academy
125|拉卢米埃尔学校|La Lumiere School
126|贝森特山学校|Besant Hill School
127|肯茨山学校|Kents Hill School
128|伍德霍尔学校|The Woodhall School
129|切希尔学院|Cheshire Academy
130|斯图尔特·霍尔学校|Stuart Hall School
131|教堂山昌西霍尔学校|Chapel Hill-Chauncy Hall School
132|佛蒙特学院|Vermont Academy
133|胡桃山艺术学校|Walnut Hill School For The Arts
134|大河学院|Grand River Academy
135|达罗学校|Darrow School
136|科罗拉多落基山学校|Colorado Rocky Mountain School
137|里弗斯通国际学校|Riverstone International School
138|圣多梅尼科学校|San Domenico School
139|达尔林顿学校|Darlington School
140|普罗克特学院|Proctor Academy
141|阿尔伯马尔米勒学校|Miller School Of Albemarle
142|诺斯伍德学校|Northwood School
143|布鲁斯特学院|Brewster Academy
144|斯廷博特山学校|Steamboat Mountain School
145|邓恩学校|Dunn School
146|陆海军学院|Army and Navy Academy
147|布法罗女子学院|Buffalo Seminary
148|普林西皮亚学校|Principia School
149|怀俄明学院|Wyoming Seminary
150|马维尔伍德学校|Marvelwood School
151|夏威夷预备学院|Hawai'i Preparatory Academy
152|珀基奥门学校|Perkiomen School
153|索尔伯里学校|Solebury School
154|橡树山学院|Oak Hill Academy
155|古尔德学院|Gould Academy
156|韦斯特敦学校|Westtown School
157|福曼学校|Forman School
158|贝勒学校|Baylor School
159|菲尔普斯学校|The Phelps School
160|圣安妮贝尔菲尔德学校|St. Anne's-Belfield School
161|希伯伦学院|Hebron Academy
162|韦伯学校（田纳西州）|The Webb School (TN)
163|圣玛丽学校（俄勒冈州）|St. Mary's School (OR)
164|温彻登学校|The Winchendon School
165|海德学校（缅因州）|Hyde School (ME)
166|哈格雷夫军事学院|Hargrave Military Academy
167|苏比亚科学院|Subiaco Academy
168|福克联合军事学院|Fork Union Military Academy
169|北十字学校|North Cross School
170|里奥丹大主教高中|Archbishop Riordan High School
171|法拉格特海军学院|Admiral Farragut Academy
172|沙特克-圣玛丽学校|Shattuck-St. Mary's School
173|林斯利学校|The Linsly School
174|塔卢拉瀑布学校|Tallulah Falls School
175|玛丽安纳波利斯预科学校|Marianapolis Preparatory School
176|菲什伯恩军事学校|Fishburne Military School
177|蒂尔顿学校|Tilton School
178|约翰·巴普斯特纪念高中|John Bapst Memorial High School
179|圣约翰斯伯里学院|St. Johnsbury Academy
180|马里兰男子拉丁学校|Boys' Latin School of Maryland
181|北亚尔莫思学院|North Yarmouth Academy
182|阿普尔怀尔德学校|Applewild School
183|卡迪根山学校|Cardigan Mountain School
184|科特学校|Cotter Schools
185|费伊学校|Fay School
186|福克斯克罗夫特学院|Foxcroft Academy
187|希尔赛德学校|Hillside School
188|印第安山学校|Indian Mountain School
189|地标学校|Landmark School
190|梅普尔布鲁克学校|Maplebrook School
191|芒特学院|Mount Academy
192|北郡学校|North Country School
193|雷克托里学校|Rectory School
194|拉姆齐霍尔学校|Rumsey Hall School
195|圣托马斯合唱学校|St. Thomas Choir School
196|比门特学校|The Bement School
197|费森登学校|The Fessenden School
198|高尔学校|The Gow School
199|国王学院（田纳西州）|The King's Academy (TN)
200|华盛顿学院|Washington Academy`.split("\n").map((line) => {
    const [rank, zh, en] = line.split("|");
    return { rank, zh, en };
  });

  // Chapter 4: Why Choose Us
  const reasons = [
    [
      "常春藤级别的顾问团队",
      "Ivy-caliber advising team",
      "核心顾问长期深耕高端美国升学，熟悉藤校与顶尖文理学院的录取偏好、审阅流程与文书标准，懂得为每个学生找到最合适的位置。",
      "Our core advisors have spent years in high-end U.S. admissions work. They know the preferences, review processes, and writing standards of the Ivies and top liberal arts colleges — and how to position each student accordingly."
    ],
    [
      "全球申请者视角",
      "A global applicant perspective",
      "80% 的客户就读于美、英、加、澳的学校。我们熟悉 AP、IB、A-Level 三大体系之间的差异，能为不同课程背景的学生建立真正的差异化优势。",
      "With 80% of our clients enrolled in schools across the U.S., U.K., Canada, and Australia, we understand the nuances between AP, IB, and A-Level curricula — and how to build a differentiated edge for students from any system."
    ],
    [
      "量身定制，不用模板",
      "Personalized strategy",
      "从专业选择、选校策略，到活动规划、背景塑造与文书主线，每一步都围绕孩子自身的优势展开。我们不套模板。",
      "From major selection and school-list strategy to activity planning, profile development, and essay narrative, every step is designed around your child's individual strengths. We never use templates."
    ],
    [
      "一站式全程支持",
      "End-to-end, one-stop support",
      "寄宿中学、本科、研究生申请全程覆盖，包含奖学金与签证准备；抵达美国之后，还有实习、房产与投资咨询接续下去。",
      "We cover boarding school, college, and graduate admissions end to end — including scholarships and visa preparation — and continue with post-arrival internship, real estate, and investment advisory for families."
    ]
  ];

  // Chapter 8: Our Beliefs
  const beliefs = [
    [
      "每个孩子都有一个值得被讲述的故事",
      "One — Every student has a story worth telling",
      "我们的工作不是替孩子编一个故事，而是帮他把已经存在的那个故事讲清楚。",
      "Our job is not to invent one, but to help the student tell clearly the story that already exists."
    ],
    [
      "录取结果来自理解，而不是模板",
      "Two — Outcomes come from understanding, not templates",
      "理解学生、理解院校、理解不断变化的全球教育格局——这三件事做到位，方案自然成立。",
      "Understand the student, understand the institution, understand a shifting global education landscape — do these three well and the plan takes care of itself."
    ],
    [
      "规划要往后看四年，而不只是看这一次申请",
      "Three — Plan four years out, not just one application",
      "我们把录取放进孩子的长期发展里衡量，而不是把它当成终点。",
      "We measure admission against a student's long-term development, not as a finish line."
    ],
    [
      "诚实比承诺更有价值",
      "Four — Honesty is worth more than promises",
      "我们只评估真实的可能性，也会明确告诉家庭哪些目标不现实。",
      "We assess real possibilities, and we tell families plainly when a goal is out of reach."
    ],
    [
      "陪伴要走到录取通知之后",
      "Five — Support continues after the acceptance letter",
      "从签证、落地，到实习与生活，我们愿意在家庭需要的时候继续在场。",
      "From visa and arrival to internships and daily life, we stay present for as long as the family needs us."
    ]
  ];

  // Chapter 9: By the Numbers (5 items)
  const numbers = [
    ["2008", "", "启动美国升学业务的年份", "Year our U.S. admissions practice began"],
    ["80", "%", "美国申请者已就读于美、英、加、澳院校的比例", "Share of U.S. applicants already studying in the U.S., U.K., Canada, or Australia"],
    ["2", "", "双总部所在城市：纽约与上海", "Headquarters cities: New York and Shanghai"],
    ["5", "", "合作网络覆盖的国家：美、英、澳、新、加", "Countries in our partner network: U.S., U.K., Australia, New Zealand, Canada"],
    ["3", "", "覆盖三大课程体系：AP、IB、A-Level", "Three curricula covered: AP, IB, and A-Level"]
  ];

  // Chapter 3(3): Milestones (2008 original; others illustrative pending verification)
  const milestones = [
    ["2008", "启动美国升学业务，组建首批美国顾问团队", "U.S. admissions practice launched with our first team of advisors"],
    ["2015", "服务体系扩展至寄宿中学与研究生申请，覆盖全学段", "Service expanded to boarding school and graduate admissions"],
    ["2019", "建立自有评估体系与职业规划系统", "Proprietary assessment and career-planning systems introduced"],
    ["2023", "上海总部设立，形成纽约—上海双总部协作", "Shanghai headquarters established, forming a dual-hub model"],
    ["2024", "服务延伸至实习、房产与投资咨询，覆盖家庭全周期需求", "Services extended to internship, real estate, and investment advisory"]
  ];

  // Chapter 6(2): Five-person Team Skeleton (template examples pending verified profiles)
  const teamMembers = [
    {
      name: ["张明 / Ming Zhang", "Ming Zhang"],
      title: ["升学策略总监", "Director of Admissions Strategy"],
      motto: [
        "「选校不是排名游戏，而是找到孩子能真正长起来的地方。」",
        "\"I don't chase rankings. I look for the place where a student can actually grow.\""
      ],
      bio: [
        "在高端美国升学领域深耕十余年，主导过数百个本科与研究生申请案例，熟悉藤校与顶尖文理学院的审阅逻辑。负责为每个家庭搭建整体申请框架，并在关键节点做出取舍判断。",
        "More than a decade in high-end U.S. admissions, with hundreds of undergraduate and graduate cases led. Fluent in the review logic of the Ivies and top liberal arts colleges. Builds each family's overall application framework and makes the calls at every critical juncture."
      ],
      tags: [
        ["整体策略", "选校定位", "藤校申请"],
        ["Strategy", "School Fit", "Ivy Admissions"]
      ]
    },
    {
      name: ["李悦 / Yue Li", "Yue Li"],
      title: ["文书与叙事总监", "Director of Essays and Narrative"],
      motto: [
        "「好的文书不是把经历写漂亮，而是让人听见这个孩子自己的声音。」",
        "\"A good essay doesn't decorate experience. It lets people hear the student's own voice.\""
      ],
      bio: [
        "长期负责本科与研究生文书体系搭建，擅长从零散经历中提炼出一条可信的成长主线。坚持一对一深度访谈，拒绝套用模板与代写套路。",
        "Leads the undergraduate and graduate essay practice, with a gift for drawing one credible through-line out of scattered experiences. Insists on in-depth one-on-one interviews, and refuses templates and ghostwriting shortcuts."
      ],
      tags: [
        ["文书叙事", "面试辅导", "活动梳理"],
        ["Narrative", "Interview Coaching", "Activities"]
      ]
    },
    {
      name: ["王晨 / Chen Wang", "Chen Wang"],
      title: ["学术规划总监", "Director of Academic Planning"],
      motto: [
        "「背景不是堆出来的，是按目标倒推、一步一步搭出来的。」",
        "\"Profile isn't accumulated. It's engineered backwards from the goal, one step at a time.\""
      ],
      bio: [
        "负责 AP、IB、A-Level 三大体系下的课程规划、科研与竞赛路径设计，以及暑期项目匹配。以评估体系为起点，为学生建立可被验证的学术成长轨迹。",
        "Designs coursework, research, and competition pathways across AP, IB, and A-Level systems, and matches summer programs. Starting from our assessment framework, builds an academic trajectory that can be verified on paper."
      ],
      tags: [
        ["课程规划", "科研竞赛", "暑期项目"],
        ["Curriculum", "Research & Competitions", "Summer Programs"]
      ]
    },
    {
      name: ["陈思 / Si Chen", "Si Chen"],
      title: ["签证与合规顾问", "Visa and Compliance Advisor"],
      motto: [
        "「签证不是最后一道手续，而是整个计划能不能落地的前提。」",
        "\"A visa isn't the last formality. It's the precondition for the whole plan to work.\""
      ],
      bio: [
        "专注美国学生签证与陪读政策，熟悉资金证明、面谈准备与入境后的身份维护。为家庭提供从材料准备到面谈模拟的完整支持，把风险解决在出发之前。",
        "Focuses on U.S. student visas and accompanying-family policy, with deep familiarity with proof of funds, interview preparation, and post-entry status maintenance. Supports families from document preparation through mock interviews, resolving risk before departure."
      ],
      tags: [
        ["学生签证", "资金规划", "身份维护"],
        ["Student Visas", "Funding", "Status Maintenance"]
      ]
    },
    {
      name: ["周宁 / Ning Zhou", "Ning Zhou"],
      title: ["家庭服务总监", "Director of Family Services"],
      motto: [
        "「孩子到了美国，家长的事才刚开始。我们得一直在。」",
        "\"Once the student lands in the U.S., the family's work has just begun. We stay.\""
      ],
      bio: [
        "负责录取后的落地服务，包括接机住宿、实习机会对接、房产与投资咨询。长期维护在读学生与家长社群，让家庭在异国也能找到熟悉的支持网络。",
        "Leads post-admission support — arrival and housing, internship placement, and real estate and investment advisory. Maintains the current-student and parent community so families find a familiar support network abroad."
      ],
      tags: [
        ["落地安置", "实习对接", "家庭咨询"],
        ["Relocation", "Internships", "Family Advisory"]
      ]
    }
  ];

  // Chapter 10: FAQ
  const faqs = [
    [
      "你们和普通的留学中介有什么不同？",
      "How is XianTao different from a traditional agency?",
      "我们把申请当成一个四年的规划项目，而不只是一次材料递交。每位学生都有固定的顾问团队、专属的评估结果和一条贯穿始终的申请主线；我们不套模板，也不承诺无法兑现的结果。",
      "We treat the application as a four-year planning project rather than a document submission. Every student has a named advisory team, an individual assessment, and one consistent narrative from start to finish. We don't use templates, and we don't promise outcomes we can't deliver."
    ],
    [
      "孩子已经在美高就读，还需要你们吗？",
      "Can you help if my child is already at a U.S. high school?",
      "需要，而且这正是我们 80% 客户的处境。身在美高意味着更熟悉当地体系，但也更容易陷入同质化的申请池。我们的价值在于用跨体系的视角，帮孩子找到与同龄人真正不同的位置。",
      "Yes — and this describes 80% of our clients. Being at a U.S. high school means familiarity with the system, but also a risk of blending into a homogeneous applicant pool. Our value is a cross-system perspective that helps a student occupy a genuinely different position from peers."
    ],
    [
      "纽约和上海两个办公室如何分工？",
      "How do the New York and Shanghai offices work together?",
      "上海团队负责与家庭的日常沟通、学生评估与规划执行；纽约团队负责院校跟进、招生信息获取与申请季的关键判断。两地共用同一套评估体系与服务流程，学生在任一城市都能获得完整支持。",
      "The Shanghai team handles day-to-day communication with families, student assessment, and plan execution; the New York team handles school outreach, admissions intelligence, and critical judgment during application season. Both offices share one assessment framework and one service process, so a student receives full support in either city."
    ],
    [
      "服务从什么时候开始比较合适？",
      "When is the right time to begin planning?",
      "越早越好，但不是越早越贵。理想起点是九年级到十年级：此时还有足够时间调整课程、积累活动、建立方向。对于研究生申请，我们建议提前 18 个月启动。",
      "As early as possible — though starting early doesn't mean paying more. Grade 9 to 10 is the ideal window: there is still time to adjust coursework, build activities, and establish a direction. For graduate applications, we recommend starting 18 months ahead."
    ]
  ];

  // Chapter 7: Our Reach (Selected Schools)
  const schoolGroups = [
    {
      title: ["国内中学", "Schools in China"],
      text: [
        "上海美国学校、上海中学国际部、包玉刚实验学校、WLSA 上海学校、上海平和学校、复旦附中、UWC 常熟、人大附中、北京四中、南京外国语学校、杭州外国语学校、深圳国际交流学院等",
        "Shanghai American School, SHSID, YK Pao School, WLSA Shanghai Academy, Shanghai Pinghe School, Fudan Affiliated High School, UWC Changshu, RDFZ, Beijing No. 4 High School, Nanjing Foreign Language School, Hangzhou Foreign Language School, SCIE, and more"
      ]
    },
    {
      title: ["海外中学", "Schools Overseas"],
      text: [
        "Phillips Academy Andover、Phillips Exeter Academy、St. Paul's School、The Lawrenceville School、Groton School、Milton Academy、Deerfield Academy、Choate Rosemary Hall、Harrow School、Eton College、Winchester College 等",
        "Phillips Academy Andover, Phillips Exeter Academy, St. Paul's School, The Lawrenceville School, Groton School, Milton Academy, Deerfield Academy, Choate Rosemary Hall, Harrow School, Eton College, Winchester College, and more"
      ]
    },
    {
      title: ["大学", "Universities"],
      text: [
        "哥伦比亚大学、耶鲁大学、宾夕法尼亚大学、芝加哥大学、纽约大学、加州大学伯克利分校、加州大学洛杉矶分校、剑桥大学、牛津大学、帝国理工学院、伦敦大学学院、多伦多大学、不列颠哥伦比亚大学、香港大学、新加坡国立大学等",
        "Columbia, Yale, University of Pennsylvania, University of Chicago, NYU, UC Berkeley, UCLA, Cambridge, Oxford, Imperial College London, UCL, University of Toronto, UBC, University of Hong Kong, National University of Singapore, and more"
      ]
    }
  ];

  // Chapter 12: Appendix (Original English School Directory)
  const schoolAppendix = [
    {
      title: ["（一）寄宿中学 / 中学阶段", "(1) Boarding School / Secondary School"],
      regions: [
        ["Where our China-based students go to school", "Shanghai American School, Shanghai High School International Division (SHSID), YK Pao School, Yew Chung Shanghai, Dulwich College Shanghai, Lida Middle School."],
        ["United States (junior boarding schools)", "Bement School, Fay School, Eaglebrook School, Hillside School, Rectory School, Rumsey Hall School, Fessenden School."],
        ["Hong Kong, China", "Yew Chung, Chinese International School, Harrow International School Hong Kong."],
        ["Singapore", "Hwa Chong Institution."]
      ]
    },
    {
      title: ["（二）大学本科阶段生源高中", "(2) College (Undergraduate)"],
      regions: [
        ["China — Shanghai", "Shanghai American School, Shanghai High School, SHSID, YK Pao School, WLSA Shanghai Academy, Shanghai Pinghe School, Shanghai Foreign Language School (SFLS), Fudan Affiliated High School, SJTU Affiliated High School, No. 2 High School of ECNU and its International Division, Qibao Dwight, Yew Chung, Yew Wah, Shanghai World Foreign Language Academy (WFLA), ULink Shanghai, Yan'an High School, UWC Changshu, Starriver Bilingual School, Guanghua Cambridge, Concordia International School, Dulwich College Shanghai, British International School Shanghai."],
        ["China — Hangzhou, Ningbo, Wuxi, Shenzhen, Beijing, Nanjing, Changzhou & Suzhou", "Hangzhou Foreign Language School, Xuejun High School; Zhenhai High School, Xiaoshi High School; Wuxi No. 1 High School, Wuxi Tianyi High School; Shenzhen College of International Education (SCIE), Vanke Meisha Academy, Shenzhen Middle School; RDFZ, Beijing No. 4 High School, Beijing 101 Middle School, The Experimental High School Attached to Beijing Normal University; Nanjing Foreign Language School and its International Division, Jinling High School International Division; Changzhou Senior High School; Suzhou Foreign Language School, Suzhou High School International Division."],
        ["Overseas — United States, Canada & Australia", "Phillips Academy Andover, Phillips Exeter Academy, St. Paul's School, The Lawrenceville School, Groton School, Milton Academy, Deerfield Academy, The Hotchkiss School, Choate Rosemary Hall, The Hockaday School, Concord Academy, The Taft School, Cate School, Peddie School, Episcopal High School, The Webb School, Brooks School, Blair Academy, The Masters School, Emma Willard School, The Madeira School, Cranbrook Schools, The Hill School, Northfield Mount Hermon School, Western Reserve Academy, Mercersburg Academy, Miss Porter's School, Stevenson School, Indian Springs School, Asheville School, Tabor Academy, Kent School, St. Stephen's Episcopal School, Woodside Priory School, Oregon Episcopal School, Westtown School, The Athenian School, Dana Hall School, Portsmouth Abbey School, George School, Lake Forest Academy, The Hun School of Princeton, The Stony Brook School, Miss Hall's School, Saint John's Preparatory School, Cushing Academy, Foxcroft School, Culver Academies, Fountain Valley School of Colorado, Grier School, Trinity-Pawling School, Avon Old Farms School, Annie Wright School, The Pennington School, Wyoming Seminary, Worcester Academy, Germantown Friends School, Friends' Central School, The Pingry School, The Knox School, St. Croix High School, Washington Academy. Public high schools in California, Seattle, Massachusetts, and Pennsylvania; Vancouver, Toronto, and Melbourne public schools."],
        ["Overseas — United Kingdom", "Harrow School, Charterhouse, Shrewsbury School, Brighton College, Eton College, Cheltenham Ladies' College, St Paul's School, Bradfield College, Bedford School, Downe House, Queen Anne's School, Abbey DLD Colleges, Badminton School, Ashfold School, Abbotsholme School, Repton School, Canford School, Wycliffe College, Winchester College, Haileybury, Queenswood, Benenden School, Dulwich College."],
        ["Overseas — Singapore, Hong Kong, China & Other Regions", "Singapore: Hwa Chong Institution, Stamford American International School, UWC South East Asia. Hong Kong, China: Hong Kong International School (HKIS), American School Hong Kong, The ISF Academy, Yew Chung International School, UWC Hong Kong. Cambodia: International School of Phnom Penh. UWC campuses: United Kingdom, Bosnia and Herzegovina, Singapore, Hong Kong, China, the Netherlands, Germany."]
      ]
    },
    {
      title: ["（三）研究生阶段生源大学", "(3) Graduate School"],
      regions: [
        ["China-based universities", "Tsinghua University, Peking University, Beihang University (BUAA), Beijing University of Posts and Telecommunications, Beijing Language and Culture University, Beijing Institute of Technology, Shanghai Jiao Tong University, Fudan University, Tongji University, Shanghai University of Finance and Economics, East China Normal University, Shanghai International Studies University, Donghua University, East China University of Science and Technology, Shanghai University, Shanghai University of International Business and Economics, Shanghai Ocean University, Shanghai Maritime University, University of Shanghai for Science and Technology, East China University of Political Science and Law, Shanghai University of Political Science and Law, Nanjing University, Nanjing University of Posts and Telecommunications, Southeast University, Jiangnan University, Xiamen University, Dongbei University of Finance and Economics, Dalian University of Technology, University of Nottingham Ningbo China, Wenzhou-Kean University, Soochow University."],
        ["United States", "Columbia University, University of Pennsylvania, Yale University, Johns Hopkins University, Duke University, University of Chicago, New York University, University of Rochester, Lehigh University, University of Michigan–Ann Arbor, Boston College, Boston University, Fordham University, University of Illinois Urbana-Champaign, Rutgers University, UC Berkeley, UCLA, UC San Diego, UC Santa Barbara, UC Davis, UC Irvine, UC Santa Cruz, University of Southern California, Pepperdine University, Emory University, Michigan State University, Ohio State University, Case Western Reserve University, Miami University (Oxford, OH), Claremont McKenna College, Pomona College, Lafayette College, Wellesley College, Barnard College, Mount Holyoke College, University of San Francisco, Santa Clara University, San Jose State University, San Diego State University, University of Texas at Austin, Texas A&M University, George Washington University, Seattle Central College, Foothill–De Anza, Santa Monica College, San Antonio College."],
        ["Canada", "University of British Columbia, University of Toronto, Simon Fraser University, McGill University, University of Alberta."],
        ["United Kingdom", "University of Cambridge, University of Oxford, Imperial College London, University College London (UCL), University of Manchester, University of Edinburgh, University of Warwick."],
        ["Hong Kong, China / Macao, China / Singapore", "University of Hong Kong, Hong Kong University of Science and Technology, Chinese University of Hong Kong, City University of Hong Kong, Hong Kong Polytechnic University, Hong Kong Baptist University, University of Macau, Macau University of Science and Technology, National University of Singapore, Nanyang Technological University."]
      ]
    }
  ];

  const labels = {
    "": ["首页", "Home"], about: ["关于我们", "About"], services: ["服务项目", "Services"],
    teams: ["团队总览", "Explore All Teams"], team: ["顾问团队", "Counselors"],
    tutors: ["导师团队", "Tutors"], staff: ["员工团队", "Staff"],
    careers: ["加入我们", "Careers"],
    "our-reach": ["我们的足迹", "Our Reach"], beliefs: ["我们的信念", "Our Beliefs"],
    faq: ["常见问题", "FAQ"], contact: ["联系我们", "Contact Us"],
    "admissions/college": ["本科申请", "College Admissions"], "admissions/g5-g11": ["G5–G11申请", "G5-G11 Admissions"],
    resources: ["资源中心", "Resources"], "resources/knowledge-base": ["知识库", "Knowledge Base"],
    "resources/podcast": ["播客", "Podcast"], "resources/articles": ["文章", "Articles"],
    webinars: ["线上讲座", "Webinars"], "resources/newsletter": ["电子通讯", "Newsletter"],
    "services/transfer-admissions": ["转学申请", "Transfer Admissions"],
    "services/student-practicum": ["学生发展实践", "Student Development Practicum"],
    "services/tutoring-test-prep": ["辅导与考试准备", "Tutoring and Test Prep"],
    "services/academic-advising": ["学业规划", "Academic Advising"],
    "services/partnerships": ["合作项目", "Partnerships"]
  };
  const currentPath = () => location.hash.startsWith("#/") ? location.hash.slice(2).replace(/\/+$/, "") : "";
  const serviceFor = (path) => path === transferAdmissionsService.path
    ? transferAdmissionsService
    : services.find((service) => service.path === path);

  function brand() {
    return `<span class="brand-mark"><img src="./xiantao_logo.jpg" alt=""></span><span class="brand-wordmark"><strong>仙桃教育</strong><small>XIANTAO, INC.</small></span>`;
  }

  function languageButton(id) {
    return `<button class="lang-switch" id="${id}" type="button" aria-label="${pair("Switch to English", "切换到中文")}"><span class="${language === "zh" ? "selected" : ""}" lang="zh-CN">中</span><span aria-hidden="true">/</span><span class="${language === "en" ? "selected" : ""}" lang="en">EN</span></button>`;
  }

  function header(path, menuOpen = false) {
    const navItem = (key, title = labels[key]) => `<a class="nav-link" href="${pathHref(key)}"${path === key ? ' aria-current="page"' : ""}>${translated(title)}</a>`;
    const isPathOrChild = (root) => path === root || path.startsWith(`${root}/`);
    const aboutActive = ["about", "teams", "team", "tutors", "staff", "our-reach", "beliefs", "faq", "careers", "contact"].some(isPathOrChild) && !isPathOrChild("team");
    const servicesActive = ["services", "admissions"].some(isPathOrChild) && !isPathOrChild("admissions/college");
    const resourcesActive = ["resources", "webinars"].some(isPathOrChild) && !isPathOrChild("webinars");
    const dropdown = (key, active, description, groups, image) => `<div class="nav-dropdown nav-item" data-dropdown="${key}"${active ? ' data-active="true"' : ""}>
      <div class="nav-parent-row">${navItem(key)}<button class="nav-expander" type="button" data-dropdown-toggle="${key}" aria-controls="nav-panel-${key}" aria-expanded="false" aria-label="${pair(`展开${labels[key][0]}菜单`, `Open ${labels[key][1]} menu`)}"><span class="chevron" aria-hidden="true"></span></button></div>
      <div class="mega-menu" id="nav-panel-${key}" hidden><div class="wrap mega-inner">
        <div class="mega-intro"><span class="mega-kicker">XIANTAO, INC.</span><h2>${translated(labels[key])}</h2><p>${description}</p></div>
        <div class="mega-links">${groups.map((group) => `<section class="mega-link-group"><h3>${translated(group.title)}</h3>${group.entries.map((entry) => `<a href="${pathHref(entry.path)}"${path === entry.path ? ' aria-current="page"' : ""}><span>${translated(entry.title)}</span><span aria-hidden="true">↗</span></a>`).join("")}</section>`).join("")}</div>
        <div class="mega-image"><img src="./assets/${image}" alt="" loading="lazy" decoding="async"><span>NEW YORK · SHANGHAI</span></div>
      </div></div>
    </div>`;
    const aboutGroups = [
      {
        title: ["关于仙桃", "ABOUT XIANTAO"],
        entries: [
          { path: "our-reach", title: labels["our-reach"] },
          { path: "beliefs", title: labels.beliefs },
          { path: "faq", title: labels.faq }
        ]
      },
      {
        title: ["团队", "TEAM"],
        entries: [
          { path: "teams", title: labels.teams },
          { path: "team", title: labels.team },
          { path: "tutors", title: labels.tutors },
          { path: "staff", title: labels.staff }
        ]
      },
      {
        title: ["更多", "MORE"],
        entries: [
          { path: "careers", title: labels.careers },
          { path: "contact", title: labels.contact }
        ]
      }
    ];
    const serviceGroups = [
      {
        title: ["升学申请", "ADMISSIONS"],
        entries: [
          { path: "services", title: ["全部服务", "Explore All Services"] },
          { path: "contact", title: ["初次咨询", "Initial Consultation"] },
          { path: "admissions/college", title: labels["admissions/college"] },
          { path: "services/transfer-admissions", title: labels["services/transfer-admissions"] },
          { path: "admissions/graduate", title: ["研究生申请", "Graduate Admissions"] },
          { path: "admissions/g5-g11", title: labels["admissions/g5-g11"] }
        ]
      },
      {
        title: ["延伸支持", "ADDITIONAL SUPPORT"],
        entries: [
          { path: "services/student-practicum", title: labels["services/student-practicum"] },
          { path: "services/tutoring-test-prep", title: labels["services/tutoring-test-prep"] },
          { path: "services/academic-advising", title: labels["services/academic-advising"] },
          { path: "services/scholarship-visa", title: ["奖学金与签证", "Scholarships and Visa"] },
          { path: "services/post-arrival", title: ["落地延伸服务", "Post-Arrival Services"] },
          { path: "services/partnerships", title: labels["services/partnerships"] }
        ]
      }
    ];
    const resourceGroups = [{
      title: ["仙桃教育资源", "XIANTAO RESOURCES"],
      entries: [
        { path: "resources", title: ["全部资源", "Explore All Resources"] },
        { path: "resources/knowledge-base", title: labels["resources/knowledge-base"] },
        { path: "resources/podcast", title: labels["resources/podcast"] },
        { path: "resources/articles", title: labels["resources/articles"] },
        { path: "webinars", title: labels.webinars },
        { path: "resources/newsletter", title: labels["resources/newsletter"] }
      ]
    }];
    return `<div class="utility-bar"><div class="wrap utility-inner"><span>${pair("纽约 · 上海双总部教育规划与升学咨询机构", "A NEW YORK AND SHANGHAI-BASED EDUCATIONAL PLANNING AND ADMISSIONS CONSULTANCY")}</span><span class="utility-right">${pair("桃李赴山海，穗熟自成光", "Xpand horizons, Transform futures")}</span></div></div>
      <header class="site-header${menuOpen ? " menu-open" : ""}" id="site-header"><div class="wrap nav-bar">
        <a class="brand" href="#/" aria-label="${pair("仙桃教育首页", "XianTao homepage")}">${brand()}</a>
        <nav class="nav-links" id="primary-nav" aria-label="${pair("主导航", "Main navigation")}">
          <div class="mobile-nav-head"><a class="brand" href="#/" aria-label="${pair("仙桃教育首页", "XianTao homepage")}">${brand()}</a><button class="mobile-close" id="mobile-close" type="button" aria-label="${pair("关闭菜单", "Close menu")}"><span aria-hidden="true">×</span></button></div>
          <div class="nav-items">
            ${dropdown("about", aboutActive, pair("了解仙桃教育的理念、顾问团队与相关信息。", "Learn about XianTao, our approach, and our team."), aboutGroups, "library.jpg")}
            ${dropdown("services", servicesActive, pair("覆盖中学、本科与研究生申请，并提供奖学金、签证及录取后的延伸支持。", "Explore admissions support for secondary school, college, and graduate study, alongside funding, visa, and post-arrival services."), serviceGroups, "campus.jpg")}
            ${navItem("admissions/college", ["本科申请", "College Admissions"])}
            ${navItem("team")}
            ${dropdown("resources", resourcesActive, pair("资源页面将依据经核实的仙桃教育资料逐步补充。", "Resource pages will be added as verified XianTao information becomes available."), resourceGroups, "study.jpg")}
            ${navItem("webinars")}
          </div>
          <div class="mobile-nav-bottom"><div><span>NEW YORK · SHANGHAI</span>${languageButton("lang-switch-mobile")}</div>${routeLink("contact", `${contactLabel()} ${arrow}`, "btn btn-gold")}</div>
        </nav>
        <div class="nav-actions">
          ${languageButton("lang-switch")}
          ${routeLink("contact", `${contactLabel()} ${arrow}`, "btn nav-cta")}
          <button class="menu-toggle" id="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="${pair("打开菜单", "Open menu")}"><span></span><span></span></button>
        </div>
      </div></header>`;
  }

  function footer(path) {
    const isTransferPage = path === transferAdmissionsService.path;
    const bandTitle = isTransferPage
      ? pair("为下一段求学经历，重新找到合适的位置。", "Find a better fit for your next chapter.")
      : pair("聊聊孩子的下一步。", "Let's talk about the next step.");
    const bandDescription = isTransferPage
      ? pair("分享目前的就读情况与希望转入的方向，进一步了解转学申请规划。", "Share your current college context and transfer goals to start a conversation about your application plan.")
      : pair("不管现在处在哪个阶段——刚上初中，还是正在准备研究生申请——一次坦诚的沟通，往往能看清很多事情。告诉我们孩子现在的情况，我们会给出一个真实的判断。", "Wherever your child is right now — just starting middle school, or preparing a graduate application — an honest conversation usually makes things much clearer. Tell us where things stand, and we'll give you a straight assessment.");
    const band = path === "contact" ? "" : `<section class="contact-band"><div class="wrap contact-band-inner"><div>${eyebrow(pair("联系我们", "CONTACT"))}<h2>${bandTitle}</h2><p>${bandDescription}</p></div>${routeLink("contact", `${contactLabel()} ${arrow}`, "btn btn-dark")}</div></section>`;
    return `${band}<footer class="site-footer"><div class="wrap"><div class="footer-top">
      <div class="footer-brand-block"><a class="footer-brand" href="#/" aria-label="${pair("仙桃教育首页", "XianTao homepage")}">${brand()}</a><p>${pair("纽约 · 上海双总部教育规划与升学咨询机构，服务中国及华裔美国家庭，覆盖中学至研究生阶段。", "A New York and Shanghai-Based Educational Planning and Admissions Consultancy serving Chinese and Chinese-American families from secondary school through graduate study.")}</p><div class="footer-motto">${pair("桃李赴山海，穗熟自成光", "<em>X</em>pand horizons, <em>T</em>ransform futures")}</div></div>
      <div class="footer-col"><h3>${translated(labels.services)}</h3>${services.map((service) => routeLink(service.path, translated(service.title))).join("")}</div>
      <div class="footer-col"><h3>${pair("核心模块", "MODULES")}</h3>${["about", "team", "our-reach", "beliefs", "faq", "contact"].map((key) => routeLink(key, translated(labels[key]))).join("")}</div>
      <div class="footer-col footer-locations"><h3>${pair("双总部", "DUAL HEADQUARTERS")}</h3><p><strong>NEW YORK</strong><br>New York, NY, United States</p><p><strong>SHANGHAI</strong><br>Shanghai, China</p>${contactReady ? `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>` : routeLink("contact", pair("联系邮箱暂未开放", "Email contact is temporarily unavailable"), "footer-pending")}</div>
    </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} XianTao, Inc.</span><span>${pair("仙桃教育 XianTao, Inc.｜纽约 · 上海｜教育规划与升学咨询", "XianTao, Inc. | New York · Shanghai | Educational Planning and Admissions Consultancy")}</span></div></div></footer>`;
  }

  function serviceCards() {
    return services.map((service) => `<a class="service-card" href="${pathHref(service.path)}">
      <div class="service-card-image"><img src="./assets/${service.image}" alt="" loading="lazy" decoding="async"><span class="service-number">${service.number}</span></div>
      <div class="service-card-body"><span class="card-kicker">${translated(service.tag)}</span><h3>${translated(service.title)}</h3><p>${translated(service.description)}</p><span class="card-link">${pair("了解服务", "Explore Services")} <span aria-hidden="true">↗</span></span></div>
    </a>`).join("");
  }

  function faqItems(items, firstOpen = false) {
    return items.map((faq, index) => `<details class="faq-item" data-faq="${index}"${firstOpen && index === 0 ? " open" : ""}><summary><span>${pair(faq[0], faq[1])}</span><span class="faq-icon" aria-hidden="true"></span></summary><div class="faq-answer"><p>${pair(faq[2], faq[3])}</p></div></details>`).join("");
  }

  function homePage() {
    return `<section class="hero">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <div class="hero-kicker"><span></span>${pair("纽约 · 上海双总部", "NEW YORK · SHANGHAI")}</div>
          <h1>${pair("从第一步，", "From First Step")}<br><em>${pair("到顶尖学府。", "to Top School.")}</em></h1>
          <p class="hero-subtitle">${pair("一个孩子，一套方案。", "One student. One plan.")}</p>
          <p class="hero-description">${pair("为华裔家庭提供从寄宿中学、本科到研究生的全程升学规划。自 2008 年起深耕美国名校申请，用一套量身定制的方案，陪伴每个孩子走完属于自己的那一段路。", "End-to-end admissions planning for Chinese and Chinese-American families — from boarding school and college to graduate study. Deep in U.S. admissions since 2008, with one bespoke plan for every student.")}</p>
          <div class="hero-actions">${routeLink("contact", `${contactLabel()} ${arrow}`, "btn btn-gold")}${routeLink("services", `${pair("了解服务", "Explore Services")} <span aria-hidden="true">→</span>`, "btn btn-ghost")}</div>
        </div>
        <div class="hero-stage">
          ${svgOrnament.hero}
          <div class="hero-frame"><img class="hero-image" src="./assets/hero-ivy.jpg" alt="" fetchpriority="high"></div>
          <div class="hero-frame-caption"><span>${pair("XIANTAO, INC. · 品牌口号", "XIANTAO, INC. · SLOGAN")}</span><strong>${pair("桃李赴山海，穗熟自成光", "<em>X</em>pand horizons, <em>T</em>ransform futures")}</strong></div>
        </div>
      </div>
      <div class="hero-bottom"><div class="wrap hero-bottom-inner"><span>${pair("中国及华裔美国家庭，覆盖中学至研究生阶段", "CHINESE & CHINESE-AMERICAN FAMILIES · SECONDARY THROUGH GRADUATE")}</span><span>01 — 05</span></div></div>
    </section>

    <section class="numbers" aria-label="${pair("数据概览", "By the Numbers")}"><div class="wrap number-grid">
      <div class="number-intro"><span class="small-caps">${pair("数据概览 · BY THE NUMBERS", "BY THE NUMBERS")}</span><strong>${pair("每一项数字，均可追溯至机构真实业务口径。", "Every figure grounded in our practice.")}</strong></div>
      ${numbers.map((item) => `<div class="number-item"><strong>${item[0]}${item[1] ? `<span class="number-unit">${item[1]}</span>` : ""}</strong><span>${pair(item[2], item[3])}</span></div>`).join("")}
    </div></section>

    <section class="section introduction"><div class="wrap intro-grid"><div class="intro-visual"><div class="intro-image"><img src="./assets/editorial-crest.jpg" alt="" loading="lazy" decoding="async"></div><div class="intro-note"><span>${pair("OUR MISSION · 机构使命", "OUR MISSION")}</span><strong>${pair("让每一个学生抵达自己所能抵达的最高处。", "Helping every student reach the highest place within their reach.")}</strong><i></i></div></div>
      <div class="intro-copy">${eyebrow(pair("关于我们", "ABOUT US"))}<h2>${pair("纽约 · 上海双总部<br>教育规划与升学咨询机构。", "A New York and Shanghai-Based<br>Consultancy.")}</h2><p class="intro-lead">${pair("仙桃教育（XianTao, Inc.）是一家以纽约与上海为双总部的教育规划与升学咨询机构，专注于帮助中国及华裔美国家庭走好通往顶尖学校的每一步——从中学择校、寄宿学校申请，到本科与研究生录取。", "XianTao, Inc. is an educational planning and admissions consultancy with dual headquarters in New York and Shanghai. We help Chinese and Chinese-American families navigate every stage of the journey to top schools — from secondary school selection and boarding school placement to undergraduate and graduate admissions.")}</p><p>${pair("我们与美、英、澳、新、加等国的数百所院校保持长期合作关系，尤其在美国最精英的院校群体中积累了深入的理解。自 2008 年启动美国升学业务以来，我们在纽约与上海两地组建了跨时区协作的顾问团队，成员具备美国招生体系与签证政策的实战经验——这让我们既能读懂美国校园里的评审逻辑，也能理解中国家庭在做决定时的真实关切。", "We maintain long-standing relationships with hundreds of leading universities and institutions across the United States, the United Kingdom, Australia, New Zealand, and Canada, with particular depth in the most selective American institutions. Since launching our U.S. admissions practice in 2008, we have built a team working across two time zones — New York and Shanghai — with hands-on experience in American admissions and visa policy. That combination lets us read the review logic inside U.S. campuses and the real concerns of Chinese families making these decisions.")}</p>${routeLink("about", `${pair("阅读完整背景与历程", "Read our full story")} <span aria-hidden="true">→</span>`, "text-link")}</div>
    </div></section>

    <section class="section services-section"><div class="wrap"><div class="section-heading heading-split"><div>${eyebrow(pair("我们的服务", "OUR SERVICES"))}<h2>${pair("覆盖全学段与录取之后的<br>五大核心服务模块。", "Five core services from<br>secondary school beyond admission.")}</h2><p>${pair("从寄宿中学、本科到研究生，结合奖学金与签证准备，并延伸至录取后的实习、房产与投资咨询。", "Covering boarding school, undergraduate, and graduate admissions, scholarships and visas, and post-arrival family advisory.")}</p></div>${routeLink("services", `${pair("查看服务详情", "View all services")} <span aria-hidden="true">→</span>`, "text-link")}</div><div class="service-grid">${serviceCards()}</div></div></section>

    <section class="section why-section"><div class="wrap why-grid"><div class="why-intro">${eyebrow(pair("为什么选择我们", "WHY CHOOSE US"))}<h2>${pair("策略与细节，<br>决定录取结果。", "Strategy and details<br>make the difference.")}</h2><p>${pair("在竞争白热化的录取环境里，策略与细节决定结果。我们的优势，来自多年对常春藤与全美 Top 30 院校「究竟如何做决定」的持续研究与实战。", "In today's hyper-competitive admissions landscape, strategy and details make the difference. Our edge rests on years of studying — and practicing — how the Ivy League and America's Top 30 universities actually make decisions.")}</p><div class="why-quote"><span>“</span><p>${pair("我们的工作不是替孩子编一个故事，而是帮他把已经存在的那个故事讲清楚。", "Our job is not to invent one, but to help the student tell clearly the story that already exists.")}</p><small>— XIANTAO, INC.</small></div></div><div class="reason-list">${reasons.map((reason, index) => `<article class="reason"><span class="reason-index">0${index + 1}</span><div><h3>${pair(reason[0], reason[1])}</h3><p>${pair(reason[2], reason[3])}</p></div><span class="reason-line" aria-hidden="true">↗</span></article>`).join("")}</div></div></section>

    <section class="cities"><div class="wrap"><div class="section-heading heading-split"><div>${eyebrow(pair("双总部协作", "DUAL HEADQUARTERS"))}<h2>${pair("纽约 · 上海，<br>两个时区，一套标准。", "New York and Shanghai.<br>Two time zones, one standard.")}</h2></div><p>${pair("中美两地的顾问团队以同一套评估体系与服务流程协作，孩子在上海做的每一次规划，都会同步到纽约的申请策略中；纽约获得的每一条院校信息，也会即时回到上海的顾问桌上。", "Advisors in both cities work from the same assessment framework and service process — every plan made in Shanghai feeds directly into the application strategy in New York, and every piece of campus intelligence gathered in New York returns to the advising desk in Shanghai.")}</p></div><div class="cities-panorama"><img src="./assets/dual-cities.jpg" alt="" loading="lazy" decoding="async"><span class="cities-panorama-label">NEW YORK · SHANGHAI · TWO TIME ZONES, ONE STANDARD</span></div><div class="city-grid">
      <article class="city-card city-new-york"><div class="city-top"><span>01 / UNITED STATES</span><span aria-hidden="true">↗</span></div><div class="city-content"><h3>New York<span>${pair("纽约总部", "U.S. HUB")}</span></h3><p>${pair("纽约总部贴近美国校园与招生一线：我们在这里跟访院校、参加招生说明会、与在读学生和校友保持联系，让对录取风向的判断始终来自第一手信息。", "Our New York headquarters sits close to U.S. campuses and the admissions front line: this is where we visit schools, attend information sessions, and stay in touch with current students and alumni, so our read on admissions trends always comes from first-hand information.")}</p></div>${svgOrnament.ny}<span class="city-watermark" aria-hidden="true">NY</span></article>
      <article class="city-card city-shanghai"><div class="city-top"><span>02 / CHINA</span><span aria-hidden="true">↗</span></div><div class="city-content"><h3>Shanghai<span>${pair("上海总部", "CHINA HUB")}</span></h3><p>${pair("上海总部贴近家庭：面对面的沟通、家长会、学生评估与日常陪伴都在这里发生。中美两地顾问团队协同工作，让信息与规划实时同步。", "Our Shanghai headquarters sits close to families: face-to-face conversations, parent meetings, student assessments, and day-to-day guidance all happen here, working seamlessly with New York.")}</p></div>${svgOrnament.sh}<span class="city-watermark" aria-hidden="true">SH</span></article>
    </div><div class="cities-relay">${pair("时差不再是等待的理由，而是我们全天候接力的方式。", "The time difference is no longer something to wait out — it is how we hand off to each other around the clock.")}</div></div></section>

    <section class="section beliefs-section">${svgOrnament.beliefs}<div class="wrap beliefs-layout"><div><span class="beliefs-label">${pair("我们的信念", "OUR BELIEFS")}</span><h2>${pair("理解先于方案。<br>诚实先于承诺。<br><em>长期先于当下。</em>", "Understanding before strategy.<br>Honesty before promises.<br><em>The long term before the short.</em>")}</h2>${routeLink("beliefs", `${pair("阅读五条核心信念", "Explore Our Beliefs")} <span aria-hidden="true">→</span>`, "text-link text-link-light")}</div><div class="beliefs-aside"><span>01 — 05</span><p>${pair("我们把录取放进孩子的长期发展里衡量，而不是把它当成终点。", "We measure admission against a student's long-term development, not as a finish line.")}</p><div class="beliefs-rule"></div><small>OUR BELIEFS · XIANTAO, INC.</small></div></div></section>

    <section class="section faq-section"><div class="wrap faq-layout"><div class="faq-title">${eyebrow(pair("常见问题", "FAQ"))}<h2>${pair("常见问题与<br>规划解答。", "Frequently asked<br>questions.")}</h2><p>${pair("关于申请规划方式、美高学生需求、双办公室分工与启动时间的常见说明。", "Common questions about our four-year approach, U.S. high school students, dual-hub coordination, and timing.")}</p>${routeLink("faq", `${pair("查看全部问题", "View all questions")} <span aria-hidden="true">→</span>`, "text-link")}</div><div class="faq-list">${faqItems(faqs, true)}</div></div></section>`;
  }

  function pageHero(title, subtitle, label, parentPath = "") {
    const breadcrumb = parentPath
      ? `<a href="${pathHref(parentPath)}">${label}</a><span aria-hidden="true">/</span><span aria-current="page">${title}</span>`
      : `<span aria-current="page">${label}</span>`;
    return `<section class="page-hero"><div class="wrap"><nav class="breadcrumbs" aria-label="${pair("面包屑导航", "Breadcrumb")}"><a href="#/">${translated(labels[""])}</a><span aria-hidden="true">/</span>${breadcrumb}</nav><div class="page-hero-grid"><div>${eyebrow(label)}<h1>${title}</h1>${subtitle ? `<p>${subtitle}</p>` : ""}</div><div class="page-hero-mark" aria-hidden="true">${svgOrnament.crest}<span>XIANTAO, INC.</span><strong>X<span>·</span>T</strong><small>NEW YORK — SHANGHAI</small></div></div></div></section>`;
  }

  function aboutPage() {
    const paragraphs = [
      [
        "仙桃教育（XianTao, Inc.）是一家以纽约与上海为双总部的教育规划与升学咨询机构，专注于帮助中国及华裔美国家庭走好通往顶尖学校的每一步——从中学择校、寄宿学校申请，到本科与研究生录取。",
        "XianTao, Inc. is an educational planning and admissions consultancy with dual headquarters in New York and Shanghai. We help Chinese and Chinese-American families navigate every stage of the journey to top schools — from secondary school selection and boarding school placement to undergraduate and graduate admissions."
      ],
      [
        "我们与美、英、澳、新、加等国的数百所院校保持长期合作关系，尤其在美国最精英的院校群体中积累了深入的理解。自 2008 年启动美国升学业务以来，我们在纽约与上海两地组建了跨时区协作的顾问团队，成员具备美国招生体系与签证政策的实战经验——这让我们既能读懂美国校园里的评审逻辑，也能理解中国家庭在做决定时的真实关切。",
        "We maintain long-standing relationships with hundreds of leading universities and institutions across the United States, the United Kingdom, Australia, New Zealand, and Canada, with particular depth in the most selective American institutions. Since launching our U.S. admissions practice in 2008, we have built a team working across two time zones — New York and Shanghai — with hands-on experience in American admissions and visa policy. That combination lets us read the review logic inside U.S. campuses and the real concerns of Chinese families making these decisions."
      ],
      [
        "从专业选择、申请策略、背景塑造，到文书打磨、奖学金申请与签证辅导，我们为每位学生设计专属方案，并以自有的评估体系与职业规划系统提供支撑，让孩子的长期发展目标与录取结果同步推进。",
        "From major selection, application strategy, and profile building to essay refinement, scholarship applications, and visa guidance, we design a personalized plan for every student, supported by our own assessment and career-planning systems — so that each child's long-term goals and admissions outcomes move forward together."
      ],
      [
        "我们服务来自中国各地的学生，其中 80% 的美国申请者已就读于美、英、加、澳的高中或大学。跨越不同教育体系的广度，让我们的策略具备真正的全球视角，也让我们清楚如何在最激烈的申请池中，帮助不同背景的学生被看见。对于已在美国就读的学生，我们还提供实习、房产与投资的一站式咨询，把服务延伸到录取之后。",
        "We serve students from all over China, and fully 80% of our U.S. applicants are already studying at high schools and universities in the United States, the United Kingdom, Canada, and Australia. This breadth across education systems gives our strategies a genuinely global perspective — and a clear sense of how to help students from every background stand out in the most competitive applicant pools. For students already in the U.S., we also offer one-stop advisory services for internships, real estate, and investment, supporting the whole family well beyond the application."
      ]
    ];
    return `${pageHero(pair("关于仙桃教育", "About XianTao, Inc."), pair("纽约 · 上海双总部教育规划与升学咨询机构，服务中国及华裔美国家庭，覆盖中学至研究生阶段。", "A New York and Shanghai-Based Educational Planning and Admissions Consultancy serving Chinese and Chinese-American families from secondary school through graduate study."), translated(labels.about))}
      <section class="page-body"><div class="wrap page-two-col"><article class="prose">${eyebrow(pair("机构背景与历史", "OUR BACKGROUND"))}<h2>${pair("纽约与上海双总部，陪伴孩子走好每一步。", "Dual headquarters in New York and Shanghai.")}</h2>
      <div class="mission-callout"><span>${pair("OUR MISSION · 机构使命", "OUR MISSION")}</span><blockquote>${pair("让每一个学生抵达自己所能抵达的最高处。", "Helping every student reach the highest place within their reach.")}</blockquote></div>
      ${paragraphs.map((paragraph) => `<p>${translated(paragraph)}</p>`).join("")}
      <div class="milestones">${eyebrow(pair("发展里程碑", "MILESTONES"))}<h3>${pair("从 2008 年起步的长期实践", "Our journey since 2008")}</h3><div class="milestone-list">${milestones.map((m) => `<div class="milestone-item"><strong>${m[0]}</strong><span>${pair(m[1], m[2])}</span></div>`).join("")}</div><p class="milestone-note">${pair("说明：2008 年来自原始资料，其余年份为示意，上线前请按实际情况核对。", "Note: 2008 is from original company records; other milestone years are illustrative and pending verification before launch.")}</p></div>
      <div class="inline-links">${routeLink("beliefs", `${translated(labels.beliefs)} <span aria-hidden="true">→</span>`, "text-link")}${routeLink("team", `${translated(labels.team)} <span aria-hidden="true">→</span>`, "text-link")}</div></article>
      <aside class="page-aside about-aside"><span class="aside-kicker">${pair("启动年份", "ESTABLISHED")}</span><strong class="aside-number">2008</strong><p>${pair("启动美国升学业务，组建首批美国顾问团队。", "U.S. admissions practice launched with our first team of advisors.")}</p><div class="aside-rule"></div><h3>${pair("服务地域", "Where we serve")}</h3><p>${pair("美国、英国、加拿大、澳大利亚、新西兰，以及中国内地与中国香港。", "The United States, the United Kingdom, Canada, Australia, New Zealand, mainland China and Hong Kong, China.")}</p>${routeLink("our-reach", `${translated(labels["our-reach"])} <span aria-hidden="true">→</span>`, "text-link")}</aside></div></section>`;
  }

  function servicesPage() {
    return `${pageHero(pair("我们的服务", "Our Services"), pair("面向中国及华裔美国家庭，覆盖寄宿中学、本科、研究生申请，奖学金与签证准备，以及录取后的落地延伸服务。", "Comprehensive planning for Chinese and Chinese-American families across boarding school, undergraduate, graduate admissions, funding and visas, and post-arrival support."), translated(labels.services))}
      <section class="page-body services-page"><div class="wrap"><div class="section-heading"><span class="small-caps">${pair("五大核心服务模块", "FIVE CORE SERVICES")}</span><h2>${pair("覆盖全学段与录取后的完整支持。", "Support at every stage and beyond admission.")}</h2></div><div class="service-rows">${services.map((service) => `<a class="service-row" href="${pathHref(service.path)}">
        <div class="service-row-image"><img src="./assets/${service.image}" alt="" loading="lazy" decoding="async"><span>${service.number} / 05</span></div>
        <div class="service-row-copy"><span class="card-kicker">${translated(service.tag)}</span><h3>${translated(service.title)}</h3><p>${translated(service.intro)}</p><span class="service-row-link">${pair("查看详情", "Explore service")} <span aria-hidden="true">↗</span></span></div>
      </a>`).join("")}</div></div></section>`;
  }

  function detailPage(service) {
    const isTransferPage = service.path === transferAdmissionsService.path;
    const related = services.filter((item) => item.path !== service.path).slice(0, 3);
    const detailFaqs = service.path.startsWith("admissions/") ? [faqs[3], faqs[0]] : [faqs[0], faqs[2]];
    const servedSchools = service.path === "admissions/college" ? `<section class="college-school-directory wrap" aria-labelledby="college-school-directory-title">
      <div class="college-school-directory-heading">${eyebrow(pair("学生就读高中", "STUDENT HIGH SCHOOLS"))}<h2 id="college-school-directory-title">${pair("服务过的学生就读高中", "High Schools Attended by Students We Have Served")}</h2><p>${pair("以下学校按学生就读地区分类整理，名称保留原文。", "Schools are grouped by the students' reported locations; names are kept as provided.")}</p></div>
      ${collegeSchoolDirectory.map((section, index) => `<section class="college-school-section"><div class="college-school-section-heading"><span>${String(index + 1).padStart(2, "0")}</span><h3>${translated(section.title)}</h3></div><div class="college-school-groups">${section.groups.map((group) => `<section class="college-school-group"><h4>${translated(group.title)}</h4><ul>${group.schools.map((school) => `<li>${escapeHtml(Array.isArray(school) ? school[language === "zh" ? 0 : 1] : school)}</li>`).join("")}</ul></section>`).join("")}</div></section>`).join("")}
    </section>` : "";
    const servedUniversities = service.path === "admissions/graduate" ? `<section class="graduate-university-directory wrap" aria-labelledby="graduate-university-directory-title">
      <div class="college-school-directory-heading">${eyebrow(pair("学生就读大学", "STUDENT UNIVERSITIES"))}<h2 id="graduate-university-directory-title">${pair("服务过的学生就读大学", "Universities Attended by Students We Have Served")}</h2><p>${pair("以下院校按学生就读地区整理；学校名称按所提供内容显示。", "Universities are grouped by student location; school names follow the supplied content.")}</p></div>
      ${graduateUniversityDirectory.map((section, index) => `<section class="college-school-section"><div class="college-school-section-heading"><span>${String(index + 1).padStart(2, "0")}</span><h3>${translated(section.title)}</h3></div><div class="college-school-groups">${section.groups.map((group) => `<section class="college-school-group"><h4>${translated(group.title)}</h4><ul>${group.schools.map(([zh, en]) => `<li>${escapeHtml(language === "zh" ? zh : en)}</li>`).join("")}</ul></section>`).join("")}</div></section>`).join("")}
    </section>` : "";
    const transferRoadmap = service.path === transferAdmissionsService.path ? `<section class="transfer-roadmap wrap" aria-labelledby="transfer-roadmap-title">
      <div class="transfer-roadmap-heading">${eyebrow(pair("转学申请规划", "TRANSFER ADMISSIONS PLANNING"))}<h2 id="transfer-roadmap-title">${pair("从转学目标，到清晰的申请路径。", "A clear path from transfer goals to application.")}</h2></div>
      <div class="transfer-step-grid">${service.points.map((point, index) => `<article class="transfer-step"><span>${String(index + 1).padStart(2, "0")}</span><h3>${translated(point.title)}</h3><p>${translated(point.description)}</p></article>`).join("")}</div>
      <p class="transfer-rule-note">${pair("转学生与新生的申请规则、名额和截止日期各有不同，规划时需分别关注。", "Transfer applicants and first-year applicants may face different rules, places available, and deadlines; these differences need attention during planning.")}</p>
    </section>` : "";
    return `${pageHero(translated(service.title), translated(service.description), translated(labels.services), "services")}
      <section class="page-body"><div class="wrap page-two-col"><article class="prose detail-copy">${eyebrow(translated(service.tag))}<h2>${translated(service.title)}</h2><p>${translated(service.intro)}</p><div class="inline-links">${routeLink("services", `${pair("返回服务总览", "All services")} <span aria-hidden="true">→</span>`, "text-link")}${routeLink("our-reach", `${translated(labels["our-reach"])} <span aria-hidden="true">→</span>`, "text-link")}</div></article>
      <aside class="page-aside detail-aside"><span class="aside-kicker">${pair("联系我们", "CONTACT")}</span><h3>${isTransferPage ? pair("为转学规划开启一次沟通。", "Start a conversation about your transfer plan.") : pair("聊聊孩子的下一步。", "Let's talk about the next step.")}</h3><p>${isTransferPage ? pair("分享目前的就读情况与希望转入的方向，进一步了解转学申请规划。", "Share your current college context and transfer goals to discuss your application plan.") : pair("不管现在处在哪个阶段——刚上初中，还是正在准备研究生申请——一次坦诚的沟通，往往能看清很多事情。", "Wherever your child is right now — just starting middle school, or preparing a graduate application — an honest conversation usually makes things much clearer.")}</p>${routeLink("contact", `${contactLabel()} ${arrow}`, "btn btn-dark")}<div class="aside-rule"></div>${routeLink("services", `${pair("查看全部服务", "View all services")} <span aria-hidden="true">→</span>`, "text-link")}</aside></div>
      ${servedSchools}
      ${servedUniversities}
      ${transferRoadmap}
      <div class="wrap detail-faq"><div>${eyebrow(pair("常见问题", "FAQ"))}<h2>${pair("常见问题解答。", "Questions you may have.")}</h2>${routeLink("faq", `${pair("查看全部问题", "View all questions")} <span aria-hidden="true">→</span>`, "text-link")}</div><div class="faq-list">${faqItems(detailFaqs)}</div></div>
      <div class="wrap related-services"><div class="related-heading"><div>${eyebrow(pair("其他服务", "MORE SERVICES"))}<h2>${pair("继续了解其他服务模块", "Explore other services")}</h2></div>${routeLink("services", `${pair("全部服务", "All services")} <span aria-hidden="true">→</span>`, "text-link")}</div><div class="related-grid">${related.map((item) => `<a href="${pathHref(item.path)}"><span>${item.number} / ${translated(item.tag)}</span><strong>${translated(item.title)}</strong><i aria-hidden="true">↗</i></a>`).join("")}</div></div></section>`;
  }

  function g5G11Page() {
    return `${pageHero(translated(labels["admissions/g5-g11"]), pair("为 G5–G11 阶段家庭提供寄宿中学申请介绍，并按所提供的顺序整理学校名单。", "Boarding school admissions guidance for G5–G11 families, with a directory displayed in the supplied order."), translated(labels.services), "services")}
      <section class="page-body g5-g11-page"><div class="wrap">
        <div class="page-two-col g5-g11-intro">
          <article class="prose">${eyebrow(pair("中学与寄宿学校", "SECONDARY & BOARDING"))}<h2>${pair("寄宿中学申请", "Boarding School Admissions.")}</h2><p>${pair("低龄留学不只是选一所学校，而是选一个让孩子安全成长的环境。我们从孩子的性格、学术基础与家庭期待出发，梳理目标院校的招生偏好与寄宿生活形态，再落到申请节奏、面试准备与监护人安排。", "Early-stage study abroad is not just about picking a school — it is about choosing an environment where a child can grow safely. We start from the student's temperament, academic foundation, and family expectations, map them against each school's admission preferences and residential life, and then build the application timeline, interview preparation, and guardianship arrangements.")}</p></article>
          <aside class="page-aside g5-g11-aside"><span class="aside-kicker">${pair("G5–G11 申请", "G5–G11 ADMISSIONS")}</span><h3>${pair("从适配度出发，逐步规划。", "Plan from the student's fit.")}</h3><p>${pair("结合学生特点与家庭期待，进一步沟通适合的学校和申请准备。", "Discuss school fit and application preparation around each student's needs and family expectations.")}</p>${routeLink("contact", `${contactLabel()} ${arrow}`, "btn btn-dark")}</aside>
        </div>
        <section class="school-directory" aria-labelledby="school-directory-title">
          <div class="school-directory-heading"><div>${eyebrow(pair("学校目录", "SCHOOL DIRECTORY"))}<h2 id="school-directory-title">${pair("美国寄宿学校排名", "U.S. Boarding School Rankings")}</h2><p>${pair("按提供名单中的顺序展示，校名保留中文与英文，向下滚动即可浏览全部学校。", "Schools are listed in the supplied order with Chinese and English names. Scroll down to browse the full directory.")}</p></div><div class="school-total"><strong>200</strong><span>${pair("所学校", "SCHOOLS")}</span></div></div>
          <div class="school-directory-toolbar">
            <label class="school-search" for="school-search"><span>${pair("搜索学校", "SEARCH SCHOOLS")}</span><input id="school-search" type="search" autocomplete="off" placeholder="${pair("输入中文或英文校名", "Search by Chinese or English name")}" aria-controls="school-ranking-list"></label>
            <p class="school-results-count" id="school-results-count" aria-live="polite"></p>
          </div>
          <ol class="school-ranking-list" id="school-ranking-list" aria-label="${pair("寄宿学校名单", "Boarding school list")}"></ol>
          <p class="school-directory-note">${pair("说明：本名单按您提供的 200 所学校及顺序展示；排名来源、年份与方法尚未独立核实，申请年级和招生信息请以学校官网为准。", "Note: This directory displays the 200 schools in the order provided. The ranking source, year, and methodology have not been independently verified; confirm entry grades and admissions details with each school's official website.")}</p>
        </section>
      </div></section>`;
  }

  function teamPage() {
    const teamDisciplines = [
      pair("升学策略", "Admissions Strategy"),
      pair("文书", "Essays"),
      pair("学术规划", "Academic Planning"),
      pair("签证", "Visa"),
      pair("家庭服务", "Family Services")
    ];
    return `${pageHero(pair("仙桃教育顾问团队", "XianTao Counselors"), pair("升学策略、申请材料、学业规划、签证与家庭支持等方向，将围绕学生和家庭的实际需要协同展开。", "Admissions strategy, application materials, academic planning, visas, and family support are coordinated around each student's and family's needs."), translated(labels.team))}
      <section class="page-body"><div class="wrap"><div class="team-intro"><div class="prose">${eyebrow(pair("顾问团队", "OUR COUNSELORS"))}<h2>${pair("专业背景，待核实后呈现。", "Profiles published when verified.")}</h2><p>${pair("顾问姓名、头衔与个人履历目前没有可公开核实的资料，确认后将在此补充。", "Counselor names, titles, and biographies will be added here once verified for publication.")}</p></div><p class="team-notice">${pair("为避免将文档中的示例姓名与履历误作真实资料，本页暂不展示个人档案。", "To avoid presenting illustrative names or biographies from the source document as real, individual profiles are not shown yet.")}</p></div>
      <section class="team-promise" aria-labelledby="team-promise-title">
        <div class="team-promise-heading"><span class="team-promise-number" aria-hidden="true">05</span><div>${eyebrow(pair("小团队 · 深度陪伴", "SMALL TEAM · PERSONAL COMMITMENT"))}<h2 id="team-promise-title">${pair("五个人的团队，做的是同一件事：把每个孩子的申请，当成自己家的事来办。", "A team of five, doing one thing: treating every student's application as if it were our own family's.")}</h2></div></div>
        <p class="team-promise-intro">${pair("我们刻意保持小规模。因为只有小，才能让每位顾问真正记得住学生的名字、成绩单上的那条曲线，以及他在文书里写下的那句话。", "We stay deliberately small. Only a small team can remember a student's name, the curve on that transcript, and the sentence he wrote in his essay.")}</p>
        <div class="team-promise-disciplines"><h3>${pair("团队由五个方向组成", "Our team covers five disciplines")}</h3><ul>${teamDisciplines.map((discipline, index) => `<li><span>${String(index + 1).padStart(2, "0")}</span><strong>${discipline}</strong></li>`).join("")}</ul></div>
        <p class="team-promise-commitment">${pair("每个家庭从签约到入学，都有固定的人负责。", "Every family has a named advisor from signing to enrollment.")}</p>
      </section>
      <div class="team-closing">${pair("希望了解仙桃教育的服务方向？欢迎联系我们，沟通学生当前的阶段与需求。", "Want to learn more about XianTao's services? Contact us to discuss the student's current stage and needs.")} ${routeLink("contact", `${pair("联系我们", "Contact us")} <span aria-hidden="true">→</span>`, "text-link-light")}</div></div></section>`;
  }

  function teamsPage() {
    const directories = [
      { path: "team", title: labels.team, category: pair("顾问团队", "COUNSELORS") },
      { path: "tutors", title: labels.tutors, category: pair("导师团队", "TUTORS") },
      { path: "staff", title: labels.staff, category: pair("员工团队", "STAFF") }
    ];
    return `${pageHero(pair("仙桃教育团队总览", "XianTao Team Overview"), pair("每一份值得信赖的规划，都始于对学生的认真理解。仙桃教育以长期成长为方向，汇聚顾问、导师与团队成员的专业力量，以严谨的判断、细致的执行和坦诚的沟通，陪伴家庭稳步走好升学路上的每一步。", "Trust begins with understanding the student. With long-term growth in mind, our counselors, tutors, and staff bring thoughtful judgment, careful follow-through, and honest communication to every family's educational journey."), translated(labels.teams))}
      <section class="page-body"><div class="wrap"><div class="section-heading">${eyebrow(pair("我们的团队", "OUR TEAM"))}<h2>${pair("专业分工，始终同心。", "Distinct roles. A shared commitment.")}</h2></div>
      <div class="related-grid">${directories.map((directory, index) => `<a href="${pathHref(directory.path)}"><span>0${index + 1} / ${directory.category}</span><strong>${translated(directory.title)}</strong><i aria-hidden="true">↗</i></a>`).join("")}</div></div></section>`;
  }

  function reachPage() {
    return `${pageHero(pair("我们的足迹", "Our Reach"), pair("我们的学生来自中国及世界各地的顶尖中学与大学。以下名单是学生与我们合作时所在的学校，代表我们的服务范围，而非录取结果。", "Our students come from leading schools and universities across China and around the world. The schools below are where our students were enrolled when they worked with us — a picture of whom we serve, not a list of admission outcomes."), translated(labels["our-reach"]))}
      <section class="page-body"><div class="wrap"><div class="section-heading">${eyebrow(pair("生源与客户院校（节选）", "SELECTED CLIENT SCHOOLS"))}<h2>${pair("生源与客户院校分布。", "Where our students attended school.")}</h2></div><div class="school-list">${schoolGroups.map((group, index) => `<article class="school-group"><span class="school-number">0${index + 1}</span><div><h3>${translated(group.title)}</h3><p>${translated(group.text)}</p></div></article>`).join("")}</div><p class="disclaimer">${pair("说明：名单为学生当时就读学校，即客户来源，而非录取结果或院校合作关系。", "Note: The list represents schools students attended while working with us — a picture of whom we serve, not admission outcomes or institutional partnerships.")}</p>
      <div class="appendix-section">${eyebrow(pair("附录 · 完整英文原文名单", "APPENDIX · FULL DIRECTORY"))}<h2>${pair("院校名单英文原文", "Full School Directory (Original English)")}</h2><p>${pair("以下名单摘自公司英文资料原文，供「我们的足迹」模块完整版使用。", "Excerpted directly from company records, organized by educational stage and region.")}</p><div class="appendix-list">${schoolAppendix.map((section, idx) => `<details class="appendix-item"${idx === 0 ? " open" : ""}><summary><span>${translated(section.title)}</span><span class="faq-icon" aria-hidden="true"></span></summary><div class="appendix-body">${section.regions.map((r) => `<div class="appendix-region"><strong>${r[0]}</strong><p>${r[1]}</p></div>`).join("")}</div></details>`).join("")}</div></div></div></section>`;
  }

  function beliefsPage() {
    return `${pageHero(pair("我们的信念", "Our Beliefs"), pair("理解先于方案｜诚实先于承诺｜长期先于当下", "Understanding before strategy. Honesty before promises. The long term before the short."), translated(labels.beliefs))}
      <section class="page-body"><div class="wrap belief-page-list">${beliefs.map((belief, index) => `<article class="belief-page-item"><span>0${index + 1}</span><div><h2>${pair(belief[0], belief[1])}</h2><p>${pair(belief[2], belief[3])}</p></div></article>`).join("")}</div></section>`;
  }

  function faqPage() {
    return `${pageHero(pair("常见问题", "Frequently Asked Questions"), pair("关于服务方式、美高就读学生需求、双总部协作与规划时间节点的常见解答。", "Answers to common questions about our four-year project model, dual-hub coordination, and timing."), translated(labels.faq))}
      <section class="page-body"><div class="wrap faq-page-layout"><div class="faq-page-intro">${eyebrow(pair("常见问题", "FAQ"))}<h2>${pair("你可能也想了解", "Questions you may have")}</h2><p>${pair("一次坦诚的沟通，往往能看清很多事情。如果有其他问题，欢迎直接联系我们。", "An honest conversation usually makes things much clearer. Reach out if you have further questions.")}</p>${routeLink("contact", `${contactLabel()} <span aria-hidden="true">→</span>`, "text-link")}</div><div class="faq-list">${faqItems(faqs)}</div></div></section>`;
  }

  function contactForm() {
    return `<form class="contact-form" id="contact-form">
      <div class="form-heading"><span class="small-caps">${pair("预约方式", "TO BOOK")}</span><h2>${pair("填写咨询表单，预约沟通。", "Fill in the consultation form.")}</h2><p>${pair("填写咨询表单，或直接致电预约面谈。告诉我们孩子现在的情况，我们会给出一个真实的判断。", "Fill in the consultation form, or call to schedule an in-person meeting. Tell us where things stand, and we'll give you a straight assessment.")}</p></div>
      <div class="field"><label for="name">${pair("姓名", "Your name")} <span aria-hidden="true">*</span></label><input id="name" name="name" autocomplete="name" maxlength="100" required></div>
      <div class="field"><label for="email">${pair("邮箱地址", "Email address")} <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autocomplete="email" maxlength="254" required></div>
      <div class="field full stage-field">
        <label id="stage-label" for="stage-trigger">${pair("学生目前的阶段", "Student's current stage")}</label>
        <select class="stage-native-select" id="stage" name="stage" hidden>
          <option value="">${pair("请选择（选填）", "Please select (optional)")}</option>
          <option value="boarding">${pair("寄宿中学", "Boarding school")}</option>
          <option value="college">${pair("本科", "Undergraduate")}</option>
          <option value="graduate">${pair("研究生", "Graduate")}</option>
          <option value="other">${pair("其他", "Other")}</option>
        </select>
        <div class="stage-select" id="stage-select">
          <button class="stage-select-trigger" id="stage-trigger" type="button" role="combobox" aria-labelledby="stage-label stage-current" aria-haspopup="listbox" aria-controls="stage-listbox" aria-expanded="false">
            <span class="stage-select-current" id="stage-current">${pair("请选择（选填）", "Please select (optional)")}</span>
            <span class="stage-select-indicator"><span>${pair("选填", "OPTIONAL")}</span><i aria-hidden="true"></i></span>
          </button>
          <div class="stage-select-panel" id="stage-listbox" role="listbox" aria-labelledby="stage-label" hidden>
            <div class="stage-select-panel-head" aria-hidden="true"><span>${pair("选择一个阶段", "STUDENT STAGE")}</span><span>${pair("请选择", "SELECT ONE")}</span></div>
            <div class="stage-select-options">
              <button class="stage-select-option" id="stage-option-0" type="button" role="option" tabindex="-1" data-value="" aria-selected="true"><span class="stage-option-index" aria-hidden="true">00</span><span class="stage-option-label">${pair("请选择（选填）", "Please select (optional)")}</span><span class="stage-option-check" aria-hidden="true"></span></button>
              <button class="stage-select-option" id="stage-option-1" type="button" role="option" tabindex="-1" data-value="boarding" aria-selected="false"><span class="stage-option-index" aria-hidden="true">01</span><span class="stage-option-label">${pair("寄宿中学", "Boarding school")}</span><span class="stage-option-check" aria-hidden="true"></span></button>
              <button class="stage-select-option" id="stage-option-2" type="button" role="option" tabindex="-1" data-value="college" aria-selected="false"><span class="stage-option-index" aria-hidden="true">02</span><span class="stage-option-label">${pair("本科", "Undergraduate")}</span><span class="stage-option-check" aria-hidden="true"></span></button>
              <button class="stage-select-option" id="stage-option-3" type="button" role="option" tabindex="-1" data-value="graduate" aria-selected="false"><span class="stage-option-index" aria-hidden="true">03</span><span class="stage-option-label">${pair("研究生", "Graduate")}</span><span class="stage-option-check" aria-hidden="true"></span></button>
              <button class="stage-select-option" id="stage-option-4" type="button" role="option" tabindex="-1" data-value="other" aria-selected="false"><span class="stage-option-index" aria-hidden="true">04</span><span class="stage-option-label">${pair("其他", "Other")}</span><span class="stage-option-check" aria-hidden="true"></span></button>
            </div>
          </div>
        </div>
      </div>
      <div class="field full"><label for="message">${pair("孩子现在的情况与想了解的内容", "Tell us where things stand")} <span aria-hidden="true">*</span></label><textarea id="message" name="message" maxlength="2000" placeholder="${pair("请简述孩子目前的年级、学校或目标阶段", "Share the student's current grade, school, or target stage")}" required></textarea></div>
      <div class="form-action full"><button class="btn btn-dark" type="submit">${pair("提交咨询信息", "Submit consultation request")} ${arrow}</button><p>${contactReady ? pair("将在您的邮件应用中生成草稿，请核对后发送。", "Opens a draft in your email app for review.") : pair("联系邮箱暂不可用，请稍后再试。", "Email contact is temporarily unavailable. Please try again later.")}</p></div><p class="form-status full" id="form-status" role="status" aria-live="polite"></p>
    </form>`;
  }

  function contactPage() {
    const emailDisplay = contactReady
      ? `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL} ${arrow}</a>`
      : `<p>${pair("联系邮箱暂未开放", "Email contact is temporarily unavailable")}</p>`;
    return `${pageHero(pair("聊聊孩子的下一步。", "Let's talk about the next step."), pair("不管现在处在哪个阶段——刚上初中，还是正在准备研究生申请——一次坦诚的沟通，往往能看清很多事情。告诉我们孩子现在的情况，我们会给出一个真实的判断。", "Wherever your child is right now — just starting middle school, or preparing a graduate application — an honest conversation usually makes things much clearer. Tell us where things stand, and we'll give you a straight assessment."), translated(labels.contact))}
      <section class="page-body"><div class="wrap contact-layout"><aside class="contact-info"><span class="aside-kicker">${pair("我们的双总部", "OUR OFFICES")}</span><h2>${pair("纽约 · 上海<br>双总部协作。", "New York & Shanghai<br>Dual Headquarters.")}</h2><div class="contact-location"><span>01 / UNITED STATES</span><strong>${pair("纽约总部", "New York")}</strong><p>New York, NY, United States</p></div><div class="contact-location"><span>02 / CHINA</span><strong>${pair("上海总部", "Shanghai")}</strong><p>Shanghai, China</p></div><div class="contact-email"><span>${pair("邮箱与预约", "EMAIL & BOOKING")}</span>${emailDisplay}<p>${pair("预约方式：填写咨询表单，或直接致电预约面谈", "To book: fill in the consultation form, or call to schedule an in-person meeting")}</p></div></aside>${contactForm()}</div></section>`;
  }

  function emptyPage(path) {
    const title = Object.prototype.hasOwnProperty.call(labels, path)
      ? translated(labels[path])
      : pair("页面内容正在整理中。", "This page is being prepared.");
    return `<section class="empty-state"><div><span class="empty-number" aria-hidden="true">${svgOrnament.star}</span>${eyebrow(pair("内容待公布", "CONTENT COMING SOON"))}<h1>${title}</h1><p>${pair("目前还没有这部分的详细介绍。您可以返回首页，继续了解仙桃教育。", "We do not have a detailed introduction for this page yet. Return to the homepage to explore XianTao.")}</p>${routeLink("", `${pair("返回首页", "Back to home")} <span aria-hidden="true">→</span>`, "btn btn-dark")}</div></section>`;
  }

  function focusMain() {
    const main = document.querySelector("#main");
    if (main) {
      main.focus({ preventScroll: true });
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }

  function setDropdown(active) {
    document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
      const key = dropdown.dataset.dropdown;
      const expanded = key === active;
      const button = dropdown.querySelector("[data-dropdown-toggle]");
      const panel = dropdown.querySelector(".mega-menu");
      button.setAttribute("aria-expanded", String(expanded));
      button.setAttribute("aria-label", pair(`${expanded ? "收起" : "展开"}${labels[key][0]}菜单`, `${expanded ? "Close" : "Open"} ${labels[key][1]} menu`));
      panel.hidden = !expanded;
    });
  }

  function setMenu(open, restoreFocus = false) {
    const headerElement = document.querySelector("#site-header");
    const button = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#primary-nav");
    const shouldOpen = Boolean(open && mobileNavigation.matches && headerElement && button);
    document.body.classList.toggle("nav-open", shouldOpen);
    if (nav) nav.inert = mobileNavigation.matches && !shouldOpen;
    document.querySelectorAll("#skip-link, .utility-bar, #main, .contact-band, .site-footer, .nav-bar > .brand, .nav-actions")
      .forEach((element) => { element.inert = shouldOpen; });
    if (!headerElement || !button) return;
    if (shouldOpen && !headerElement.classList.contains("menu-open") && nav) nav.scrollTop = 0;
    headerElement.classList.toggle("menu-open", shouldOpen);
    button.setAttribute("aria-expanded", String(shouldOpen));
    button.setAttribute("aria-label", shouldOpen ? pair("关闭菜单", "Close menu") : pair("打开菜单", "Open menu"));
    if (!shouldOpen) setDropdown(null);
    if (restoreFocus) {
      const focusTarget = shouldOpen ? document.querySelector("#mobile-close") : button;
      focusTarget.focus({ preventScroll: true });
    }
  }

  function closeNavigation() {
    setMenu(false);
  }

  function switchLanguage() {
    const previousScroll = window.scrollY;
    const drawerOpen = document.querySelector("#menu-toggle").getAttribute("aria-expanded") === "true";
    const openDropdown = document.querySelector(".nav-expander[aria-expanded='true']");
    const dropdownKey = openDropdown ? openDropdown.dataset.dropdownToggle : null;
    const activeId = document.activeElement && document.activeElement.id;
    const url = new URL(location.href);
    language = language === "zh" ? "en" : "zh";
    if (language === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
    render(drawerOpen);
    window.scrollTo({ top: previousScroll, left: 0, behavior: "auto" });
    if (drawerOpen) {
      const button = document.querySelector("#lang-switch-mobile");
      if (button) button.focus({ preventScroll: true });
    } else if (dropdownKey) {
      setDropdown(dropdownKey);
      document.querySelector(`[data-dropdown-toggle="${dropdownKey}"]`).focus({ preventScroll: true });
    } else if (activeId === "lang-switch") {
      document.querySelector("#lang-switch").focus({ preventScroll: true });
    }
  }

  function setupG5G11Directory() {
    const list = document.querySelector("#school-ranking-list");
    const search = document.querySelector("#school-search");
    const count = document.querySelector("#school-results-count");
    if (!list || !search || !count) return;

    const updateDirectory = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const results = g5G11Schools.filter((school) =>
        `${school.zh} ${school.en}`.toLocaleLowerCase().includes(query)
      );
      list.replaceChildren();

      results.forEach((school) => {
        const item = document.createElement("li");
        item.className = "school-ranking-item";
        const rank = document.createElement("span");
        rank.className = "school-ranking-number";
        rank.textContent = school.rank;
        const name = document.createElement("span");
        name.className = "school-ranking-name";
        name.textContent = language === "zh" ? `${school.zh}（${school.en}）` : school.en;
        item.append(rank, name);
        list.append(item);
      });

      if (results.length === 0) {
        const empty = document.createElement("li");
        empty.className = "school-no-results";
        empty.textContent = pair("没有找到匹配的学校，请尝试其他关键词。", "No schools match that search. Try another keyword.");
        list.append(empty);
      }

      count.textContent = query
        ? pair(`找到 ${results.length} 所学校`, `${results.length} schools found`)
        : pair(`共 ${results.length} 所学校`, `${results.length} schools`);
    };

    search.addEventListener("input", updateDirectory);
    updateDirectory();
  }

  function setupContactForm() {
    const form = document.querySelector("#contact-form");
    if (!form) return;
    setupStageSelect();
    form.addEventListener("input", (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        event.target.setCustomValidity("");
      }
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.namedItem("name");
      const email = form.elements.namedItem("email");
      const stage = form.elements.namedItem("stage");
      const message = form.elements.namedItem("message");
      for (const field of [name, email, message]) {
        if (!field.value.trim()) {
          field.setCustomValidity(pair("请填写此项。", "Please complete this field."));
          field.reportValidity();
          return;
        }
      }
      if (!contactReady) {
        document.querySelector("#form-status").textContent = pair(
          "表单信息已核验，但联系邮箱暂不可用，请稍后再试或使用其他联系方式。",
          "Form details are valid, but email contact is temporarily unavailable. Please try again later or use another contact method."
        );
        return;
      }
      const subject = encodeURIComponent(pair("仙桃教育咨询", "XianTao consultation"));
      const stageLabel = stage.value ? stage.selectedOptions[0].textContent : pair("未填写", "Not provided");
      const body = encodeURIComponent(`${pair("姓名", "Name")}: ${name.value.trim()}\n${pair("邮箱", "Email")}: ${email.value.trim()}\n${pair("学生阶段", "Student's stage")}: ${stageLabel}\n\n${message.value.trim()}`);
      document.querySelector("#form-status").textContent = pair("请在邮件应用中检查并发送；若未打开，可直接使用上方邮箱联系。", "Please review and send in your email app. If it did not open, use the email address shown on this page.");
      location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    });
  }

  function setupStageSelect() {
    const root = document.querySelector("#stage-select");
    const trigger = document.querySelector("#stage-trigger");
    const listbox = document.querySelector("#stage-listbox");
    const nativeSelect = document.querySelector("#stage");
    const currentValue = document.querySelector("#stage-current");
    const options = Array.from(document.querySelectorAll(".stage-select-option"));
    if (!root || !trigger || !listbox || !nativeSelect || !currentValue || !options.length) return;

    let activeIndex = 0;
    let typeahead = "";
    let typeaheadTimer;
    let outsidePointerHandler = null;

    const setActiveOption = (index) => {
      activeIndex = (index + options.length) % options.length;
      trigger.setAttribute("aria-activedescendant", options[activeIndex].id);
      options.forEach((option, optionIndex) => {
        option.classList.toggle("is-active", optionIndex === activeIndex);
      });
      options[activeIndex].scrollIntoView({ block: "nearest" });
    };

    const closeListbox = () => {
      listbox.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      trigger.removeAttribute("aria-activedescendant");
      options.forEach((option) => option.classList.remove("is-active"));
      if (outsidePointerHandler) {
        document.removeEventListener("pointerdown", outsidePointerHandler);
        outsidePointerHandler = null;
      }
    };

    const openListbox = () => {
      if (!listbox.hidden) return;
      listbox.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      const selectedIndex = options.findIndex((option) => option.dataset.value === nativeSelect.value);
      setActiveOption(selectedIndex < 0 ? 0 : selectedIndex);
      outsidePointerHandler = (event) => {
        if (!root.contains(event.target)) closeListbox();
      };
      document.addEventListener("pointerdown", outsidePointerHandler);
    };

    const selectOption = (option) => {
      nativeSelect.value = option.dataset.value;
      currentValue.textContent = option.querySelector(".stage-option-label").textContent;
      options.forEach((item) => item.setAttribute("aria-selected", String(item === option)));
      nativeSelect.dispatchEvent(new Event("change", { bubbles: true }));
      closeListbox();
      trigger.focus({ preventScroll: true });
    };

    trigger.addEventListener("click", () => {
      if (listbox.hidden) openListbox();
      else closeListbox();
    });

    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) closeListbox();
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (listbox.hidden) openListbox();
        else setActiveOption(activeIndex + (event.key === "ArrowDown" ? 1 : -1));
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        if (listbox.hidden) openListbox();
        setActiveOption(event.key === "Home" ? 0 : options.length - 1);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        if (listbox.hidden) openListbox();
        else selectOption(options[activeIndex]);
      } else if (event.key === "Escape" && !listbox.hidden) {
        event.preventDefault();
        closeListbox();
      } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        if (listbox.hidden) openListbox();
        typeahead += event.key.toLocaleLowerCase();
        window.clearTimeout(typeaheadTimer);
        typeaheadTimer = window.setTimeout(() => { typeahead = ""; }, 700);
        const startIndex = activeIndex + 1;
        const orderedOptions = options.slice(startIndex).concat(options.slice(0, startIndex));
        const matchingOption = orderedOptions.find((option) =>
          option.querySelector(".stage-option-label").textContent.trim().toLocaleLowerCase().startsWith(typeahead)
        );
        if (matchingOption) setActiveOption(options.indexOf(matchingOption));
      }
    });

    options.forEach((option) => option.addEventListener("click", () => selectOption(option)));
  }

  function render(keepDrawerOpen = false) {
    const path = currentPath();
    const service = serviceFor(path);
    const pages = {
      "": homePage, about: aboutPage, services: servicesPage, teams: teamsPage, team: teamPage,
      "our-reach": reachPage, beliefs: beliefsPage, faq: faqPage, contact: contactPage,
      "admissions/g5-g11": g5G11Page
    };
    const knownPage = Object.prototype.hasOwnProperty.call(pages, path);
    const content = knownPage ? pages[path]() : service ? detailPage(service) : emptyPage(path);
    const knownLabel = Object.prototype.hasOwnProperty.call(labels, path);
    const title = knownLabel ? translated(labels[path]) : service ? translated(service.title) : pair("页面内容正在整理中", "Page being prepared");
    closeNavigation();
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = path === "" ? pair("仙桃教育 XianTao, Inc.｜从第一步，到顶尖学府。", "XianTao, Inc. | From First Step to Top School.") : `${title} | XianTao, Inc.`;
    document.querySelector('meta[name="description"]').setAttribute("content", pair("仙桃教育（XianTao, Inc.）是一家以纽约与上海为双总部的教育规划与升学咨询机构。", "XianTao, Inc. is a New York and Shanghai-Based Educational Planning and Admissions Consultancy."));
    document.querySelector("#skip-link").textContent = pair("跳转到主要内容", "Skip to main content");
    app.innerHTML = `${header(path, keepDrawerOpen)}<main id="main" tabindex="-1">${content}</main>${footer(path)}`;
    setMenu(keepDrawerOpen);
    document.querySelectorAll(".lang-switch").forEach((button) => button.addEventListener("click", switchLanguage));
    document.querySelector("#menu-toggle").addEventListener("click", () => {
      const open = document.querySelector("#menu-toggle").getAttribute("aria-expanded") !== "true";
      setMenu(open, true);
    });
    document.querySelector("#mobile-close").addEventListener("click", () => setMenu(false, true));
    document.querySelectorAll("[data-dropdown-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        setDropdown(button.getAttribute("aria-expanded") === "true" ? null : button.dataset.dropdownToggle);
      });
    });
    const headerElement = document.querySelector("#site-header");
    headerElement.addEventListener("pointerover", (event) => {
      if (mobileNavigation.matches || event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const dropdown = event.target.closest(".nav-dropdown");
      if (dropdown) setDropdown(dropdown.dataset.dropdown);
      else if (event.target.closest(".nav-link")) setDropdown(null);
    });
    headerElement.addEventListener("pointerout", (event) => {
      if (mobileNavigation.matches || event.pointerType !== "mouse") return;
      if (event.relatedTarget instanceof Node && headerElement.contains(event.relatedTarget)) return;
      const expanded = headerElement.querySelector(".nav-expander[aria-expanded='true']");
      const dropdown = expanded && expanded.closest(".nav-dropdown");
      if (!keyboardNavigation || !dropdown || !dropdown.contains(document.activeElement)) setDropdown(null);
    });
    setupG5G11Directory();
    setupContactForm();
  }

  document.querySelector("#skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    const main = document.querySelector("#main");
    if (main) main.focus();
  });

  app.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href^="#/"]');
    if (!link) return;
    closeNavigation();
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && link.getAttribute("href").slice(2).replace(/\/+$/, "") === currentPath()) {
      event.preventDefault();
      focusMain();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!(event.target instanceof Element)) return;
    keyboardNavigation = false;
    if (!mobileNavigation.matches && !event.target.closest(".nav-dropdown")) setDropdown(null);
    if (!event.target.closest("#site-header")) setMenu(false);
  });

  document.addEventListener("focusin", (event) => {
    if (mobileNavigation.matches || !(event.target instanceof Element)) return;
    const dropdown = event.target.closest(".nav-dropdown");
    if (!dropdown) setDropdown(null);
    else if (keyboardNavigation && event.target.matches(".nav-parent-row > .nav-link")) setDropdown(dropdown.dataset.dropdown);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      keyboardNavigation = true;
      if (document.body.classList.contains("nav-open")) {
        const nav = document.querySelector("#primary-nav");
        const focusable = Array.from(nav.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter((element) => element.getClientRects().length > 0);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !nav.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !nav.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (event.key !== "Escape") return;
    const expanded = document.querySelector(".nav-expander[aria-expanded='true']");
    if (expanded) {
      setDropdown(null);
      expanded.focus({ preventScroll: true });
    } else if (document.body.classList.contains("nav-open")) {
      setMenu(false, true);
    }
  });

  mobileNavigation.addEventListener("change", () => {
    const nav = document.querySelector("#primary-nav");
    const focusWasInNav = nav && nav.contains(document.activeElement);
    closeNavigation();
    if (focusWasInNav) {
      const target = mobileNavigation.matches ? document.querySelector("#menu-toggle") : document.querySelector(".nav-bar > .brand");
      target.focus({ preventScroll: true });
    }
  });

  window.addEventListener("hashchange", () => {
    language = languageFromUrl();
    render();
    focusMain();
  });
  window.addEventListener("popstate", () => {
    const nextLanguage = languageFromUrl();
    if (nextLanguage !== language) {
      language = nextLanguage;
      render();
    }
  });
  render();
})();
