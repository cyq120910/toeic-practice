// TOEIC 每日 15 分鐘 — 題庫 Day 29–30（原創題目）
window.LESSONS.push(
  {
    day: 29,
    title: "迷你模擬考 A",
    minutes: 25,
    tips: {
      listening: "Part 3/4 在音檔開始前先快速看完 3 題題目，圈出關鍵字（who / where / what will…）；有圖表的題目先看圖表欄位。一題聽不懂就先猜一個，馬上把注意力移到下一題，不要卡住。",
      reading: "時間分配：Part 5 每題約 20–30 秒，先看選項判斷是詞性、時態還是介系詞題；Part 6、Part 7 留比較多時間。不會的題目先猜一個答案、做記號，最後有時間再回來看，絕對不要留空白。"
    },
    words: [],
    listening: {
      part: "Part 1–4 聽力模擬",
      questions: [
        {
          type: "p1", id: "d29l1", scene: "👩🧳✈️", sceneZh: "一名女子在機場航廈裡拉著行李箱走路。",
          options: ["She's putting her luggage on a shelf.", "She's boarding a bus.", "She's pulling a suitcase through a terminal.", "She's opening a suitcase."],
          optionsZh: ["她正把行李放到架子上。", "她正在搭上公車。", "她正拉著行李箱走過航廈。", "她正在打開行李箱。"],
          answer: 2, explain: "pull a suitcase = 拉行李箱，terminal = 航廈。(A)(D) 用了照片裡有的行李（luggage / suitcase），但動作 put（放）、open（打開）是錯的；(B) 照片在機場，不是上公車。"
        },
        {
          type: "p1", id: "d29l2", scene: "🪑🪑🪑🪑🟫", sceneZh: "會議室裡，幾張椅子整齊地圍著一張空桌子擺放，照片中沒有人。",
          options: ["Some chairs have been arranged around a table.", "Some chairs are being stacked.", "A man is setting up a projector.", "The table is covered with documents."],
          optionsZh: ["一些椅子已被排放在桌子四周。", "一些椅子正在被堆疊。", "一名男子正在架設投影機。", "桌上堆滿了文件。"],
          answer: 0, explain: "have been arranged = 已經被排好（狀態），適合沒有人的照片。(B) is being stacked 表示「有人正在疊」，照片沒有人；(C) 照片裡沒有男子；(D) 桌子是空的，沒有文件。"
        },
        {
          type: "p2", id: "d29l3", prompt: "Where should I put these boxes of merchandise?", promptZh: "這些商品箱子我該放在哪裡？",
          options: ["About twenty boxes.", "In the back of the warehouse.", "I'll put on my jacket."],
          optionsZh: ["大約二十箱。", "放在倉庫後面。", "我會穿上外套。"],
          answer: 1, explain: "Where 問地點，(B) In the back of the warehouse 回答了地點。(A) 回答數量（How many）；(C) 重複題目的 put，但 put on 是「穿上」，是重複字陷阱。"
        },
        {
          type: "p2", id: "d29l4", prompt: "Why was the shipment delayed?", promptZh: "為什麼貨物延誤了？",
          options: ["Because of the snowstorm.", "By express mail.", "Yes, it was."],
          optionsZh: ["因為暴風雪。", "用快遞寄送。", "是的，沒錯。"],
          answer: 0, explain: "Why 問原因，Because of + 名詞直接回答原因。(B) 回答方式（How）；(C) Wh- 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d29l5", prompt: "Would you like me to reschedule your appointment with Dr. Kim?", promptZh: "需要我幫你重新安排和金醫師的預約嗎？",
          options: ["The appointment book is on the desk.", "She's a good physician.", "Thanks, Thursday would be better."],
          optionsZh: ["預約登記簿在桌上。", "她是一位好醫師。", "謝謝，星期四會比較好。"],
          answer: 2, explain: "Would you like me to…? 是提議幫忙，(C) 先道謝再提出新時間，最自然。(A) 重複 appointment；(B) 提到醫師（physician），但沒有回應要不要改時間，都是答非所問。"
        },
        {
          type: "p2", id: "d29l6", prompt: "Who is in charge of the new advertising campaign?", promptZh: "誰負責新的廣告活動？",
          options: ["Yes, it's free of charge.", "Didn't you read the memo?", "It starts in March."],
          optionsZh: ["是的，它是免費的。", "你沒看那份備忘錄嗎？", "它三月開始。"],
          answer: 1, explain: "(B) 是間接回答：意思是「備忘錄上有寫負責人」。(A) 用 Yes 回答 Who 問句，又用 charge 做發音／重複字陷阱；(C) 回答時間（When）。"
        },
        {
          type: "p3", id: "d29l7",
          context: "兩位同事在討論星期五的客戶簡報",
          graphic: "Meeting Rooms\nRoom 201 — 8 seats\nRoom 305 — 12 seats\nRoom 410 — 16 seats\nRoom 502 — 25 seats\nRoom 610 — 40 seats",
          lines: [
            { who: "W", text: "Kevin, the client presentation on Friday has grown. About twenty people are attending now.", zh: "Kevin，星期五的客戶簡報規模變大了，現在大約有二十人要出席。" },
            { who: "M", text: "Really? Then the room we reserved is too small. It only has sixteen seats.", zh: "真的嗎？那我們預訂的會議室就太小了，它只有十六個座位。" },
            { who: "W", text: "Right. But the largest room is too big, and it's expensive to book.", zh: "對。可是最大的那間又太大，而且預訂很貴。" },
            { who: "M", text: "Let's take the room with twenty-five seats, then. I'll update the reservation this afternoon.", zh: "那我們就用有二十五個座位的那間吧。我今天下午會更改預訂。" },
            { who: "W", text: "Great. Could you also ask the catering company to bring extra refreshments?", zh: "太好了。你也可以請外燴公司多準備一些點心飲料嗎？" },
            { who: "M", text: "Sure. I'll call them after lunch.", zh: "沒問題，我午餐後打給他們。" }
          ],
          questions: [
            { id: "d29l7q1", q: "What are the speakers mainly discussing?", qZh: "說話者主要在討論什麼？",
              options: ["A budget report", "Preparing for a client presentation", "A job interview", "A delayed shipment"],
              optionsZh: ["一份預算報告", "準備客戶簡報", "一場工作面試", "一批延誤的貨物"],
              answer: 1, explain: "第一句就說 the client presentation on Friday，後面都在討論會議室和點心，所以主旨是準備客戶簡報。主旨題答案通常在對話開頭。" },
            { id: "d29l7q2", q: "Look at the graphic. Which room will the speakers most likely use?", qZh: "請看圖表。說話者最可能使用哪一間會議室？",
              options: ["Room 201", "Room 305", "Room 410", "Room 502"],
              optionsZh: ["201 室", "305 室", "410 室", "502 室"],
              answer: 3, explain: "男子說 Let's take the room with twenty-five seats，對照圖表 25 個座位的是 Room 502。(C) 410 室是原本訂的十六人房，太小了；最大的 610 室則被說太大太貴。" },
            { id: "d29l7q3", q: "What does the woman ask the man to do?", qZh: "女子請男子做什麼？",
              options: ["Contact a catering company", "Print some handouts", "Pick up a client", "Set up a projector"],
              optionsZh: ["聯絡外燴公司", "印一些講義", "去接一位客戶", "架設投影機"],
              answer: 0, explain: "女子說 Could you also ask the catering company to bring extra refreshments?，就是請他聯絡外燴公司。題目問「女子請求」，要注意 Could you…? 後面的內容。" }
          ]
        },
        {
          type: "p4", id: "d29l8",
          context: "修理公司打來的電話語音留言",
          lines: [
            { who: "M", text: "Hello, this is Daniel Ortiz from Brightline Office Repair, returning your call about the copy machine.", zh: "您好，我是 Brightline 辦公設備維修的 Daniel Ortiz，回覆您關於影印機的來電。" },
            { who: "M", text: "Our technician looked at it this morning, and the problem is a broken part inside the paper tray.", zh: "我們的技術人員今天早上檢查過了，問題是紙匣裡面有一個零件壞了。" },
            { who: "M", text: "The good news is that the repair is covered by your warranty, so there is no charge.", zh: "好消息是這次維修在您的保固範圍內，所以不收費。" },
            { who: "M", text: "However, we need to order a replacement part, and it will arrive on Wednesday.", zh: "不過，我們需要訂一個替換零件，星期三才會到。" },
            { who: "M", text: "Until then, please do not use the machine.", zh: "在那之前，請不要使用這台機器。" },
            { who: "M", text: "If you have any questions, please call me at extension two-one-four.", zh: "如果有任何問題，請撥分機二一四給我。" }
          ],
          questions: [
            { id: "d29l8q1", q: "Who most likely is the speaker?", qZh: "說話者最可能是誰？",
              options: ["A hotel receptionist", "A sales manager", "An employee at a repair shop", "A delivery driver"],
              optionsZh: ["飯店櫃檯人員", "業務經理", "維修公司的員工", "送貨司機"],
              answer: 2, explain: "開頭自我介紹 this is Daniel Ortiz from Brightline Office Repair，可知他在維修公司工作。身分題的線索通常在第一句。" },
            { id: "d29l8q2", q: "Why will the listener not have to pay?", qZh: "為什麼聽者不必付費？",
              options: ["The machine is brand-new.", "The repair is covered by a warranty.", "The listener has a coupon.", "The problem was easy to fix."],
              optionsZh: ["機器是全新的。", "維修在保固範圍內。", "聽者有優惠券。", "問題很容易修好。"],
              answer: 1, explain: "the repair is covered by your warranty, so there is no charge。no charge = 不用付錢。(D) 不對，其實還要等零件，並不是很容易修。" },
            { id: "d29l8q3", q: "What does the speaker ask the listener to do?", qZh: "說話者請聽者做什麼？",
              options: ["Order a new part", "Visit the shop on Wednesday", "Send a receipt", "Avoid using the machine"],
              optionsZh: ["訂購新零件", "星期三去店裡", "寄送收據", "避免使用機器"],
              answer: 3, explain: "please do not use the machine = Avoid using the machine（換句話說）。(A) 訂零件是維修公司要做的事；(B) 星期三是零件送達日，沒有要聽者去店裡。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空＋Part 7 單篇閱讀",
      questions: [
        {
          type: "p5", id: "d29r1", q: "The new software will be ------ on all computers by Friday.", qZh: "新軟體將在星期五前安裝到所有電腦上。",
          options: ["installed", "installing", "install", "installation"], answer: 0,
          explain: "主詞 software 是「被安裝」的，will be + 過去分詞 = 未來被動式，所以選 installed。installing 是主動，install 是原形，installation 是名詞。"
        },
        {
          type: "p5", id: "d29r2", q: "Ms. Tanaka has worked at Rivera Electronics ------ 2019.", qZh: "田中小姐從 2019 年起就在 Rivera 電子工作。",
          options: ["for", "during", "until", "since"], answer: 3,
          explain: "has worked 是現在完成式，後面接「起點時間」2019 要用 since。for 後面接一段時間（for five years）；until 是「直到」，不搭現在完成式的起點。"
        },
        {
          type: "p5", id: "d29r3", q: "------ the heavy rain, the outdoor event was not canceled.", qZh: "儘管下大雨，戶外活動並沒有取消。",
          options: ["Although", "Despite", "Because", "Unless"], answer: 1,
          explain: "空格後面 the heavy rain 只是名詞片語，沒有動詞，所以要用介系詞 Despite。Although、Because、Unless 是連接詞，後面要接完整句子。意思上「下雨卻沒取消」是轉折，也是 Despite。"
        },
        {
          type: "p5", id: "d29r4", q: "Mr. Garcia is the candidate ------ experience impressed the hiring team the most.", qZh: "Garcia 先生是經驗最讓招聘團隊印象深刻的應徵者。",
          options: ["who", "which", "whose", "whom"], answer: 2,
          explain: "空格後面直接接名詞 experience，表示「他的經驗」，要用所有格關係代名詞 whose。who / whom 後面不會直接接名詞再接動詞；which 是指物。"
        },
        {
          type: "p5", id: "d29r5", q: "This new printer is ------ than the old one we used last year.", qZh: "這台新印表機比我們去年用的舊機器快得多。",
          options: ["fast", "fastest", "most fast", "much faster"], answer: 3,
          explain: "看到 than 就是比較級，much faster = 快得多（much 加強比較級）。fastest 是最高級；most fast 是錯誤寫法，單音節形容詞要加 -er / -est。"
        },
        {
          type: "p5", id: "d29r6", q: "Please return the signed contract ------ next Monday.", qZh: "請在下星期一之前寄回簽好的合約。",
          options: ["by", "in", "at", "during"], answer: 0,
          explain: "by + 時間 = 「在…之前（截止）」，交件期限常用 by。in 用在月份、年份；at 用在幾點；during 後面接一段期間（during the meeting）。"
        },
        {
          type: "p6", id: "d29r7", title: "E-mail",
          passage: "To: All Staff\nFrom: Linda Park, Office Manager\nSubject: Parking lot repairs\n\nThe company parking lot will be closed [1] Monday, June 3, to Friday, June 7, for repairs. During this time, employees are asked to park at the City Center Garage on Hill Street. [2]\nThe garage is about a five-minute walk from our building. Parking fees will be paid by the company, so please keep your [3] and give it to the front desk.\nWe apologize for the [4]. Thank you for your patience.",
          passageZh: "收件人：全體員工\n寄件人：辦公室經理 Linda Park\n主旨：停車場維修\n\n公司停車場將從 6 月 3 日星期一到 6 月 7 日星期五關閉進行維修。這段期間，請員工改停在 Hill 街上的市中心停車場。這封電子郵件附有該停車場的地圖。\n停車場離我們大樓步行約五分鐘。停車費由公司支付，所以請保留您的收據並交給櫃檯。\n我們對造成的不便深感抱歉。感謝您的耐心。",
          questions: [
            { id: "d29r7q1", options: ["at", "from", "on", "by"], answer: 1,
              explain: "後面有 to Friday, June 7，固定搭配 from A to B（從 A 到 B）。on 雖然可以接星期，但後面有 to 就要用 from。" },
            { id: "d29r7q2", options: ["The repairs were finished last week.", "Our cafeteria menu has also changed.", "A map of the garage is attached to this e-mail.", "Please arrive early for the training session."], answer: 2,
              explain: "句子插入題：前一句剛提到改停 City Center Garage，下一句說停車場步行五分鐘，中間放「附上停車場地圖」最連貫。(A) 和「將要關閉維修」矛盾；(B)(D) 和停車無關。" },
            { id: "d29r7q3", options: ["receipt", "receive", "receiving", "received"], answer: 0,
              explain: "your 後面要接名詞，而且「停車費由公司付，請保留…交給櫃檯」，就是收據 receipt。receive 是動詞「收到」，發音相近要小心。" },
            { id: "d29r7q4", options: ["inconvenient", "inconveniently", "inconvenienced", "inconvenience"], answer: 3,
              explain: "the 後面要接名詞，We apologize for the inconvenience（造成不便深感抱歉）是固定說法。inconvenient 是形容詞、inconveniently 是副詞。" }
          ]
        },
        {
          type: "p7", id: "d29r8", title: "Notice",
          passages: [
            { label: "Notice", text: "Free Workshop: Writing Better Business E-mails\n\nGreenfield Public Library will hold a free workshop on Saturday, May 18, from 10:00 A.M. to 12:00 P.M. The instructor, Ms. Priya Nair, has taught business writing for over ten years. Participants will learn how to write clear and polite e-mails to clients and colleagues. All participants will receive a handout and a certificate. Space is limited to 25 people, so please register in advance at the library's front desk or on our website. Light refreshments will be provided." }
          ],
          passageZh: "免費工作坊：寫出更好的商務電子郵件\n\nGreenfield 公立圖書館將於 5 月 18 日星期六上午 10 點到中午 12 點舉辦免費工作坊。講師 Priya Nair 女士教授商務寫作超過十年。參加者將學習如何寫出清楚又有禮貌的電子郵件給客戶和同事。所有參加者都會拿到一份講義和一張證書。名額限 25 人，請事先到圖書館櫃檯或在我們的網站報名。現場會提供簡單的點心飲料。",
          questions: [
            { id: "d29r8q1", q: "What is the purpose of the notice?", qZh: "這則公告的目的是什麼？",
              options: ["To announce the opening of a new library", "To hire a new instructor", "To advertise a training event", "To ask for volunteers"], answer: 2,
              explain: "標題 Free Workshop 和第一句 will hold a free workshop，可知是在宣傳一場訓練活動（workshop = 工作坊）。(A) 圖書館不是新開的，只是活動地點。" },
            { id: "d29r8q2", q: "What is mentioned about Ms. Nair?", qZh: "文中提到 Nair 女士什麼事？",
              options: ["She works at the library.", "She has a lot of teaching experience.", "She wrote a book about e-mail.", "She will give each person a gift."], answer: 1,
              explain: "has taught business writing for over ten years（教商務寫作超過十年）= 有很多教學經驗。文中沒說她在圖書館工作或寫過書。" },
            { id: "d29r8q3", q: "What is NOT mentioned as something participants will get?", qZh: "下列哪一項「沒有」被提到是參加者會得到的？",
              options: ["A handout", "A certificate", "Refreshments", "A free book"], answer: 3,
              explain: "NOT 題要一一對照：handout 和 certificate 在 All participants will receive a handout and a certificate；refreshments 在最後一句。只有 free book 沒提到。" }
          ]
        }
      ]
    }
  },

  {
    day: 30,
    title: "迷你模擬考 B",
    minutes: 25,
    tips: {
      listening: "Part 2 最容易失分：聽到和題目一樣或發音很像的字，通常是陷阱；Wh- 問句不能用 Yes / No 回答。Part 3/4 答案順序和對話順序一致，聽到第一題的答案就馬上看第二題。",
      reading: "Part 7 雙篇閱讀：先看題目，標出要找的人名、日期、職位，再回原文找；至少有一題要兩篇對照才答得出來。最後 2 分鐘還沒做完，剩下的題目全部先猜同一個選項。"
    },
    words: [],
    listening: {
      part: "Part 1–4 聽力模擬",
      questions: [
        {
          type: "p1", id: "d30l1", scene: "🧑‍🍳🥛🍽️👥", sceneZh: "餐廳裡，一名服務生正在幫客人的杯子倒水。",
          options: ["The server is taking off his apron.", "A server is pouring water into a glass.", "The guests are paying the bill.", "Some glasses are being washed."],
          optionsZh: ["服務生正在脫下圍裙。", "一名服務生正在把水倒進杯子裡。", "客人們正在付帳。", "一些杯子正在被清洗。"],
          answer: 1, explain: "pour water = 倒水。(A) take off his apron（脫圍裙）不是照片中的動作；(C) 客人還沒付帳；(D) 有 glasses（杯子），但動作 wash 錯，是「照片中的名詞＋錯的動詞」陷阱。"
        },
        {
          type: "p1", id: "d30l2", scene: "🚲🚲🚲🏢🌳", sceneZh: "一棟大樓前的人行道旁停著一排腳踏車，照片中沒有人。",
          options: ["Some people are riding bicycles.", "A bicycle is being repaired.", "Some trees are being planted along the street.", "Some bicycles are parked along the sidewalk."],
          optionsZh: ["一些人正在騎腳踏車。", "一台腳踏車正在被修理。", "一些樹正沿著街道被種植。", "一些腳踏車停放在人行道旁。"],
          answer: 3, explain: "be parked = 停放著（狀態），sidewalk = 人行道。照片沒有人，所以 (A) 有人在騎車、(B)(C) is being + p.p.（正在被修理／種植）都錯。"
        },
        {
          type: "p2", id: "d30l3", prompt: "How often do you visit the factory in Busan?", promptZh: "你多久去一次釜山的工廠？",
          options: ["About two hours by train.", "Yes, I have been there.", "Once every three months."],
          optionsZh: ["搭火車大約兩小時。", "是的，我去過那裡。", "每三個月一次。"],
          answer: 2, explain: "How often 問頻率，Once every three months 是頻率。(A) 回答 How long（花多久時間）；(B) Wh- 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d30l4", prompt: "Should we order the supplies online or call the supplier?", promptZh: "我們該在網路上訂用品，還是打電話給供應商？",
          options: ["Online is usually cheaper.", "Yes, we should.", "I ordered a sandwich."],
          optionsZh: ["網路上通常比較便宜。", "是的，我們應該。", "我點了一份三明治。"],
          answer: 0, explain: "A or B 選擇疑問句，(A) 選了 online 並說明理由。選擇疑問句通常不用 Yes / No 回答，所以 (B) 錯；(C) 重複 order，但意思是點餐，是重複字陷阱。"
        },
        {
          type: "p2", id: "d30l5", prompt: "The printer on the third floor is not working again.", promptZh: "三樓的印表機又壞了。",
          options: ["Twenty pages, please.", "I'll call the technician right away.", "It's on the third floor."],
          optionsZh: ["請印二十頁。", "我馬上打電話給技術人員。", "它在三樓。"],
          answer: 1, explain: "陳述句說出問題，最自然的回應是提出解決方法：馬上找技術人員。(C) 重複 third floor；(A) 和印表機有關但答非所問。"
        },
        {
          type: "p2", id: "d30l6", prompt: "When will the new menu be available?", promptZh: "新菜單什麼時候會推出？",
          options: ["At the front desk.", "The menu looks great.", "Not until next month."],
          optionsZh: ["在櫃檯。", "菜單看起來很棒。", "要到下個月才會有。"],
          answer: 2, explain: "When 問時間，Not until next month = 要到下個月才會。(A) 回答地點（Where）；(B) 重複 menu 但沒回答時間。"
        },
        {
          type: "p3", id: "d30l7",
          context: "顧客打電話給網路商店的客服人員",
          lines: [
            { who: "W", text: "Hello, I'm calling about an order I received yesterday. Two of the coffee cups in the package were broken.", zh: "您好，我打來是關於我昨天收到的訂單。包裹裡有兩個咖啡杯破了。" },
            { who: "M", text: "I'm very sorry about that. Could you give me your order number, please?", zh: "非常抱歉。可以請您給我訂單編號嗎？" },
            { who: "W", text: "Sure. It's four-five-seven-two.", zh: "好的，是四五七二。" },
            { who: "M", text: "Thank you. I see that the box was not labeled as fragile. That was our mistake.", zh: "謝謝。我看到箱子沒有貼上「易碎品」標籤，那是我們的疏失。" },
            { who: "W", text: "I see. Can you send me new cups?", zh: "原來如此。你們可以寄新的杯子給我嗎？" },
            { who: "M", text: "Of course. We'll send replacements by express delivery at no charge. They should arrive on Thursday.", zh: "當然可以。我們會用快遞免費寄送替換品，應該星期四會到。" }
          ],
          questions: [
            { id: "d30l7q1", q: "Why is the woman calling?", qZh: "女子為什麼打電話？",
              options: ["To report damaged items", "To change her address", "To order more cups", "To ask about a job opening"],
              optionsZh: ["反映商品損壞", "更改她的地址", "訂購更多杯子", "詢問職缺"],
              answer: 0, explain: "女子一開始就說 Two of the coffee cups in the package were broken，broken（破掉）= damaged（損壞）。(C) 她是要換新的，不是加訂。" },
            { id: "d30l7q2", q: "What does the man say caused the problem?", qZh: "男子說問題是什麼造成的？",
              options: ["The address was wrong.", "The courier was late.", "The box was not labeled correctly.", "The cups were out of stock."],
              optionsZh: ["地址錯了。", "快遞員遲到了。", "箱子沒有正確貼標籤。", "杯子缺貨。"],
              answer: 2, explain: "the box was not labeled as fragile（沒貼易碎標籤），That was our mistake。選項用 not labeled correctly 換句話說。" },
            { id: "d30l7q3", q: "What will the man do?", qZh: "男子將會做什麼？",
              options: ["Give the woman a refund", "Send new items quickly", "Call the courier company", "Visit the woman's home"],
              optionsZh: ["退款給女子", "盡快寄出新商品", "打電話給快遞公司", "去女子家拜訪"],
              answer: 1, explain: "We'll send replacements by express delivery，express = 快速，replacements = 新的替換品。(A) 是陷阱：at no charge 是「免運費／免費寄」，不是退款。" }
          ]
        },
        {
          type: "p4", id: "d30l8",
          context: "辦公用品店裡的店內廣播",
          graphic: "Today's Specials\nAisle 2 — Office paper — 30% off\nAisle 4 — Printer ink — 20% off\nAisle 6 — Desk lamps — 40% off\nAisle 8 — Notebooks — Buy one, get one free",
          lines: [
            { who: "W", text: "Attention, shoppers. Thank you for visiting Maple Office Supply.", zh: "各位顧客請注意，感謝您光臨 Maple 辦公用品店。" },
            { who: "W", text: "Today only, we are offering special discounts on many items. Please see the sign near the entrance.", zh: "僅限今天，許多商品都有特別折扣，請參考入口附近的告示。" },
            { who: "W", text: "I would like to point out that our printer ink is now sold in bulk packs, which are perfect for busy offices.", zh: "特別要介紹的是，我們的印表機墨水現在有大量包裝，非常適合忙碌的辦公室。" },
            { who: "W", text: "Also, please note that the desk lamps in aisle six have sold out, but we will have more in stock next week.", zh: "另外請注意，第六走道的檯燈已經賣完了，但下週會再進貨。" },
            { who: "W", text: "Finally, if you sign up for our free membership card at the cashier, you will get a ten-dollar coupon for your next purchase.", zh: "最後，如果您在收銀台申辦免費會員卡，就能拿到一張下次購物可用的十美元優惠券。" }
          ],
          questions: [
            { id: "d30l8q1", q: "Where is the announcement being made?", qZh: "這則廣播是在哪裡播放的？",
              options: ["At a bank", "At a factory", "At a restaurant", "At an office supply store"],
              optionsZh: ["銀行", "工廠", "餐廳", "辦公用品店"],
              answer: 3, explain: "Attention, shoppers 和 Thank you for visiting Maple Office Supply 都表示是在辦公用品店。地點題聽開頭就能答。" },
            { id: "d30l8q2", q: "Look at the graphic. What discount is offered on the item the speaker recommends for busy offices?", qZh: "請看圖表。說話者推薦給忙碌辦公室的商品有什麼折扣？",
              options: ["20% off", "30% off", "40% off", "Buy one, get one free"],
              optionsZh: ["八折", "七折", "六折", "買一送一"],
              answer: 0, explain: "說話者說 printer ink … perfect for busy offices，對照圖表，Printer ink 是 20% off（八折）。(C) 40% off 是檯燈，而且已經賣完了。" },
            { id: "d30l8q3", q: "What can shoppers get at the cashier?", qZh: "顧客可以在收銀台得到什麼？",
              options: ["A free desk lamp", "A gift bag", "A coupon for a later purchase", "Free delivery"],
              optionsZh: ["免費檯燈", "禮物袋", "下次購物可用的優惠券", "免費配送"],
              answer: 2, explain: "sign up … at the cashier, you will get a ten-dollar coupon for your next purchase。next purchase = a later purchase（換句話說）。" }
          ]
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空＋Part 6 段落填空＋Part 7 雙篇閱讀",
      questions: [
        {
          type: "p5", id: "d30r1", q: "All visitors are required to sign in at the front desk ------ entering the building.", qZh: "所有訪客在進入大樓前都必須在櫃檯登記。",
          options: ["during", "because", "before", "until"], answer: 2,
          explain: "before + V-ing = 在做…之前，「進大樓前先登記」最合理。during 後面接名詞（during the meeting），不接 V-ing；because 是連接詞，後面要接完整句子；until 意思不合。"
        },
        {
          type: "p5", id: "d30r2", q: "The marketing team has ------ finished the survey report.", qZh: "行銷團隊已經完成了調查報告。",
          options: ["yet", "already", "still", "ever"], answer: 1,
          explain: "肯定句的現在完成式 has + 過去分詞，中間放 already（已經）。yet 用在否定句或問句的句尾；ever 用在問句；still 不放在這個位置表示完成。"
        },
        {
          type: "p5", id: "d30r3", q: "Each employee ------ a parking card on the first day of work.", qZh: "每位員工在上班第一天都會拿到一張停車卡。",
          options: ["receives", "receive", "receiving", "are receiving"], answer: 0,
          explain: "Each + 單數名詞 → 動詞用單數，所以選 receives。receive、are receiving 是複數用法；receiving 不能單獨當動詞。"
        },
        {
          type: "p5", id: "d30r4", q: "Our new office is ------ located near the train station.", qZh: "我們的新辦公室位在火車站附近，非常方便。",
          options: ["convenience", "convenient", "conveniences", "conveniently"], answer: 3,
          explain: "is ___ located：修飾過去分詞（形容詞）located 要用副詞，-ly 結尾的 conveniently。conveniently located = 位置便利，是常考搭配。convenient 是形容詞，convenience 是名詞。"
        },
        {
          type: "p5", id: "d30r5", q: "Please send the invoice to Mr. Patel or ------ assistant.", qZh: "請把發票寄給 Patel 先生或他的助理。",
          options: ["he", "his", "him", "himself"], answer: 1,
          explain: "空格後面是名詞 assistant，要用所有格 his（他的）。he 是主格、him 是受格、himself 是反身代名詞，後面都不能直接接名詞。"
        },
        {
          type: "p5", id: "d30r6", q: "The board decided ------ the company into the Asian market next year.", qZh: "董事會決定明年將公司拓展到亞洲市場。",
          options: ["expanding", "expands", "to expand", "expanded"], answer: 2,
          explain: "decide 後面接不定詞 to + 原形動詞（decide to do）。expanding 是動名詞，decide 不接動名詞；expands、expanded 不能直接放在另一個動詞後面。"
        },
        {
          type: "p6", id: "d30r7", title: "Memo",
          passage: "To: All Employees\nFrom: Human Resources\nDate: October 2\nSubject: New vacation request policy\n\nStarting November 1, all vacation requests must be [1] through our new online system. Paper forms will no longer be accepted.\n[2] Employees should send their requests at least two weeks in advance. Your supervisor will respond [3] three working days.\nIf you have trouble logging in, please [4] the IT department at extension 305.",
          passageZh: "收件人：全體員工\n寄件人：人力資源部\n日期：10 月 2 日\n主旨：新的休假申請規定\n\n從 11 月 1 日起，所有休假申請都必須透過我們新的線上系統提交，將不再接受紙本表格。\n這項改變會讓流程更快、更簡單。員工應至少提前兩週提出申請。您的主管會在三個工作天內回覆。\n如果登入有問題，請撥分機 305 聯絡資訊部。",
          questions: [
            { id: "d30r7q1", options: ["submit", "submitting", "submits", "submitted"], answer: 3,
              explain: "申請「被提交」，must be + 過去分詞 = 被動語態，所以選 submitted。be 後面不能接原形 submit 或 submits。" },
            { id: "d30r7q2", options: ["This change will make the process faster and easier.", "The cafeteria will be closed for renovation.", "Thank you for attending last week's seminar.", "Please return your parking card by Friday."], answer: 0,
              explain: "句子插入題：前面剛說改用線上系統、不收紙本，接著說明「這項改變（This change）會讓流程更快更簡單」最連貫。This change 指的就是前一段的新規定。其他三句都和休假申請無關。" },
            { id: "d30r7q3", options: ["since", "among", "within", "between"], answer: 2,
              explain: "within + 一段時間 = 在…之內，within three working days = 三個工作天內。since 接起點時間；among / between 用在人或物之間。" },
            { id: "d30r7q4", options: ["contacts", "contact", "contacted", "contacting"], answer: 1,
              explain: "please 後面接原形動詞（祈使句），所以選 contact（聯絡）。和 Day 1 學過的 Please submit… 是一樣的規則。" }
          ]
        },
        {
          type: "p7", id: "d30r8", title: "Advertisement + E-mail",
          passages: [
            { label: "Advertisement", text: "Sunrise Hotel — Job Openings\n\nSunrise Hotel in downtown Taichung is looking for friendly staff to join our team.\n• Front Desk Clerk (full-time): At least one year of hotel experience. English and Chinese required.\n• Restaurant Server (part-time): Weekend shifts. No experience needed.\n• Night Security Guard (full-time): Must be able to work from 11 P.M. to 7 A.M.\nTo apply, send your résumé and one reference letter to Ms. Helen Wu at hr@sunrisehotel.com by March 15." },
            { label: "E-mail", text: "To: Helen Wu\nFrom: Marco Silva\nDate: March 10\nSubject: Application\n\nDear Ms. Wu,\nI am writing to apply for the full-time position that requires hotel experience. I worked at the front desk of the Harbor Inn for two years, and I speak English, Chinese, and Portuguese. I have attached my résumé. A reference letter from my previous supervisor will be sent to you separately by March 14.\n\nSincerely,\nMarco Silva" }
          ],
          passageZh: "Sunrise 飯店 — 職缺\n\n位於台中市中心的 Sunrise 飯店正在尋找親切的員工加入我們的團隊。\n• 櫃檯人員（全職）：至少一年飯店經驗，須會英文和中文。\n• 餐廳服務生（兼職）：週末班，不需經驗。\n• 夜間保全（全職）：須能從晚上 11 點工作到早上 7 點。\n應徵方式：請在 3 月 15 日前將履歷和一封推薦信寄給 Helen Wu 女士（hr@sunrisehotel.com）。\n\n收件人：Helen Wu\n寄件人：Marco Silva\n日期：3 月 10 日\n主旨：應徵\n\n親愛的吳女士：\n我寫信來應徵需要飯店經驗的那個全職職位。我曾在 Harbor Inn 的櫃檯工作兩年，會說英文、中文和葡萄牙文。我已附上履歷。我前任主管寫的推薦信會在 3 月 14 日前另外寄給您。\n\n敬上\nMarco Silva",
          questions: [
            { id: "d30r8q1", q: "What is true about the restaurant server position?", qZh: "關於餐廳服務生職位，何者正確？",
              options: ["It does not require experience.", "It is a full-time job.", "It involves night shifts.", "It requires a reference from a hotel."], answer: 0,
              explain: "廣告寫 Restaurant Server (part-time): Weekend shifts. No experience needed. → 不需經驗。(B) 它是兼職 part-time；(C) 夜班是保全的工作；(D) 推薦信是所有職位都要，但沒說要飯店寫的。" },
            { id: "d30r8q2", q: "Which position is Mr. Silva applying for?", qZh: "Silva 先生應徵的是哪一個職位？",
              options: ["Restaurant Server", "Night Security Guard", "Hotel Manager", "Front Desk Clerk"], answer: 3,
              explain: "綜合兩篇題：e-mail 說他應徵 the full-time position that requires hotel experience（需要飯店經驗的全職工作），回到廣告對照，要求「至少一年飯店經驗」的全職職位是 Front Desk Clerk。(B) 也是全職，但不要求經驗。" },
            { id: "d30r8q3", q: "What is indicated about Mr. Silva?", qZh: "文中提到 Silva 先生的什麼事？",
              options: ["He lives in Taichung.", "He speaks three languages.", "He has worked at Sunrise Hotel.", "He prefers weekend shifts."], answer: 1,
              explain: "I speak English, Chinese, and Portuguese → 會三種語言。(C) 是陷阱：他以前在 Harbor Inn 工作，不是 Sunrise Hotel；(A) 台中是飯店的地點，不是他住的地方。" },
            { id: "d30r8q4", q: "In the e-mail, the word \"previous\" is closest in meaning to", qZh: "在電子郵件中，previous 這個字的意思最接近",
              options: ["next", "strict", "former", "busy"], answer: 2,
              explain: "my previous supervisor = 我之前（上一份工作）的主管，previous = former（以前的）。next 是「下一個」，意思剛好相反，是常見陷阱。" }
          ]
        }
      ]
    }
  }
);
