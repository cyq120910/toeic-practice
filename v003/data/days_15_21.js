// TOEIC 每日 15 分鐘 — 題庫 Day 15–21（原創題目）
window.LESSONS.push(
  {
    day: 15,
    title: "公司公告",
    minutes: 15,
    tips: {
      listening: "Part 3 開始前先花幾秒看三個題目，圈出關鍵字（例如 every morning、this afternoon），聽的時候就知道要抓什麼。三題的答案會照對話順序出現。",
      reading: "Part 6 不能只看空格那一句，要看前後句。句子插入題：找和「下一句」接得起來的選項，例如下一句提到 badge，空格就該先介紹 badge。"
    },
    words: [
      { w: "announce", pos: "v.", zh: "宣布", ex: "The CEO will announce the news today.", exZh: "執行長今天會宣布這個消息。" },
      { w: "notice", pos: "n./v.", zh: "公告；注意到", ex: "Please read the notice on the wall.", exZh: "請閱讀牆上的公告。" },
      { w: "effective", pos: "adj.", zh: "生效的；有效的", ex: "The new rule is effective from Monday.", exZh: "新規定從星期一開始生效。" },
      { w: "regulation", pos: "n.", zh: "規定；法規", ex: "Follow all safety regulations at work.", exZh: "工作時要遵守所有安全規定。" },
      { w: "comply", pos: "v.", zh: "遵守（comply with）", ex: "All staff must comply with the rules.", exZh: "所有員工都必須遵守規定。" },
      { w: "require", pos: "v.", zh: "要求；需要", ex: "This job requires good English skills.", exZh: "這份工作需要良好的英文能力。" },
      { w: "mandatory", pos: "adj.", zh: "強制的；必須的", ex: "Attendance at the meeting is mandatory.", exZh: "這場會議必須出席。" },
      { w: "procedure", pos: "n.", zh: "程序；手續", ex: "Please follow the new ordering procedure.", exZh: "請遵照新的訂購程序。" },
      { w: "update", pos: "v./n.", zh: "更新；最新消息", ex: "I will update the schedule tomorrow.", exZh: "我明天會更新行程表。" },
      { w: "memo", pos: "n.", zh: "備忘錄；公司內部通知", ex: "The manager sent a memo to everyone.", exZh: "經理寄了一份內部通知給所有人。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 3 對話",
      questions: [
        {
          type: "p2", id: "d15l1",
          prompt: "Have you read the memo about the new parking regulation?",
          promptZh: "你看過關於新停車規定的內部通知了嗎？",
          options: ["I parked it near the entrance.", "Yes, it takes effect next Monday.", "Some memo paper, please."],
          optionsZh: ["我把它停在入口附近。", "看過了，下週一開始生效。", "請給我一些便條紙。"],
          answer: 1,
          explain: "Have you…? 是 Yes/No 問句，(B) 回答 Yes 並補充生效時間，最自然。(A) 用 parked 呼應題目的 parking，是「相關字」陷阱；(C) 重複 memo 這個字，但答非所問。"
        },
        {
          type: "p2", id: "d15l2",
          prompt: "When will the new procedure become effective?",
          promptZh: "新程序什麼時候開始生效？",
          options: ["In the human resources office.", "Yes, it's very effective.", "Starting on the first of next month."],
          optionsZh: ["在人資辦公室。", "是的，它非常有效。", "從下個月一號開始。"],
          answer: 2,
          explain: "When 問「時間」，(C) 下個月一號是時間。(A) 回答地點，是 Where 的答案；(B) Wh- 問句不能用 Yes 回答，而且重複 effective 這個字，是典型陷阱。"
        },
        {
          type: "p3", id: "d15l3",
          context: "辦公室裡兩位同事討論公司的新規定",
          lines: [
            { who: "W", text: "Kevin, did you see the notice from management this morning?", zh: "Kevin，你有看到管理階層今天早上發的公告嗎？" },
            { who: "M", text: "No, I haven't checked my e-mail yet. What does it say?", zh: "沒有，我還沒看電子郵件。上面說什麼？" },
            { who: "W", text: "Starting next Monday, all employees are required to wear their ID badges at all times.", zh: "從下週一開始，所有員工都必須隨時配戴識別證。" },
            { who: "M", text: "Really? I usually leave my badge in my desk drawer.", zh: "真的嗎？我通常把識別證放在辦公桌抽屜裡。" },
            { who: "W", text: "Well, it's mandatory now. Security staff will check everyone's badge at the entrance every morning.", zh: "嗯，現在是強制的了。保全人員每天早上會在入口檢查每個人的識別證。" },
            { who: "M", text: "Then I'd better get a badge holder. I'll stop by the security office this afternoon.", zh: "那我最好去拿個識別證套。我今天下午會去一趟保全室。" }
          ],
          questions: [
            {
              id: "d15l3q1", q: "What are the speakers mainly discussing?", qZh: "說話者主要在討論什麼？",
              options: ["A new company rule", "A building renovation", "A change in working hours", "An upcoming staff party"],
              optionsZh: ["一項公司新規定", "大樓整修", "上班時間的變更", "即將舉行的員工派對"],
              answer: 0,
              explain: "女子說 all employees are required to wear their ID badges（所有員工都必須配戴識別證），整段都在談這條新規定。主旨題通常在前兩三句就能找到答案。"
            },
            {
              id: "d15l3q2", q: "According to the woman, what will happen every morning?", qZh: "根據女子的說法，每天早上會發生什麼事？",
              options: ["Staff will have a short meeting.", "Visitors will sign in at the lobby.", "Badges will be checked at the entrance.", "E-mails will be sent to all employees."],
              optionsZh: ["員工會開一個簡短的會。", "訪客會在大廳登記。", "識別證會在入口被檢查。", "電子郵件會寄給所有員工。"],
              answer: 2,
              explain: "關鍵句：Security staff will check everyone's badge at the entrance every morning. 選項把主動句換成被動句 Badges will be checked，意思一樣。題目的 every morning 就是要你聽的關鍵字。"
            },
            {
              id: "d15l3q3", q: "What will the man probably do this afternoon?", qZh: "男子今天下午可能會做什麼？",
              options: ["Read his e-mail", "Call his supervisor", "Clean his desk", "Visit the security office"],
              optionsZh: ["看他的電子郵件", "打電話給主管", "清理辦公桌", "去保全室"],
              answer: 3,
              explain: "最後一句 I'll stop by the security office this afternoon. stop by = 順路去一下 = visit。(A) e-mail、(C) desk 都是對話中出現過的字，但不是他下午要做的事。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空（Memo）",
      questions: [
        {
          type: "p5", id: "d15r1", q: "Employees are ------ to wear safety helmets in the factory.", qZh: "員工在工廠內必須戴安全帽。",
          options: ["require", "requiring", "required", "requirement"], answer: 2,
          explain: "be required to + 原形動詞 = 被要求做…。員工是「被要求」的一方，所以用 are + 過去分詞（被動）。requirement 是名詞，不能放在 are 後面接 to wear。"
        },
        {
          type: "p5", id: "d15r2", q: "Please read the ------ about the holiday schedule on the bulletin board.", qZh: "請閱讀公布欄上關於假期安排的公告。",
          options: ["notify", "notice", "notified", "noticing"], answer: 1,
          explain: "the ___ about：the 後面要放名詞，notice（公告）是名詞。notify 是動詞「通知」，notified 是過去分詞，都不能直接接在 the 後面當名詞。"
        },
        {
          type: "p6", id: "d15r3", title: "Memo",
          passage: "To: All Staff\nFrom: Linda Park, Office Manager\nDate: May 3\nSubject: New Visitor Procedure\n\nStarting May 10, all visitors to our office will be required to sign in at the front desk. This new [1] applies to clients, delivery workers, and job applicants. [2] Visitors without a badge will not be allowed to go past the lobby.\n\nEmployees who are expecting guests should inform the front desk in advance. Please e-mail the guest's name and arrival time at least one day [3] the visit.\n\nIf you have any questions, please contact me at extension 215. Thank you for helping us [4] with the new security rules.",
          passageZh: "收件人：全體員工\n寄件人：Linda Park，辦公室經理\n日期：5 月 3 日\n主旨：新的訪客程序\n\n從 5 月 10 日起，所有來訪本公司的訪客都必須在櫃檯登記。這個新程序適用於客戶、送貨人員和求職者。登記後，每位訪客會拿到一張訪客證。沒有訪客證的訪客將不能進入大廳以內的區域。\n\n有預約訪客的員工應事先通知櫃檯。請至少在來訪前一天，用電子郵件告知訪客姓名與抵達時間。\n\n如有任何問題，請撥分機 215 與我聯絡。感謝大家協助我們遵守新的安全規定。",
          questions: [
            {
              id: "d15r3q1", options: ["equipment", "receipt", "colleague", "procedure"], answer: 3,
              explain: "主旨就是 New Visitor Procedure，空格指的是前一句「訪客要登記」這個新做法，所以選 procedure（程序）。equipment 設備、receipt 收據、colleague 同事，放進去意思都不通。"
            },
            {
              id: "d15r3q2",
              options: ["After signing in, each visitor will receive a guest badge.", "The cafeteria will be closed for repairs next week.", "All job applicants were hired last month.", "Our company was founded twenty years ago."],
              answer: 0,
              explain: "句子插入題看下一句：Visitors without a badge…（沒有訪客證的訪客…）。下一句突然提到 badge，所以前面必須先說「登記後會拿到訪客證」。其他三句和訪客程序無關。"
            },
            {
              id: "d15r3q3", options: ["during", "before", "until", "among"], answer: 1,
              explain: "one day before the visit = 來訪前一天，和前面的 in advance（事先）意思一致。during 是「在…期間」、until 是「持續到」、among 是「在…之中」，都不合理。"
            },
            {
              id: "d15r3q4", options: ["compliance", "complied", "comply", "complying"], answer: 2,
              explain: "help + 人 + 原形動詞：helping us comply with = 幫助我們遵守。comply with 是固定搭配，今天的單字。compliance 是名詞，complying / complied 不能接在 help us 後面。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 16,
    title: "IT 與網路",
    minutes: 15,
    tips: {
      listening: "對話第一句常會自我介紹身分和部門（例如 this is Maria in accounting），「說話者在哪個部門／是誰」的題目通常在前兩句就有答案。",
      reading: "E-mail 先看 Subject（主旨）和第一段，就能回答「這封信的目的」；日期、時間、數字的細節題，再帶著題目回原文找。"
    },
    words: [
      { w: "software", pos: "n.", zh: "軟體", ex: "Please install the new software today.", exZh: "請在今天安裝新軟體。" },
      { w: "upgrade", pos: "v./n.", zh: "升級", ex: "We need to upgrade our computers.", exZh: "我們需要升級電腦。" },
      { w: "access", pos: "n./v.", zh: "使用權；存取", ex: "Only managers can access this file.", exZh: "只有經理可以存取這個檔案。" },
      { w: "password", pos: "n.", zh: "密碼", ex: "Change your password every three months.", exZh: "每三個月更換一次密碼。" },
      { w: "network", pos: "n.", zh: "網路；人脈", ex: "The office network is down again.", exZh: "辦公室的網路又斷了。" },
      { w: "download", pos: "v.", zh: "下載", ex: "You can download the form here.", exZh: "你可以在這裡下載表格。" },
      { w: "website", pos: "n.", zh: "網站", ex: "Our website has a new design.", exZh: "我們的網站換了新設計。" },
      { w: "online", pos: "adj./adv.", zh: "線上的；在網路上", ex: "Customers can pay their bills online.", exZh: "顧客可以在線上繳費。" },
      { w: "technical", pos: "adj.", zh: "技術的", ex: "Call IT support for technical problems.", exZh: "有技術問題請打給 IT 支援。" },
      { w: "database", pos: "n.", zh: "資料庫", ex: "Customer names are stored in the database.", exZh: "顧客姓名存在資料庫裡。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 3 對話",
      questions: [
        {
          type: "p2", id: "d16l1",
          prompt: "Why can't I log in to the database?",
          promptZh: "為什麼我登入不了資料庫？",
          options: ["Your password might have expired.", "Yes, it's a very large database.", "I usually log in at nine."],
          optionsZh: ["你的密碼可能過期了。", "是的，那是一個很大的資料庫。", "我通常九點登入。"],
          answer: 0,
          explain: "Why 問「原因」，(A) 說出可能的原因：密碼過期。(B) Why 問句不能用 Yes 回答，又重複 database；(C) 重複 log in，但回答的是時間，答非所問。"
        },
        {
          type: "p2", id: "d16l2",
          prompt: "Should I download the software now or wait until tonight?",
          promptZh: "我應該現在下載軟體，還是等到今晚？",
          options: ["Yes, I have it on my laptop.", "Tonight is better. The network is busy now.", "A new software company."],
          optionsZh: ["是的，我的筆電裡有。", "今晚比較好，網路現在很忙。", "一家新的軟體公司。"],
          answer: 1,
          explain: "A or B 選擇疑問句，要選其中一個，(B) 選了 tonight 並說明理由。選擇疑問句通常不用 Yes/No 回答，所以 (A) 錯；(C) 重複 software 這個字，是陷阱。"
        },
        {
          type: "p3", id: "d16l3",
          context: "一位員工打電話給 IT 部門的技術人員",
          lines: [
            { who: "W", text: "Hi, this is Maria in accounting. I can't access the shared folders on the network this morning.", zh: "嗨，我是會計部的 Maria。我今天早上沒辦法存取網路上的共用資料夾。" },
            { who: "M", text: "Sorry about that. We upgraded the network software last night, so some employees need to restart their computers.", zh: "很抱歉。我們昨晚升級了網路軟體，所以有些員工需要重新開機。" },
            { who: "W", text: "I already restarted mine twice, but it still doesn't work.", zh: "我已經重開機兩次了，但還是不行。" },
            { who: "M", text: "Then it might be a technical problem with your account. Can you tell me your employee number?", zh: "那可能是你帳號的技術問題。可以告訴我你的員工編號嗎？" },
            { who: "W", text: "Sure, it's four five two eight.", zh: "好的，是 4528。" },
            { who: "M", text: "Thanks. I'll check your account right now and call you back in about ten minutes.", zh: "謝謝。我現在馬上檢查你的帳號，大約十分鐘後回電給你。" }
          ],
          questions: [
            {
              id: "d16l3q1", q: "What department does the woman work in?", qZh: "女子在哪個部門工作？",
              options: ["Sales", "Accounting", "Human resources", "Technical support"],
              optionsZh: ["業務部", "會計部", "人資部", "技術支援部"],
              answer: 1,
              explain: "第一句 this is Maria in accounting（我是會計部的 Maria）。(D) Technical support 是男子的部門，不是女子的，小心看清楚題目問的是 woman 還是 man。"
            },
            {
              id: "d16l3q2", q: "What did the IT department do last night?", qZh: "IT 部門昨晚做了什麼？",
              options: ["Replaced some computers", "Changed all passwords", "Hired a new technician", "Upgraded some software"],
              optionsZh: ["更換了一些電腦", "更改了所有密碼", "僱用了一位新技術人員", "升級了一些軟體"],
              answer: 3,
              explain: "男子說 We upgraded the network software last night. 題目的 last night 就是聽力關鍵字。(A) 對話提到 computers，但說的是「重開機」，不是更換。"
            },
            {
              id: "d16l3q3", q: "What will the man do next?", qZh: "男子接下來會做什麼？",
              options: ["Check the woman's account", "Restart his computer", "Visit the accounting office", "Send a new password"],
              optionsZh: ["檢查女子的帳號", "重新啟動他的電腦", "去會計部", "寄送新密碼"],
              answer: 0,
              explain: "最後一句 I'll check your account right now。「接下來做什麼」題通常在最後一兩句。(B) 重開機是女子已經做過的事，不是男子接下來要做的。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 閱讀理解（E-mail）",
      questions: [
        {
          type: "p5", id: "d16r1", q: "Ms. Ortiz fixed the network problem ------ without calling the IT department.", qZh: "Ortiz 小姐沒打電話給 IT 部門，自己解決了網路問題。",
          options: ["she", "her", "hers", "herself"], answer: 3,
          explain: "句子已經有主詞 Ms. Ortiz、動詞 fixed、受詞 the network problem，空格是補充「她自己（親自）」，要用反身代名詞 herself。she 是主格、her 是受格/所有格、hers 是「她的東西」。"
        },
        {
          type: "p5", id: "d16r2", q: "The company ------ its website last month, so it looks much more modern now.", qZh: "公司上個月更新了網站，所以現在看起來現代多了。",
          options: ["update", "updates", "updated", "will update"], answer: 2,
          explain: "時間線索 last month（上個月）→ 過去式 updated。will update 是未來式，和 last month 矛盾；updates 是現在式。"
        },
        {
          type: "p7", id: "d16r3", title: "E-mail",
          passages: [
            {
              label: "E-mail",
              text: "From: IT Support Team\nTo: All Employees\nDate: October 14\nSubject: System Upgrade This Saturday\n\nDear all,\n\nThis Saturday, October 18, from 8:00 A.M. to 2:00 P.M., we will upgrade the software on our main database. During this time, you will not be able to access the database or the online order system on our website. E-mail will not be affected.\n\nIf you plan to work on Saturday, please download any files you need before Friday evening. After the upgrade, you will be asked to create a new password when you log in for the first time.\n\nIf you have any technical problems, please call extension 300.\n\nBen Hughes, IT Support"
            }
          ],
          passageZh: "寄件人：IT 支援小組\n收件人：全體員工\n日期：10 月 14 日\n主旨：本週六系統升級\n\n各位好：\n\n本週六 10 月 18 日上午 8 點到下午 2 點，我們將升級主資料庫的軟體。這段期間，各位將無法存取資料庫，也無法使用網站上的線上訂購系統。電子郵件不受影響。\n\n如果你週六要上班，請在週五傍晚前下載你需要的檔案。升級完成後，你第一次登入時會被要求設定新密碼。\n\n如有任何技術問題，請撥分機 300。\n\nIT 支援部 Ben Hughes",
          questions: [
            {
              id: "d16r3q1", q: "What is the purpose of the e-mail?", qZh: "這封電子郵件的目的是什麼？",
              options: ["To announce a system upgrade", "To introduce a new employee", "To ask staff to work on Saturday", "To explain a new e-mail address"], answer: 0,
              explain: "主旨 System Upgrade This Saturday 和第一句 we will upgrade the software 就告訴你目的：通知系統升級。(C) 信中說「如果你週六要上班」，並沒有要求大家週六上班。"
            },
            {
              id: "d16r3q2", q: "What will employees be able to use on Saturday morning?", qZh: "員工週六早上可以使用什麼？",
              options: ["The database", "The online order system", "E-mail", "Their new passwords"], answer: 2,
              explain: "第一段最後一句 E-mail will not be affected.（電子郵件不受影響）→ 還能用。(A)(B) 原文說升級期間 not be able to access，是不能用的；(D) 新密碼要等升級「之後」才會設定。"
            },
            {
              id: "d16r3q3", q: "What will employees have to do when they first log in after the upgrade?", qZh: "升級後第一次登入時，員工必須做什麼？",
              options: ["Call extension 300", "Create a new password", "Download a file", "Restart their computers"], answer: 1,
              explain: "第二段：After the upgrade, you will be asked to create a new password when you log in for the first time. (A) 分機 300 是「有技術問題時」才打；(C) 下載檔案是升級「之前」要做的事。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 17,
    title: "辦公室搬遷",
    minutes: 15,
    tips: {
      listening: "圖表題（Look at the graphic…）要邊聽邊對照表格。對話通常不會直接說答案，而是給條件（例如「至少 150 平方公尺」「比較大的那間超出預算」），要用表格把答案推出來。",
      reading: "介系詞題先找空格後面的線索：between A and B（兩者之間）、by + 日期（最晚在…之前）、until + 時間（持續到）。"
    },
    words: [
      { w: "relocate", pos: "v.", zh: "搬遷；調職", ex: "Our office will relocate to Taichung.", exZh: "我們的辦公室將搬到台中。" },
      { w: "lease", pos: "n./v.", zh: "租約；租用", ex: "We signed a two-year lease.", exZh: "我們簽了兩年的租約。" },
      { w: "tenant", pos: "n.", zh: "房客；承租人", ex: "The tenants pay rent every month.", exZh: "房客每個月付房租。" },
      { w: "rent", pos: "n./v.", zh: "租金；租用", ex: "The rent is due on the first.", exZh: "房租在每月一號到期。" },
      { w: "property", pos: "n.", zh: "房地產；財產", ex: "The company owns several properties downtown.", exZh: "公司在市中心擁有幾處房產。" },
      { w: "landlord", pos: "n.", zh: "房東", ex: "Call the landlord about the broken heater.", exZh: "打給房東說暖氣壞了。" },
      { w: "spacious", pos: "adj.", zh: "寬敞的", ex: "The new meeting room is very spacious.", exZh: "新會議室非常寬敞。" },
      { w: "utility", pos: "n.", zh: "水電瓦斯等公用事業（常用複數）", ex: "Utilities are not included in the rent.", exZh: "水電費不包含在房租內。" },
      { w: "located", pos: "adj.", zh: "位於…的", ex: "The office is located near the station.", exZh: "辦公室位於車站附近。" },
      { w: "neighborhood", pos: "n.", zh: "鄰近地區；社區", ex: "There are many cafés in this neighborhood.", exZh: "這一區有很多咖啡店。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 3 對話（圖表題）",
      questions: [
        {
          type: "p2", id: "d17l1",
          prompt: "Where is the new office located?",
          promptZh: "新辦公室在哪裡？",
          options: ["Last month, I think.", "Near the central train station.", "Yes, it's very spacious."],
          optionsZh: ["我想是上個月。", "在中央火車站附近。", "是的，它非常寬敞。"],
          answer: 1,
          explain: "Where 問「地點」，(B) 火車站附近是地點。(A) 回答的是時間（When）；(C) Wh- 問句不能用 Yes 回答，而且 spacious 說的是空間大小，不是位置。"
        },
        {
          type: "p2", id: "d17l2",
          prompt: "Isn't the rent here too high?",
          promptZh: "這裡的租金不會太高嗎？",
          options: ["It's on the third floor.", "We rented a car yesterday.", "Yes, but the location is excellent."],
          optionsZh: ["在三樓。", "我們昨天租了一輛車。", "是很高，但地點非常好。"],
          answer: 2,
          explain: "否定問句 Isn't…? 照一般問句回答即可：同意租金高就說 Yes。(C) 承認很貴，再補充優點。(A) high 讓人聯想到樓層，是聯想陷阱；(B) rented 和 rent 字形相似，但說的是租車。"
        },
        {
          type: "p3", id: "d17l3",
          context: "兩位同事討論公司要搬到哪一間辦公室",
          graphic: "Riverside Business Center — Units for Lease\nUnit | Size | Monthly Rent\n101 | 80 m² | $2,000\n205 | 120 m² | $2,800\n310 | 150 m² | $3,500\n412 | 200 m² | $4,200",
          lines: [
            { who: "M", text: "Ms. Chen, the landlord at Riverside Business Center just sent me the list of available units.", zh: "陳小姐，Riverside 商業中心的房東剛把可租的單位清單寄給我了。" },
            { who: "W", text: "Great. Our team is growing quickly, so we need at least one hundred and fifty square meters.", zh: "太好了。我們團隊成長得很快，所以至少需要 150 平方公尺。" },
            { who: "M", text: "Two units are big enough, but the larger one is over our budget.", zh: "有兩間夠大，但比較大的那間超出我們的預算。" },
            { who: "W", text: "Then let's choose the other one. Does the rent include utilities?", zh: "那就選另一間吧。租金有包含水電嗎？" },
            { who: "M", text: "No, electricity and water are extra. But the property is located right next to a subway station.", zh: "沒有，水電另計。不過那個物件就在地鐵站旁邊。" },
            { who: "W", text: "That's convenient for our staff. Please call the landlord and arrange a visit for Thursday.", zh: "那對員工很方便。請打給房東，安排星期四去看房。" }
          ],
          questions: [
            {
              id: "d17l3q1", q: "Why does the company want to move?", qZh: "公司為什麼想搬家？",
              options: ["Its lease is ending soon.", "Its current rent is too high.", "It wants a quieter neighborhood.", "Its team is getting larger."],
              optionsZh: ["租約快到期了。", "目前的租金太高。", "想要更安靜的地區。", "團隊越來越大。"],
              answer: 3,
              explain: "女子說 Our team is growing quickly，所以需要更大的空間。選項把 growing 換成 getting larger，換句話說是 Part 3 常見手法。其他選項對話中都沒提到。"
            },
            {
              id: "d17l3q2", q: "Look at the graphic. Which unit will the speakers most likely choose?", qZh: "請看圖表。說話者最可能選哪一間？",
              options: ["Unit 101", "Unit 205", "Unit 310", "Unit 412"],
              optionsZh: ["101 室", "205 室", "310 室", "412 室"],
              answer: 2,
              explain: "條件一：至少 150 平方公尺 → 只剩 310 和 412。條件二：比較大的那間（412）超出預算 → 選另一間 310。對話完全沒說出 310，一定要對照圖表才答得出來。"
            },
            {
              id: "d17l3q3", q: "What does the woman ask the man to do?", qZh: "女子請男子做什麼？",
              options: ["Pay the first month's rent", "Arrange a visit to the property", "Compare utility costs", "Sign a lease"],
              optionsZh: ["支付第一個月的租金", "安排去看房", "比較水電費", "簽租約"],
              answer: 1,
              explain: "最後一句 Please call the landlord and arrange a visit for Thursday. 聽到 Please… 就是「請對方做什麼」的答案。現在只是要去看房，還沒到簽約或付租金的階段。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空（Letter）",
      questions: [
        {
          type: "p5", id: "d17r1", q: "The new office is located ------ a bank and a post office.", qZh: "新辦公室位於一家銀行和一間郵局之間。",
          options: ["between", "among", "across", "through"], answer: 0,
          explain: "看到 A and B（兩樣東西）→ between A and B（在兩者之間）。among 用在三者以上之間；across 是「橫越；在對面」；through 是「穿過」。"
        },
        {
          type: "p5", id: "d17r2", q: "Tenants must pay the rent ------ the fifth day of each month.", qZh: "房客必須在每個月五號之前繳房租。",
          options: ["until", "during", "since", "by"], answer: 3,
          explain: "by + 時間點 = 最晚在…之前（期限）。陷阱 until 是「一直持續到」，用在 wait、stay 這類持續的動作；付錢是一次完成的動作，所以用 by。"
        },
        {
          type: "p6", id: "d17r3", title: "Letter",
          passage: "Dear Mr. Novak,\n\nThank you for renting an office at Greenfield Tower for the past three years. I am writing to remind you that your [1] will end on March 31.\n\nIf you would like to stay, please sign the enclosed renewal form and [2] it to our office by February 28. Please note that there will be a small change to the monthly rent. [3] This increase will help us cover the rising cost of building maintenance.\n\nWe hope you will continue to enjoy our [4] offices and convenient location.\n\nSincerely,\nHelen Morgan\nGreenfield Property Management",
          passageZh: "Novak 先生您好：\n\n感謝您過去三年租用 Greenfield 大樓的辦公室。這封信是要提醒您，您的租約將於 3 月 31 日到期。\n\n如果您想續租，請在隨信附上的續約表上簽名，並在 2 月 28 日前寄回我們辦公室。請注意，月租金會有小幅調整。從 4 月 1 日起，租金將從 1,800 美元調漲為 1,900 美元。這次調漲將幫助我們負擔不斷上升的大樓維護費用。\n\n希望您繼續享受我們寬敞的辦公室和便利的地點。\n\n敬上\nHelen Morgan\nGreenfield 物業管理公司",
          questions: [
            {
              id: "d17r3q1", options: ["lease", "tenant", "receipt", "utility"], answer: 0,
              explain: "「您的___將在 3 月 31 日結束」，後面又提到 renewal form（續約表），所以是 lease（租約）到期。tenant 是房客本人，不會「結束」；receipt 收據、utility 水電都不合。"
            },
            {
              id: "d17r3q2", options: ["returning", "return", "returned", "returns"], answer: 1,
              explain: "please sign… and ___ it：and 連接兩個祈使句動詞，sign 是原形，空格也要用原形 return（寄回）。看到 and 就檢查前後形式要一致。"
            },
            {
              id: "d17r3q3",
              options: ["Thank you for sending us your résumé.", "The parking lot will be closed on weekends.", "Our new tenants moved in last week.", "Starting April 1, it will rise from $1,800 to $1,900."],
              answer: 3,
              explain: "前一句說租金會調整，下一句說 This increase（這次調漲）。中間必須有一句說明「漲多少」，所以選 (D)。其他選項都沒有提到「調漲」，接不上 This increase。"
            },
            {
              id: "d17r3q4", options: ["space", "spaciously", "spacious", "spaces"], answer: 2,
              explain: "our ___ offices：名詞 offices 前面要用形容詞修飾，spacious（寬敞的）是形容詞。字尾 -ous 常是形容詞；spaciously 是副詞，space / spaces 是名詞。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 18,
    title: "健康與保險",
    minutes: 15,
    tips: {
      listening: "Part 4 語音留言的順序很固定：我是誰 → 為什麼打來 → 細節 → 請你做什麼。最後一題「聽者該做什麼」通常在最後一兩句（Please call us back…）。",
      reading: "同義字題不要只看字典意思：先回原文看那個字的前後文，再把選項代進去，選意思最通順的一個。"
    },
    words: [
      { w: "clinic", pos: "n.", zh: "診所", ex: "The clinic opens at nine.", exZh: "診所九點開門。" },
      { w: "insurance", pos: "n.", zh: "保險", ex: "Our company provides health insurance.", exZh: "我們公司提供健康保險。" },
      { w: "coverage", pos: "n.", zh: "保險範圍；（新聞）報導", ex: "This plan offers full dental coverage.", exZh: "這個方案提供完整的牙科保障。" },
      { w: "prescription", pos: "n.", zh: "處方；處方藥", ex: "The doctor gave me a prescription.", exZh: "醫生開了處方給我。" },
      { w: "pharmacy", pos: "n.", zh: "藥局", ex: "The pharmacy is next to the clinic.", exZh: "藥局在診所隔壁。" },
      { w: "patient", pos: "n./adj.", zh: "病人；有耐心的", ex: "The doctor sees thirty patients a day.", exZh: "醫生一天看三十位病人。" },
      { w: "physician", pos: "n.", zh: "醫師（多指內科）", ex: "Please consult your physician first.", exZh: "請先諮詢你的醫師。" },
      { w: "checkup", pos: "n.", zh: "健康檢查", ex: "Employees get a free annual checkup.", exZh: "員工每年有一次免費健檢。" },
      { w: "claim", pos: "n./v.", zh: "（保險）理賠申請；聲稱", ex: "You can submit an insurance claim online.", exZh: "你可以在線上提出保險理賠申請。" },
      { w: "enroll", pos: "v.", zh: "註冊；加入（enroll in）", ex: "Enroll in the health plan by Friday.", exZh: "請在週五前加入健康保險方案。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 4 獨白（語音留言）",
      questions: [
        {
          type: "p2", id: "d18l1",
          prompt: "Where can I pick up my prescription?",
          promptZh: "我可以在哪裡領處方藥？",
          options: ["At the pharmacy on the first floor.", "I'll pick you up at six.", "Yes, the doctor wrote one."],
          optionsZh: ["在一樓的藥局。", "我六點去接你。", "是的，醫生開了一張。"],
          answer: 0,
          explain: "Where 問地點，(A) 一樓藥局是地點。(B) 重複 pick up，但 pick you up 是「接人」，意思完全不同；(C) Wh- 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d18l2",
          prompt: "How often should I get a checkup?",
          promptZh: "我應該多久做一次健康檢查？",
          options: ["At the clinic downtown.", "Please check the box.", "Once a year is enough."],
          optionsZh: ["在市中心的診所。", "請勾選這個方框。", "一年一次就夠了。"],
          answer: 2,
          explain: "How often 問「頻率」，(C) once a year（一年一次）是頻率。(A) 回答地點；(B) check 和 checkup 發音相似，是發音陷阱。"
        },
        {
          type: "p4", id: "d18l3",
          context: "診所打給病人的電話語音留言",
          lines: [
            { who: "W", text: "Hello, this message is for Mr. David Ross. This is Amy calling from Lakeview Medical Clinic.", zh: "您好，這是給 David Ross 先生的留言。我是 Lakeview 診所的 Amy。" },
            { who: "W", text: "I'm calling about your annual checkup with Dr. Patel, which is scheduled for tomorrow at ten A.M.", zh: "我打來是關於您明天上午十點和 Patel 醫師約好的年度健檢。" },
            { who: "W", text: "Unfortunately, Dr. Patel has to attend an urgent meeting at the hospital tomorrow morning.", zh: "很抱歉，Patel 醫師明天早上必須去醫院參加一場緊急會議。" },
            { who: "W", text: "We can move your appointment to two P.M. tomorrow, or you can see another physician at the original time.", zh: "我們可以把您的預約改到明天下午兩點，或者您也可以在原本的時間看另一位醫師。" },
            { who: "W", text: "Also, please bring your insurance card with you, because your insurance information needs to be updated.", zh: "另外，請帶著您的保險卡，因為您的保險資料需要更新。" },
            { who: "W", text: "Please call us back at five five five, zero one eight two, to let us know which option you prefer.", zh: "請回電 555-0182，告訴我們您想選哪一個方案。" }
          ],
          questions: [
            {
              id: "d18l3q1", q: "Why is the speaker calling?", qZh: "說話者為什麼打這通電話？",
              options: ["To confirm a payment", "To change an appointment", "To give test results", "To introduce a new physician"],
              optionsZh: ["確認一筆付款", "更改一個預約", "告知檢查結果", "介紹一位新醫師"],
              answer: 1,
              explain: "醫師明天早上不在，所以要 move your appointment（更改預約）。(D) 留言提到 another physician，但只是讓病人選擇，不是打來介紹新醫師。"
            },
            {
              id: "d18l3q2", q: "What does the speaker ask Mr. Ross to bring?", qZh: "說話者請 Ross 先生帶什麼？",
              options: ["His insurance card", "A prescription", "A payment receipt", "His medical records"],
              optionsZh: ["他的保險卡", "一張處方", "付款收據", "他的病歷"],
              answer: 0,
              explain: "please bring your insurance card with you。題目的 bring 就是要聽的關鍵字，聽到 bring 後面接的東西就是答案。"
            },
            {
              id: "d18l3q3", q: "What should Mr. Ross do next?", qZh: "Ross 先生接下來應該做什麼？",
              options: ["Visit the hospital", "Update his information online", "Attend a meeting", "Call the clinic back"],
              optionsZh: ["去醫院", "在線上更新資料", "參加會議", "回電給診所"],
              answer: 3,
              explain: "最後一句 Please call us back… 是語音留言最典型的結尾。(A)(C) 醫院、開會都是醫師的事；(B) 資料要更新，但留言是說帶保險卡來，沒說要上網更新。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 閱讀理解（Web page）",
      questions: [
        {
          type: "p5", id: "d18r1", q: "------ the clinic is small, it has very modern equipment.", qZh: "雖然這間診所很小，但設備非常新。",
          options: ["Despite", "Because", "Although", "So"], answer: 2,
          explain: "空格後面是完整句子（主詞 the clinic + 動詞 is），要用連接詞。「小」和「設備很新」是相反的意思 → Although（雖然）。Despite 是介系詞，後面只能接名詞；Because 因果關係不對。"
        },
        {
          type: "p5", id: "d18r2", q: "The pharmacy closed early ------ the power outage.", qZh: "藥局因為停電而提早關門。",
          options: ["because", "because of", "although", "so"], answer: 1,
          explain: "空格後面 the power outage（停電）是名詞片語，沒有動詞，所以要用介系詞 because of。because、although、so 是連接詞，後面要接完整句子。"
        },
        {
          type: "p7", id: "d18r3", title: "Web page",
          passages: [
            {
              label: "Web page",
              text: "Open Enrollment for 2027 Health Insurance\n\nEmployees can enroll in a health insurance plan or change their current plan from November 1 to November 30. After this period, changes can be made only for special reasons, such as getting married.\n\nThis year, we offer two plans. The Basic Plan pays for doctor visits and prescriptions. The Plus Plan offers wider coverage. It includes everything in the Basic Plan, plus dental care and eye exams, for an extra $20 per month.\n\nTo enroll, log in to the HR page and complete the online form. To make a claim for medical costs, keep all of your receipts and upload them within 60 days."
            }
          ],
          passageZh: "2027 年健康保險開放登記\n\n員工可以在 11 月 1 日到 11 月 30 日之間加入健康保險方案，或更改目前的方案。過了這段期間，只有在特殊情況（例如結婚）下才能更改。\n\n今年我們提供兩種方案。基本方案給付門診和處方藥費用。加值方案的保障範圍更廣：包含基本方案的所有項目，再加上牙科和眼睛檢查，每月多付 20 美元。\n\n要登記，請登入人資網頁並填寫線上表單。要申請醫療費用理賠，請保留所有收據，並在 60 天內上傳。",
          questions: [
            {
              id: "d18r3q1", q: "What is the main purpose of the web page?", qZh: "這個網頁的主要目的是什麼？",
              options: ["To introduce a new clinic", "To announce a new physician", "To explain a company's sick-leave policy", "To explain how to sign up for health insurance"], answer: 3,
              explain: "標題 Open Enrollment for 2027 Health Insurance，內容說明登記期間、方案和登記方法。enroll = sign up（報名、加入）。(C) sick leave 是病假，全文沒提到。"
            },
            {
              id: "d18r3q2", q: "What is included only in the Plus Plan?", qZh: "什麼是只有加值方案才有的？",
              options: ["Eye exams", "Doctor visits", "Prescriptions", "Free parking"], answer: 0,
              explain: "第二段：Plus Plan 包含基本方案全部項目，plus dental care and eye exams。(B)(C) 門診和處方藥是兩個方案都有的；(D) 全文沒提到。注意題目的 only（只有）。"
            },
            {
              id: "d18r3q3", q: "The word \"coverage\" in paragraph 2 is closest in meaning to", qZh: "第二段的 coverage 一字，意思最接近",
              options: ["news report", "price", "protection", "cover page"], answer: 2,
              explain: "wider coverage 後面接著說包含哪些項目，指的是「保險保障的範圍」→ protection（保障）。coverage 也可以指新聞報導，所以 (A) 是陷阱，但這裡是保險的情境；(D) cover page 只是字形相似。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 19,
    title: "研討會與訓練",
    minutes: 15,
    tips: {
      listening: "研討會開場說明常有：說話者身分（I'll be your instructor）、今天流程、休息和用餐時間，最後請大家做一件事。聽到 Now, let's… 或 Please… 就是「接下來做什麼」的答案。",
      reading: "時態題找時間線索：since / for + 一段時間 → 現在完成式 have / has + p.p.；last week → 過去式；next month → 未來式。"
    },
    words: [
      { w: "workshop", pos: "n.", zh: "工作坊；研習會", ex: "I joined a writing workshop last week.", exZh: "我上週參加了一個寫作工作坊。" },
      { w: "seminar", pos: "n.", zh: "研討會；講座", ex: "The sales seminar starts at ten.", exZh: "業務研討會十點開始。" },
      { w: "register", pos: "v./n.", zh: "報名；登記；收銀機", ex: "Please register before May 1.", exZh: "請在 5 月 1 日前報名。" },
      { w: "participant", pos: "n.", zh: "參加者", ex: "Each participant will get a name tag.", exZh: "每位參加者都會拿到名牌。" },
      { w: "instructor", pos: "n.", zh: "講師；教練", ex: "The instructor explained the steps clearly.", exZh: "講師把步驟解釋得很清楚。" },
      { w: "certificate", pos: "n.", zh: "證書", ex: "You will receive a certificate after the course.", exZh: "課程結束後你會拿到證書。" },
      { w: "lecture", pos: "n./v.", zh: "演講；講課", ex: "The lecture lasted two hours.", exZh: "演講持續了兩個小時。" },
      { w: "keynote", pos: "n./adj.", zh: "主題演講；主旨的", ex: "The CEO gave the keynote speech.", exZh: "執行長發表了主題演講。" },
      { w: "handout", pos: "n.", zh: "講義；發放的資料", ex: "Please take a handout at the door.", exZh: "請在門口拿一份講義。" },
      { w: "attend", pos: "v.", zh: "參加；出席", ex: "Over two hundred people attended the event.", exZh: "超過兩百人參加了這場活動。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 4 獨白（開場說明）",
      questions: [
        {
          type: "p2", id: "d19l1",
          prompt: "Who's giving the keynote speech this year?",
          promptZh: "今年是誰要發表主題演講？",
          options: ["In the main hall.", "A professor from Seoul.", "Yes, it was a great speech."],
          optionsZh: ["在主廳。", "一位來自首爾的教授。", "是的，那是一場很棒的演講。"],
          answer: 1,
          explain: "Who 問「人」，(B) 一位教授是人。(A) 回答地點；(C) Wh- 問句不能用 Yes 回答，而且重複 speech，時態也不對（was 是過去）。"
        },
        {
          type: "p2", id: "d19l2",
          prompt: "Did you register for the marketing workshop?",
          promptZh: "你報名行銷工作坊了嗎？",
          options: ["The cash register is broken.", "It's on the fifth floor.", "No, it was already full."],
          optionsZh: ["收銀機壞了。", "在五樓。", "沒有，已經額滿了。"],
          answer: 2,
          explain: "Did you…? 是 Yes/No 問句，(C) 回答 No 並說明原因（額滿）。(A) register 也有「收銀機」的意思，是同字不同義的陷阱；(B) 回答地點，答非所問。"
        },
        {
          type: "p4", id: "d19l3",
          context: "研討會開始時，講師對參加者的開場說明",
          lines: [
            { who: "M", text: "Good morning, everyone, and welcome to the Digital Marketing Seminar.", zh: "大家早安，歡迎參加數位行銷研討會。" },
            { who: "M", text: "My name is Carlos Ruiz, and I'll be your instructor for today's workshop.", zh: "我是 Carlos Ruiz，今天的工作坊由我擔任講師。" },
            { who: "M", text: "Before we start, please make sure you picked up a handout at the registration desk. It includes today's schedule and the Wi-Fi password.", zh: "開始之前，請確認您已在報到處拿了一份講義。上面有今天的流程和 Wi-Fi 密碼。" },
            { who: "M", text: "We'll have a short break at ten thirty, and lunch will be served in Room B at noon.", zh: "我們十點半會短暫休息，中午會在 B 室供應午餐。" },
            { who: "M", text: "All participants who attend the full day will receive a certificate at the end of the afternoon session.", zh: "全天出席的參加者，會在下午課程結束時拿到證書。" },
            { who: "M", text: "Now, let's begin with a quick activity. Please introduce yourself to the person sitting next to you.", zh: "現在，我們先從一個簡短的活動開始。請向坐在你旁邊的人自我介紹。" }
          ],
          questions: [
            {
              id: "d19l3q1", q: "Who most likely is the speaker?", qZh: "說話者最可能是誰？",
              options: ["A hotel manager", "A caterer", "An instructor", "A technician"],
              optionsZh: ["飯店經理", "外燴業者", "講師", "技術人員"],
              answer: 2,
              explain: "第二句 I'll be your instructor for today's workshop. 身分題通常在開頭就說出來。(B) 雖然提到午餐，(D) 提到 Wi-Fi，但都只是說明內容，不是說話者的身分。"
            },
            {
              id: "d19l3q2", q: "According to the speaker, what is included in the handout?", qZh: "根據說話者，講義裡包含什麼？",
              options: ["The day's schedule", "A lunch menu", "A list of participants", "A certificate"],
              optionsZh: ["當天的流程", "午餐菜單", "參加者名單", "證書"],
              answer: 0,
              explain: "It includes today's schedule and the Wi-Fi password. 選項把 today's schedule 換成 the day's schedule。(D) 證書是下午結束時才發，不在講義裡。"
            },
            {
              id: "d19l3q3", q: "What will the listeners most likely do next?", qZh: "聽眾接下來最可能做什麼？",
              options: ["Have lunch", "Take a short break", "Pick up their name tags", "Introduce themselves"],
              optionsZh: ["吃午餐", "短暫休息", "領取名牌", "自我介紹"],
              answer: 3,
              explain: "最後 Now, let's begin… Please introduce yourself… 是現在馬上要做的事。(A)(B) 午餐和休息是之後的流程，不是「接下來」。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空（E-mail）",
      questions: [
        {
          type: "p5", id: "d19r1", q: "More than two hundred participants ------ for the seminar since last Monday.", qZh: "從上週一到現在，已經有超過兩百位參加者報名研討會。",
          options: ["registered", "have registered", "will register", "register"], answer: 1,
          explain: "since + 過去時間點（從…到現在）→ 現在完成式 have / has + p.p.。主詞 participants 是複數，所以用 have registered。單純過去式 registered 不能搭配 since。"
        },
        {
          type: "p5", id: "d19r2", q: "The lecture was ------ interesting, so many people asked questions afterward.", qZh: "這場演講出乎意料地有趣，所以之後很多人提問。",
          options: ["surprise", "surprising", "surprised", "surprisingly"], answer: 3,
          explain: "空格修飾形容詞 interesting，修飾形容詞要用副詞 → surprisingly（出乎意料地）。surprising 是形容詞，兩個形容詞不能這樣直接連在一起。"
        },
        {
          type: "p6", id: "d19r3", title: "E-mail",
          passage: "To: Workshop Participants\nFrom: Rachel Kim\nDate: May 28\nSubject: Leadership Workshop on June 12\n\nDear Participants,\n\nThank you for [1] for our Leadership Workshop on June 12. The workshop will begin at 9:00 A.M. in Room 402 of the Harbor Conference Center. Please arrive fifteen minutes early to pick up your name tag and handout.\n\nLunch will be provided for all participants. [2] Please let us know by June 5 if you have any food allergies.\n\nOur instructor, Ms. Grace Liu, [3] leadership training to companies for over fifteen years. At the end of the day, each participant will receive a certificate of [4].\n\nWe look forward to seeing you there.\n\nRachel Kim\nEvent Coordinator",
          passageZh: "收件人：工作坊參加者\n寄件人：Rachel Kim\n日期：5 月 28 日\n主旨：6 月 12 日領導力工作坊\n\n各位參加者好：\n\n感謝您報名我們 6 月 12 日的領導力工作坊。工作坊將於上午 9 點在 Harbor 會議中心 402 室開始。請提早十五分鐘到場，領取名牌和講義。\n\n我們將為所有參加者提供午餐。如有需要，也可以提供素食餐點。如果您有任何食物過敏，請在 6 月 5 日前告訴我們。\n\n我們的講師 Grace Liu 女士為企業提供領導力訓練已經超過十五年。課程結束時，每位參加者都會拿到結業證書。\n\n期待在現場見到您。\n\nRachel Kim\n活動統籌",
          questions: [
            {
              id: "d19r3q1", options: ["register", "registration", "registering", "registered"], answer: 2,
              explain: "Thank you for + V-ing：介系詞 for 後面的動詞要改成動名詞 registering。registration 雖然是名詞，但前面要有 your（Thank you for your registration）才通順。"
            },
            {
              id: "d19r3q2",
              options: ["The workshop was canceled because of low attendance.", "Vegetarian meals are also available upon request.", "Parking is free on weekends.", "Our instructor has written three books on leadership."],
              answer: 1,
              explain: "前一句講午餐，後一句講食物過敏，中間放「也可以提供素食餐點」最順。(A) 說工作坊取消，和整封信矛盾；(C)(D) 和用餐的話題無關。"
            },
            {
              id: "d19r3q3", options: ["has provided", "provide", "will provide", "providing"], answer: 0,
              explain: "for over fifteen years（已經超過十五年）→ 從過去持續到現在，用現在完成式。主詞 Ms. Grace Liu 是單數，所以用 has provided。provide 主詞單數不能用原形，providing 少了動詞。"
            },
            {
              id: "d19r3q4", options: ["complete", "completed", "completely", "completion"], answer: 3,
              explain: "a certificate of ___：介系詞 of 後面要接名詞 → completion（完成），certificate of completion = 結業證書。字尾 -tion 是名詞的記號。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 20,
    title: "客訴與顧客服務",
    minutes: 15,
    tips: {
      listening: "圖表題：說話者常說「下一班」「另一個」，而不直接說出時間或價格。先看圖表有哪些欄位，聽到被取消或改變的那一項，再從圖表找出對應的那一列。",
      reading: "NOT 題要把四個選項一個一個回原文核對：原文有出現的就刪掉，剩下沒提到或和原文相反的就是答案。"
    },
    words: [
      { w: "complaint", pos: "n.", zh: "抱怨；客訴", ex: "We received a complaint about the noise.", exZh: "我們收到一則關於噪音的客訴。" },
      { w: "apologize", pos: "v.", zh: "道歉（apologize for）", ex: "We apologize for the delay.", exZh: "我們為延誤致歉。" },
      { w: "inconvenience", pos: "n.", zh: "不便", ex: "Sorry for any inconvenience this may cause.", exZh: "如造成任何不便，敬請見諒。" },
      { w: "resolve", pos: "v.", zh: "解決", ex: "The problem was resolved quickly.", exZh: "問題很快就解決了。" },
      { w: "replacement", pos: "n.", zh: "替換品；接替者", ex: "We will send you a replacement.", exZh: "我們會寄一個替換品給您。" },
      { w: "defective", pos: "adj.", zh: "有瑕疵的；故障的", ex: "Please return any defective items.", exZh: "有瑕疵的商品請退回。" },
      { w: "compensate", pos: "v.", zh: "補償（compensate for）", ex: "The airline will compensate passengers.", exZh: "航空公司會補償乘客。" },
      { w: "satisfaction", pos: "n.", zh: "滿意", ex: "Customer satisfaction is our top goal.", exZh: "顧客滿意是我們的首要目標。" },
      { w: "representative", pos: "n.", zh: "代表；專員", ex: "A sales representative will call you.", exZh: "一位業務專員會打給您。" },
      { w: "assistance", pos: "n.", zh: "協助；幫助", ex: "Please ask our staff for assistance.", exZh: "請向我們的員工尋求協助。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 4 獨白（廣播＋時刻表）",
      questions: [
        {
          type: "p2", id: "d20l1",
          prompt: "I'd like to make a complaint about my order.",
          promptZh: "我想針對我的訂單提出客訴。",
          options: ["I ordered it last week.", "Thank you for the compliment.", "Of course. What seems to be the problem?"],
          optionsZh: ["我上週訂的。", "謝謝你的稱讚。", "好的，請問有什麼問題呢？"],
          answer: 2,
          explain: "這是陳述句，客服人員最自然的回應是 (C) 詢問發生什麼問題。(A) 重複 order，但應該是客人說的話；(B) compliment（稱讚）和 complaint（抱怨）發音相似，意思卻相反。"
        },
        {
          type: "p2", id: "d20l2",
          prompt: "How can I reach a customer service representative?",
          promptZh: "我要怎麼聯絡客服專員？",
          options: ["Call the number on the back of your card.", "He's a sales representative.", "It's out of reach."],
          optionsZh: ["打你卡片背面的電話號碼。", "他是一位業務代表。", "那拿不到。"],
          answer: 0,
          explain: "How 問「方法」，(A) 說明聯絡方式。reach 在這裡是「聯絡上」。(B) 重複 representative；(C) 重複 reach，但 out of reach 是「拿不到、碰不到」，都是重複字陷阱。"
        },
        {
          type: "p4", id: "d20l3",
          context: "火車站月台的廣播",
          graphic: "Departures — Platform 3\nTrain | Destination | Time\nExpress 12 | Greenville | 10:15\nLocal 34 | Riverside | 10:30\nExpress 18 | Greenville | 10:45\nLocal 40 | Oakdale | 11:00",
          lines: [
            { who: "M", text: "Attention, passengers on Platform 3.", zh: "第三月台的旅客請注意。" },
            { who: "M", text: "We apologize for the inconvenience, but the ten fifteen express train to Greenville has been canceled because of a technical problem.", zh: "很抱歉造成不便，十點十五分開往 Greenville 的快車因技術問題已取消。" },
            { who: "M", text: "Passengers traveling to Greenville may take the next express train, which leaves from this platform.", zh: "前往 Greenville 的旅客可以搭乘從本月台出發的下一班快車。" },
            { who: "M", text: "Your tickets for the canceled train will be accepted on that train at no extra charge.", zh: "已取消班次的車票可直接搭乘該班車，不需額外付費。" },
            { who: "M", text: "To compensate for the delay, each passenger will also receive a free drink coupon at the café on Platform 1.", zh: "為了補償延誤，每位旅客還可以在第一月台的咖啡廳領取一張免費飲料券。" },
            { who: "M", text: "If you need further assistance, please speak to a representative at the customer service counter.", zh: "如需進一步協助，請洽客服櫃檯的服務人員。" }
          ],
          questions: [
            {
              id: "d20l3q1", q: "Why was a train canceled?", qZh: "為什麼有一班火車被取消？",
              options: ["Because of a technical problem", "Because of bad weather", "Because of construction work", "Because of a staff shortage"],
              optionsZh: ["因為技術問題", "因為天氣不好", "因為施工", "因為人手不足"],
              answer: 0,
              explain: "第二句 has been canceled because of a technical problem。聽到 because of 後面接的就是原因。其他原因廣播中都沒有提到。"
            },
            {
              id: "d20l3q2", q: "Look at the graphic. What time will passengers going to Greenville now leave?", qZh: "請看圖表。前往 Greenville 的旅客現在會在幾點出發？",
              options: ["10:15", "10:30", "10:45", "11:00"],
              optionsZh: ["10:15", "10:30", "10:45", "11:00"],
              answer: 2,
              explain: "廣播只說搭「下一班快車」（the next express train），沒說時間。看圖表：10:15 那班取消了，下一班開往 Greenville 的 Express 是 10:45。(B) 10:30 是下一班車沒錯，但它是開往 Riverside 的區間車，是陷阱。"
            },
            {
              id: "d20l3q3", q: "What is offered to passengers?", qZh: "旅客可以得到什麼？",
              options: ["A full refund", "A free drink coupon", "A discount on future tickets", "A free meal"],
              optionsZh: ["全額退款", "一張免費飲料券", "未來車票的折扣", "一份免費餐點"],
              answer: 1,
              explain: "To compensate for the delay, each passenger will also receive a free drink coupon. compensate（補償）是今天的單字。(A) 廣播說的是舊票可以直接搭下一班，並沒有退款。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 閱讀理解（Customer review）",
      questions: [
        {
          type: "p5", id: "d20r1", q: "All defective items will be ------ free of charge.", qZh: "所有有瑕疵的商品都會免費更換。",
          options: ["replaced", "replace", "replacing", "replacement"], answer: 0,
          explain: "商品是「被更換」的，will be + 過去分詞 = 未來被動。will be replace / replacing 文法都不對；replacement 是名詞，意思變成「商品將是替換品」，不通。"
        },
        {
          type: "p5", id: "d20r2", q: "Mr. Lopez called the store ------ the speaker he bought was defective.", qZh: "Lopez 先生打電話給店家，因為他買的喇叭有瑕疵。",
          options: ["so", "but", "because", "or"], answer: 2,
          explain: "前後兩句的關係：「打電話給店家」是結果，「喇叭有問題」是原因 → because（因為）。so 是「所以」，要放在原因後面、結果前面，方向剛好相反。"
        },
        {
          type: "p7", id: "d20r3", title: "Customer review",
          passages: [
            {
              label: "Customer review",
              text: "★★★★☆ Great service after a bad start\nPosted by Nina Hoffman, September 8\n\nLast month, I ordered a coffee maker from HomeStyle Online. When it arrived, I found that it was defective. It would not heat the water. I was disappointed, so I called the customer service line.\n\nThe representative, Mr. Adams, apologized right away and resolved the problem quickly. He sent me a replacement the next day and did not ask me to pay for shipping. He also gave me a 15% discount on my next order to make up for the inconvenience.\n\nThe new coffee maker works perfectly. I'm giving four stars instead of five only because the first one was broken."
            }
          ],
          passageZh: "★★★★☆ 一開始不順，但服務很棒\nNina Hoffman 發表於 9 月 8 日\n\n上個月，我在 HomeStyle 網路商店訂了一台咖啡機。送到時，我發現它有瑕疵，沒辦法把水加熱。我很失望，所以打了客服專線。\n\n客服專員 Adams 先生馬上道歉，並且很快解決了問題。他隔天就寄了一台替換品給我，也沒有要我付運費。他還給我下一筆訂單 15% 的折扣，來彌補造成的不便。\n\n新的咖啡機運作得非常好。我給四顆星而不是五顆星，只是因為第一台是壞的。",
          questions: [
            {
              id: "d20r3q1", q: "What problem did Ms. Hoffman have?", qZh: "Hoffman 女士遇到了什麼問題？",
              options: ["Her order arrived late.", "Her coffee maker did not work properly.", "She was charged twice.", "She received the wrong color."], answer: 1,
              explain: "第一段：it was defective. It would not heat the water.（有瑕疵，不能加熱）→ 沒有正常運作。原文沒有說送達太慢、重複扣款或顏色錯誤。"
            },
            {
              id: "d20r3q2", q: "What is NOT mentioned as something Mr. Adams did?", qZh: "下列哪一項「沒有」被提到是 Adams 先生做的事？",
              options: ["He apologized.", "He sent a replacement.", "He offered a discount.", "He gave a full refund."], answer: 3,
              explain: "逐一核對第二段：apologized right away（有道歉）、sent me a replacement（有寄替換品）、gave me a 15% discount（有給折扣）。只有「全額退款」原文沒提到，他是換貨不是退款。"
            },
            {
              id: "d20r3q3", q: "The phrase \"make up for\" in paragraph 2 is closest in meaning to", qZh: "第二段的 make up for 一詞，意思最接近",
              options: ["compensate for", "prepare for", "apply for", "wait for"], answer: 0,
              explain: "給折扣是為了 make up for the inconvenience（彌補造成的不便）→ compensate for（補償），今天的單字。其他三個片語都有 for，是形式相似的陷阱，但意思不對。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 21,
    title: "複習：旅遊與飯店",
    minutes: 15,
    tips: {
      listening: "第三週複習：Part 3 先看題目、抓關鍵字（breakfast、give），答案順序和對話順序一致。complimentary、free、at no charge 都是「免費」，選項常常換句話說。",
      reading: "廣告類 Part 6：先看標題知道在賣什麼，再看空格前後的文法線索（名詞前用形容詞、be 動詞後的 p.p. 是被動、主詞複數動詞不加 s）。"
    },
    words: [
      { w: "amenities", pos: "n.", zh: "（飯店等的）便利設施", ex: "Hotel amenities include a gym and a pool.", exZh: "飯店設施包括健身房和游泳池。" },
      { w: "complimentary", pos: "adj.", zh: "免費贈送的", ex: "Breakfast is complimentary for all guests.", exZh: "所有房客都享有免費早餐。" },
      { w: "front desk", pos: "n.", zh: "櫃檯", ex: "Please leave your key at the front desk.", exZh: "請把鑰匙留在櫃檯。" },
      { w: "vacancy", pos: "n.", zh: "空房；職缺", ex: "Sorry, we have no vacancies tonight.", exZh: "抱歉，我們今晚沒有空房。" },
      { w: "checkout", pos: "n.", zh: "退房", ex: "Checkout time is eleven in the morning.", exZh: "退房時間是早上十一點。" },
      { w: "tour", pos: "n./v.", zh: "旅遊；參觀", ex: "We took a tour of the factory.", exZh: "我們參觀了工廠。" },
      { w: "guide", pos: "n./v.", zh: "導遊；引導", ex: "Our guide spoke three languages.", exZh: "我們的導遊會說三種語言。" },
      { w: "sightseeing", pos: "n.", zh: "觀光", ex: "We went sightseeing after the conference.", exZh: "研討會結束後我們去觀光。" },
      { w: "souvenir", pos: "n.", zh: "紀念品", ex: "I bought a souvenir for my colleague.", exZh: "我買了一個紀念品給同事。" },
      { w: "brochure", pos: "n.", zh: "小冊子；簡介", ex: "Take a brochure at the front desk.", exZh: "請在櫃檯拿一份簡介。" }
    ],
    listening: {
      part: "Part 2 應答問題＋Part 3 對話",
      questions: [
        {
          type: "p2", id: "d21l1",
          prompt: "What time is checkout?",
          promptZh: "幾點退房？",
          options: ["Eleven A.M., but you can ask for a late checkout.", "I checked it twice.", "On the fourth floor."],
          optionsZh: ["早上十一點，不過您可以申請延後退房。", "我檢查了兩次。", "在四樓。"],
          answer: 0,
          explain: "What time 問時間，(A) 直接回答十一點。(B) checked 和 checkout 發音相似，是陷阱；(C) 回答地點，答非所問。"
        },
        {
          type: "p2", id: "d21l2",
          prompt: "Would you like to join the city tour tomorrow?",
          promptZh: "你明天想參加市區觀光行程嗎？",
          options: ["The tour guide was very kind.", "I'd love to. What time does it start?", "It's a tall tower."],
          optionsZh: ["導遊人很好。", "我很樂意。幾點開始？", "那是一座很高的塔。"],
          answer: 1,
          explain: "Would you like to…? 是邀請，(B) 接受邀請並追問時間，最自然。(A) 重複 tour，而且是過去式，說的是已經發生的事；(C) tower 和 tour 發音相似。"
        },
        {
          type: "p3", id: "d21l3",
          context: "一位旅客和飯店員工的對話",
          lines: [
            { who: "M", text: "Good evening. I have a reservation under the name Hiroshi Sato.", zh: "晚安。我用佐藤寬的名字訂了房。" },
            { who: "W", text: "Welcome, Mr. Sato. You're staying with us for three nights, correct?", zh: "佐藤先生，歡迎您。您要住三晚，對嗎？" },
            { who: "M", text: "That's right. By the way, is breakfast included in the room rate?", zh: "沒錯。順便問一下，房價有含早餐嗎？" },
            { who: "W", text: "Yes, a complimentary breakfast is served in the restaurant on the second floor from six thirty to ten.", zh: "有的，二樓餐廳從六點半到十點供應免費早餐。" },
            { who: "M", text: "Great. I'd also like to do some sightseeing tomorrow. Do you have any information about local tours?", zh: "太好了。我明天也想去觀光。你們有當地旅遊行程的資訊嗎？" },
            { who: "W", text: "Certainly. Here's a brochure. The city bus tour leaves from the front of the hotel every morning at nine.", zh: "當然。這是一份簡介。市區巴士觀光每天早上九點從飯店門口出發。" }
          ],
          questions: [
            {
              id: "d21l3q1", q: "Where does the conversation most likely take place?", qZh: "這段對話最可能發生在哪裡？",
              options: ["At a restaurant", "At a hotel front desk", "At a tour bus stop", "At a souvenir shop"],
              optionsZh: ["在餐廳", "在飯店櫃檯", "在觀光巴士站", "在紀念品店"],
              answer: 1,
              explain: "I have a reservation（我有訂房）、staying with us for three nights（住三晚）→ 正在辦理入住，地點是飯店櫃檯。(A) 餐廳和 (C) 巴士只是對話中提到的地方，不是對話發生的地點。"
            },
            {
              id: "d21l3q2", q: "What does the woman say about breakfast?", qZh: "女子說了什麼關於早餐的事？",
              options: ["It costs extra.", "It is served in the guest's room.", "It starts at nine.", "It is free for guests."],
              optionsZh: ["要另外收費。", "會送到客人房間。", "九點開始。", "房客免費。"],
              answer: 3,
              explain: "complimentary breakfast = 免費早餐，選項換成 free。(B) 早餐在二樓餐廳，不是房間；(C) 九點是觀光巴士出發的時間，早餐是六點半開始，是數字陷阱。"
            },
            {
              id: "d21l3q3", q: "What does the woman give the man?", qZh: "女子給了男子什麼？",
              options: ["A room key", "A map of the city", "A brochure", "A breakfast coupon"],
              optionsZh: ["房間鑰匙", "市區地圖", "一份簡介", "早餐券"],
              answer: 2,
              explain: "最後一句 Here's a brochure.（這是一份簡介）。Here's… 就是「拿東西給對方」的說法。對話沒提到鑰匙、地圖或早餐券。"
            }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空（Advertisement）",
      questions: [
        {
          type: "p5", id: "d21r1", q: "The hotel offers ------ shuttle service to and from the airport.", qZh: "飯店提供往返機場的免費接駁服務。",
          options: ["compliment", "complimentary", "complimented", "complimenting"], answer: 1,
          explain: "名詞 shuttle service 前面要用形容詞 → complimentary（免費的）。compliment 是名詞/動詞「稱讚」；字尾 -ary 常是形容詞。"
        },
        {
          type: "p5", id: "d21r2", q: "Please return your room key to the front desk ------ you check out.", qZh: "退房時請把房間鑰匙交回櫃檯。",
          options: ["when", "during", "between", "despite"], answer: 0,
          explain: "空格後面 you check out 是完整句子（主詞＋動詞），要用連接詞 when（當…時）。during、between、despite 都是介系詞，後面只能接名詞。"
        },
        {
          type: "p6", id: "d21r3", title: "Advertisement",
          passage: "Discover Bayside City with Coastline Tours!\n\nLooking for a fun way to spend your weekend? Coastline Tours offers [1] bus tours of Bayside City every Saturday and Sunday. Our friendly guides will take you to the city's most popular sightseeing spots, including the Old Harbor and the Bayside Art Museum. [2] Many visitors say it is the best place to find gifts for friends and family.\n\nTours last about four hours and [3] at 9:00 A.M. from the Bayside Hotel. Tickets are $35 for adults and $20 for children. Lunch and a bottle of water are [4] in the ticket price.\n\nFor more information or to download our brochure, visit www.coastlinetours.com.",
          passageZh: "跟著 Coastline 旅遊探索 Bayside 市！\n\n想找個有趣的方式度過週末嗎？Coastline 旅遊每週六、日提供有導遊帶領的 Bayside 市巴士觀光行程。我們親切的導遊會帶您參觀市內最受歡迎的觀光景點，包括老港口和 Bayside 美術館。行程最後，您可以在 Harbor 市場選購紀念品。許多遊客說那裡是買禮物送親友的最佳地點。\n\n行程約四小時，上午 9 點從 Bayside 飯店出發。成人票 35 美元，兒童票 20 美元。票價已包含午餐和一瓶水。\n\n想了解更多資訊或下載簡介，請上 www.coastlinetours.com。",
          questions: [
            {
              id: "d21r3q1", options: ["guide", "guiding", "guidance", "guided"], answer: 3,
              explain: "名詞 bus tours 前面要用形容詞。guided tour = 有導遊帶領的行程，是固定說法（行程是「被導覽」的，所以用過去分詞 guided）。guidance 是名詞「指導」。"
            },
            {
              id: "d21r3q2",
              options: ["Our hotel has no vacancies this weekend.", "Please return the rental car with a full tank.", "At the end of the tour, you can shop for souvenirs at Harbor Market.", "The art museum is closed for renovations until next year."],
              answer: 2,
              explain: "下一句 it is the best place to find gifts（那裡是買禮物最好的地方），it 必須指一個「地點」，而且和禮物有關 → Harbor Market 買紀念品。(D) 說美術館休館，和前一句「帶你去美術館」矛盾。"
            },
            {
              id: "d21r3q3", options: ["depart", "departs", "departure", "departing"], answer: 0,
              explain: "Tours last… and ___：and 連接兩個動詞，主詞 Tours 是複數，所以和 last 一樣用原形 depart（出發）。departs 是單數主詞用的；departure 是名詞。"
            },
            {
              id: "d21r3q4", options: ["including", "included", "include", "inclusion"], answer: 1,
              explain: "午餐和水「被包含」在票價裡 → are + 過去分詞 included（被動）。be included in = 包含在…之中，是 TOEIC 常見說法。"
            }
          ]
        }
      ]
    }
  }
);
