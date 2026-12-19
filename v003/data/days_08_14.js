// TOEIC 每日 15 分鐘 — 題庫 Day 8–14（原創題目）
window.LESSONS.push(
  {
    day: 8,
    title: "電話與聯絡",
    minutes: 15,
    tips: {
      listening: "Part 2 最關鍵的是「第一個字」。聽到 When 就找時間、Where 就找地點；Wh- 問句用 Yes / No 回答的選項可以直接刪掉。",
      reading: "現在式 vs 過去式：先找時間線索。yesterday、ago、last week → 過去式；every day、usually、always → 現在式，主詞是第三人稱單數時動詞要加 -s。"
    },
    words: [
      { w: "contact", pos: "v./n.", zh: "聯絡；聯絡人", ex: "Please contact me if you have questions.", exZh: "如果有問題請聯絡我。" },
      { w: "extension", pos: "n.", zh: "（電話）分機", ex: "You can reach me at extension 205.", exZh: "你可以打分機 205 找我。" },
      { w: "message", pos: "n.", zh: "留言；訊息", ex: "May I take a message for her?", exZh: "需要我幫她留言嗎？" },
      { w: "voicemail", pos: "n.", zh: "語音信箱", ex: "I left a voicemail for Mr. Garcia.", exZh: "我在賈西亞先生的語音信箱留了言。" },
      { w: "reach", pos: "v.", zh: "聯絡上；到達", ex: "I couldn't reach the client this morning.", exZh: "我今天早上聯絡不上那位客戶。" },
      { w: "confirm", pos: "v.", zh: "確認", ex: "Please confirm your reservation by e-mail.", exZh: "請用電子郵件確認您的預約。" },
      { w: "inquiry", pos: "n.", zh: "詢問；查詢", ex: "We received many inquiries about the product.", exZh: "我們收到許多關於這項產品的詢問。" },
      { w: "respond", pos: "v.", zh: "回覆；回應", ex: "She responds to e-mails very quickly.", exZh: "她回覆電子郵件非常快。" },
      { w: "appointment", pos: "n.", zh: "（會面、看診的）預約", ex: "I have a dentist appointment at four.", exZh: "我四點預約了看牙醫。" },
      { w: "reschedule", pos: "v.", zh: "重新安排時間；改期", ex: "Can we reschedule the meeting for Friday?", exZh: "我們可以把會議改到星期五嗎？" }
    ],
    listening: {
      part: "Part 2 應答問題（When / Where）",
      questions: [
        {
          type: "p2", id: "d08l1", prompt: "When did you call the client?", promptZh: "你什麼時候打電話給客戶的？",
          options: ["Yes, I called her.", "About an hour ago.", "Her number is on the list."],
          optionsZh: ["是的，我打給她了。", "大約一小時前。", "她的電話號碼在名單上。"],
          answer: 1, explain: "When 問「什麼時候」，要回答時間，About an hour ago 正確。(A) Wh- 問句不能用 Yes 回答；(C) 重複 client 相關內容但答非所問。"
        },
        {
          type: "p2", id: "d08l2", prompt: "Where can I reach Mr. Garcia this afternoon?", promptZh: "今天下午我可以在哪裡聯絡到賈西亞先生？",
          options: ["Try his office extension. It's number twenty-five.", "Around three o'clock.", "Yes, he can."],
          optionsZh: ["打他辦公室的分機試試看，號碼是 25。", "大約三點。", "是的，他可以。"],
          answer: 0, explain: "Where 問「在哪裡／怎麼找到」，回答打分機 extension 最合理。(B) 是回答 When 的時間；(C) Wh- 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d08l3", prompt: "When is your dentist appointment?", promptZh: "你的牙醫預約是什麼時候？",
          options: ["At the clinic on Main Street.", "Let me point it out on the map.", "It's on Thursday morning."],
          optionsZh: ["在緬因街上的診所。", "我在地圖上指給你看。", "在星期四早上。"],
          answer: 2, explain: "When 要回答時間，Thursday morning 正確。(A) 回答的是地點（Where 的答案）；(B) point 和 appointment 發音相似，是常見的聲音陷阱。"
        },
        {
          type: "p2", id: "d08l4", prompt: "Where should I leave this message for Ms. Tanaka?", promptZh: "我該把這張給田中小姐的留言放在哪裡？",
          options: ["She left at five.", "It's a short message.", "Just put it on her desk."],
          optionsZh: ["她五點離開了。", "那是一則簡短的留言。", "放在她桌上就好。"],
          answer: 2, explain: "Where 要回答地點，on her desk 正確。(A) left 是 leave 的過去式，但意思變成「離開」，是重複字陷阱；(B) 重複 message 卻沒有回答地點。"
        },
        {
          type: "p2", id: "d08l5", prompt: "When can you confirm the meeting time?", promptZh: "你什麼時候可以確認會議時間？",
          options: ["As soon as I hear from the manager.", "In the meeting room.", "Yes, it's fine with me."],
          optionsZh: ["我一收到經理的回覆就可以。", "在會議室。", "是的，我沒問題。"],
          answer: 0, explain: "As soon as…（一…就…）是間接回答時間，正確。(B) 重複 meeting 但回答的是地點；(C) When 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d08l6", prompt: "Where did you put the customer inquiry forms?", promptZh: "你把顧客詢問表放到哪裡了？",
          options: ["Every morning.", "Kevin used them last, so please ask him.", "I have a question, too."],
          optionsZh: ["每天早上。", "凱文最後用過，請問他。", "我也有個問題。"],
          answer: 1, explain: "沒有直接說地點，但「去問最後用過的人」是合理的間接回答。(A) 回答頻率；(C) inquiry（詢問）和 question（問題）意思相關，是聯想陷阱。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（現在式 vs 過去式）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d08r1", q: "Ms. Lopez ------ to all of the customer inquiries yesterday.", qZh: "羅培茲小姐昨天回覆了所有顧客的詢問。",
          options: ["respond", "responds", "responded", "responding"], answer: 2,
          explain: "句尾的 yesterday（昨天）是過去時間線索，所以用過去式 responded。"
        },
        {
          type: "p5", id: "d08r2", q: "Our receptionist usually ------ the phone before the third ring.", qZh: "我們的櫃檯人員通常在響第三聲之前接起電話。",
          options: ["answers", "answered", "answer", "answering"], answer: 0,
          explain: "usually（通常）表示習慣，用現在式；主詞 receptionist 是第三人稱單數，動詞加 -s，所以選 answers。"
        },
        {
          type: "p5", id: "d08r3", q: "Mr. Patel ------ his appointment with the dentist two days ago.", qZh: "帕特爾先生兩天前把牙醫預約改期了。",
          options: ["reschedule", "reschedules", "rescheduling", "rescheduled"], answer: 3,
          explain: "two days ago（兩天前）是過去時間，用過去式 rescheduled。看到 ago 就想到過去式。"
        },
        {
          type: "p5", id: "d08r4", q: "The sales team ------ its voicemail messages every morning at nine.", qZh: "業務團隊每天早上九點檢查語音信箱留言。",
          options: ["check", "checks", "checked", "to check"], answer: 1,
          explain: "every morning（每天早上）是習慣，用現在式；the sales team 當作一個團體是單數（後面用 its），所以選 checks。"
        },
        {
          type: "p7", id: "d08r5", title: "Telephone Message",
          passages: [{ label: "Telephone Message", text: "TELEPHONE MESSAGE\nTo: Priya Shah\nFrom: Daniel Kim, Brightway Printing\nTime: Monday, 10:15 A.M.\n\nMr. Kim called to confirm your order of 500 business cards. He said the cards will be ready on Wednesday, not Tuesday, because one of the machines is being repaired. He would like to know if you can pick them up yourself. Please call him back at extension 312 before 3:00 P.M. today.\n\nTaken by: Amy" }],
          passageZh: "電話留言\n給：普莉雅．夏\n來電者：丹尼爾．金，布萊威印刷\n時間：星期一上午 10:15\n\n金先生來電確認您訂購的 500 張名片。他說名片會在星期三完成，而不是星期二，因為有一台機器正在維修。他想知道您是否能親自來取件。請在今天下午 3 點前回電至分機 312。\n\n留言記錄人：艾咪",
          questions: [
            { id: "d08r5q1", q: "Why did Mr. Kim call?", qZh: "金先生為什麼打電話？",
              options: ["To place a new order", "To confirm an order", "To repair a machine", "To ask for a payment"], answer: 1,
              explain: "第一句 Mr. Kim called to confirm your order… 說明他打來是為了確認訂單。(C) 機器維修是延期的原因，不是打電話的目的。" },
            { id: "d08r5q2", q: "What is Ms. Shah asked to do?", qZh: "夏小姐被要求做什麼？",
              options: ["Visit the printing shop on Tuesday", "Send a new design", "Call Amy", "Return the call before 3:00 P.M."], answer: 3,
              explain: "最後一句 Please call him back… before 3:00 P.M. today。call back = return the call（回電）。(C) Amy 只是記錄留言的人，要回電的對象是金先生。" }
          ]
        }
      ]
    }
  },

  {
    day: 9,
    title: "會議",
    minutes: 15,
    tips: {
      listening: "Who 找「人名或職稱」、What 找「事物內容」、Which 找「哪一個」（常用 The one… 回答）。小心選項重複題目裡的字，那常常是陷阱。",
      reading: "since + 時間點、for + 一段時間、already → 現在完成式 have / has + p.p.；tomorrow、next week → 未來式 will + 原形動詞。"
    },
    words: [
      { w: "agenda", pos: "n.", zh: "議程", ex: "The agenda has five items today.", exZh: "今天的議程有五個項目。" },
      { w: "minutes", pos: "n.", zh: "會議紀錄（固定用複數）", ex: "Who will take the minutes today?", exZh: "今天誰來做會議紀錄？" },
      { w: "attendee", pos: "n.", zh: "出席者", ex: "Each attendee will receive a name tag.", exZh: "每位出席者都會拿到名牌。" },
      { w: "postpone", pos: "v.", zh: "延期", ex: "The meeting was postponed until next week.", exZh: "會議延到下週。" },
      { w: "proposal", pos: "n.", zh: "提案；企劃書", ex: "Please read my proposal before the meeting.", exZh: "請在開會前讀一下我的提案。" },
      { w: "discuss", pos: "v.", zh: "討論（後面直接接受詞）", ex: "We will discuss the budget tomorrow.", exZh: "我們明天會討論預算。" },
      { w: "summary", pos: "n.", zh: "摘要；總結", ex: "She wrote a short summary of the report.", exZh: "她寫了一份報告的簡短摘要。" },
      { w: "presentation", pos: "n.", zh: "簡報", ex: "His presentation lasted about twenty minutes.", exZh: "他的簡報大約進行了二十分鐘。" },
      { w: "brief", pos: "adj./v.", zh: "簡短的；向…簡報", ex: "Let me give you a brief update.", exZh: "讓我簡短地跟你更新一下。" },
      { w: "session", pos: "n.", zh: "（一節）會議、課程", ex: "The morning session starts at nine.", exZh: "上午的場次九點開始。" }
    ],
    listening: {
      part: "Part 2 應答問題（Who / What / Which）",
      questions: [
        {
          type: "p2", id: "d09l1", prompt: "Who is taking the minutes at today's meeting?", promptZh: "今天的會議誰負責做會議紀錄？",
          options: ["It takes about ten minutes.", "Yes, I'll be there.", "Ms. Chen offered to do it."],
          optionsZh: ["大約需要十分鐘。", "是的，我會到。", "陳小姐說她來做。"],
          answer: 2, explain: "Who 問「誰」，回答人名 Ms. Chen 正確。(A) 重複 minutes 和 take，但意思變成「花十分鐘」，是重複字陷阱；(B) Who 問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d09l2", prompt: "What's the first item on the agenda?", promptZh: "議程上的第一個項目是什麼？",
          options: ["The budget for next year.", "At the end of the hall.", "I'll add it to my calendar."],
          optionsZh: ["明年的預算。", "在走廊盡頭。", "我會把它加進我的行事曆。"],
          answer: 0, explain: "What 問議程內容，回答「明年預算」正確。(B) 回答地點；(C) agenda 和 calendar 都跟行程有關，是聯想陷阱。"
        },
        {
          type: "p2", id: "d09l3", prompt: "Which room is the training session in?", promptZh: "訓練課程在哪一間教室？",
          options: ["It was a long session.", "The one next to the elevator.", "About twenty attendees."],
          optionsZh: ["那是一堂很長的課。", "電梯旁邊那一間。", "大約二十位出席者。"],
          answer: 1, explain: "Which room 問「哪一間」，The one next to the elevator（電梯旁那間）正確，The one… 是回答 Which 的常見說法。(A) 重複 session；(C) 回答人數。"
        },
        {
          type: "p2", id: "d09l4", prompt: "Who's giving the presentation this afternoon?", promptZh: "今天下午誰要做簡報？",
          options: ["I thought it was postponed.", "It's a very nice present.", "In the main conference room."],
          optionsZh: ["我以為它延期了。", "那是很棒的禮物。", "在主會議室。"],
          answer: 0, explain: "沒有直接說人名，而是說「我以為延期了」，這是 Part 2 常見的間接回答。(B) present（禮物）和 presentation 發音相似；(C) 回答地點。"
        },
        {
          type: "p2", id: "d09l5", prompt: "What did you think of Mr. Garcia's proposal?", promptZh: "你覺得賈西亞先生的提案怎麼樣？",
          options: ["Yes, he sent it to me.", "I think it's time for lunch.", "It looked very practical to me."],
          optionsZh: ["是的，他寄給我了。", "我想該吃午餐了。", "我覺得它看起來很實際可行。"],
          answer: 2, explain: "What did you think of…? 是問意見，回答「很實際可行」正確。(A) What 問句不能用 Yes 回答；(B) 重複 think，但答非所問。"
        },
        {
          type: "p2", id: "d09l6", prompt: "Which day works best for the next meeting?", promptZh: "下次開會哪一天最方便？",
          options: ["We met last week.", "Any day except Monday.", "It works very well."],
          optionsZh: ["我們上週見過面了。", "除了星期一，哪天都可以。", "它運作得很好。"],
          answer: 1, explain: "Which day 問哪一天，「除了星期一都可以」正確。(A) 時態是過去，答非所問；(C) 重複 works，但意思變成「運作良好」。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（未來式 vs 現在完成式）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d09r1", q: "Our department ------ weekly sessions with the designers since January.", qZh: "我們部門從一月起就和設計師們每週開會。",
          options: ["holds", "has held", "will hold", "holding"], answer: 1,
          explain: "since January（從一月起）表示從過去持續到現在，要用現在完成式 has held。看到 since 就想到 have / has + p.p.。"
        },
        {
          type: "p5", id: "d09r2", q: "Tomorrow's meeting ------ at 10:00 A.M. in Room B.", qZh: "明天的會議將在上午十點於 B 會議室開始。",
          options: ["began", "has begun", "beginning", "will begin"], answer: 3,
          explain: "Tomorrow（明天）是未來時間，用 will + 原形動詞，所以選 will begin。"
        },
        {
          type: "p5", id: "d09r3", q: "I have ------ sent the agenda to all attendees.", qZh: "我已經把議程寄給所有出席者了。",
          options: ["already", "yet", "since", "still"], answer: 0,
          explain: "have ___ sent 是現在完成式，中間放 already（已經）。yet 通常用在否定句或問句的句尾；since 後面要接時間點。"
        },
        {
          type: "p5", id: "d09r4", q: "Ms. Wong has worked on the proposal ------ three weeks.", qZh: "黃小姐已經處理這份提案三個星期了。",
          options: ["since", "ago", "for", "during"], answer: 2,
          explain: "three weeks 是「一段時間」，現在完成式搭配 for + 一段時間。since 要接時間點（例如 since May）；ago 要用在過去式。"
        },
        {
          type: "p7", id: "d09r5", title: "E-mail",
          passages: [{ label: "E-mail", text: "To: All sales staff\nFrom: Karen Moore\nSubject: Monthly meeting\n\nHi everyone,\n\nThis month's sales meeting has been postponed from Thursday to Friday, June 14, at 2:00 P.M. The agenda will stay the same. Kevin Tran will give a brief presentation on our new clients, and then we will discuss the summer budget. If you cannot attend, please let me know by Wednesday. I will send the minutes to everyone after the meeting.\n\nKaren" }],
          passageZh: "收件者：全體業務人員\n寄件者：凱倫．摩爾\n主旨：月會\n\n大家好：\n\n本月的業務會議已從星期四延到 6 月 14 日星期五下午 2 點。議程維持不變。凱文．陳會先針對我們的新客戶做簡短簡報，接著我們會討論夏季預算。如果你無法出席，請在星期三前告訴我。會後我會把會議紀錄寄給大家。\n\n凱倫",
          questions: [
            { id: "d09r5q1", q: "Why did Ms. Moore write the e-mail?", qZh: "摩爾小姐為什麼寫這封電子郵件？",
              options: ["To introduce a new client", "To ask for a bigger budget", "To announce a schedule change", "To cancel a presentation"], answer: 2,
              explain: "第一句 …has been postponed from Thursday to Friday，會議改期就是「時程變更」。(D) 簡報沒有取消，只是會議延後。" },
            { id: "d09r5q2", q: "What should staff do if they cannot attend?", qZh: "員工如果無法出席該怎麼做？",
              options: ["Contact Ms. Moore by Wednesday", "Read the minutes on Thursday", "Call Kevin Tran", "Write a summary"], answer: 0,
              explain: "If you cannot attend, please let me know by Wednesday. 「告訴我」的 me 是寫信的摩爾小姐，let me know = contact。" }
          ]
        }
      ]
    }
  },

  {
    day: 10,
    title: "業務與客戶",
    minutes: 15,
    tips: {
      listening: "Why 常用 Because / To… 回答，也可能直接說理由；How long 問「多久」、How much 問「多少錢」、How often 問「多常」。注意 How long 的陷阱：回答「長度」而不是「時間」。",
      reading: "時間介系詞：at + 時刻（at 3:00）、on + 日期／星期（on Monday）、in + 月份／年份（in May）、by = 在…之前（期限）、until = 一直到…（持續）、during + 一段期間。"
    },
    words: [
      { w: "client", pos: "n.", zh: "客戶", ex: "I'm meeting a client at two o'clock.", exZh: "我兩點要和一位客戶見面。" },
      { w: "contract", pos: "n.", zh: "合約", ex: "Both companies signed the contract today.", exZh: "兩家公司今天簽了合約。" },
      { w: "negotiate", pos: "v.", zh: "談判；協商", ex: "We negotiated a lower price with them.", exZh: "我們和他們談到了較低的價格。" },
      { w: "deal", pos: "n.", zh: "交易；協議", ex: "We finally made a deal last night.", exZh: "我們昨晚終於談成交易。" },
      { w: "quote", pos: "n./v.", zh: "報價；報價單", ex: "Could you send us a price quote?", exZh: "可以寄一份報價單給我們嗎？" },
      { w: "estimate", pos: "n./v.", zh: "估價；估計", ex: "The repair estimate is about 300 dollars.", exZh: "維修估價大約 300 美元。" },
      { w: "budget", pos: "n.", zh: "預算", ex: "The project is over budget.", exZh: "這個專案超出預算了。" },
      { w: "expense", pos: "n.", zh: "費用；開銷", ex: "Travel expenses will be paid by the company.", exZh: "差旅費用由公司支付。" },
      { w: "profit", pos: "n.", zh: "利潤", ex: "Our profits rose last year.", exZh: "我們去年的利潤上升了。" },
      { w: "revenue", pos: "n.", zh: "營收；收入", ex: "Online sales increased our revenue.", exZh: "線上銷售增加了我們的營收。" }
    ],
    listening: {
      part: "Part 2 應答問題（Why / How）",
      questions: [
        {
          type: "p2", id: "d10l1", prompt: "Why did the client cancel the meeting?", promptZh: "客戶為什麼取消會議？",
          options: ["Because she's sick today.", "Yes, I canceled it.", "At the client's office."],
          optionsZh: ["因為她今天生病了。", "是的，我取消了。", "在客戶的辦公室。"],
          answer: 0, explain: "Why 問原因，Because… 說明理由，正確。(B) Why 問句不能用 Yes 回答；(C) 重複 client 但回答的是地點。"
        },
        {
          type: "p2", id: "d10l2", prompt: "How long will the contract negotiations take?", promptZh: "合約協商會花多久時間？",
          options: ["It's a very long contract.", "At the Tokyo office.", "Probably two or three weeks."],
          optionsZh: ["那是一份很長的合約。", "在東京辦公室。", "大概兩三個星期。"],
          answer: 2, explain: "How long 在這裡問「要花多久時間」，回答兩三週正確。(A) 重複 long 和 contract，但說的是合約「很長」，是經典陷阱；(B) 回答地點。"
        },
        {
          type: "p2", id: "d10l3", prompt: "How much did they quote for the new website?", promptZh: "他們對新網站的報價是多少？",
          options: ["Yes, very much.", "About three thousand dollars.", "On the company website."],
          optionsZh: ["是的，非常。", "大約三千美元。", "在公司網站上。"],
          answer: 1, explain: "How much 問金額，回答三千美元正確。(A) 重複 much 又用 Yes 回答；(C) 重複 website 但回答地點。"
        },
        {
          type: "p2", id: "d10l4", prompt: "Why is our profit lower this quarter?", promptZh: "我們這一季的利潤為什麼比較低？",
          options: ["Yes, it's much lower.", "Our expenses went up.", "Every three months."],
          optionsZh: ["是的，低很多。", "我們的開銷增加了。", "每三個月一次。"],
          answer: 1, explain: "沒有用 Because，直接說理由「開銷增加」也是正確回答 Why 的方式。(A) Why 不能用 Yes 回答；(C) quarter（一季）和三個月有關，是聯想陷阱。"
        },
        {
          type: "p2", id: "d10l5", prompt: "How often do you meet with your clients?", promptZh: "你多常和客戶見面？",
          options: ["About twice a month.", "For two hours.", "Yes, I met them."],
          optionsZh: ["大約一個月兩次。", "兩個小時。", "是的，我見過他們了。"],
          answer: 0, explain: "How often 問頻率，twice a month（一個月兩次）正確。(B) 回答的是「多久」（How long）；(C) 用 Yes 回答 Wh- 問句。"
        },
        {
          type: "p2", id: "d10l6", prompt: "Why hasn't the contract been signed yet?", promptZh: "合約為什麼還沒簽？",
          options: ["The sign is next to the door.", "I'll sign up for the class.", "The lawyer is still checking it."],
          optionsZh: ["標示在門旁邊。", "我會報名那堂課。", "律師還在檢查。"],
          answer: 2, explain: "說明還沒簽的原因「律師還在檢查」，正確。(A) sign 當名詞是「標示」；(B) sign up 是「報名」，兩個都是重複字陷阱。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（時間介系詞）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d10r1", q: "The contract must be signed ------ Friday.", qZh: "合約必須在星期五之前簽好。",
          options: ["in", "at", "during", "by"], answer: 3,
          explain: "must（必須）表示期限，by + 時間 = 在…之前完成。星期幾本來要用 on，但選項沒有 on，而 in / at / during 都不能接星期幾。"
        },
        {
          type: "p5", id: "d10r2", q: "The sales team will meet with the client ------ 3:00 P.M.", qZh: "業務團隊將在下午三點和客戶見面。",
          options: ["on", "at", "in", "during"], answer: 1,
          explain: "精確的時刻（3:00 P.M.）前面用 at。on 接日期或星期，in 接月份或年份。"
        },
        {
          type: "p5", id: "d10r3", q: "Our revenue was very high ------ the holiday season.", qZh: "我們的營收在假期旺季期間非常高。",
          options: ["at", "on", "during", "to"], answer: 2,
          explain: "the holiday season 是「一段期間」，during + 期間名詞 = 在…期間。"
        },
        {
          type: "p5", id: "d10r4", q: "Mr. Ahmed will be out of the office ------ next Wednesday.", qZh: "艾哈邁德先生會一直不在辦公室，直到下週三。",
          options: ["until", "during", "at", "in"], answer: 0,
          explain: "be out of the office 是「持續不在」的狀態，持續到某時間點用 until。比較：by 是「在…之前完成一個動作」，until 是「一直持續到」。"
        },
        {
          type: "p7", id: "d10r5", title: "E-mail",
          passages: [{ label: "E-mail", text: "To: Sofia Martinez\nFrom: Ryan Cole, Greenleaf Office Furniture\nSubject: Your quote\n\nDear Ms. Martinez,\n\nThank you for your inquiry. As you requested, here is our quote for 20 office chairs: $150 per chair, or $3,000 in total. Because this is a large order, we can also offer free delivery. This price is good until May 31. If the total is over your budget, please call me. I am happy to discuss other models with you.\n\nRyan Cole" }],
          passageZh: "收件者：蘇菲亞．馬丁尼茲\n寄件者：萊恩．柯爾，綠葉辦公家具\n主旨：您的報價\n\n馬丁尼茲小姐您好：\n\n感謝您的詢問。依照您的要求，這是 20 張辦公椅的報價：每張 150 美元，總計 3,000 美元。由於這是大量訂購，我們也可以提供免費運送。此價格到 5 月 31 日為止有效。如果總額超出您的預算，請打電話給我。我很樂意和您討論其他款式。\n\n萊恩．柯爾",
          questions: [
            { id: "d10r5q1", q: "What is the purpose of the e-mail?", qZh: "這封電子郵件的目的是什麼？",
              options: ["To give a price estimate", "To confirm a delivery date", "To sign a contract", "To apologize for a delay"], answer: 0,
              explain: "here is our quote for 20 office chairs，信是在提供報價。quote 在這裡和 price estimate（價格估算）意思相近。" },
            { id: "d10r5q2", q: "What does Mr. Cole offer Ms. Martinez?", qZh: "柯爾先生提供馬丁尼茲小姐什麼？",
              options: ["A discount on each chair", "A new model for free", "Free delivery", "An extra chair"], answer: 2,
              explain: "Because this is a large order, we can also offer free delivery. 所以是免費運送。信中沒有提到打折或送椅子。" }
          ]
        }
      ]
    }
  },

  {
    day: 11,
    title: "行銷",
    minutes: 15,
    tips: {
      listening: "Yes/No 問句和否定問句（Isn't…? / Didn't…?）不一定要回答 Yes 或 No；「還沒，但我下午會做」「其實改期了」這類說明才常是正解。否定問句就當成一般問句來理解即可。",
      reading: "地點介系詞：between A and B（兩者之間）、among + 三個以上／群體（在…之中）、next to（在…旁邊）、throughout / across the country（遍及全國）。"
    },
    words: [
      { w: "advertise", pos: "v.", zh: "登廣告；宣傳", ex: "We advertise our products on social media.", exZh: "我們在社群媒體上宣傳產品。" },
      { w: "campaign", pos: "n.", zh: "（宣傳）活動", ex: "The new campaign starts next month.", exZh: "新的宣傳活動下個月開始。" },
      { w: "launch", pos: "v./n.", zh: "推出；發表", ex: "The company will launch a new phone.", exZh: "公司將推出一款新手機。" },
      { w: "promotion", pos: "n.", zh: "促銷；升遷", ex: "The summer promotion ends on Sunday.", exZh: "夏季促銷活動星期日結束。" },
      { w: "survey", pos: "n./v.", zh: "問卷調查；調查", ex: "Please complete our short customer survey.", exZh: "請填寫我們的簡短顧客問卷。" },
      { w: "feedback", pos: "n.", zh: "意見回饋（不可數）", ex: "Thank you for your helpful feedback.", exZh: "謝謝您有幫助的意見回饋。" },
      { w: "brand", pos: "n.", zh: "品牌", ex: "This brand is popular with teenagers.", exZh: "這個品牌很受青少年歡迎。" },
      { w: "target", pos: "n./v.", zh: "目標；以…為目標", ex: "Our target customers are young parents.", exZh: "我們的目標顧客是年輕父母。" },
      { w: "competitor", pos: "n.", zh: "競爭對手", ex: "Our competitor lowered its prices.", exZh: "我們的競爭對手降價了。" },
      { w: "market", pos: "n./v.", zh: "市場；行銷", ex: "The product sold well in the Asian market.", exZh: "這項產品在亞洲市場賣得很好。" }
    ],
    listening: {
      part: "Part 2 應答問題（Yes/No 問句、否定問句）",
      questions: [
        {
          type: "p2", id: "d11l1", prompt: "Have you seen the new advertising campaign?", promptZh: "你看過新的廣告活動了嗎？",
          options: ["See you later.", "Yes, I saw it on TV last night.", "The advertising department."],
          optionsZh: ["待會見。", "有，我昨晚在電視上看到了。", "廣告部門。"],
          answer: 1, explain: "Have you seen…? 是 Yes/No 問句，回答「有，昨晚在電視上看到」正確。(A) see 重複但意思不同；(C) 重複 advertising，答非所問。"
        },
        {
          type: "p2", id: "d11l2", prompt: "Isn't the product launch next week?", promptZh: "產品發表會不是在下週嗎？",
          options: ["It was a great lunch.", "The product is very popular.", "No, it's been moved to May."],
          optionsZh: ["那頓午餐很棒。", "那個產品很受歡迎。", "不是，已經改到五月了。"],
          answer: 2, explain: "否定問句當成一般問句「發表會在下週嗎？」來想，回答「不是，改到五月」正確。(A) lunch 和 launch 發音相似；(B) 重複 product 但答非所問。"
        },
        {
          type: "p2", id: "d11l3", prompt: "Did you read the customer feedback?", promptZh: "你看了顧客的意見回饋嗎？",
          options: ["Not yet. I'll read it after lunch.", "Yes, the red one.", "The customers are waiting outside."],
          optionsZh: ["還沒，我午餐後會看。", "是的，紅色那個。", "顧客們在外面等。"],
          answer: 0, explain: "Not yet（還沒）加上之後的計畫，是很自然的回答。(B) red 和 read 的過去式發音相同，是聲音陷阱；(C) 重複 customer，答非所問。"
        },
        {
          type: "p2", id: "d11l4", prompt: "Shouldn't we ask customers to fill out a survey?", promptZh: "我們不是應該請顧客填問卷嗎？",
          options: ["The room is full.", "I served the customers.", "Good idea. I'll prepare one today."],
          optionsZh: ["房間滿了。", "我招呼了那些顧客。", "好主意，我今天就來準備一份。"],
          answer: 2, explain: "Shouldn't we…? 其實是在提出建議，回答「好主意，我今天準備」正確。(A) full 和 fill 發音相似；(B) served 和 survey 開頭發音相似，又重複 customers。"
        },
        {
          type: "p2", id: "d11l5", prompt: "Is our competitor lowering its prices?", promptZh: "我們的競爭對手在降價嗎？",
          options: ["The price tag is on the back.", "That's what I heard.", "Yes, the lower shelf."],
          optionsZh: ["價格標籤在背面。", "我聽說是這樣。", "是的，下層的架子。"],
          answer: 1, explain: "That's what I heard（我聽說是這樣）是間接表示「是」。(A) 重複 price；(C) 雖然有 Yes，但後面的 lower shelf 答非所問，重複 lower 是陷阱。"
        },
        {
          type: "p2", id: "d11l6", prompt: "Do you know who our target customers are?", promptZh: "你知道我們的目標顧客是誰嗎？",
          options: ["Mostly college students.", "Yes, I know the way.", "We reached our sales target."],
          optionsZh: ["大多是大學生。", "是的，我知道路。", "我們達成了銷售目標。"],
          answer: 0, explain: "Do you know who…? 表面是 Yes/No 問句，真正想問的是「誰」，直接回答「大多是大學生」正確。(B) 有 Yes 但答非所問；(C) 重複 target 但意思不同。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（地點與其他介系詞）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d11r1", q: "The new ads will appear in magazines ------ the country.", qZh: "新廣告將出現在全國各地的雜誌上。",
          options: ["between", "among", "next to", "throughout"], answer: 3,
          explain: "throughout the country = 遍及全國。between 要用在兩者之間，among 用在一群人或東西之中，都不適合接 the country。"
        },
        {
          type: "p5", id: "d11r2", q: "The brand is very popular ------ young people in Asia.", qZh: "這個品牌在亞洲年輕人之中很受歡迎。",
          options: ["among", "between", "next to", "across"], answer: 0,
          explain: "young people 是一群人（三個以上），「在…之中」用 among。popular among… = 受…歡迎。"
        },
        {
          type: "p5", id: "d11r3", q: "The marketing office is located ------ the lobby and the cafeteria.", qZh: "行銷辦公室位於大廳和員工餐廳之間。",
          options: ["among", "across", "between", "throughout"], answer: 2,
          explain: "看到 A and B（the lobby and the cafeteria）兩個地點，就用 between A and B。"
        },
        {
          type: "p5", id: "d11r4", q: "A large poster for the campaign was placed ------ the main entrance.", qZh: "宣傳活動的大海報被放在主要入口旁邊。",
          options: ["between", "next to", "among", "throughout"], answer: 1,
          explain: "只有一個地點 the main entrance，「在…旁邊」用 next to。between 需要兩個東西，among 需要一群。"
        },
        {
          type: "p7", id: "d11r5", title: "Notice",
          passages: [{ label: "Notice", text: "Share Your Opinion and Save!\n\nHanover Coffee is launching a new line of cold drinks this summer, and we want your feedback. Please take our five-minute online survey at www.hanovercoffee.com/survey by July 15. Everyone who completes the survey will receive a coupon for one free drink. Your answers will help us choose which flavors to sell in our stores across the country." }],
          passageZh: "分享您的意見就能省錢！\n\n漢諾威咖啡今年夏天將推出全新的冷飲系列，我們想聽聽您的意見。請在 7 月 15 日前到 www.hanovercoffee.com/survey 填寫我們五分鐘的線上問卷。每位完成問卷的人都會獲得一張免費飲料兌換券。您的回答將幫助我們決定全國門市要販售哪些口味。",
          questions: [
            { id: "d11r5q1", q: "What is Hanover Coffee planning to do?", qZh: "漢諾威咖啡計畫做什麼？",
              options: ["Open a new store", "Sell new cold drinks", "Close some of its stores", "Change its name"], answer: 1,
              explain: "第一句 is launching a new line of cold drinks this summer（今夏推出新冷飲系列），launch 就是推出、開始販售。" },
            { id: "d11r5q2", q: "What will people get for completing the survey?", qZh: "完成問卷的人會得到什麼？",
              options: ["A discount on coffee beans", "A gift card", "A T-shirt", "A coupon for a free beverage"], answer: 3,
              explain: "Everyone who completes the survey will receive a coupon for one free drink. 選項把 drink 換成 Day 6 學過的 beverage（飲料），這種「同義字換句話說」在 Part 7 很常見。" }
          ]
        }
      ]
    }
  },

  {
    day: 12,
    title: "製造與物流",
    minutes: 15,
    tips: {
      listening: "選擇疑問句（A or B?）不能用 Yes / No 回答。正解可能選 A、選 B、兩個都要、兩個都不要，或是「我不確定，我查一下」。",
      reading: "連接詞看前後句的邏輯：原因用 because、結果用 so、相反用 but、讓步（雖然）用 although、選擇用 or。先翻譯前後兩句的關係再選。"
    },
    words: [
      { w: "manufacture", pos: "v./n.", zh: "製造；製造業", ex: "The company manufactures car parts.", exZh: "這家公司製造汽車零件。" },
      { w: "factory", pos: "n.", zh: "工廠", ex: "The factory is open twenty-four hours a day.", exZh: "這間工廠一天營運二十四小時。" },
      { w: "shipment", pos: "n.", zh: "貨物；出貨", ex: "The shipment arrived this morning.", exZh: "這批貨今天早上到了。" },
      { w: "inventory", pos: "n.", zh: "庫存；存貨清單", ex: "We check our inventory every Friday.", exZh: "我們每週五盤點庫存。" },
      { w: "warehouse", pos: "n.", zh: "倉庫", ex: "The boxes are stored in the warehouse.", exZh: "箱子存放在倉庫裡。" },
      { w: "supplier", pos: "n.", zh: "供應商", ex: "We need to find a new supplier.", exZh: "我們需要找新的供應商。" },
      { w: "order", pos: "n./v.", zh: "訂單；訂購", ex: "Your order will be shipped tomorrow.", exZh: "您的訂單明天出貨。" },
      { w: "ship", pos: "v.", zh: "運送；出貨", ex: "We ship products all over the world.", exZh: "我們把產品運送到世界各地。" },
      { w: "produce", pos: "v.", zh: "生產", ex: "This machine produces 500 bottles an hour.", exZh: "這台機器每小時生產 500 瓶。" },
      { w: "quality", pos: "n.", zh: "品質", ex: "We only use high-quality materials.", exZh: "我們只使用高品質的材料。" }
    ],
    listening: {
      part: "Part 2 應答問題（選擇疑問句 A or B）",
      questions: [
        {
          type: "p2", id: "d12l1", prompt: "Should we ship the order today or tomorrow?", promptZh: "我們應該今天還是明天出貨？",
          options: ["Yes, we should.", "It's a very big ship.", "Tomorrow would be better."],
          optionsZh: ["是的，我們應該。", "那是一艘很大的船。", "明天比較好。"],
          answer: 2, explain: "A or B 的選擇疑問句，選其中一個「明天」正確。(A) 選擇疑問句不能用 Yes 回答；(B) ship 當名詞是「船」，是重複字陷阱。"
        },
        {
          type: "p2", id: "d12l2", prompt: "Is the new factory in Vietnam or Thailand?", promptZh: "新工廠在越南還是泰國？",
          options: ["Yes, it's a new factory.", "Actually, it's in Malaysia.", "It produces shoes."],
          optionsZh: ["是的，那是一間新工廠。", "其實是在馬來西亞。", "它生產鞋子。"],
          answer: 1, explain: "兩個都不是，而是第三個答案「馬來西亞」，這是選擇疑問句常見的正解。(A) 用 Yes 回答又重複 new factory；(C) 答非所問。"
        },
        {
          type: "p2", id: "d12l3", prompt: "Would you like to check the inventory now or after lunch?", promptZh: "你想現在還是午餐後盤點庫存？",
          options: ["Let's do it now.", "Yes, I'd like that.", "I had a sandwich."],
          optionsZh: ["我們現在就做吧。", "好，我想要。", "我吃了三明治。"],
          answer: 0, explain: "選擇「現在」做，正確。(B) 選擇疑問句不能用 Yes 回答；(C) 和 lunch 有關的聯想陷阱。"
        },
        {
          type: "p2", id: "d12l4", prompt: "Do you want me to call the supplier, or will you do it?", promptZh: "你要我打給供應商，還是你自己打？",
          options: ["I'll take care of it.", "Yes, I called.", "The supplies are in the cabinet."],
          optionsZh: ["我來處理。", "是的，我打過了。", "用品在櫃子裡。"],
          answer: 0, explain: "I'll take care of it（我來處理）= 選了「我自己打」。(B) 選擇疑問句不能用 Yes 回答；(C) supplies（用品）和 supplier 發音相似。"
        },
        {
          type: "p2", id: "d12l5", prompt: "Are these boxes going to the warehouse or to the store?", promptZh: "這些箱子要送去倉庫還是店裡？",
          options: ["They're very heavy boxes.", "Yes, they're going.", "I'm not sure. Let me check the label."],
          optionsZh: ["那些箱子很重。", "是的，它們要送走。", "我不確定，我看一下標籤。"],
          answer: 2, explain: "「我不確定，我查一下」是 Part 2 很常見的正解。(A) 重複 boxes 但答非所問；(B) 選擇疑問句不能用 Yes 回答。"
        },
        {
          type: "p2", id: "d12l6", prompt: "Is the shipment arriving on Monday or Tuesday?", promptZh: "這批貨是星期一還是星期二到？",
          options: ["It arrived safely.", "Didn't you read the e-mail from the supplier?", "Yes, on a ship."],
          optionsZh: ["它安全送達了。", "你沒看供應商寄來的電子郵件嗎？", "是的，用船運。"],
          answer: 1, explain: "用反問「你沒看信嗎？」暗示答案在信裡，是間接回答。(A) 貨還沒到，時態不對；(C) 用 Yes 回答，又用 ship 和 shipment 做聲音陷阱。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（連接詞）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d12r1", q: "The shipment was delayed ------ the truck broke down.", qZh: "因為卡車拋錨，貨物延遲了。",
          options: ["although", "so", "or", "because"], answer: 3,
          explain: "後半句「卡車拋錨」是前半句「延遲」的原因，用 because。so 後面要接結果，順序剛好相反。"
        },
        {
          type: "p5", id: "d12r2", q: "The factory is old, ------ it still produces high-quality goods.", qZh: "這間工廠很舊，但仍然生產高品質的商品。",
          options: ["but", "because", "or", "so"], answer: 0,
          explain: "「很舊」和「仍生產高品質商品」意思相反，用 but。句中的 still（仍然）是相反語氣的線索。"
        },
        {
          type: "p5", id: "d12r3", q: "------ the warehouse is large, it is almost full.", qZh: "雖然倉庫很大，但它幾乎滿了。",
          options: ["Because", "So", "Although", "Or"], answer: 2,
          explain: "「倉庫很大」和「幾乎滿了」是相反的意思，句首用 Although（雖然）。注意：although 後面不再加 but。"
        },
        {
          type: "p5", id: "d12r4", q: "Our supplier ran out of paper, ------ we ordered some from another company.", qZh: "我們的供應商紙用完了，所以我們向另一家公司訂。",
          options: ["although", "so", "because", "or"], answer: 1,
          explain: "前面是原因（供應商缺貨），後面是結果（改向別家訂），用 so（所以）。"
        },
        {
          type: "p7", id: "d12r5", title: "Text-message chain",
          passages: [{ label: "Text messages", text: "Lisa Park (9:05 A.M.): Hi Tom. The shipment of paper cups from our supplier just arrived at the warehouse.\nTom Reyes (9:07 A.M.): Great. Is everything there?\nLisa Park (9:08 A.M.): Not quite. We ordered 50 boxes, but only 45 came.\nTom Reyes (9:10 A.M.): OK. I'll call the supplier and ask them to send the rest. Can you update the inventory list?\nLisa Park (9:11 A.M.): Sure. I'll do it right now." }],
          passageZh: "麗莎．朴（上午 9:05）：嗨，湯姆。供應商的紙杯貨剛送到倉庫了。\n湯姆．雷耶斯（上午 9:07）：太好了。東西都到齊了嗎？\n麗莎．朴（上午 9:08）：不完全。我們訂了 50 箱，但只來了 45 箱。\n湯姆．雷耶斯（上午 9:10）：好，我會打給供應商，請他們把剩下的送來。你可以更新庫存清單嗎？\n麗莎．朴（上午 9:11）：沒問題，我現在就做。",
          questions: [
            { id: "d12r5q1", q: "What problem does Ms. Park mention?", qZh: "朴小姐提到什麼問題？",
              options: ["Some cups are damaged.", "The shipment is late.", "Some boxes are missing.", "The warehouse is full."], answer: 2,
              explain: "9:08 的訊息 We ordered 50 boxes, but only 45 came. 少了 5 箱，就是有箱子短缺（missing）。(B) 貨已經到了，沒有遲到。" },
            { id: "d12r5q2", q: "What will Mr. Reyes do next?", qZh: "雷耶斯先生接下來會做什麼？",
              options: ["Update the inventory list", "Contact the supplier", "Visit the warehouse", "Order cups from another company"], answer: 1,
              explain: "9:10 的訊息 I'll call the supplier…，call = contact。(A) 更新庫存清單是朴小姐要做的事，小心主詞。" }
          ]
        }
      ]
    }
  },

  {
    day: 13,
    title: "財務與銀行",
    minutes: 15,
    tips: {
      listening: "Could you…?（請求）、Why don't we…?（提議）、Would you like…?（詢問對方要不要）常用 Sure / Good idea / No, thanks 回答。小心：Why don't we 是提議，不是問原因，用 Because 回答的選項是陷阱。",
      reading: "連接詞後面接「句子」（主詞＋動詞）：because、although、while；介系詞後面接「名詞」：because of、despite、during。看空格後面有沒有動詞就能判斷。"
    },
    words: [
      { w: "account", pos: "n.", zh: "帳戶", ex: "I'd like to open a bank account.", exZh: "我想開一個銀行帳戶。" },
      { w: "balance", pos: "n.", zh: "餘額", ex: "You can check your balance online.", exZh: "您可以在線上查詢餘額。" },
      { w: "deposit", pos: "v./n.", zh: "存款；存入", ex: "She deposited her paycheck this morning.", exZh: "她今天早上把薪水存進去了。" },
      { w: "withdraw", pos: "v.", zh: "提款；領出", ex: "I need to withdraw some cash.", exZh: "我需要領一些現金。" },
      { w: "transaction", pos: "n.", zh: "交易", ex: "Each transaction is recorded on your statement.", exZh: "每筆交易都會記錄在您的對帳單上。" },
      { w: "statement", pos: "n.", zh: "對帳單；聲明", ex: "Your bank statement arrives every month.", exZh: "您的銀行對帳單每個月寄到。" },
      { w: "payment", pos: "n.", zh: "付款；款項", ex: "We accept payment by credit card.", exZh: "我們接受信用卡付款。" },
      { w: "due", pos: "adj.", zh: "到期的；應付的", ex: "The rent is due on the first.", exZh: "房租每月一號到期。" },
      { w: "charge", pos: "n./v.", zh: "費用；收費", ex: "There is no charge for delivery.", exZh: "運送不收費。" },
      { w: "refund", pos: "n./v.", zh: "退款；退還", ex: "You can get a full refund within 30 days.", exZh: "三十天內可以全額退款。" }
    ],
    listening: {
      part: "Part 2 應答問題（提議與請求）",
      questions: [
        {
          type: "p2", id: "d13l1", prompt: "Could you send me last month's bank statement?", promptZh: "你可以把上個月的銀行對帳單寄給我嗎？",
          options: ["Sure, I'll e-mail it to you now.", "He made a statement to the press.", "At the bank on Pine Street."],
          optionsZh: ["沒問題，我現在就用電子郵件寄給你。", "他對媒體發表了聲明。", "在松樹街上的銀行。"],
          answer: 0, explain: "Could you…? 是請求，用 Sure 答應並說明怎麼做，正確。(B) statement 的另一個意思「聲明」，是重複字陷阱；(C) 重複 bank 但回答地點。"
        },
        {
          type: "p2", id: "d13l2", prompt: "Why don't we pay the invoice online?", promptZh: "我們何不在線上付這張請款單？",
          options: ["Because it's due on Friday.", "Good idea. It's much faster.", "The line is very long."],
          optionsZh: ["因為它星期五到期。", "好主意，那樣快多了。", "排隊的人很多。"],
          answer: 1, explain: "Why don't we…? 是「我們何不…」的提議，回答 Good idea 正確。(A) 把它當成問原因而用 Because 回答，是最常見的陷阱；(C) line 和 online 發音相似。"
        },
        {
          type: "p2", id: "d13l3", prompt: "Would you like me to check your account balance?", promptZh: "需要我幫你查帳戶餘額嗎？",
          options: ["She counted the money.", "No thanks, I already did.", "It's a savings account."],
          optionsZh: ["她數了那些錢。", "不用了，謝謝，我已經查過了。", "那是一個儲蓄帳戶。"],
          answer: 1, explain: "Would you like me to…? 是主動提供幫忙，用 No thanks 婉拒並說明原因，正確。(A) counted 和 account 發音相似；(C) 重複 account 但答非所問。"
        },
        {
          type: "p2", id: "d13l4", prompt: "Could you help me fill out this deposit form?", promptZh: "你可以幫我填這張存款單嗎？",
          options: ["Yes, it's full.", "I deposited it yesterday.", "Sure. What do you need to know?"],
          optionsZh: ["是的，它滿了。", "我昨天存進去了。", "當然，你需要知道什麼？"],
          answer: 2, explain: "答應幫忙並問對方需要什麼，正確。(A) full 和 fill 發音相似；(B) deposited 重複題目的字，但沒有回應請求。"
        },
        {
          type: "p2", id: "d13l5", prompt: "Why don't you ask the store for a refund?", promptZh: "你何不向店家要求退款？",
          options: ["I already tried, but they said no.", "Because it was broken.", "The store opens at ten."],
          optionsZh: ["我試過了，但他們拒絕了。", "因為它壞了。", "那家店十點開門。"],
          answer: 0, explain: "Why don't you…? 是建議，回答「我試過了，但被拒絕」合理。(B) 又是把 Why don't you 誤當問原因的 Because 陷阱；(C) 重複 store 但答非所問。"
        },
        {
          type: "p2", id: "d13l6", prompt: "Would you like a receipt for this transaction?", promptZh: "這筆交易您需要收據嗎？",
          options: ["It's a great recipe.", "The transaction was last week.", "Yes, please. Put it in the bag."],
          optionsZh: ["那是很棒的食譜。", "那筆交易是上週的。", "好的，麻煩放進袋子裡。"],
          answer: 2, explain: "Would you like…? 是詢問對方要不要，Yes, please 正確。(A) recipe（食譜）和 receipt（收據）發音相似；(B) 重複 transaction 但答非所問。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（連接詞 vs 介系詞）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d13r1", q: "The payment was late ------ a problem with the bank's computer system.", qZh: "因為銀行電腦系統出問題，款項延遲了。",
          options: ["because", "because of", "although", "while"], answer: 1,
          explain: "空格後面 a problem with… 是名詞片語，沒有動詞，所以要用介系詞 because of。because 後面要接完整句子。"
        },
        {
          type: "p5", id: "d13r2", q: "------ the high fees, many customers still use the service.", qZh: "儘管手續費很高，許多顧客仍然使用這項服務。",
          options: ["Although", "Because", "While", "Despite"], answer: 3,
          explain: "the high fees 是名詞片語，而且「費用高」和「仍然使用」意思相反，所以用介系詞 Despite（儘管）。Although 意思對，但後面要接句子。"
        },
        {
          type: "p5", id: "d13r3", q: "Please do not use your phone ------ the meeting with the bank manager.", qZh: "和銀行經理開會期間請不要使用手機。",
          options: ["during", "while", "although", "because"], answer: 0,
          explain: "the meeting 是名詞，「在…期間」用介系詞 during。while 是連接詞，後面要接句子，例如 while you are in the meeting。"
        },
        {
          type: "p5", id: "d13r4", q: "------ his account balance is low, Mr. Nakamura cannot withdraw 500 dollars.", qZh: "因為帳戶餘額不足，中村先生無法提領 500 美元。",
          options: ["Because of", "Despite", "Because", "During"], answer: 2,
          explain: "空格後面 his account balance is low 有主詞和動詞 is，是完整句子，要用連接詞 Because。Because of、Despite、During 都是介系詞，後面只能接名詞。"
        },
        {
          type: "p7", id: "d13r5", title: "E-mail",
          passages: [{ label: "E-mail", text: "From: Customer Service, Unity Bank\nTo: Helen Ward\nSubject: Your monthly statement\n\nDear Ms. Ward,\n\nYour March statement is now available on our Web site. Please note that your credit card payment of $240 is due on April 10. If you pay after this date, a late charge of $25 will be added to your account. To make a payment, log in to your account online or visit any Unity Bank branch.\n\nThank you for banking with us." }],
          passageZh: "寄件者：團結銀行客服部\n收件者：海倫．沃德\n主旨：您的每月對帳單\n\n沃德小姐您好：\n\n您的三月對帳單現在可以在我們的網站上查看。請注意，您的信用卡款項 240 美元將於 4 月 10 日到期。如果在此日期之後付款，您的帳戶將被加收 25 美元的滯納金。若要付款，請上網登入您的帳戶，或前往任何一家團結銀行分行。\n\n感謝您使用我們的銀行服務。",
          questions: [
            { id: "d13r5q1", q: "What is the main purpose of the e-mail?", qZh: "這封電子郵件的主要目的是什麼？",
              options: ["To offer a new credit card", "To explain a refund", "To announce a new branch", "To remind a customer about a payment"], answer: 3,
              explain: "信的重點是 your credit card payment of $240 is due on April 10，提醒顧客付款期限。due（到期）是今天的單字。" },
            { id: "d13r5q2", q: "What will happen if Ms. Ward pays after April 10?", qZh: "如果沃德小姐在 4 月 10 日之後付款會怎樣？",
              options: ["Her card will be canceled.", "She will have to pay an extra fee.", "She must visit a branch.", "She will get a new statement."], answer: 1,
              explain: "If you pay after this date, a late charge of $25 will be added… late charge（滯納金）= extra fee（額外費用）。(C) 去分行只是付款方式之一，不是必須。" }
          ]
        }
      ]
    }
  },

  {
    day: 14,
    title: "第二週複習：人事制度",
    minutes: 15,
    tips: {
      listening: "陳述句（不是問句）的回應最難預測，正解常是「表達驚訝、追問、給建議」，例如 Really? / Oh, where are you going?。先把題目當成朋友在聊天，想想自然的反應是什麼。",
      reading: "第二週綜合：先看選項類型。時態題找時間線索（since、yesterday、tomorrow）；介系詞題看後面是時間點還是期間；連接詞題先看空格後是句子還是名詞，再判斷前後邏輯。"
    },
    words: [
      { w: "benefit", pos: "n.", zh: "福利；好處", ex: "Health insurance is one of our benefits.", exZh: "健康保險是我們的福利之一。" },
      { w: "salary", pos: "n.", zh: "薪水（月薪、年薪）", ex: "The salary for this job is very good.", exZh: "這份工作的薪水很好。" },
      { w: "raise", pos: "n./v.", zh: "加薪；提高", ex: "She asked her manager for a raise.", exZh: "她向經理要求加薪。" },
      { w: "policy", pos: "n.", zh: "政策；規定", ex: "Please read the company's travel policy.", exZh: "請閱讀公司的出差規定。" },
      { w: "leave", pos: "n.", zh: "休假；假", ex: "He is on sick leave this week.", exZh: "他這週請病假。" },
      { w: "vacation", pos: "n.", zh: "假期；休假", ex: "I'm taking a vacation in August.", exZh: "我八月要去度假。" },
      { w: "overtime", pos: "n./adv.", zh: "加班；加班時數", ex: "We worked overtime to finish the project.", exZh: "我們加班完成了這個專案。" },
      { w: "shift", pos: "n.", zh: "輪班；班次", ex: "My shift starts at six in the morning.", exZh: "我的班早上六點開始。" },
      { w: "evaluation", pos: "n.", zh: "評估；考核", ex: "Staff evaluations are held every December.", exZh: "員工考核每年十二月舉行。" },
      { w: "recruit", pos: "v.", zh: "招募", ex: "We are recruiting new sales staff.", exZh: "我們正在招募新的業務人員。" }
    ],
    listening: {
      part: "Part 2 應答問題（陳述句＋綜合）",
      questions: [
        {
          type: "p2", id: "d14l1", prompt: "I'm going on vacation next week.", promptZh: "我下週要去度假。",
          options: ["That room is vacant.", "Yes, it's a vacation.", "Oh, where are you going?"],
          optionsZh: ["那個房間是空的。", "是的，那是一個假期。", "喔，你要去哪裡？"],
          answer: 2, explain: "對方說要去度假，自然的反應是追問「去哪裡？」。(A) vacant（空的）和 vacation 發音相似；(B) 只是重複 vacation，不是自然的對話回應。"
        },
        {
          type: "p2", id: "d14l2", prompt: "The new overtime policy starts on Monday.", promptZh: "新的加班規定從星期一開始實施。",
          options: ["Really? I haven't heard about it.", "It's time to go home.", "Yes, the police are here."],
          optionsZh: ["真的嗎？我還沒聽說。", "該回家了。", "是的，警察來了。"],
          answer: 0, explain: "對新消息表示驚訝「真的嗎？我沒聽說」，是陳述句的典型正解。(B) time 和 overtime 的聲音陷阱；(C) police 和 policy 發音相似。"
        },
        {
          type: "p2", id: "d14l3", prompt: "Who's working the night shift tonight?", promptZh: "今晚誰值夜班？",
          options: ["Yes, it's tonight.", "Ms. Adams, I think.", "Until six in the morning."],
          optionsZh: ["是的，就是今晚。", "我想是亞當斯小姐。", "到早上六點。"],
          answer: 1, explain: "Who 要回答人，Ms. Adams 正確。(A) Who 問句不能用 Yes 回答，又重複 tonight；(C) 回答的是到幾點（時間）。"
        },
        {
          type: "p2", id: "d14l4", prompt: "When are the performance evaluations?", promptZh: "績效考核是什麼時候？",
          options: ["He performed very well.", "In the manager's office.", "They're usually in December."],
          optionsZh: ["他表現得很好。", "在經理辦公室。", "通常在十二月。"],
          answer: 2, explain: "When 問時間，「通常在十二月」正確。(A) performed 和 performance 是同字根的重複字陷阱；(B) 回答地點。"
        },
        {
          type: "p2", id: "d14l5", prompt: "I heard you got a raise.", promptZh: "聽說你加薪了。",
          options: ["The prices went up.", "Yes, starting next month.", "Please raise your hand."],
          optionsZh: ["價格上漲了。", "是的，從下個月開始。", "請舉手。"],
          answer: 1, explain: "承認加薪並補充「下個月開始」，正確。(A) went up（上漲）和 raise 意思相關，是聯想陷阱；(C) raise 當動詞「舉起」，是重複字陷阱。"
        },
        {
          type: "p2", id: "d14l6", prompt: "Why is the company recruiting more staff?", promptZh: "公司為什麼要招募更多員工？",
          options: ["Because we're opening a new branch.", "Yes, more stuff.", "Through an online job site."],
          optionsZh: ["因為我們要開新分公司。", "是的，更多東西。", "透過線上求職網站。"],
          answer: 0, explain: "Why 問原因，Because… 正確。(B) stuff（東西）和 staff 發音相似，而且 Why 不能用 Yes 回答；(C) 回答的是「怎麼招募」（How）。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（第二週綜合）＋Part 7 短文",
      questions: [
        {
          type: "p5", id: "d14r1", q: "Ms. Silva ------ for the company since 2019.", qZh: "席爾瓦小姐從 2019 年起就在這家公司工作。",
          options: ["has worked", "works", "will work", "worked"], answer: 0,
          explain: "since 2019 表示從過去持續到現在，用現在完成式 has worked。（時態，Day 9）"
        },
        {
          type: "p5", id: "d14r2", q: "All requests for vacation must be submitted ------ March 1.", qZh: "所有休假申請都必須在 3 月 1 日之前提交。",
          options: ["until", "during", "by", "at"], answer: 2,
          explain: "must be submitted 是「在期限前完成一次動作」，用 by。until 用在持續的狀態；during 要接一段期間。（時間介系詞，Day 10）"
        },
        {
          type: "p5", id: "d14r3", q: "------ the heavy workload, no one had to work overtime last week.", qZh: "儘管工作量很大，上週沒有人需要加班。",
          options: ["Because", "Although", "While", "Despite"], answer: 3,
          explain: "the heavy workload 是名詞片語，要用介系詞；「工作量大」和「不用加班」意思相反，所以選 Despite。Although 意思對但後面要接句子。（連接詞 vs 介系詞，Day 13）"
        },
        {
          type: "p5", id: "d14r4", q: "Mr. Cho asked for a raise, ------ his request was not approved.", qZh: "趙先生要求加薪，但他的請求沒有被核准。",
          options: ["so", "but", "because", "or"], answer: 1,
          explain: "「要求加薪」和「沒被核准」是相反的結果，用 but。(A) so 表示「所以」，邏輯不通。（連接詞，Day 12）"
        },
        {
          type: "p7", id: "d14r5", title: "Notice",
          passages: [{ label: "Notice", text: "NOTICE TO ALL EMPLOYEES\n\nStarting on October 1, Fenwick Industries will change its overtime policy. Employees who work more than 40 hours in one week will receive 1.5 times their normal hourly pay. All overtime must be approved by a supervisor before the shift begins. If you have questions about this change or about other benefits, please contact Nadia Brooks in the Human Resources Department at extension 118." }],
          passageZh: "致全體員工公告\n\n從 10 月 1 日起，芬威克工業將變更加班規定。一週工作超過 40 小時的員工，將獲得正常時薪的 1.5 倍。所有加班都必須在該班次開始前取得主管核准。如果對這項變更或其他福利有疑問，請聯絡人力資源部的娜迪亞．布魯克斯，分機 118。",
          questions: [
            { id: "d14r5q1", q: "What is the notice mainly about?", qZh: "這則公告主要是關於什麼？",
              options: ["A new vacation plan", "Employee evaluations", "A change to overtime rules", "A job opening"], answer: 2,
              explain: "第一句 …will change its overtime policy，主旨就是加班規定的變更。policy（規定）= rules。" },
            { id: "d14r5q2", q: "According to the notice, what must employees do before working overtime?", qZh: "根據公告，員工加班前必須做什麼？",
              options: ["Get approval from a supervisor", "Contact Ms. Brooks", "Work 40 hours in one day", "Fill out a new form"], answer: 0,
              explain: "All overtime must be approved by a supervisor before the shift begins. 被主管核准 = get approval from a supervisor。(B) 聯絡布魯克斯小姐只是有疑問時才需要。" }
          ]
        }
      ]
    }
  }
);
