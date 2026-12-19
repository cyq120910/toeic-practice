// TOEIC 每日 15 分鐘 — 題庫 v001（Day 1–3，原創題目）
window.LESSONS = [
  {
    day: 1,
    title: "辦公室：人物動作",
    tips: {
      listening: "Part 1 先看照片裡「人在做什麼」，特別注意動詞 -ing。聽到照片裡沒有的動作就立刻刪掉。",
      reading: "Part 5 詞性題：看空格前後。the / a / 所有格後面、介系詞前面 → 名詞；please / will / can / to 後面 → 原形動詞。"
    },
    words: [
      { w: "colleague", pos: "n.", zh: "同事", ex: "I had lunch with a colleague.", exZh: "我和一位同事吃午餐。" },
      { w: "schedule", pos: "n./v.", zh: "行程表；安排", ex: "The meeting is scheduled for Monday.", exZh: "會議安排在星期一。" },
      { w: "deadline", pos: "n.", zh: "截止期限", ex: "The deadline for the report is Friday.", exZh: "報告的截止日是星期五。" },
      { w: "submit", pos: "v.", zh: "提交", ex: "Please submit your application online.", exZh: "請在線上提交申請。" },
      { w: "assist", pos: "v.", zh: "協助", ex: "Can you assist me with this file?", exZh: "你可以協助我處理這個檔案嗎？" },
      { w: "document", pos: "n.", zh: "文件", ex: "Please sign this document.", exZh: "請在這份文件上簽名。" },
      { w: "department", pos: "n.", zh: "部門", ex: "She works in the sales department.", exZh: "她在業務部工作。" },
      { w: "supervisor", pos: "n.", zh: "主管", ex: "Ask your supervisor for approval.", exZh: "請向你的主管申請核准。" },
      { w: "conference", pos: "n.", zh: "會議；研討會", ex: "The conference will be held in Taipei.", exZh: "研討會將在台北舉行。" },
      { w: "available", pos: "adj.", zh: "有空的；可取得的", ex: "Is Mr. Chen available this afternoon?", exZh: "陳先生今天下午有空嗎？" }
    ],
    listening: {
      part: "Part 1 照片描述",
      questions: [
        {
          id: "d1l1", scene: "👩‍💼🖨️📄", sceneZh: "一名女子站在影印機前影印文件。",
          options: ["The woman is drinking some coffee.", "The woman is making copies.", "The woman is opening a window.", "The woman is talking on the phone."],
          optionsZh: ["女子正在喝咖啡。", "女子正在影印。", "女子正在開窗。", "女子正在講電話。"],
          answer: 1, explain: "make copies = 影印。照片中沒有咖啡、窗戶或電話，其他選項都是照片裡沒有的動作。"
        },
        {
          id: "d1l2", scene: "👔🤝👔", sceneZh: "兩名男子在會議室裡握手。",
          options: ["They're shaking hands.", "They're sitting at a desk.", "They're writing on a board.", "They're carrying some boxes."],
          optionsZh: ["他們正在握手。", "他們正坐在桌前。", "他們正在白板上寫字。", "他們正在搬箱子。"],
          answer: 0, explain: "shake hands = 握手。They're = They are，後面接 V-ing 表示正在做的動作。"
        },
        {
          id: "d1l3", scene: "👨‍💻⌨️", sceneZh: "一名男子坐在電腦前打字。",
          options: ["He's repairing a computer.", "He's turning off the lights.", "He's reading a newspaper.", "He's typing on a keyboard."],
          optionsZh: ["他正在修電腦。", "他正在關燈。", "他正在看報紙。", "他正在用鍵盤打字。"],
          answer: 3, explain: "type on a keyboard = 用鍵盤打字。(A) 雖然有 computer，但 repair（修理）不是照片裡的動作。Part 1 很愛用「照片裡有的名詞＋錯的動詞」當陷阱。"
        },
        {
          id: "d1l4", scene: "👩‍🏫📊👥", sceneZh: "一名女子站在螢幕前，對台下聽眾做簡報。",
          options: ["The audience is leaving the room.", "The woman is setting up some chairs.", "The woman is giving a presentation.", "The woman is watering some plants."],
          optionsZh: ["聽眾正在離開房間。", "女子正在擺椅子。", "女子正在做簡報。", "女子正在澆花。"],
          answer: 2, explain: "give a presentation = 做簡報。聽眾是坐著聽，不是離開（leave），所以 (A) 錯。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（名詞 vs 動詞）",
      questions: [
        {
          id: "d1r1", q: "Please ------ the report to your supervisor by Friday.", qZh: "請在星期五前把報告交給你的主管。",
          options: ["submission", "submit", "submitted", "submitting"], answer: 1,
          explain: "Please 後面接原形動詞（祈使句），所以選 submit。submission 是名詞「提交」。"
        },
        {
          id: "d1r2", q: "The ------ of the new office has been delayed until May.", qZh: "新辦公室的開幕延到五月。",
          options: ["open", "opens", "opening", "opened"], answer: 2,
          explain: "The ___ of：the 後面、of 前面要放名詞。opening 在這裡是名詞「開幕」。"
        },
        {
          id: "d1r3", q: "Our department needs more ------ to finish the project on time.", qZh: "我們部門需要更多協助才能準時完成專案。",
          options: ["assist", "assistance", "assisted", "assistive"], answer: 1,
          explain: "more 後面接名詞，assistance（協助）是名詞。字尾 -ance / -ence 常是名詞。"
        },
        {
          id: "d1r4", q: "Ms. Lee will ------ the conference in Tokyo next week.", qZh: "李小姐下週將出席東京的研討會。",
          options: ["attend", "attendance", "attendee", "attending"], answer: 0,
          explain: "will 後面一定接原形動詞，所以選 attend（出席）。attendance 是出席人數、attendee 是出席者，都是名詞。"
        },
        {
          id: "d1r5", q: "All employees must read the safety ------ carefully.", qZh: "所有員工都必須仔細閱讀安全說明。",
          options: ["instruct", "instructive", "instructed", "instructions"], answer: 3,
          explain: "空格是 read 的受詞，要放名詞。instructions（說明、指示）是名詞。"
        }
      ]
    }
  },

  {
    day: 2,
    title: "商店與物品：位置擺放",
    tips: {
      listening: "沒有人的照片，重點是「東西在哪裡、怎麼擺」。is being + p.p.（正在被…）表示要有人正在做，沒人時通常是錯的；has been + p.p. 或 is / are + p.p. 才是描述擺放狀態。",
      reading: "形容詞 vs 副詞：名詞前面、be 動詞後面 → 形容詞；修飾動詞或形容詞 → 副詞（多半是 -ly）。"
    },
    words: [
      { w: "arrange", pos: "v.", zh: "安排；排列", ex: "The books are arranged by topic.", exZh: "書依主題排列。" },
      { w: "shelf", pos: "n.", zh: "架子（複數 shelves）", ex: "Put the files on the top shelf.", exZh: "把檔案放在最上層架子。" },
      { w: "merchandise", pos: "n.", zh: "商品", ex: "All merchandise is twenty percent off today.", exZh: "所有商品今天打八折。" },
      { w: "display", pos: "n./v.", zh: "展示；陳列", ex: "New products are on display near the entrance.", exZh: "新產品陳列在入口附近。" },
      { w: "stack", pos: "v./n.", zh: "堆疊；一疊", ex: "Boxes are stacked against the wall.", exZh: "箱子靠著牆堆疊。" },
      { w: "equipment", pos: "n.", zh: "設備（不可數）", ex: "The office equipment is new.", exZh: "辦公設備是新的。" },
      { w: "customer", pos: "n.", zh: "顧客", ex: "The customer asked for a refund.", exZh: "那位顧客要求退款。" },
      { w: "receipt", pos: "n.", zh: "收據", ex: "Please keep your receipt.", exZh: "請保留您的收據。" },
      { w: "purchase", pos: "v./n.", zh: "購買；購買的東西", ex: "You can purchase tickets online.", exZh: "你可以在線上購票。" },
      { w: "deliver", pos: "v.", zh: "遞送", ex: "We deliver within three days.", exZh: "我們三天內送達。" }
    ],
    listening: {
      part: "Part 1 照片描述（物品位置）",
      questions: [
        {
          id: "d2l1", scene: "📚📚📚🗄️", sceneZh: "圖書室裡，書整齊地排在書架上，照片中沒有人。",
          options: ["A man is reading a book.", "The shelves are being painted.", "Some books have been arranged on shelves.", "Some books are lying on the floor."],
          optionsZh: ["一名男子正在看書。", "架子正在被油漆。", "一些書已經被排放在架子上。", "一些書躺在地板上。"],
          answer: 2, explain: "has been arranged = 已經被排好（狀態）。照片沒有人，所以 (A) 有人在讀書、(B) is being painted 正在被油漆都不對。"
        },
        {
          id: "d2l2", scene: "📦📦📦🏭", sceneZh: "倉庫角落有好幾個紙箱疊在一起。",
          options: ["Some boxes are stacked in a corner.", "Some boxes are being loaded onto a truck.", "A worker is opening a box.", "The warehouse is full of people."],
          optionsZh: ["一些箱子疊在角落。", "一些箱子正被搬上卡車。", "一名工人正在開箱子。", "倉庫裡擠滿了人。"],
          answer: 0, explain: "be stacked = 被堆疊著。(B) is being loaded 表示有人正在搬上卡車，照片裡沒有。"
        },
        {
          id: "d2l3", scene: "👗👔🪟🏬", sceneZh: "商店櫥窗裡展示著幾件衣服。",
          options: ["A customer is trying on a jacket.", "Some clothing is on display in a window.", "The window is being cleaned.", "Some shoes are stacked on a shelf."],
          optionsZh: ["一位顧客正在試穿夾克。", "一些衣服陳列在櫥窗裡。", "窗戶正在被清潔。", "一些鞋子疊在架子上。"],
          answer: 1, explain: "on display = 展示中。clothing 是不可數名詞，所以搭配 is。"
        },
        {
          id: "d2l4", scene: "🪑🪑🟫🪑🪑", sceneZh: "會議室裡，椅子圍著一張長桌擺好，沒有人。",
          options: ["Some people are sitting around a table.", "A man is moving some chairs.", "Some documents are on the floor.", "Chairs have been placed around a table."],
          optionsZh: ["一些人圍坐在桌旁。", "一名男子正在搬椅子。", "一些文件在地板上。", "椅子已經被擺放在桌子周圍。"],
          answer: 3, explain: "have been placed = 已經被擺放好。照片沒有人，(A)(B) 都有人物動作，所以刪掉。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（形容詞 vs 副詞）",
      questions: [
        {
          id: "d2r1", q: "The new office equipment is very ------.", qZh: "新的辦公設備非常可靠。",
          options: ["rely", "reliable", "reliably", "reliability"], answer: 1,
          explain: "be 動詞 + very 後面放形容詞。reliable（可靠的）是形容詞，-able 是常見的形容詞字尾。"
        },
        {
          id: "d2r2", q: "The store manager ------ checked every receipt.", qZh: "店經理仔細檢查了每一張收據。",
          options: ["careful", "carefully", "care", "cared"], answer: 1,
          explain: "主詞和動詞 checked 中間放副詞來修飾動詞，所以選 carefully（仔細地）。"
        },
        {
          id: "d2r3", q: "We offer ------ delivery for all online purchases.", qZh: "我們所有線上購物都提供快速遞送。",
          options: ["quick", "quickly", "quickness", "quicken"], answer: 0,
          explain: "名詞 delivery 前面要用形容詞修飾，所以選 quick（快速的）。"
        },
        {
          id: "d2r4", q: "The new merchandise was displayed ------ near the entrance.", qZh: "新商品被很吸引人地陳列在入口附近。",
          options: ["attract", "attractive", "attractively", "attraction"], answer: 2,
          explain: "was displayed 是動詞（被動語態），修飾動詞要用副詞 attractively。"
        },
        {
          id: "d2r5", q: "Most customers were ------ satisfied with the service.", qZh: "大多數顧客對服務非常滿意。",
          options: ["high", "highly", "height", "higher"], answer: 1,
          explain: "修飾形容詞 satisfied 要用副詞。highly satisfied = 非常滿意，是 TOEIC 常見搭配。"
        }
      ]
    }
  },

  {
    day: 3,
    title: "人事與職場：綜合練習",
    tips: {
      listening: "Part 1 綜合技巧：① 先看照片 3 秒，想好可能用到的動詞和名詞 ② 聽到確定錯的就刪 ③ 不確定時，選最一般、保守的描述，細節太多或太誇張的常是錯的。",
      reading: "先看四個選項是不是同一個字的不同詞性。如果是，不用看懂整句，只看空格前後兩三個字就能解題，省下時間給 Part 7。"
    },
    words: [
      { w: "hire", pos: "v.", zh: "僱用", ex: "We plan to hire five new staff members.", exZh: "我們計畫僱用五名新員工。" },
      { w: "employee", pos: "n.", zh: "員工", ex: "Every employee gets a laptop.", exZh: "每位員工都會拿到一台筆電。" },
      { w: "applicant", pos: "n.", zh: "應徵者；申請人", ex: "We received applications from fifty applicants.", exZh: "我們收到五十位應徵者的申請。" },
      { w: "position", pos: "n.", zh: "職位", ex: "She applied for the manager position.", exZh: "她應徵了經理職位。" },
      { w: "résumé", pos: "n.", zh: "履歷", ex: "Please attach your résumé to the e-mail.", exZh: "請在電子郵件中附上你的履歷。" },
      { w: "promote", pos: "v.", zh: "升遷；促銷", ex: "He was promoted to manager.", exZh: "他升職為經理。" },
      { w: "train", pos: "v.", zh: "訓練", ex: "New staff are trained for two weeks.", exZh: "新員工受訓兩週。" },
      { w: "reserve", pos: "v.", zh: "預訂", ex: "I'd like to reserve a meeting room.", exZh: "我想預訂一間會議室。" },
      { w: "invoice", pos: "n.", zh: "發票；請款單", ex: "We will send the invoice by e-mail.", exZh: "我們會用電子郵件寄送請款單。" },
      { w: "retire", pos: "v.", zh: "退休", ex: "Mr. Wang will retire next year.", exZh: "王先生明年退休。" }
    ],
    listening: {
      part: "Part 1 照片描述（綜合）",
      questions: [
        {
          id: "d3l1", scene: "👷‍♂️🪜💡", sceneZh: "一名男子站在梯子上更換天花板的燈泡。",
          options: ["He's standing on a ladder.", "He's climbing some stairs.", "He's turning on a computer.", "He's sitting on the floor."],
          optionsZh: ["他正站在梯子上。", "他正在爬樓梯。", "他正在開電腦。", "他正坐在地板上。"],
          answer: 0, explain: "stand on a ladder = 站在梯子上。(B) stairs（樓梯）和 ladder（梯子）不同，是常見的混淆字。"
        },
        {
          id: "d3l2", scene: "🧑‍🍳🥤🍽️👫", sceneZh: "餐廳裡，服務生正在幫客人倒水。",
          options: ["The customers are paying the bill.", "A server is pouring some water.", "The table is being cleared.", "A server is cooking in the kitchen."],
          optionsZh: ["客人正在結帳。", "一名服務生正在倒水。", "桌子正在被收拾。", "一名服務生正在廚房做菜。"],
          answer: 1, explain: "pour water = 倒水；server = 服務生。(C) is being cleared（正在被收拾）不是照片裡的動作。"
        },
        {
          id: "d3l3", scene: "🚲🚲🏢", sceneZh: "幾輛腳踏車停在一棟建築物前面，沒有人。",
          options: ["Some people are riding bicycles.", "A bicycle is being repaired.", "Some bicycles are parked in front of a building.", "A building is under construction."],
          optionsZh: ["一些人正在騎腳踏車。", "一輛腳踏車正在被修理。", "幾輛腳踏車停在建築物前面。", "一棟建築物正在施工。"],
          answer: 2, explain: "be parked = 停放著。照片沒有人，所以騎車 (A)、修理 (B) 都不對。"
        },
        {
          id: "d3l4", scene: "👩🛒💳🧾", sceneZh: "一名女子在收銀台用信用卡付款。",
          options: ["A woman is stocking shelves.", "A woman is trying on a hat.", "A woman is pushing a cart outside.", "A woman is paying for her purchase."],
          optionsZh: ["一名女子正在補貨上架。", "一名女子正在試戴帽子。", "一名女子正在外面推購物車。", "一名女子正在為她買的東西付款。"],
          answer: 3, explain: "pay for a purchase = 為購買的東西付款，purchase 是昨天學的單字。stock shelves 是補貨上架。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（詞性綜合）",
      questions: [
        {
          id: "d3r1", q: "The company plans to ------ ten new employees this year.", qZh: "公司計劃今年僱用十名新員工。",
          options: ["hire", "hiring", "hires", "hired"], answer: 0,
          explain: "plan to + 原形動詞，所以選 hire。"
        },
        {
          id: "d3r2", q: "All ------ must submit a résumé by June 30.", qZh: "所有應徵者都必須在 6 月 30 日前提交履歷。",
          options: ["apply", "applicants", "applied", "applicable"], answer: 1,
          explain: "All 後面接複數名詞當主詞，所以選 applicants（應徵者）。"
        },
        {
          id: "d3r3", q: "Mr. Kim was ------ to sales manager last month.", qZh: "金先生上個月升為業務經理。",
          options: ["promote", "promoting", "promoted", "promotion"], answer: 2,
          explain: "was + 過去分詞 = 被動語態「被升遷」。be promoted to + 職位。"
        },
        {
          id: "d3r4", q: "The training session for new staff was ------ useful.", qZh: "新員工訓練課程非常有用。",
          options: ["extreme", "extremely", "extremes", "extremity"], answer: 1,
          explain: "修飾形容詞 useful 要用副詞 extremely（非常）。"
        },
        {
          id: "d3r5", q: "Please make a ------ for the conference room before noon.", qZh: "請在中午前預訂會議室。",
          options: ["reserve", "reserved", "reservation", "reserving"], answer: 2,
          explain: "a 後面接單數名詞，所以選 reservation（預約）。make a reservation 是固定搭配。"
        }
      ]
    }
  }
];
