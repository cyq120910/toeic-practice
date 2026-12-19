// TOEIC 每日 15 分鐘 — 題庫 Day 22–28（原創題目）
window.LESSONS.push(
  {
    day: 22,
    title: "媒體與出版",
    minutes: 15,
    tips: {
      listening: "Part 3 開始前先看三個題目，圈出關鍵字（who / when / what），聽的時候只找這些資訊。三題答案的出現順序和對話順序一致，第一題沒聽到就趕快放下，專心聽第二題。",
      reading: "Part 7 文章題先看題目再讀文章。主旨題（mainly about）答案通常在標題或第一段；細節題拿題目裡的人名、數字回原文找。"
    },
    words: [
      { w: "article", pos: "n.", zh: "文章；報導", ex: "She wrote an article about local businesses.", exZh: "她寫了一篇關於當地企業的報導。" },
      { w: "editor", pos: "n.", zh: "編輯", ex: "The editor checked the report for errors.", exZh: "編輯檢查了報導裡的錯誤。" },
      { w: "publish", pos: "v.", zh: "出版；刊登", ex: "The magazine is published every month.", exZh: "這本雜誌每個月出刊。" },
      { w: "issue", pos: "n./v.", zh: "（期刊的）一期；問題；發行", ex: "The March issue sold out quickly.", exZh: "三月號很快就賣完了。" },
      { w: "subscription", pos: "n.", zh: "訂閱", ex: "Your subscription ends in June.", exZh: "您的訂閱將在六月到期。" },
      { w: "journalist", pos: "n.", zh: "記者", ex: "A journalist visited our factory yesterday.", exZh: "一位記者昨天參觀了我們的工廠。" },
      { w: "edition", pos: "n.", zh: "版本；（報紙的）版", ex: "The new edition includes more photos.", exZh: "新版收錄了更多照片。" },
      { w: "column", pos: "n.", zh: "專欄", ex: "He writes a weekly column on travel.", exZh: "他每週寫一篇旅遊專欄。" },
      { w: "interview", pos: "n./v.", zh: "訪談；面試；採訪", ex: "The interview will be published next week.", exZh: "這篇訪談將在下週刊出。" },
      { w: "review", pos: "n./v.", zh: "評論；審查", ex: "The book received excellent reviews.", exZh: "這本書獲得了極佳的評價。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 3 對話",
      questions: [
        {
          type: "p1", id: "d22l1", scene: "👩📰☕", sceneZh: "一名女子坐在咖啡廳的桌前看報紙，桌上有一杯咖啡。",
          options: ["She's selling some magazines.", "She's reading a newspaper.", "She's pouring some coffee.", "She's typing an article."],
          optionsZh: ["她正在賣雜誌。", "她正在看報紙。", "她正在倒咖啡。", "她正在打一篇文章。"],
          answer: 1, explain: "read a newspaper = 看報紙，正是照片中的動作。(C) 桌上雖然有咖啡，但她沒有在倒（pour），這是「照片裡有的名詞＋錯的動詞」陷阱；(A)(D) 的賣雜誌、打字都不是照片中的動作。"
        },
        {
          type: "p2", id: "d22l2", prompt: "Who's the editor of this magazine?", promptZh: "這本雜誌的編輯是誰？",
          options: ["That would be Ms. Rossi.", "Yes, I read it every month.", "In the March issue."],
          optionsZh: ["那應該是羅西小姐。", "是的，我每個月都看。", "在三月號裡。"],
          answer: 0, explain: "Who 問「人」，(A) 回答人名 Ms. Rossi 最合理。(B) Wh- 問句不能用 Yes 回答；(C) 用了相關字 issue（期刊的一期），但回答的是「哪一期」，答非所問。"
        },
        {
          type: "p2", id: "d22l3", prompt: "Would you like to renew your subscription?", promptZh: "您要續訂嗎？",
          options: ["It was published last year.", "A new prescription from the doctor.", "How much does it cost for a year?"],
          optionsZh: ["它是去年出版的。", "醫生開的新處方。", "訂一年要多少錢？"],
          answer: 2, explain: "(C) 反問價格，是「間接回答」：先確認費用再決定要不要續訂，很自然。(B) prescription（處方）和 subscription 發音相似，是陷阱；(A) 用相關字 published，但沒回應要不要續訂。"
        },
        {
          type: "p3", id: "d22l4",
          context: "出版社辦公室裡，一位編輯和一位同事的對話",
          lines: [
            { who: "W", text: "Kevin, how is your article about the new train station going?", zh: "凱文，你那篇關於新火車站的報導進行得怎麼樣？" },
            { who: "M", text: "It's almost done. I just need to interview one more passenger tomorrow morning.", zh: "快完成了。我只需要明天早上再訪問一位乘客。" },
            { who: "W", text: "Good. We want to publish it in the Sunday edition, so I need it by Friday at noon.", zh: "很好。我們想刊在週日版，所以我需要你在星期五中午前交稿。" },
            { who: "M", text: "No problem. Should I send some photos with it?", zh: "沒問題。我需要一起附上照片嗎？" },
            { who: "W", text: "Yes, please. Send three or four photos to the design team, and copy me on the e-mail.", zh: "要，麻煩你。寄三、四張照片給設計組，電子郵件副本也寄給我。" },
            { who: "M", text: "Sure. I'll do that this afternoon.", zh: "好的，我今天下午就寄。" }
          ],
          questions: [
            { id: "d22l4q1", q: "Who most likely is the man?", qZh: "男子最可能是什麼身分？",
              options: ["A photographer", "A train driver", "A designer", "A journalist"],
              optionsZh: ["攝影師", "火車司機", "設計師", "記者"],
              answer: 3, explain: "男子在寫報導（your article）、還要去訪問乘客（interview one more passenger），可知他是記者。train station、photos、design team 都是對話中出現的字，是用來混淆的陷阱。" },
            { id: "d22l4q2", q: "When does the woman need the article?", qZh: "女子什麼時候需要這篇報導？",
              options: ["By Friday at noon", "By Sunday morning", "Tomorrow morning", "This afternoon"],
              optionsZh: ["星期五中午前", "星期日早上前", "明天早上", "今天下午"],
              answer: 0, explain: "女子說 I need it by Friday at noon。(B) Sunday 是刊出的版次（Sunday edition），不是交稿時間；(C) 明天早上是男子要做訪問的時間。" },
            { id: "d22l4q3", q: "What will the man do this afternoon?", qZh: "男子今天下午會做什麼？",
              options: ["Interview a passenger", "Visit the train station", "Send some photos", "Call the design team"],
              optionsZh: ["訪問一位乘客", "去參觀火車站", "寄一些照片", "打電話給設計組"],
              answer: 2, explain: "最後男子說 I'll do that this afternoon，that 指前一句的「寄照片給設計組」。(D) 是寄 e-mail 不是打電話；(A) 是明天早上的事。「接下來會做什麼」的答案通常在對話最後。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 單篇文章",
      questions: [
        {
          type: "p5", id: "d22r1", q: "Our magazine has ------ more than two hundred articles about local businesses since 2015.", qZh: "自 2015 年以來，我們的雜誌已經刊登了兩百多篇關於當地企業的文章。",
          options: ["publish", "publishing", "published", "publishes"], answer: 2,
          explain: "看到 has 和 since 2015 → 現在完成式 has + 過去分詞，所以選 published。publish / publishes 是原形和現在式，不能放在 has 後面。"
        },
        {
          type: "p5", id: "d22r2", q: "Readers can renew their subscriptions ------ online or by phone.", qZh: "讀者可以在線上或透過電話續訂。",
          options: ["either", "both", "neither", "whether"], answer: 0,
          explain: "後面有 or → either A or B（A 或 B 其中一個）。both 要搭配 and；neither 要搭配 nor。看到 or 就先找 either。"
        },
        {
          type: "p7", id: "d22r3", title: "Article",
          passages: [
            { label: "Article", text: "LOCAL MAGAZINE CELEBRATES 20 YEARS\nGREENVILLE — City Life, a monthly magazine about Greenville, will publish its 240th issue next month. To celebrate its twentieth year, the magazine will release a special edition with interviews of twenty local business owners.\n\"We started with just three journalists in a small office,\" said editor Maria Gomez. \"Now we have more than 15,000 readers.\"\nThe special edition will also include a new column by chef Daniel Park, who will review a different local restaurant each month. Current subscribers will receive the special edition free of charge. Others can buy a copy at bookstores for $6." }
          ],
          passageZh: "當地雜誌慶祝創刊 20 週年\n格林維爾訊——介紹格林維爾的月刊《City Life》下個月將出版第 240 期。為了慶祝創刊二十週年，雜誌將推出特別版，收錄二十位當地企業主的訪談。\n「我們一開始只有三位記者，擠在一間小辦公室裡，」編輯瑪麗亞‧戈麥斯說，「現在我們有超過一萬五千名讀者。」\n特別版還會新增主廚丹尼爾‧朴的專欄，他每個月會評論一家不同的當地餐廳。現有訂戶將免費收到特別版。其他人可以在書店以 6 美元購買。",
          questions: [
            { id: "d22r3q1", q: "What is the article mainly about?", qZh: "這篇報導主要在講什麼？",
              options: ["A new bookstore in Greenville", "A restaurant opening", "A job opening at a magazine", "A magazine's anniversary"], answer: 3,
              explain: "標題 MAGAZINE CELEBRATES 20 YEARS 和第一段 To celebrate its twentieth year 都說明主旨是雜誌的週年慶（anniversary）。bookstores、restaurant 只是文章後段的細節。" },
            { id: "d22r3q2", q: "What will Daniel Park do?", qZh: "丹尼爾‧朴將會做什麼？",
              options: ["Interview business owners", "Write about local restaurants", "Open a new restaurant", "Work as an editor"], answer: 1,
              explain: "第三段：a new column by chef Daniel Park, who will review a different local restaurant each month → 他會寫餐廳評論。(A) 訪問企業主是特別版的內容，不是他做的；(D) 編輯是 Maria Gomez。" },
            { id: "d22r3q3", q: "What is true about current subscribers?", qZh: "關於現有訂戶，何者正確？",
              options: ["They will get the special edition for free.", "They must pay $6 for the special edition.", "They can meet Ms. Gomez.", "They will receive a cookbook."], answer: 0,
              explain: "最後兩句：Current subscribers will receive the special edition free of charge（free of charge = for free 免費）。$6 是「其他人」在書店購買的價格，所以 (B) 是陷阱。" }
          ]
        }
      ]
    }
  },

  {
    day: 23,
    title: "環境與社區",
    minutes: 15,
    tips: {
      listening: "Part 4 是一個人說話（廣播、公告、留言）。第一、二句通常說明「誰在說、為什麼說」，最後一兩句常是「請聽眾做什麼」，這兩個位置要特別專心。",
      reading: "雙篇閱讀：先看第一篇抓重點（日期、規定、條件），再看第二篇。題目若問到第二篇的人「能不能、會不會」，通常要回到第一篇對照規定。"
    },
    words: [
      { w: "community", pos: "n.", zh: "社區；社群", ex: "Our company supports the local community.", exZh: "我們公司支持當地社區。" },
      { w: "volunteer", pos: "n./v.", zh: "志工；自願", ex: "She volunteers at the library on Saturdays.", exZh: "她每週六在圖書館當志工。" },
      { w: "donate", pos: "v.", zh: "捐贈", ex: "We donated old computers to a school.", exZh: "我們把舊電腦捐給一所學校。" },
      { w: "charity", pos: "n.", zh: "慈善團體；慈善", ex: "The money goes to a children's charity.", exZh: "這筆錢會捐給一個兒童慈善團體。" },
      { w: "environment", pos: "n.", zh: "環境", ex: "Recycling is good for the environment.", exZh: "回收對環境有益。" },
      { w: "recycle", pos: "v.", zh: "回收", ex: "Please recycle paper and plastic bottles.", exZh: "請回收紙類和寶特瓶。" },
      { w: "sponsor", pos: "n./v.", zh: "贊助者；贊助", ex: "A local bank will sponsor the concert.", exZh: "一家當地銀行將贊助這場音樂會。" },
      { w: "local", pos: "adj.", zh: "當地的", ex: "We buy vegetables from local farms.", exZh: "我們向當地農場購買蔬菜。" },
      { w: "resident", pos: "n.", zh: "居民", ex: "Residents can park here for free.", exZh: "居民可以免費在這裡停車。" },
      { w: "event", pos: "n.", zh: "活動", ex: "The event starts at ten o'clock.", exZh: "活動十點開始。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 4 公告",
      questions: [
        {
          type: "p1", id: "d23l1", scene: "👥🧤🗑️🌳", sceneZh: "公園裡，幾個戴著手套的人正在撿垃圾，旁邊有幾棵樹。",
          options: ["They're planting some trees.", "They're sitting on a bench.", "They're picking up trash in a park.", "They're painting a fence."],
          optionsZh: ["他們正在種樹。", "他們正坐在長椅上。", "他們正在公園裡撿垃圾。", "他們正在油漆圍籬。"],
          answer: 2, explain: "pick up trash = 撿垃圾。(A) 照片裡雖然有樹，但他們不是在種樹（plant），又是「名詞對、動詞錯」的陷阱；(B)(D) 照片中沒有長椅和圍籬。"
        },
        {
          type: "p2", id: "d23l2", prompt: "Where should I put these empty bottles?", promptZh: "這些空瓶子我該放哪裡？",
          options: ["Yes, they're empty.", "In the green recycling bin.", "About twenty bottles."],
          optionsZh: ["對，它們是空的。", "放進綠色的回收桶。", "大約二十個瓶子。"],
          answer: 1, explain: "Where 問地點，(B) 回答「綠色回收桶」。(A) Wh- 問句不能用 Yes 回答，而且重複了 empty；(C) 回答數量，是 How many 的答案，又重複 bottles。"
        },
        {
          type: "p2", id: "d23l3", prompt: "Our company is sponsoring the charity run this year.", promptZh: "我們公司今年要贊助慈善路跑。",
          options: ["That's great news for the community.", "I usually run in the morning.", "The cherries are very fresh."],
          optionsZh: ["這對社區來說是好消息。", "我通常早上跑步。", "這些櫻桃很新鮮。"],
          answer: 0, explain: "這是陳述句，(A) 對消息表達看法，最自然。(B) 重複 run，但沒有回應贊助這件事；(C) cherries（櫻桃）和 charity 發音相似，是陷阱。"
        },
        {
          type: "p4", id: "d23l4",
          context: "社區活動中心對居民播放的公告",
          lines: [
            { who: "W", text: "Good morning, residents of Maple Park. This is Linda Chen from the community center.", zh: "楓樹公園社區的居民早安。我是社區活動中心的陳琳達。" },
            { who: "W", text: "This Saturday, we're holding our annual Clean-Up Day from nine to noon.", zh: "這個星期六上午九點到中午，我們將舉辦一年一度的清潔日。" },
            { who: "W", text: "Volunteers will meet at the main gate of Riverside Park, where we will give out gloves and trash bags.", zh: "志工將在河濱公園的大門集合，我們會在那裡發放手套和垃圾袋。" },
            { who: "W", text: "Thanks to our sponsor, Green Leaf Market, every volunteer will also receive a free lunch.", zh: "感謝我們的贊助商綠葉超市，每位志工還會獲得一份免費午餐。" },
            { who: "W", text: "If you'd like to join, please sign up at the front desk of the community center by Thursday.", zh: "如果您想參加，請在星期四前到社區活動中心的櫃檯報名。" }
          ],
          questions: [
            { id: "d23l4q1", q: "What is the purpose of the announcement?", qZh: "這則公告的目的是什麼？",
              options: ["To invite residents to a volunteer event", "To announce the opening of a park", "To introduce a new market", "To ask for donations of money"],
              optionsZh: ["邀請居民參加志工活動", "宣布公園開幕", "介紹一家新超市", "請大家捐款"],
              answer: 0, explain: "公告在介紹 Clean-Up Day，並說明志工集合地點和報名方式，目的是邀請居民來當志工。park、market 都是公告中出現的字，但不是目的。" },
            { id: "d23l4q2", q: "Where will volunteers meet?", qZh: "志工會在哪裡集合？",
              options: ["At the community center", "At the main gate of a park", "At Green Leaf Market", "At a front desk"],
              optionsZh: ["在社區活動中心", "在一座公園的大門", "在綠葉超市", "在一個櫃檯"],
              answer: 1, explain: "Volunteers will meet at the main gate of Riverside Park。(A)(D) 社區中心櫃檯是「報名」的地方；(C) 綠葉超市是贊助商。地點題常把好幾個地點放在一起考，要聽清楚是做哪件事的地點。" },
            { id: "d23l4q3", q: "What should listeners do if they want to join?", qZh: "聽眾如果想參加，應該怎麼做？",
              options: ["Call Linda Chen", "Visit Green Leaf Market", "Bring their own gloves", "Sign up by Thursday"],
              optionsZh: ["打電話給陳琳達", "去綠葉超市", "自備手套", "在星期四前報名"],
              answer: 3, explain: "最後一句：please sign up ... by Thursday。(C) 手套會在現場發放（give out），不用自備。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 雙篇閱讀",
      questions: [
        {
          type: "p5", id: "d23r1", q: "The old computers ------ to a local school last week.", qZh: "那些舊電腦上週被捐給了一所當地學校。",
          options: ["donated", "were donated", "are donating", "will donate"], answer: 1,
          explain: "電腦不會自己捐，是「被捐」→ 被動 be + p.p.；last week 是過去時間 → were donated。(A) donated 是主動，表示電腦去捐東西，不合理。"
        },
        {
          type: "p5", id: "d23r2", q: "Since last year, more than fifty residents ------ for the city's recycling program.", qZh: "從去年開始，已有五十多位居民自願參加市政府的回收計畫。",
          options: ["volunteer", "volunteers", "will volunteer", "have volunteered"], answer: 3,
          explain: "Since last year（從去年到現在）是現在完成式的線索 → have + p.p.。主詞 residents 是複數，所以用 have 不是 has。"
        },
        {
          type: "p7", id: "d23r3", title: "Notice + E-mail",
          passages: [
            { label: "Notice", text: "Westfield Community Charity Book Sale\nSaturday, May 18, 10 A.M.–4 P.M.\nWestfield Public Library, Room 2\nDo you have books you no longer read? Donate them to our charity book sale! We accept books in good condition until May 15. Please bring them to the library's front desk. We cannot accept magazines or textbooks.\nAll money from the sale will be used to buy new books for local schools. Volunteers are also needed to help on the day of the event. Contact Tom Baker at tbaker@westfieldlib.org." },
            { label: "E-mail", text: "To: Tom Baker\nFrom: Aiko Sato\nDate: May 14\nSubject: Book sale\n\nDear Mr. Baker,\nI saw the notice about the charity book sale. I have about thirty novels and some children's books that I would like to donate. I will bring them to the library tomorrow afternoon. I also have a box of old cooking magazines. Can I bring those too?\nIn addition, I'm free on the day of the sale and would be happy to help in the morning.\nBest regards,\nAiko Sato" }
          ],
          passageZh: "韋斯特菲爾德社區慈善書展\n5 月 18 日星期六，上午 10 點至下午 4 點\n韋斯特菲爾德公共圖書館 2 號室\n您有不再閱讀的書嗎？捐給我們的慈善書展吧！5 月 15 日前我們接受狀況良好的書籍。請將書送到圖書館櫃檯。我們無法接受雜誌或教科書。\n義賣所得將全數用來為當地學校購買新書。活動當天也需要志工協助。請聯絡湯姆‧貝克：tbaker@westfieldlib.org。\n\n收件人：湯姆‧貝克\n寄件人：佐藤愛子\n日期：5 月 14 日\n主旨：書展\n\n貝克先生您好：\n我看到了慈善書展的公告。我有大約三十本小說和一些童書想要捐贈。我明天下午會把書送到圖書館。我還有一箱舊的烹飪雜誌，也可以一起帶去嗎？\n此外，義賣當天我有空，很樂意在上午幫忙。\n敬上\n佐藤愛子",
          questions: [
            { id: "d23r3q1", q: "What is the purpose of the book sale?", qZh: "書展的目的是什麼？",
              options: ["To raise money for a new library building", "To sell new textbooks", "To buy books for local schools", "To pay volunteers"], answer: 2,
              explain: "公告：All money from the sale will be used to buy new books for local schools。(B) 公告說不收教科書；(D) 志工是來幫忙的，沒說要付錢給志工。" },
            { id: "d23r3q2", q: "When will Ms. Sato most likely bring her books to the library?", qZh: "佐藤小姐最可能在哪一天把書送到圖書館？",
              options: ["On May 15", "On May 14", "On May 18", "On May 16"], answer: 0,
              explain: "E-mail 日期是 May 14，她寫 I will bring them ... tomorrow afternoon → 明天就是 5 月 15 日。剛好也是公告的收書截止日。(B) 是寫信當天；(C) 是書展當天。" },
            { id: "d23r3q3", q: "Which item that Ms. Sato mentions will the library NOT accept?", qZh: "佐藤小姐提到的物品中，哪一項圖書館不會接受？",
              options: ["Her novels", "Her children's books", "Her photo albums", "Her cooking magazines"], answer: 3,
              explain: "這題要綜合兩篇：E-mail 裡她問能不能帶 cooking magazines，而公告寫 We cannot accept magazines or textbooks，所以雜誌不會被接受。(C) 相簿她根本沒提到。" },
            { id: "d23r3q4", q: "What does Ms. Sato offer to do?", qZh: "佐藤小姐主動表示願意做什麼？",
              options: ["Contact Tom Baker's office", "Help at the event in the morning", "Buy books at the sale", "Work at the library front desk"], answer: 1,
              explain: "E-mail 最後：I'm free on the day of the sale and would be happy to help in the morning → 當天上午來幫忙。front desk 是送書的地方，不是她要工作的地方。" }
          ]
        }
      ]
    }
  },

  {
    day: 24,
    title: "管理與策略",
    minutes: 15,
    tips: {
      listening: "Part 3 常考「女子建議什麼？」，聽到 I think we should... / Why don't we... / How about... 後面的內容就是建議。注意要聽清楚是男生還是女生說的。",
      reading: "關係代名詞：先看空格前面的名詞是「人」還是「物」。人 → who；物 → which；人或物都可 → that；後面直接接名詞、表示「…的」 → whose。"
    },
    words: [
      { w: "strategy", pos: "n.", zh: "策略", ex: "We need a new marketing strategy.", exZh: "我們需要新的行銷策略。" },
      { w: "expand", pos: "v.", zh: "擴張；擴大", ex: "The company plans to expand into Europe.", exZh: "公司計劃擴展到歐洲。" },
      { w: "merger", pos: "n.", zh: "合併", ex: "The merger was announced on Monday.", exZh: "合併案在星期一宣布。" },
      { w: "acquire", pos: "v.", zh: "收購；取得", ex: "Delta Foods acquired a small bakery.", exZh: "德爾塔食品收購了一家小麵包店。" },
      { w: "executive", pos: "n./adj.", zh: "高階主管；高階的", ex: "Two executives visited the factory.", exZh: "兩位高階主管參觀了工廠。" },
      { w: "board", pos: "n.", zh: "董事會；板子", ex: "The board approved the new budget.", exZh: "董事會核准了新預算。" },
      { w: "decision", pos: "n.", zh: "決定", ex: "We will make a decision by Friday.", exZh: "我們會在星期五前做出決定。" },
      { w: "implement", pos: "v.", zh: "實施；執行", ex: "We will implement the new policy soon.", exZh: "我們很快就會實施新政策。" },
      { w: "efficient", pos: "adj.", zh: "有效率的", ex: "The new machine is more efficient.", exZh: "新機器更有效率。" },
      { w: "productivity", pos: "n.", zh: "生產力", ex: "Short breaks can increase productivity.", exZh: "短暫休息可以提高生產力。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 3 對話",
      questions: [
        {
          type: "p1", id: "d24l1", scene: "👔👩‍💼👨‍💼📊🪑", sceneZh: "幾位主管圍坐在會議桌旁，看著牆上的圖表。",
          options: ["Some people are seated around a table.", "Some people are leaving a meeting room.", "A man is hanging a chart on the wall.", "Some chairs are being stacked."],
          optionsZh: ["一些人圍坐在桌子旁。", "一些人正在離開會議室。", "一名男子正在把圖表掛到牆上。", "一些椅子正在被疊起來。"],
          answer: 0, explain: "be seated = 坐著，around a table 圍著桌子。(C) 圖表已經在牆上，沒有人正在掛（hang）；(D) is being stacked 表示有人正在疊椅子，照片裡沒有這個動作。"
        },
        {
          type: "p2", id: "d24l2", prompt: "When will the board make its final decision?", promptZh: "董事會什麼時候會做出最後決定？",
          options: ["Yes, it was a good decision.", "On the board in the hallway.", "Not until next month's meeting."],
          optionsZh: ["是的，那是個好決定。", "在走廊的布告板上。", "要等到下個月的會議。"],
          answer: 2, explain: "When 問時間，(C) not until next month's meeting（要到下個月開會才會）是時間的回答。(A) Wh- 問句不能答 Yes，又重複 decision；(B) board 在這裡變成「布告板」，是一字多義的陷阱，而且回答的是地點。"
        },
        {
          type: "p2", id: "d24l3", prompt: "Why did the company acquire Bluestone Foods?", promptZh: "公司為什麼收購藍石食品？",
          options: ["I'll require some help.", "To expand into the Asian market.", "At the end of last year."],
          optionsZh: ["我會需要一些幫忙。", "為了擴展到亞洲市場。", "在去年年底。"],
          answer: 1, explain: "Why 問原因，(B) 用 To + 動詞（為了…）回答目的，最合適。(A) require 和 acquire 發音相似；(C) 是時間，回答 When 才對。"
        },
        {
          type: "p3", id: "d24l4",
          context: "兩位經理在討論董事會的新決定",
          lines: [
            { who: "M", text: "Sandra, did you hear about the board's decision yesterday?", zh: "珊卓拉，妳聽說董事會昨天的決定了嗎？" },
            { who: "W", text: "Yes. We're going to open two new stores in Osaka next spring. It's part of our plan to expand overseas.", zh: "聽說了。我們明年春天要在大阪開兩家新店，這是我們拓展海外計畫的一部分。" },
            { who: "M", text: "That means our team needs to find store managers quickly.", zh: "這表示我們團隊得趕快找到店長。" },
            { who: "W", text: "Right. I think we should hire people who already live in Japan.", zh: "沒錯。我覺得我們應該僱用已經住在日本的人。" },
            { who: "M", text: "Good idea. I'll ask Mr. Nakamura in our Tokyo office for advice.", zh: "好主意。我會請教我們東京辦公室的中村先生。" },
            { who: "W", text: "Great. Let's meet again on Thursday to discuss the results.", zh: "太好了。我們星期四再碰面討論結果。" }
          ],
          questions: [
            { id: "d24l4q1", q: "What did the board decide to do?", qZh: "董事會決定做什麼？",
              options: ["Close some stores", "Move the head office", "Open new stores overseas", "Hire a new executive"],
              optionsZh: ["關閉一些店", "搬遷總公司", "在海外開新店", "僱用一位新的高階主管"],
              answer: 2, explain: "女子說 We're going to open two new stores in Osaka ... expand overseas。題目用 overseas（海外）換句話說 Osaka，這種「換句話說」是 Part 3 的常見出題方式。" },
            { id: "d24l4q2", q: "What does the woman suggest?", qZh: "女子建議什麼？",
              options: ["Training current employees", "Moving to Japan", "Delaying the plan", "Hiring people who live in Japan"],
              optionsZh: ["訓練現有員工", "搬到日本", "延後計畫", "僱用住在日本的人"],
              answer: 3, explain: "聽到 I think we should... 就是建議：hire people who already live in Japan。(B) Japan 有出現，但不是她自己要搬過去。" },
            { id: "d24l4q3", q: "What will the man do?", qZh: "男子會做什麼？",
              options: ["Visit Osaka", "Contact a colleague in Tokyo", "Prepare a budget", "Cancel Thursday's meeting"],
              optionsZh: ["去大阪", "聯絡東京的同事", "準備預算", "取消星期四的會議"],
              answer: 1, explain: "男子說 I'll ask Mr. Nakamura in our Tokyo office for advice → 聯絡東京辦公室的同事（colleague 是 Day 1 的單字）。(D) 星期四是要再開會，不是取消。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 單篇備忘錄",
      questions: [
        {
          type: "p5", id: "d24r1", q: "The executive ------ proposed the new strategy will speak at the meeting.", qZh: "提出新策略的那位主管將在會議上發言。",
          options: ["which", "whose", "whom", "who"], answer: 3,
          explain: "空格前是「人」（The executive），後面直接接動詞 proposed，缺主詞 → 用 who。which 用在物；whom 是受格，後面要接主詞；whose 後面要接名詞。"
        },
        {
          type: "p5", id: "d24r2", q: "Bellmont Corporation acquired a company ------ products are sold in thirty countries.", qZh: "貝爾蒙特公司收購了一家產品銷往三十個國家的公司。",
          options: ["who", "whose", "which", "what"], answer: 1,
          explain: "空格後面直接接名詞 products，意思是「那家公司的產品」→ 所有格 whose。which 後面不能直接接名詞再接動詞；what 不能接在名詞後面當關係代名詞。"
        },
        {
          type: "p7", id: "d24r3", title: "Memo",
          passages: [
            { label: "Memo", text: "MEMO\nTo: All Warehouse Staff\nFrom: Rachel Moore, Operations Director\nDate: October 3\nSubject: New inventory system\n\nTo improve productivity, we will implement a new inventory system starting on November 1. With the new system, workers will scan each item with a handheld device instead of writing on paper. Our tests show that this will make order processing about 30 percent more efficient.\nAll staff must attend a two-hour training session before the system starts. Sessions will be held on October 20 and October 27. Please tell your supervisor which date you prefer by October 10.\nThank you for your cooperation." }
          ],
          passageZh: "備忘錄\n收件人：全體倉庫員工\n寄件人：營運總監 瑞秋‧摩爾\n日期：10 月 3 日\n主旨：新庫存系統\n\n為了提升生產力，我們將從 11 月 1 日開始實施新的庫存系統。使用新系統後，員工將用手持裝置掃描每件物品，而不是寫在紙上。我們的測試顯示，這會讓訂單處理效率提高約 30%。\n所有員工都必須在系統啟用前參加一場兩小時的訓練課程。課程將在 10 月 20 日和 10 月 27 日舉行。請在 10 月 10 日前告訴您的主管您偏好哪一天。\n感謝您的配合。",
          questions: [
            { id: "d24r3q1", q: "Why is the new system being introduced?", qZh: "為什麼要導入新系統？",
              options: ["To make work more efficient", "To reduce the number of workers", "To lower shipping costs", "To replace old supervisors"], answer: 0,
              explain: "第一句 To improve productivity，後面又說 30 percent more efficient → 目的是讓工作更有效率。文中完全沒提到裁員或運費，(B)(C) 是常見的「看起來合理但文中沒寫」的陷阱。" },
            { id: "d24r3q2", q: "The word \"implement\" in paragraph 1 is closest in meaning to", qZh: "第一段的 implement 意思最接近",
              options: ["design", "cancel", "put into use", "pay for"], answer: 2,
              explain: "we will implement a new inventory system starting on November 1 → 從 11 月 1 日開始「實施、啟用」新系統，所以是 put into use（開始使用）。同義字題要把選項代回原句看通不通順。" },
            { id: "d24r3q3", q: "What should staff do by October 10?", qZh: "員工應該在 10 月 10 日前做什麼？",
              options: ["Attend a training session", "Scan all items", "Tell a supervisor which date they prefer", "Buy a handheld device"], answer: 2,
              explain: "Please tell your supervisor which date you prefer by October 10。(A) 訓練課程是在 10 月 20 日或 27 日，不是 10 月 10 日前，這是「日期對錯事」的陷阱。" }
          ]
        }
      ]
    }
  },

  {
    day: 25,
    title: "零售與購物",
    minutes: 15,
    tips: {
      listening: "圖表題（Look at the graphic）：播放前先看圖表的欄位。說話者通常不會直接說出答案那一欄（例如走道號碼），而是說另一欄（商品名稱），你要自己對照圖表找出答案。",
      reading: "比較級看 than：-er / more + than；最高級看 the 和範圍：the -est / the most + in / of。看到 than 就找比較級，看到 the ... of the week 就找最高級。"
    },
    words: [
      { w: "discount", pos: "n.", zh: "折扣", ex: "Members get a ten percent discount.", exZh: "會員享九折優惠。" },
      { w: "retailer", pos: "n.", zh: "零售商", ex: "The retailer opened three new stores.", exZh: "那家零售商開了三家新店。" },
      { w: "coupon", pos: "n.", zh: "優惠券", ex: "Show this coupon when you pay.", exZh: "付款時請出示這張優惠券。" },
      { w: "cashier", pos: "n.", zh: "收銀員", ex: "Please pay the cashier at the front.", exZh: "請到前面向收銀員付款。" },
      { w: "aisle", pos: "n.", zh: "走道", ex: "Snacks are in aisle three.", exZh: "零食在第三走道。" },
      { w: "item", pos: "n.", zh: "品項；物品", ex: "This item is on sale today.", exZh: "這個品項今天特價。" },
      { w: "stock", pos: "n./v.", zh: "庫存；進貨", ex: "We stock fresh fruit every morning.", exZh: "我們每天早上補新鮮水果。" },
      { w: "exchange", pos: "v./n.", zh: "交換；換貨", ex: "You can exchange it within seven days.", exZh: "您可以在七天內換貨。" },
      { w: "valid", pos: "adj.", zh: "有效的", ex: "This ticket is valid for one month.", exZh: "這張票一個月內有效。" },
      { w: "bulk", pos: "n./adj.", zh: "大量（的）", ex: "Buying in bulk saves money.", exZh: "大量購買可以省錢。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 4 廣播（圖表題）",
      questions: [
        {
          type: "p1", id: "d25l1", scene: "🧑‍💼🥫🥫🛒", sceneZh: "超市走道上，一名店員正在把罐頭擺上貨架，旁邊停著一台空的推車。",
          options: ["A customer is pushing a cart.", "Some cans are being opened.", "A cashier is counting money.", "A worker is putting cans on a shelf."],
          optionsZh: ["一位顧客正在推購物車。", "一些罐頭正在被打開。", "一名收銀員正在數錢。", "一名員工正在把罐頭放上架子。"],
          answer: 3, explain: "put cans on a shelf = 把罐頭放上架子。(A) 照片裡有推車，但沒有顧客在推；(B) 罐頭是被擺放，不是被打開（being opened）；(C) 照片中沒有收銀員。"
        },
        {
          type: "p2", id: "d25l2", prompt: "Is this coupon still valid?", promptZh: "這張優惠券還能用嗎？",
          options: ["No, it expired last week.", "Yes, a couple of people.", "In aisle five."],
          optionsZh: ["不行，它上週就過期了。", "是的，幾個人。", "在第五走道。"],
          answer: 0, explain: "Yes/No 問句，(A) 回答 No 並說明「上週過期」，完整合理。(B) 雖然有 Yes，但後面 a couple of（couple 和 coupon 發音相近）內容答非所問；(C) 回答地點。"
        },
        {
          type: "p2", id: "d25l3", prompt: "Where can I find the paper towels?", promptZh: "請問紙巾在哪裡？",
          options: ["They're on sale this week.", "I'd like to pay in cash.", "Aisle seven, next to the cleaning products."],
          optionsZh: ["它們這週特價。", "我想付現金。", "第七走道，在清潔用品旁邊。"],
          answer: 2, explain: "Where 問地點，(C) 說出走道和位置。(A) 是關於紙巾的資訊，但沒回答在哪裡；(B) 和問題無關。"
        },
        {
          type: "p4", id: "d25l4",
          context: "超市店內的廣播",
          graphic: "FreshMart — Weekly Deals\nAisle 2 | Coffee | 30% off\nAisle 4 | Paper products | 20% off\nAisle 6 | Rice (bulk bags) | Buy 1, get 1 free\nAisle 8 | Frozen pizza | 2 for $10",
          lines: [
            { who: "M", text: "Attention, FreshMart shoppers. Thank you for shopping with us today.", zh: "FreshMart 的顧客請注意，感謝您今天來購物。" },
            { who: "M", text: "This week, we have great deals throughout the store. Please check the deals board near the entrance.", zh: "本週全店都有超值優惠，請參考入口附近的優惠看板。" },
            { who: "M", text: "I'd especially like to tell you about our rice. Large bulk bags are buy one, get one free. It's a perfect chance to stock up.", zh: "我特別要介紹我們的米。大包裝的米買一送一，是囤貨的好機會。" },
            { who: "M", text: "Please note that this offer is only valid until Sunday.", zh: "請注意，這項優惠只到星期日有效。" },
            { who: "M", text: "Also, if you have a FreshMart member card, show it to the cashier to receive a coupon for your next visit.", zh: "另外，如果您有 FreshMart 會員卡，請出示給收銀員，即可獲得一張下次購物可用的優惠券。" }
          ],
          questions: [
            { id: "d25l4q1", q: "Where is the announcement being made?", qZh: "這則廣播是在哪裡播放的？",
              options: ["At a restaurant", "At a supermarket", "At a bank", "At a factory"],
              optionsZh: ["在餐廳", "在超市", "在銀行", "在工廠"],
              answer: 1, explain: "開頭 FreshMart shoppers（購物的顧客）、deals throughout the store、rice 都顯示是在超市。地點題通常在前一兩句就有線索。" },
            { id: "d25l4q2", q: "Look at the graphic. In which aisle is the item the speaker especially recommends?", qZh: "請看圖表。說話者特別推薦的商品在哪個走道？",
              options: ["Aisle 2", "Aisle 4", "Aisle 6", "Aisle 8"],
              optionsZh: ["第 2 走道", "第 4 走道", "第 6 走道", "第 8 走道"],
              answer: 2, explain: "說話者說 I'd especially like to tell you about our rice，但沒有說走道號碼。對照圖表，Rice 在 Aisle 6。圖表題就是要你用聽到的「商品名稱」去找圖上的「走道」。" },
            { id: "d25l4q3", q: "What can members receive?", qZh: "會員可以得到什麼？",
              options: ["A coupon for their next visit", "A free bag of rice", "A free cup of coffee", "A discount on pizza"],
              optionsZh: ["下次購物用的優惠券", "一包免費的米", "一杯免費咖啡", "披薩折扣"],
              answer: 0, explain: "最後一句：show it to the cashier to receive a coupon for your next visit。(B) 米買一送一是給所有顧客的優惠，不是會員專屬。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 雙篇閱讀",
      questions: [
        {
          type: "p5", id: "d25r1", q: "This store's prices are ------ than those of other retailers in the area.", qZh: "這家店的價格比這一帶其他零售商低。",
          options: ["lower", "low", "lowest", "lowly"], answer: 0,
          explain: "後面有 than → 比較級 lower。lowest 是最高級，要搭配 the；low 是原級，不能接 than。"
        },
        {
          type: "p5", id: "d25r2", q: "Saturday is usually the ------ day of the week for our cashiers.", qZh: "對我們的收銀員來說，星期六通常是一週中最忙的一天。",
          options: ["busy", "busier", "busiest", "busily"], answer: 2,
          explain: "the ___ day of the week（一週之中）有 the 和範圍 → 最高級 busiest。busier 要搭配 than；busily 是副詞，不能修飾名詞 day。"
        },
        {
          type: "p7", id: "d25r3", title: "Advertisement + E-mail",
          passages: [
            { label: "Advertisement", text: "Hanson Home Store — Spring Sale!\nMarch 1–15\n• 20% discount on all kitchen items\n• Buy cleaning supplies in bulk and save 30%\n• Free delivery on orders over $100\nBring this ad to any of our stores and receive a $10 coupon for your next purchase. Coupons are valid until April 30.\nItems bought on sale may be exchanged within 14 days with a receipt. Sale items cannot be returned for a refund." },
            { label: "E-mail", text: "To: customerservice@hansonhome.com\nFrom: Ben Walker\nDate: March 12\nSubject: Exchange request\n\nHello,\nOn March 5, I bought a set of kitchen knives at your Elm Street store during the Spring Sale. When I opened the box at home, I found that one knife was missing. I would like to exchange the set for a complete one, and I still have my receipt. Also, I live far from the Elm Street store. Can I go to your Hill Road store instead?\nThank you,\nBen Walker" }
          ],
          passageZh: "漢森家居——春季特賣！\n3 月 1 日至 15 日\n• 所有廚房用品打八折\n• 大量購買清潔用品省 30%\n• 訂單滿 100 美元免運費\n攜帶本廣告到任何一家分店，即可獲得一張 10 美元優惠券，下次購物可用。優惠券有效期限至 4 月 30 日。\n特價期間購買的商品，憑收據可在 14 天內換貨。特價商品不接受退貨退款。\n\n收件人：customerservice@hansonhome.com\n寄件人：班‧沃克\n日期：3 月 12 日\n主旨：換貨申請\n\n您好：\n3 月 5 日春季特賣期間，我在你們榆樹街分店買了一組廚房刀具。回家打開盒子後，我發現少了一把刀。我想換一組完整的，而且我還留著收據。另外，我住得離榆樹街分店很遠，可以改去你們山路分店嗎？\n謝謝\n班‧沃克",
          questions: [
            { id: "d25r3q1", q: "What is NOT mentioned as part of the sale?", qZh: "下列何者「不是」特賣活動的內容？",
              options: ["A discount on kitchen items", "A free gift for every customer", "Free delivery for large orders", "Savings on bulk cleaning supplies"], answer: 1,
              explain: "NOT 題要一一刪去：(A) 20% discount on all kitchen items、(C) Free delivery on orders over $100、(D) cleaning supplies in bulk 都有寫。廣告送的是「優惠券」，而且要帶廣告來才有，沒有「每位顧客都送禮物」，所以選 (B)。" },
            { id: "d25r3q2", q: "What is the problem with Mr. Walker's purchase?", qZh: "沃克先生買的東西有什麼問題？",
              options: ["It was delivered late.", "It was the wrong color.", "It was too expensive.", "Part of it was missing."], answer: 3,
              explain: "E-mail：I found that one knife was missing（少了一把刀）→ Part of it was missing。其他選項文中都沒提到。" },
            { id: "d25r3q3", q: "What will Mr. Walker most likely be able to do?", qZh: "沃克先生最可能可以怎麼做？",
              options: ["Exchange the knives", "Get a full refund", "Receive free delivery", "Return the knives without a receipt"], answer: 0,
              explain: "要綜合兩篇：他 3 月 5 日特價時購買、3 月 12 日寫信，在 14 天內，而且有收據 → 符合廣告的換貨規定。(B) 廣告寫特價商品不能退款；(D) 換貨需要收據。" },
            { id: "d25r3q4", q: "What does Mr. Walker ask about?", qZh: "沃克先生詢問了什麼？",
              options: ["The price of a knife set", "The date of the next sale", "Visiting a different store", "Getting a new receipt"], answer: 2,
              explain: "最後他問 Can I go to your Hill Road store instead?（可以改去山路分店嗎？）→ 去另一家分店。instead（改為）是常見線索字。" }
          ]
        }
      ]
    }
  },

  {
    day: 26,
    title: "求職面試",
    minutes: 15,
    tips: {
      listening: "Part 3 問「關於某人，提到了什麼？」時，對話常會一次比較兩個人（例如兩位應徵者），一定要把「誰有什麼條件」對好，不要張冠李戴。",
      reading: "動名詞 vs 不定詞：介系詞（for / about / of…）後面一律接 V-ing；decide / plan / want / hope 後面接 to V。訊息串的「意圖題」要看那句話前後的對話才知道意思。"
    },
    words: [
      { w: "candidate", pos: "n.", zh: "候選人；應徵者", ex: "We interviewed three candidates today.", exZh: "我們今天面試了三位應徵者。" },
      { w: "qualified", pos: "adj.", zh: "符合資格的；能勝任的", ex: "She is qualified for the job.", exZh: "她能勝任這份工作。" },
      { w: "experience", pos: "n.", zh: "經驗", ex: "He has five years of sales experience.", exZh: "他有五年的業務經驗。" },
      { w: "reference", pos: "n.", zh: "推薦人；推薦信；參考", ex: "Please list two references on the form.", exZh: "請在表格上列出兩位推薦人。" },
      { w: "requirement", pos: "n.", zh: "必要條件；要求", ex: "A driver's license is a requirement.", exZh: "駕照是必要條件。" },
      { w: "apply", pos: "v.", zh: "申請；應徵", ex: "You can apply for the job online.", exZh: "你可以在線上應徵這份工作。" },
      { w: "job opening", pos: "n.", zh: "職缺", ex: "We have a job opening in accounting.", exZh: "我們會計部門有一個職缺。" },
      { w: "full-time", pos: "adj.", zh: "全職的", ex: "This is a full-time position.", exZh: "這是一個全職職位。" },
      { w: "part-time", pos: "adj.", zh: "兼職的", ex: "Many students work part-time.", exZh: "很多學生打工兼職。" },
      { w: "degree", pos: "n.", zh: "學位", ex: "She has a degree in business.", exZh: "她擁有商學學位。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 3 對話",
      questions: [
        {
          type: "p1", id: "d26l1", scene: "👩‍💼📄🤝👨‍💼", sceneZh: "面試室裡，一名女子把一份文件遞給坐在桌子對面的男子。",
          options: ["The man is writing on a board.", "The woman is putting on a jacket.", "The woman is handing a document to the man.", "They're walking out of the office."],
          optionsZh: ["男子正在白板上寫字。", "女子正在穿夾克。", "女子正把一份文件遞給男子。", "他們正走出辦公室。"],
          answer: 2, explain: "hand A to B = 把 A 遞給 B，document 是 Day 1 的單字。(B) put on 是「正在穿上」的動作，照片中她只是穿著，沒有在穿；(D) 他們是坐著，不是走出去。"
        },
        {
          type: "p2", id: "d26l2", prompt: "How many years of experience do you have?", promptZh: "您有幾年的經驗？",
          options: ["About two hours ago.", "I've worked in sales for five years.", "Yes, it was a great experience."],
          optionsZh: ["大約兩小時前。", "我做業務做了五年。", "是的，那是很棒的經驗。"],
          answer: 1, explain: "How many years 問「幾年」，(B) for five years 直接回答。(A) 是時間點（ago），不是經驗年數；(C) Wh- 問句不能用 Yes 回答，又重複 experience。"
        },
        {
          type: "p2", id: "d26l3", prompt: "Is the job opening full-time or part-time?", promptZh: "這個職缺是全職還是兼職？",
          options: ["Yes, it's open now.", "The store opens at nine.", "It's full-time, Monday to Friday."],
          optionsZh: ["是的，現在有開放。", "店九點開門。", "是全職，星期一到星期五。"],
          answer: 2, explain: "A or B 選擇疑問句，要從兩者中選一個回答，不能用 Yes/No，所以 (A) 錯。(B) opens 和 opening 字形相似，是陷阱。(C) 選了 full-time 並補充上班日，正確。"
        },
        {
          type: "p3", id: "d26l4",
          context: "人資人員與部門主管討論應徵者",
          lines: [
            { who: "W", text: "Mr. Lopez, we've finished the interviews for the accountant position. Two candidates are very qualified.", zh: "羅培茲先生，會計職位的面試已經結束了。有兩位應徵者非常符合資格。" },
            { who: "M", text: "Good. Who do you think is better?", zh: "很好。妳覺得哪一位比較好？" },
            { who: "W", text: "Well, Emma Clark has a degree in accounting and six years of experience. Ryan Hughes has less experience, but he speaks three languages.", zh: "嗯，艾瑪‧克拉克有會計學位和六年經驗。萊恩‧休斯的經驗比較少，但他會說三種語言。" },
            { who: "M", text: "Since we work with many overseas clients, languages are important.", zh: "因為我們和很多海外客戶合作，語言能力很重要。" },
            { who: "W", text: "I agree. But before we decide, I'd like to call their references.", zh: "我同意。不過在決定之前，我想先打電話給他們的推薦人。" },
            { who: "M", text: "All right. Please let me know what they say by Wednesday.", zh: "好的。請在星期三前告訴我他們怎麼說。" }
          ],
          questions: [
            { id: "d26l4q1", q: "What position are the speakers discussing?", qZh: "說話者在討論哪個職位？",
              options: ["Sales manager", "Language teacher", "Receptionist", "Accountant"],
              optionsZh: ["業務經理", "語言老師", "接待人員", "會計"],
              answer: 3, explain: "第一句就說 the interviews for the accountant position。(B) languages 有出現，但那是應徵者的能力，不是職位。" },
            { id: "d26l4q2", q: "What is mentioned about Ryan Hughes?", qZh: "關於萊恩‧休斯，提到了什麼？",
              options: ["He has a degree in accounting.", "He speaks three languages.", "He has six years of experience.", "He works with overseas clients."],
              optionsZh: ["他有會計學位。", "他會說三種語言。", "他有六年經驗。", "他和海外客戶合作。"],
              answer: 1, explain: "Ryan Hughes has less experience, but he speaks three languages。(A)(C) 是 Emma Clark 的條件，這就是「張冠李戴」陷阱；(D) 和海外客戶合作的是說話者的公司。" },
            { id: "d26l4q3", q: "What will the woman do next?", qZh: "女子接下來會做什麼？",
              options: ["Contact the candidates' references", "Schedule more interviews", "Post a new job opening", "Hire Emma Clark"],
              optionsZh: ["聯絡應徵者的推薦人", "安排更多面試", "張貼新職缺", "僱用艾瑪‧克拉克"],
              answer: 0, explain: "女子說 before we decide, I'd like to call their references → 聯絡推薦人（call 換成 contact）。(D) 他們還沒有做決定。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 訊息串",
      questions: [
        {
          type: "p5", id: "d26r1", q: "Ms. Patel decided ------ for the marketing position.", qZh: "帕特爾小姐決定應徵行銷職位。",
          options: ["applying", "to apply", "applied", "apply"], answer: 1,
          explain: "decide 後面接不定詞 to V → decided to apply。decide 不接 V-ing，所以 (A) 是陷阱。"
        },
        {
          type: "p5", id: "d26r2", q: "Thank you for ------ the time to meet with us yesterday.", qZh: "謝謝您昨天撥空和我們見面。",
          options: ["take", "to take", "taken", "taking"], answer: 3,
          explain: "for 是介系詞，介系詞後面要接動名詞 V-ing → taking。Thank you for + V-ing 是固定用法。"
        },
        {
          type: "p7", id: "d26r3", title: "Text-message chain",
          passages: [
            { label: "Text-message chain", text: "Jason Wu (10:12 A.M.): Hi Mina, are you still looking for a part-time job?\nMina Kang (10:14 A.M.): Yes! Why?\nJason Wu (10:15 A.M.): Our bookstore has a job opening for weekend staff. The main requirement is good customer service skills. No degree is needed.\nMina Kang (10:17 A.M.): That sounds perfect. I worked at a café for two years.\nJason Wu (10:18 A.M.): Great. Applications are on our website. Feel free to list me as a reference.\nMina Kang (10:20 A.M.): Thanks so much! I'll fill out the form tonight." }
          ],
          passageZh: "吳傑森（上午 10:12）：嗨，美娜，妳還在找兼職工作嗎？\n姜美娜（上午 10:14）：對啊！怎麼了？\n吳傑森（上午 10:15）：我們書店有週末員工的職缺。主要條件是要有良好的顧客服務能力，不需要學位。\n姜美娜（上午 10:17）：聽起來很適合我。我在咖啡廳工作過兩年。\n吳傑森（上午 10:18）：太好了。申請表在我們的網站上。妳可以把我列為推薦人。\n姜美娜（上午 10:20）：太感謝了！我今晚就去填表。",
          questions: [
            { id: "d26r3q1", q: "Why did Mr. Wu contact Ms. Kang?", qZh: "吳先生為什麼聯絡姜小姐？",
              options: ["To ask her to work full-time", "To invite her to a café", "To ask her for a reference", "To tell her about a job"], answer: 3,
              explain: "他問她是否還在找兼職，接著說 Our bookstore has a job opening → 告訴她職缺消息。(A) 是 part-time 不是 full-time；(C) 是吳先生願意當她的推薦人，不是向她要推薦。" },
            { id: "d26r3q2", q: "What is the main requirement for the job?", qZh: "這份工作的主要條件是什麼？",
              options: ["Customer service skills", "A university degree", "Two years of experience", "Weekday availability"], answer: 0,
              explain: "10:15 的訊息：The main requirement is good customer service skills. No degree is needed。(C) 兩年是姜小姐自己的咖啡廳經驗，不是條件；(D) 職缺是週末班。" },
            { id: "d26r3q3", q: "At 10:20 A.M., what does Ms. Kang mean when she writes, \"I'll fill out the form tonight\"?", qZh: "上午 10:20，姜小姐寫「我今晚就去填表」，意思是什麼？",
              options: ["She will visit the bookstore.", "She will call the manager.", "She will apply for the job.", "She will write a reference."], answer: 2,
              explain: "前一則訊息說 Applications are on our website（申請表在網站上），所以「填表」就是去應徵這份工作。意圖題一定要看前一則訊息。" }
          ]
        }
      ]
    }
  },

  {
    day: 27,
    title: "物流與包裹",
    minutes: 15,
    tips: {
      listening: "電話留言（Part 4）的固定結構：① 我是誰、打給誰 ② 為什麼打來（問題）③ 接下來怎麼處理 ④ 請你做什麼（常有電話號碼）。先看題目就能預測每題答案在哪一段。",
      reading: "數量詞：each / every + 單數名詞；all / few / many + 複數名詞；little / much + 不可數名詞。雙篇的「價錢題」常要拿第二篇的選擇去第一篇的價目表找答案。"
    },
    words: [
      { w: "tracking", pos: "n.", zh: "追蹤（貨件）", ex: "Enter your tracking number on our website.", exZh: "請在我們的網站輸入您的追蹤號碼。" },
      { w: "package", pos: "n.", zh: "包裹", ex: "Your package will arrive tomorrow.", exZh: "您的包裹明天會送到。" },
      { w: "courier", pos: "n.", zh: "快遞員；快遞公司", ex: "A courier picked up the documents.", exZh: "一位快遞員來收走了文件。" },
      { w: "express", pos: "adj./n.", zh: "快遞的；快捷（服務）", ex: "Send the contract by express mail.", exZh: "請用快捷郵件寄送合約。" },
      { w: "damaged", pos: "adj.", zh: "損壞的", ex: "The box was damaged during shipping.", exZh: "箱子在運送途中受損了。" },
      { w: "fragile", pos: "adj.", zh: "易碎的", ex: "Handle this fragile item carefully.", exZh: "請小心處理這件易碎物品。" },
      { w: "address", pos: "n./v.", zh: "地址；處理（問題）", ex: "Please write your address clearly.", exZh: "請清楚寫下您的地址。" },
      { w: "label", pos: "n./v.", zh: "標籤；貼標籤", ex: "Put a label on each box.", exZh: "在每個箱子上貼標籤。" },
      { w: "dispatch", pos: "v./n.", zh: "發送；派遣", ex: "Orders are dispatched within one day.", exZh: "訂單在一天內發貨。" },
      { w: "signature", pos: "n.", zh: "簽名", ex: "A signature is required on delivery.", exZh: "送達時需要簽名。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 4 電話留言",
      questions: [
        {
          type: "p1", id: "d27l1", scene: "🚚👨📦", sceneZh: "一名快遞員正從貨車後方搬下一個箱子。",
          options: ["A man is opening a package.", "A man is unloading a box from a truck.", "A man is driving a truck.", "Some boxes are being wrapped."],
          optionsZh: ["一名男子正在拆包裹。", "一名男子正從卡車上卸下一個箱子。", "一名男子正在開卡車。", "一些箱子正在被包裝。"],
          answer: 1, explain: "unload = 卸貨，從車上搬下來。(C) 照片有卡車，但他不是在開車（drive），又是名詞對、動詞錯的陷阱；(A) 他是搬箱子，不是拆開。"
        },
        {
          type: "p2", id: "d27l2", prompt: "Has my package been delivered yet?", promptZh: "我的包裹送到了嗎？",
          options: ["Let me check the tracking information.", "It's a large package.", "Yes, I packed it myself."],
          optionsZh: ["我查一下追蹤資訊。", "那是個大包裹。", "是的，我自己打包的。"],
          answer: 0, explain: "(A) 「我查一下」是 Part 2 很常見的間接正解。(B) 重複 package 但答非所問；(C) packed（打包）和 package 發音相近，而且回答的是誰打包，不是有沒有送到。"
        },
        {
          type: "p2", id: "d27l3", prompt: "Should we send this by express mail or regular mail?", promptZh: "這個我們要用快捷郵件還是一般郵件寄？",
          options: ["Yes, please send it.", "Express, since the client needs it tomorrow.", "At the post office."],
          optionsZh: ["是的，請寄出。", "快捷，因為客戶明天就要。", "在郵局。"],
          answer: 1, explain: "A or B 選擇疑問句，(B) 選了 express 並說明原因。(A) 選擇疑問句不能用 Yes 回答；(C) 回答地點，答非所問。"
        },
        {
          type: "p4", id: "d27l4",
          context: "快遞公司留給收件人的電話語音留言",
          lines: [
            { who: "M", text: "Hello, this is Carlos from Speedy Courier, calling for Ms. Helen Wright.", zh: "您好，我是極速快遞的卡洛斯，要找海倫‧萊特小姐。" },
            { who: "M", text: "I tried to deliver a package to your office at 25 Pine Street this morning, but no one was there.", zh: "我今天早上試著把包裹送到您位於松樹街 25 號的辦公室，但沒有人在。" },
            { who: "M", text: "Because the package is marked fragile, it needs a signature, so I couldn't leave it at the door.", zh: "因為包裹標示為易碎品，需要簽收，所以我不能把它放在門口。" },
            { who: "M", text: "I'll try again tomorrow between two and four in the afternoon.", zh: "我明天下午兩點到四點之間會再送一次。" },
            { who: "M", text: "If that time doesn't work for you, please call us at five five five, zero one eight seven, and give your tracking number.", zh: "如果那個時間不方便，請撥 555-0187 給我們，並提供您的追蹤號碼。" }
          ],
          questions: [
            { id: "d27l4q1", q: "Who most likely is the speaker?", qZh: "說話者最可能是誰？",
              options: ["A delivery person", "A receptionist", "A store manager", "A building owner"],
              optionsZh: ["送貨員", "接待人員", "店經理", "大樓房東"],
              answer: 0, explain: "他是 Speedy Courier 的人，而且說 I tried to deliver a package → 送貨員。身分題的線索通常在第一、二句。" },
            { id: "d27l4q2", q: "Why couldn't the package be left at the door?", qZh: "為什麼包裹不能放在門口？",
              options: ["The address was wrong.", "The package was damaged.", "The office was closed for a holiday.", "A signature was required."],
              optionsZh: ["地址錯了。", "包裹損壞了。", "辦公室因假日關閉。", "需要簽名。"],
              answer: 3, explain: "it needs a signature, so I couldn't leave it at the door。(B) 包裹是 fragile（易碎），不是 damaged（已損壞），兩個字要分清楚；(C) 只說沒人在，沒說是假日。" },
            { id: "d27l4q3", q: "What should Ms. Wright do if tomorrow afternoon is not convenient?", qZh: "如果明天下午不方便，萊特小姐應該怎麼做？",
              options: ["Visit the courier office", "Send an e-mail", "Call the company", "Change her address online"],
              optionsZh: ["去快遞公司", "寄電子郵件", "打電話給公司", "在線上更改地址"],
              answer: 2, explain: "最後一句：If that time doesn't work for you, please call us → 打電話給公司。doesn't work for you（不方便）被題目換成 not convenient。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 雙篇閱讀",
      questions: [
        {
          type: "p5", id: "d27r1", q: "------ package must have a shipping label on the top.", qZh: "每個包裹的上方都必須貼有運送標籤。",
          options: ["All", "Few", "Each", "Little"], answer: 2,
          explain: "空格後是單數名詞 package（沒有加 s）→ each + 單數名詞。All 和 Few 後面要接複數（all packages）；Little 接不可數名詞。"
        },
        {
          type: "p5", id: "d27r2", q: "Unfortunately, there is ------ space left in the warehouse this week.", qZh: "很可惜，這週倉庫裡幾乎沒有剩餘空間了。",
          options: ["little", "few", "many", "every"], answer: 0,
          explain: "space（空間）是不可數名詞，動詞也用 is → little（幾乎沒有）。few / many 要接複數可數名詞；Unfortunately（很可惜）也提示是「很少」的意思。"
        },
        {
          type: "p7", id: "d27r3", title: "Web page + E-mail",
          passages: [
            { label: "Web page", text: "QuickShip Express — Shipping Options\nStandard: Delivery in 5–7 business days — $8\nExpress: Delivery in 2 business days — $20\nOvernight: Delivery the next business day — $35\nAll packages include online tracking. For fragile items, please add our Careful Handling service for $5. We are not responsible for damaged items if this service is not added.\nPackages are dispatched from our warehouse at 4 P.M. every weekday." },
            { label: "E-mail", text: "To: support@quickship.com\nFrom: Olivia Grant\nDate: June 9\nSubject: Damaged package\n\nDear QuickShip,\nI sent a glass vase to my sister using your Express service on June 4. When it arrived, the vase was broken. The tracking number is QS48213. I did not add the Careful Handling service because I did not know about it. However, I wrapped the vase very carefully. Could you tell me if I can receive any compensation?\nOlivia Grant" }
          ],
          passageZh: "QuickShip 快遞——運送方式\n標準：5–7 個工作天送達——8 美元\n快捷：2 個工作天送達——20 美元\n隔夜：下一個工作天送達——35 美元\n所有包裹都包含線上追蹤。易碎物品請加購「小心處理」服務，費用 5 美元。若未加購此服務，物品損壞我們恕不負責。\n包裹於每個工作日下午 4 點從倉庫發出。\n\n收件人：support@quickship.com\n寄件人：奧莉薇亞‧葛蘭特\n日期：6 月 9 日\n主旨：包裹損壞\n\nQuickShip 您好：\n我在 6 月 4 日用你們的快捷服務寄了一個玻璃花瓶給我妹妹。送到時花瓶破了。追蹤號碼是 QS48213。我沒有加購「小心處理」服務，因為我不知道有這項服務。不過我把花瓶包得非常仔細。請問我能得到任何賠償嗎？\n奧莉薇亞‧葛蘭特",
          questions: [
            { id: "d27r3q1", q: "What is the purpose of the Web page?", qZh: "這個網頁的目的是什麼？",
              options: ["To advertise a new warehouse", "To explain shipping choices", "To announce a price increase", "To hire delivery drivers"], answer: 1,
              explain: "標題 Shipping Options，內容列出三種運送方式和價格 → 說明運送選項。warehouse 只出現在最後一句的發貨時間，不是目的。" },
            { id: "d27r3q2", q: "How much did Ms. Grant most likely pay for shipping?", qZh: "葛蘭特小姐最可能付了多少運費？",
              options: ["$5", "$8", "$35", "$20"], answer: 3,
              explain: "要綜合兩篇：E-mail 說她用 Express service，再看網頁 Express 是 $20。她沒加購 Careful Handling，所以不用再加 $5。" },
            { id: "d27r3q3", q: "What does Ms. Grant say about the vase?", qZh: "關於花瓶，葛蘭特小姐說了什麼？",
              options: ["She bought it from QuickShip.", "She wrapped it carefully.", "It was sent overnight.", "It arrived late."], answer: 1,
              explain: "E-mail：However, I wrapped the vase very carefully。(C) 她用的是 Express 不是 Overnight；(D) 她只說花瓶破了，沒說晚到。" },
            { id: "d27r3q4", q: "What will QuickShip most likely tell Ms. Grant?", qZh: "QuickShip 最可能怎麼回覆葛蘭特小姐？",
              options: ["It is not responsible for the damage.", "It will send her a new vase.", "It will refund the full price of the vase.", "It needs her new address."], answer: 0,
              explain: "綜合兩篇：網頁寫 We are not responsible for damaged items if this service is not added，而她說自己沒加購 Careful Handling → 公司最可能表示不負責賠償。這是「推論題」，要用規定去套用到她的情況。" }
          ]
        }
      ]
    }
  },

  {
    day: 28,
    title: "常用副詞與片語",
    minutes: 15,
    tips: {
      listening: "今天的副詞常是 Part 3/4 的關鍵線索：unfortunately 後面是壞消息、additionally 後面是「另外一件事」（常考請求或下一步）、immediately 表示馬上要做。聽到這些字要特別注意後面的內容。",
      reading: "三篇閱讀：先看題目，標出要找的是哪一篇的資訊。價錢題常要「廣告的原價＋表格上的日期＋折扣條件」三者合起來算。"
    },
    words: [
      { w: "approximately", pos: "adv.", zh: "大約", ex: "The trip takes approximately two hours.", exZh: "這趟路程大約需要兩小時。" },
      { w: "immediately", pos: "adv.", zh: "立刻", ex: "Please reply to the client immediately.", exZh: "請立刻回覆客戶。" },
      { w: "previously", pos: "adv.", zh: "先前；以前", ex: "She previously worked in Singapore.", exZh: "她之前在新加坡工作。" },
      { w: "currently", pos: "adv.", zh: "目前", ex: "The manager is currently on vacation.", exZh: "經理目前正在休假。" },
      { w: "recently", pos: "adv.", zh: "最近", ex: "We recently moved to a new office.", exZh: "我們最近搬到新辦公室。" },
      { w: "temporarily", pos: "adv.", zh: "暫時地", ex: "The elevator is temporarily out of service.", exZh: "電梯暫停使用。" },
      { w: "unfortunately", pos: "adv.", zh: "不幸地；很可惜", ex: "Unfortunately, the flight was canceled.", exZh: "很可惜，班機取消了。" },
      { w: "additionally", pos: "adv.", zh: "此外", ex: "Additionally, lunch will be provided.", exZh: "此外，會提供午餐。" },
      { w: "regarding", pos: "prep.", zh: "關於", ex: "I'm calling regarding your order.", exZh: "我打來是關於您的訂單。" },
      { w: "according to", pos: "prep.", zh: "根據", ex: "According to the report, sales increased.", exZh: "根據報告，銷售額增加了。" }
    ],
    listening: {
      part: "Part 1 照片＋Part 2 應答＋Part 3 對話（圖表題）",
      questions: [
        {
          type: "p1", id: "d28l1", scene: "🏢🚧🚪", sceneZh: "大樓入口前放著施工告示牌和三角錐，入口暫時封閉，照片中沒有人。",
          options: ["The entrance is temporarily blocked.", "Some workers are repairing a door.", "People are entering the building.", "A sign is being painted."],
          optionsZh: ["入口暫時被擋住了。", "一些工人正在修門。", "人們正在走進大樓。", "一塊告示牌正在被油漆。"],
          answer: 0, explain: "照片中沒有人，只有擋住入口的告示牌和三角錐 → is blocked（被擋住的狀態）。(B)(C) 都有人物動作；(D) is being painted 需要有人正在油漆，沒人的照片通常不會是 is being。"
        },
        {
          type: "p2", id: "d28l2", prompt: "When did you last update the customer list?", promptZh: "你上次更新客戶名單是什麼時候？",
          options: ["Yes, it's the latest version.", "A list of customers.", "Just recently, on Monday."],
          optionsZh: ["是的，這是最新版本。", "一份客戶名單。", "就在最近，星期一。"],
          answer: 2, explain: "When 問時間，(C) 回答「最近，星期一」。(A) 用 Yes 回答 Wh- 問句，latest 又和 last 相似；(B) 重複 list 和 customer，答非所問。"
        },
        {
          type: "p2", id: "d28l3", prompt: "The printer on the third floor is currently out of order.", promptZh: "三樓的印表機目前故障了。",
          options: ["Then I'll use the one on the second floor.", "I ordered it online.", "Three copies, please."],
          optionsZh: ["那我去用二樓的那台。", "我是在網路上訂的。", "請印三份。"],
          answer: 0, explain: "陳述句的回應：(A) 說出替代方案，最自然。(B) ordered 和 out of order 的 order 重複但意思不同；(C) three 和 third 發音相近，是陷阱。"
        },
        {
          type: "p3", id: "d28l4",
          context: "兩位同事在討論客戶來訪的會議安排",
          graphic: "Fifth-Floor Room Schedule — Friday\nRoom A | 9:00–12:00 | Sales Team\nRoom B | Open all morning\nRoom C | 9:00–11:30 | Training\nRoom D | Open after 1:00",
          lines: [
            { who: "M", text: "Ayumi, the client from Berlin is arriving on Friday morning. We need a room for the meeting regarding the new contract.", zh: "亞由美，柏林的客戶星期五早上會到。我們需要一間會議室來開關於新合約的會。" },
            { who: "W", text: "Unfortunately, our usual meeting room is temporarily closed for repairs.", zh: "很可惜，我們平常用的會議室暫時因為整修關閉了。" },
            { who: "M", text: "Oh, right. What about the rooms on the fifth floor? We'll need approximately two hours, starting at ten.", zh: "喔，對。那五樓的會議室呢？我們大約需要兩個小時，十點開始。" },
            { who: "W", text: "Let me check the schedule. Only one room is open in the morning. I'll book it immediately.", zh: "我查一下時間表。早上只有一間是空的，我馬上預約。" },
            { who: "M", text: "Thanks. Additionally, could you order some coffee and sandwiches for the meeting?", zh: "謝謝。另外，可以請妳幫會議訂一些咖啡和三明治嗎？" },
            { who: "W", text: "Sure. I'll call the café downstairs this afternoon.", zh: "當然。我今天下午會打電話給樓下的咖啡店。" }
          ],
          questions: [
            { id: "d28l4q1", q: "What is the meeting about?", qZh: "這場會議是關於什麼？",
              options: ["A training program", "A new employee", "A new contract", "Office repairs"],
              optionsZh: ["一個訓練課程", "一位新員工", "一份新合約", "辦公室整修"],
              answer: 2, explain: "男子說 the meeting regarding the new contract（regarding = 關於）。(D) repairs 是會議室關閉的原因，不是會議主題；(A) Training 只出現在圖表上。" },
            { id: "d28l4q2", q: "Look at the graphic. Which room will the speakers most likely use?", qZh: "請看圖表。說話者最可能使用哪一間會議室？",
              options: ["Room A", "Room B", "Room C", "Room D"],
              optionsZh: ["A 室", "B 室", "C 室", "D 室"],
              answer: 1, explain: "他們需要從十點開始約兩小時，女子說 Only one room is open in the morning。對照圖表，整個早上都空著的是 Room B。(D) 雖然也是 Open，但要下午一點以後，時間不符。" },
            { id: "d28l4q3", q: "What does the man ask the woman to do?", qZh: "男子請女子做什麼？",
              options: ["Call the client", "Repair the meeting room", "Print the contract", "Order some food"],
              optionsZh: ["打電話給客戶", "修理會議室", "列印合約", "訂一些食物"],
              answer: 3, explain: "聽到 Additionally, could you...? 就是請求：order some coffee and sandwiches → 訂食物。(A) 女子要打電話的是咖啡店，不是客戶。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 7 三篇閱讀",
      questions: [
        {
          type: "p5", id: "d28r1", q: "Please contact the technical support team ------ if your password does not work.", qZh: "如果你的密碼無法使用，請立刻聯絡技術支援團隊。",
          options: ["immediate", "immediacy", "immediateness", "immediately"], answer: 3,
          explain: "句子已經有完整的「動詞 contact ＋ 受詞 the technical support team」，空格是修飾動詞的副詞 → immediately。immediate 是形容詞，要放在名詞前面。"
        },
        {
          type: "p5", id: "d28r2", q: "------ to the weather forecast, the outdoor event will be held as planned.", qZh: "根據氣象預報，戶外活動將照原定計畫舉行。",
          options: ["Accordingly", "According", "Accords", "Accord"], answer: 1,
          explain: "according to 是固定片語「根據」，後面接名詞。Accordingly 是副詞「因此」，後面不接 to。"
        },
        {
          type: "p7", id: "d28r3", title: "Advertisement + Form + E-mail",
          passages: [
            { label: "Advertisement", text: "Brightway Language School\nImprove your business English! Our evening courses are currently accepting new students.\n• Business E-mail Writing — Tuesdays, 7:00–9:00 P.M. — $180\n• Presentation Skills — Wednesdays, 7:00–9:00 P.M. — $220\n• TOEIC Preparation — Thursdays, 6:30–8:30 P.M. — $200\nAll courses last eight weeks and begin in the first week of September. Students who register before August 20 receive a 10% discount." },
            { label: "Form", text: "Brightway Language School — Registration Form\nName: Wei-Ting Lin\nCompany: Norland Trading\nCourse: TOEIC Preparation\nDate of registration: August 16\nPreviously studied at Brightway?: No\nPayment method: Credit card" },
            { label: "E-mail", text: "To: Wei-Ting Lin\nFrom: Kenji Mori\nDate: August 25\nSubject: Your course\n\nDear Ms. Lin,\nThank you for registering with Brightway. Unfortunately, the teacher of your course recently moved to another city, so the class will start one week later than planned while we find a new teacher. The day, time, and classroom will not change. We are sorry for any inconvenience. Additionally, we will give you a free practice test book on the first day of class.\nRegards,\nKenji Mori, Brightway Language School" }
          ],
          passageZh: "明道語言學校\n提升您的商務英文！我們的夜間課程目前正在招收新學員。\n• 商務電子郵件寫作——每週二晚上 7:00–9:00——180 美元\n• 簡報技巧——每週三晚上 7:00–9:00——220 美元\n• 多益準備——每週四晚上 6:30–8:30——200 美元\n所有課程為期八週，九月第一週開課。8 月 20 日前報名的學員可享九折優惠。\n\n明道語言學校——報名表\n姓名：林薇婷\n公司：諾蘭貿易\n課程：多益準備\n報名日期：8 月 16 日\n以前是否在明道上過課？：否\n付款方式：信用卡\n\n收件人：林薇婷\n寄件人：森健二\n日期：8 月 25 日\n主旨：您的課程\n\n林小姐您好：\n感謝您報名明道。很抱歉，您課程的老師最近搬到別的城市，因此在我們尋找新老師期間，課程將比原定時間晚一週開始。上課的星期、時間和教室都不變。造成不便敬請見諒。此外，上課第一天我們會送您一本免費的模擬試題書。\n敬上\n明道語言學校 森健二",
          questions: [
            { id: "d28r3q1", q: "What is indicated about the courses?", qZh: "關於這些課程，文中提到什麼？",
              options: ["They are held on weekends.", "They are only for beginners.", "They last eight weeks.", "They are taught online."], answer: 2,
              explain: "廣告：All courses last eight weeks。課程都在週二到週四晚上，不是週末，所以 (A) 錯；(B)(D) 文中沒有提到。" },
            { id: "d28r3q2", q: "How much did Ms. Lin most likely pay for her course?", qZh: "林小姐最可能付了多少學費？",
              options: ["$180", "$200", "$220", "$190"], answer: 0,
              explain: "要綜合廣告和報名表：她報名 TOEIC Preparation（$200），報名日期 8 月 16 日，在 8 月 20 日前，可打九折 → $200 × 0.9 = $180。(B) 是沒打折的原價，是陷阱；$180 剛好也是寫作課的價格，別被混淆。" },
            { id: "d28r3q3", q: "According to the e-mail, why will the class start later?", qZh: "根據電子郵件，課程為什麼會延後開始？",
              options: ["The classroom is being repaired.", "Not enough students registered.", "The class time was changed.", "The teacher moved away."], answer: 3,
              explain: "E-mail：the teacher of your course recently moved to another city → 老師搬走了。(A)(C) 信中說教室和時間都不變（will not change）。" },
            { id: "d28r3q4", q: "What is true about Ms. Lin?", qZh: "關於林小姐，何者正確？",
              options: ["She has studied at Brightway before.", "She will receive a free book.", "She works for Brightway.", "She will pay in cash."], answer: 1,
              explain: "E-mail 最後：we will give you a free practice test book → 她會拿到免費的書。(A) 報名表寫 Previously studied: No；(C) 她在 Norland Trading 工作；(D) 付款方式是信用卡。" }
          ]
        }
      ]
    }
  }
);
