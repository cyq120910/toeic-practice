// TOEIC 每日 15 分鐘 — 題庫 Day 4–7（原創題目）
window.LESSONS.push(
  {
    day: 4,
    title: "辦公設備與維修",
    minutes: 15,
    tips: {
      listening: "看到機器的照片，先想好「人對機器做什麼」：repair（修理）、install（安裝）、replace（更換）、open the cover（打開蓋子）。選項裡出現照片中的機器名詞、但動詞不對，就是陷阱。",
      reading: "用字尾判斷詞性：-tion / -ment / -ance 多半是名詞，-ful / -ive 多半是形容詞，-ly 多半是副詞。先判斷空格需要什麼詞性，再找有那個字尾的選項。"
    },
    words: [
      { w: "repair", pos: "v./n.", zh: "修理", ex: "The technician will repair the printer today.", exZh: "技術人員今天會修理印表機。" },
      { w: "install", pos: "v.", zh: "安裝", ex: "We installed a new air conditioner.", exZh: "我們安裝了一台新冷氣機。" },
      { w: "replace", pos: "v.", zh: "更換；取代", ex: "Please replace the ink cartridge.", exZh: "請更換墨水匣。" },
      { w: "maintenance", pos: "n.", zh: "維修保養", ex: "The elevator is closed for maintenance.", exZh: "電梯因維修保養暫停使用。" },
      { w: "technician", pos: "n.", zh: "技術人員", ex: "A technician is checking the copier.", exZh: "一名技術人員正在檢查影印機。" },
      { w: "device", pos: "n.", zh: "裝置；設備", ex: "Please turn off all electronic devices.", exZh: "請關閉所有電子裝置。" },
      { w: "malfunction", pos: "n./v.", zh: "故障", ex: "The printer malfunctioned again this morning.", exZh: "印表機今天早上又故障了。" },
      { w: "instruction", pos: "n.", zh: "指示；說明（常用複數）", ex: "Follow the instructions on the screen.", exZh: "請依照螢幕上的指示操作。" },
      { w: "manual", pos: "n./adj.", zh: "使用手冊；手動的", ex: "Read the user manual before using it.", exZh: "使用前請先閱讀使用手冊。" },
      { w: "warranty", pos: "n.", zh: "保固", ex: "This laptop has a two-year warranty.", exZh: "這台筆電有兩年保固。" }
    ],
    listening: {
      part: "Part 1 照片描述（辦公設備）",
      questions: [
        {
          type: "p1", id: "d04l1", scene: "👨‍🔧🖨️🔧", sceneZh: "一名技術人員打開影印機的蓋子，正在用工具修理。",
          options: ["He's making some copies.", "He's plugging in a computer.", "He's reading a manual at a desk.", "He's repairing a machine."],
          optionsZh: ["他正在影印。", "他正在把電腦插上電源。", "他正坐在桌前看使用手冊。", "他正在修理一台機器。"],
          answer: 3, explain: "repair a machine = 修理機器，照片裡的人拿著工具在修。(A) 是陷阱：照片裡有影印機，但他不是在影印（make copies）。(C) manual 是今天的單字，但他不是坐在桌前看手冊。"
        },
        {
          type: "p1", id: "d04l2", scene: "🖨️📘🗂️", sceneZh: "一台新的印表機放在桌上，旁邊放著一本使用手冊，照片中沒有人。",
          options: ["A manual has been placed next to a printer.", "A printer is being installed.", "A man is reading some instructions.", "Some paper is stacked on the floor."],
          optionsZh: ["一本手冊已被放在印表機旁邊。", "一台印表機正在被安裝。", "一名男子正在閱讀說明。", "一些紙堆在地板上。"],
          answer: 0, explain: "has been placed = 已經被放好（狀態），沒有人的照片常用這種說法。(B) is being installed 表示「正在被安裝」，必須有人正在動手，照片沒有人所以錯。(C) 照片沒有人。(D) 東西在桌上，不在地板上。"
        },
        {
          type: "p1", id: "d04l3", scene: "👩🖨️🖋️", sceneZh: "一名女子打開印表機的前蓋，正在換一個新的墨水匣。",
          options: ["She's carrying a printer.", "She's turning off a lamp.", "She's replacing an ink cartridge.", "She's packing a box."],
          optionsZh: ["她正在搬一台印表機。", "她正在關檯燈。", "她正在更換墨水匣。", "她正在打包箱子。"],
          answer: 2, explain: "replace = 更換，ink cartridge = 墨水匣。(A) 有照片裡的名詞 printer，但她沒有在「搬」（carry），這是「對的名詞＋錯的動詞」陷阱。"
        },
        {
          type: "p1", id: "d04l4", scene: "👷👷📺🧱", sceneZh: "兩名工人正把一台大螢幕電視固定到牆上。",
          options: ["They're watching television.", "They're installing a screen on a wall.", "They're painting a wall.", "They're sitting on a sofa."],
          optionsZh: ["他們正在看電視。", "他們正在把螢幕安裝到牆上。", "他們正在油漆牆壁。", "他們正坐在沙發上。"],
          answer: 1, explain: "install = 安裝，正是照片裡的動作。(A) 有 television、(C) 有 wall，都是照片裡的名詞，但動詞 watch（看）和 paint（油漆）都不對。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（用字尾判斷詞性）＋Part 7 短文（Notice）",
      questions: [
        {
          type: "p5", id: "d04r1", q: "The ------ of the new security cameras will be finished by Friday.", qZh: "新監視攝影機的安裝將在星期五前完成。",
          options: ["installation", "install", "installed", "installs"], answer: 0,
          explain: "The ___ of：the 後面、of 前面要放名詞。字尾 -tion 是名詞，所以選 installation（安裝）。install / installs / installed 都是動詞形態。"
        },
        {
          type: "p5", id: "d04r2", q: "The technician was very ------ when our computers malfunctioned.", qZh: "我們的電腦故障時，那位技術人員幫了很大的忙。",
          options: ["help", "helpfully", "helpfulness", "helpful"], answer: 3,
          explain: "be 動詞 was + very 後面要放形容詞。字尾 -ful 是形容詞，所以選 helpful（有幫助的）。helpfully 是 -ly 副詞，helpfulness 是 -ness 名詞，都不能放在 be 動詞後面描述人。"
        },
        {
          type: "p5", id: "d04r3", q: "This new scanner is more ------ than the old one.", qZh: "這台新掃描器比舊的那台更有效率。",
          options: ["effect", "effectively", "effective", "effectiveness"], answer: 2,
          explain: "is more ___ than：be 動詞後面描述主詞要用形容詞，字尾 -ive 是形容詞，所以選 effective。陷阱是 effectively：-ly 副詞是修飾動詞用的，不能接在 is 後面。"
        },
        {
          type: "p5", id: "d04r4", q: "The technician ------ replaced the broken screen in ten minutes.", qZh: "技術人員在十分鐘內順利更換了破掉的螢幕。",
          options: ["successfully", "success", "successful", "succeed"], answer: 0,
          explain: "主詞 The technician 和動詞 replaced 中間，要放副詞來修飾動詞。字尾 -ly 是副詞，所以選 successfully（成功地）。"
        },
        {
          type: "p7", id: "d04r5", title: "Notice",
          passages: [
            {
              label: "Notice",
              text: "NOTICE: Printer Maintenance\n\nOn Thursday, May 14, a technician from Brightline Office Services will visit our office to repair and clean all printers on the second floor. The work will begin at 9:00 A.M. and should be finished by noon. During this time, these printers will not be available. If you need to print documents, please use the printer in the third-floor break room.\n\nPlease do not try to fix any device by yourself. If a machine malfunctions, contact Kevin Park in the General Affairs Department at extension 215."
            }
          ],
          passageZh: "公告：印表機維修保養\n\n5 月 14 日星期四，Brightline 辦公服務公司的一名技術人員將來到我們辦公室，修理並清潔二樓所有的印表機。工作將在上午 9:00 開始，預計中午前完成。這段期間這些印表機無法使用。如果您需要列印文件，請使用三樓休息室的印表機。\n\n請勿自行修理任何設備。如果機器故障，請聯絡總務部的 Kevin Park，分機 215。",
          questions: [
            {
              id: "d04r5q1", q: "What is the purpose of the notice?", qZh: "這則公告的目的是什麼？",
              options: ["To announce a new printer purchase", "To inform staff about scheduled maintenance", "To introduce a new employee", "To ask staff to clean their desks"], answer: 1,
              explain: "標題 Printer Maintenance 和第一句就說技術人員會來修理、清潔印表機，也就是「預定的維修保養」。(A) 沒有提到買新印表機；(D) 要清潔的是印表機，不是員工的桌子。"
            },
            {
              id: "d04r5q2", q: "What should employees do if a machine stops working?", qZh: "如果機器不能運作，員工應該怎麼做？",
              options: ["Repair it themselves", "Use the printer on the second floor", "Call Brightline Office Services", "Contact Kevin Park"], answer: 3,
              explain: "最後一句：If a machine malfunctions, contact Kevin Park。stops working 就是 malfunctions（故障）的換句話說。(A) 原文明說 do not try to fix any device by yourself；(C) Brightline 是維修公司，但公告沒叫員工打給他們。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 5,
    title: "交通與出差",
    minutes: 15,
    tips: {
      listening: "機場、車站的照片常考：wait in line（排隊）、get on / board（上車、登機）、get off（下車）、pull a suitcase（拉行李箱）。看清楚人是「正在上車」還是「在等車」，兩個動作不一樣。",
      reading: "代名詞題看位置：動詞前當主詞用 he / they；動詞或介系詞後面用 him / them；名詞前面用所有格 his / their；「自己親自做」或主詞和受詞是同一人，用 himself / themselves。"
    },
    words: [
      { w: "commute", pos: "v./n.", zh: "通勤", ex: "She commutes to work by train.", exZh: "她搭火車通勤上班。" },
      { w: "destination", pos: "n.", zh: "目的地", ex: "Please tell the driver your destination.", exZh: "請告訴司機你的目的地。" },
      { w: "itinerary", pos: "n.", zh: "行程表", ex: "I'll e-mail you the trip itinerary.", exZh: "我會用電子郵件把行程表寄給你。" },
      { w: "fare", pos: "n.", zh: "車資；票價", ex: "The bus fare is two dollars.", exZh: "公車票價是兩美元。" },
      { w: "depart", pos: "v.", zh: "出發；離開", ex: "The train departs at 8:15.", exZh: "火車 8:15 出發。" },
      { w: "arrival", pos: "n.", zh: "抵達", ex: "Please call me after your arrival.", exZh: "你抵達後請打電話給我。" },
      { w: "delay", pos: "n./v.", zh: "延誤；延遲", ex: "The flight was delayed by two hours.", exZh: "班機延誤了兩小時。" },
      { w: "boarding", pos: "n.", zh: "登機；上車", ex: "Boarding begins at Gate 12.", exZh: "在 12 號登機門開始登機。" },
      { w: "luggage", pos: "n.", zh: "行李（不可數）", ex: "Do not leave your luggage alone.", exZh: "請勿讓您的行李無人看管。" },
      { w: "accommodation", pos: "n.", zh: "住宿", ex: "The company will pay for your accommodation.", exZh: "公司會支付你的住宿費用。" }
    ],
    listening: {
      part: "Part 1 照片描述（機場、車站、上車）",
      questions: [
        {
          type: "p1", id: "d05l1", scene: "🧍🧍‍♀️🧍🎫✈️", sceneZh: "機場登機門前，乘客手拿登機證排成一排，準備登機。",
          options: ["Passengers are waiting in line at a gate.", "An airplane is taking off.", "Passengers are sitting on a plane.", "Some luggage is being loaded onto a truck."],
          optionsZh: ["乘客正在登機門前排隊。", "一架飛機正在起飛。", "乘客正坐在飛機上。", "一些行李正被搬上卡車。"],
          answer: 0, explain: "wait in line = 排隊等候，乘客站在登機門前排隊。(B) 照片重點是人，不是起飛的飛機；(C) 他們還沒上飛機；(D) 照片裡沒有人在搬行李。"
        },
        {
          type: "p1", id: "d05l2", scene: "🚶‍♂️🧳🏢", sceneZh: "一名男子在機場大廳裡拉著行李箱往前走。",
          options: ["He's lifting a suitcase onto a shelf.", "He's buying a ticket.", "He's pulling a suitcase.", "He's opening his luggage."],
          optionsZh: ["他正把行李箱舉到架子上。", "他正在買票。", "他正拉著一個行李箱。", "他正在打開他的行李。"],
          answer: 2, explain: "pull a suitcase = 拉行李箱。(A) 和 (D) 都有行李，但動作 lift（舉起）、open（打開）跟照片不符，這是「對的名詞＋錯的動詞」陷阱。"
        },
        {
          type: "p1", id: "d05l3", scene: "🚆🛤️🪧", sceneZh: "一列火車停在月台旁邊，月台上沒有人。",
          options: ["Passengers are getting off a train.", "A train is being repaired.", "Some people are waiting on a platform.", "A train has stopped next to a platform."],
          optionsZh: ["乘客正在下火車。", "一列火車正在被修理。", "一些人正在月台上等車。", "一列火車停在月台旁邊。"],
          answer: 3, explain: "照片沒有人，只描述火車的狀態：has stopped next to a platform（已停在月台旁）。(A)(C) 都有人，(B) is being repaired 要有人正在修，都不對。"
        },
        {
          type: "p1", id: "d05l4", scene: "🚌🧑‍🤝‍🧑🚏", sceneZh: "公車停在站牌旁，幾個人正排隊踏上公車。",
          options: ["A bus is parked in a garage.", "People are getting on a bus.", "A driver is fixing a tire.", "People are crossing the street."],
          optionsZh: ["一輛公車停在車庫裡。", "人們正在上公車。", "一名司機正在修輪胎。", "人們正在過馬路。"],
          answer: 1, explain: "get on a bus = 上公車。(A) 公車在站牌旁，不在車庫（garage）；(C)(D) 都不是照片裡的動作。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（代名詞）＋Part 7 短文（Text-message chain）",
      questions: [
        {
          type: "p5", id: "d05r1", q: "Mr. Okafor booked his hotel room ------ because his assistant was busy.", qZh: "Okafor 先生因為助理很忙，所以自己訂了飯店房間。",
          options: ["he", "his", "him", "himself"], answer: 3,
          explain: "句子已經有主詞 Mr. Okafor、動詞 booked、受詞 his hotel room，完整了。句尾再加 himself 表示「親自、自己」做。he / his / him 放在這裡都不合文法。"
        },
        {
          type: "p5", id: "d05r2", q: "Please give Mr. Lopez ------ itinerary before he departs for Seoul.", qZh: "請在 Lopez 先生出發去首爾之前，把他的行程表交給他。",
          options: ["he", "his", "him", "himself"], answer: 1,
          explain: "空格後面是名詞 itinerary（行程表），名詞前面要用所有格 his（他的）。陷阱是 him：雖然前面有 give，但 give 的「人」已經是 Mr. Lopez 了。"
        },
        {
          type: "p5", id: "d05r3", q: "The passengers were tired, so ------ went straight to the hotel after their arrival.", qZh: "乘客們很累，所以抵達後就直接去了飯店。",
          options: ["they", "their", "them", "themselves"], answer: 0,
          explain: "so 後面是新的句子，空格在動詞 went 前面，要當主詞，所以用主格 they。them 是受格，只能放在動詞或介系詞後面。"
        },
        {
          type: "p5", id: "d05r4", q: "The sales team arrived late because ------ flight was delayed.", qZh: "業務團隊晚到了，因為他們的班機延誤了。",
          options: ["they", "them", "their", "themselves"], answer: 2,
          explain: "空格後面是名詞 flight，名詞前面要用所有格 their（他們的）。如果選 they，句子會變成 they flight，兩個名詞連在一起不合文法。"
        },
        {
          type: "p7", id: "d05r5", title: "Text-message chain",
          passages: [
            {
              label: "Text-message chain",
              text: "Priya Nair (10:42 A.M.): Hi Daniel, my flight to Singapore has been delayed. I won't arrive until 9:30 tonight.\nDaniel Cho (10:44 A.M.): Oh no. Do you still want me to meet you at the airport?\nPriya Nair (10:45 A.M.): No, that's OK. It will be late. I'll just take a taxi to the hotel.\nDaniel Cho (10:47 A.M.): All right. Your accommodation is at the Harbor View Hotel. The taxi fare from the airport is about $30.\nPriya Nair (10:48 A.M.): Thanks. Can we move tomorrow's client meeting from 9:00 to 10:30?\nDaniel Cho (10:50 A.M.): Sure. I'll update the itinerary and send it to you."
            }
          ],
          passageZh: "Priya Nair（上午 10:42）：嗨 Daniel，我飛新加坡的班機延誤了，今晚 9:30 才會到。\nDaniel Cho（上午 10:44）：喔不。你還需要我去機場接你嗎？\nPriya Nair（上午 10:45）：不用了，沒關係。那時候會很晚，我搭計程車去飯店就好。\nDaniel Cho（上午 10:47）：好的。妳的住宿在 Harbor View 飯店。從機場搭計程車的車資大約 30 美元。\nPriya Nair（上午 10:48）：謝謝。明天和客戶的會議可以從 9:00 改到 10:30 嗎？\nDaniel Cho（上午 10:50）：沒問題。我會更新行程表再傳給妳。",
          questions: [
            {
              id: "d05r5q1", q: "Why did Ms. Nair send the first message?", qZh: "Nair 小姐為什麼傳第一則訊息？",
              options: ["Her flight has been delayed.", "She lost her luggage.", "She needs a hotel reservation.", "She missed a meeting."], answer: 0,
              explain: "第一則訊息就說 my flight to Singapore has been delayed（班機延誤）。(C) 飯店住宿 Daniel 已經安排好了；(D) 會議是明天的，她只是想改時間，沒有錯過。"
            },
            {
              id: "d05r5q2", q: "What will Mr. Cho most likely do next?", qZh: "Cho 先生接下來最可能做什麼？",
              options: ["Pick Ms. Nair up at the airport", "Book a taxi for Ms. Nair", "Cancel the client meeting", "Send a revised schedule"], answer: 3,
              explain: "最後一句 I'll update the itinerary and send it to you，「更新行程表並寄出」= send a revised schedule（寄出修改後的行程）。(A) 接機被 Priya 拒絕了；(C) 會議是改時間，不是取消。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 6,
    title: "餐廳與活動",
    minutes: 15,
    tips: {
      listening: "餐廳照片常見動作：serve（上菜）、look at a menu（看菜單）、set the table（擺餐具）、hand（遞給）。沒人的宴會廳要用 has been set / is set 描述「已擺好」；is being set 表示「正在擺」，一定要有人在做。",
      reading: "主動 vs 被動：主詞「自己做」這個動作、後面有受詞 → 主動；主詞是「被做」的對象（例如 food、refreshments、the room）→ 被動 be + p.p.。看到 by + 人或公司，通常是被動的線索。"
    },
    words: [
      { w: "cater", pos: "v.", zh: "承辦外燴；提供餐飲", ex: "A local restaurant will cater the party.", exZh: "一家本地餐廳會承辦派對的餐飲。" },
      { w: "banquet", pos: "n.", zh: "宴會", ex: "The awards banquet starts at seven.", exZh: "頒獎宴會七點開始。" },
      { w: "venue", pos: "n.", zh: "活動場地", ex: "We need a larger venue for the conference.", exZh: "研討會需要更大的場地。" },
      { w: "reception", pos: "n.", zh: "歡迎會；接待處", ex: "A reception will follow the ceremony.", exZh: "典禮結束後會有歡迎酒會。" },
      { w: "guest", pos: "n.", zh: "客人；來賓", ex: "Each guest will receive a small gift.", exZh: "每位來賓都會收到一份小禮物。" },
      { w: "refreshments", pos: "n.", zh: "茶點；點心飲料（常用複數）", ex: "Refreshments will be served after the meeting.", exZh: "會議結束後會供應茶點。" },
      { w: "menu", pos: "n.", zh: "菜單", ex: "Could we see the lunch menu, please?", exZh: "可以給我們看午餐菜單嗎？" },
      { w: "beverage", pos: "n.", zh: "飲料", ex: "Hot beverages are free for all visitors.", exZh: "熱飲供所有訪客免費享用。" },
      { w: "host", pos: "v./n.", zh: "主辦；主持人", ex: "Our company will host the dinner.", exZh: "我們公司將主辦這場晚宴。" },
      { w: "occasion", pos: "n.", zh: "場合；特別的時刻", ex: "The dinner is a special occasion for our team.", exZh: "這場晚宴對我們團隊來說是特別的場合。" }
    ],
    listening: {
      part: "Part 1 照片描述（餐廳與活動）",
      questions: [
        {
          type: "p1", id: "d06l1", scene: "🧑‍🍳🍽️👫", sceneZh: "一名服務生端著托盤，正把餐點放到兩位客人面前。",
          options: ["A server is writing down an order.", "The guests are leaving the restaurant.", "A server is serving some food.", "A cook is washing some dishes."],
          optionsZh: ["一名服務生正在寫下點餐內容。", "客人們正在離開餐廳。", "一名服務生正在上菜。", "一名廚師正在洗碗盤。"],
          answer: 2, explain: "serve food = 上菜。(A) 服務生在上菜，不是在記點餐；(B) 客人坐著，沒有離開；(D) dishes 有「盤子」的意思，但照片裡沒有人在洗碗。"
        },
        {
          type: "p1", id: "d06l2", scene: "🍽️🥂🪑🏛️", sceneZh: "宴會廳裡沒有人，圓桌都已鋪好桌巾、擺好餐具和酒杯。",
          options: ["Guests are sitting at round tables.", "Some tables are being set for a banquet.", "A man is giving a speech.", "Tables have been set in a banquet hall."],
          optionsZh: ["來賓正坐在圓桌旁。", "一些桌子正在為宴會擺設中。", "一名男子正在致詞。", "宴會廳的桌子已經擺設好了。"],
          answer: 3, explain: "have been set = 已經擺好（狀態）。陷阱是 (B) are being set（正在被擺設），必須有人正在擺才對，照片沒有人。(A)(C) 也都需要有人。"
        },
        {
          type: "p1", id: "d06l3", scene: "👩📜👨", sceneZh: "兩位客人坐在餐桌前，各自拿著菜單在看。",
          options: ["They're looking at some menus.", "They're paying at the counter.", "They're cooking in a kitchen.", "They're cleaning a table."],
          optionsZh: ["他們正在看菜單。", "他們正在櫃檯付錢。", "他們正在廚房煮菜。", "他們正在擦桌子。"],
          answer: 0, explain: "look at a menu = 看菜單。(B) 他們坐在桌前，不在櫃檯；(D) 有照片裡的名詞 table，但動作 clean 不對。"
        },
        {
          type: "p1", id: "d06l4", scene: "👩‍💼🏷️🧑", sceneZh: "活動接待桌後面站著一名女子，正把名牌遞給一位來賓。",
          options: ["A woman is handing a name tag to a guest.", "A woman is putting on a jacket.", "Some guests are dancing.", "A table is being carried out of the room."],
          optionsZh: ["一名女子正把名牌遞給一位來賓。", "一名女子正在穿外套。", "一些來賓正在跳舞。", "一張桌子正被搬出房間。"],
          answer: 0, explain: "hand A to B = 把 A 遞給 B。(D) 有照片裡的 table，但桌子沒有被搬走；(B) putting on 是「穿上」的動作，照片裡沒有。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（主動 vs 被動）＋Part 7 短文（Flyer）",
      questions: [
        {
          type: "p5", id: "d06r1", q: "The food for the banquet will be ------ by Sunrise Catering.", qZh: "宴會的餐點將由 Sunrise 外燴公司提供。",
          options: ["cater", "catered", "catering", "caters"], answer: 1,
          explain: "空格前有 will be，後有 by Sunrise Catering（由某公司），是被動語態 be + p.p.，所以選過去分詞 catered。食物不會自己「辦外燴」，一定是被提供的。"
        },
        {
          type: "p5", id: "d06r2", q: "Ms. Alvarez ------ the company's holiday reception every year.", qZh: "Alvarez 小姐每年都主辦公司的節慶歡迎會。",
          options: ["is hosted", "was hosted", "has been hosted", "hosts"], answer: 3,
          explain: "主詞 Ms. Alvarez 是人，自己「主辦」活動，後面還有受詞 the company's holiday reception，所以用主動。every year 表示習慣，用現在簡單式 hosts。其他三個都是被動。"
        },
        {
          type: "p5", id: "d06r3", q: "Refreshments ------ in the lobby after the presentation.", qZh: "簡報結束後，茶點會在大廳供應。",
          options: ["will serve", "serving", "will be served", "to serve"], answer: 2,
          explain: "茶點（refreshments）不會自己「供應」，是「被供應」，所以用被動 will be served。(A) will serve 是主動，意思變成茶點去服務別人；(B)(D) 不能當句子的主要動詞。"
        },
        {
          type: "p5", id: "d06r4", q: "The hotel staff ------ the tables before the guests arrived.", qZh: "飯店員工在客人抵達前把桌子準備好了。",
          options: ["prepared", "were prepared", "was prepared", "being prepared"], answer: 0,
          explain: "主詞 The hotel staff（員工）會自己動手準備，空格後面有受詞 the tables，所以用主動 prepared。被動語態後面通常不會直接接受詞。"
        },
        {
          type: "p7", id: "d06r5", title: "Flyer",
          passages: [
            {
              label: "Flyer",
              text: "Greenfield Bistro — Event Catering\n\nPlanning a special occasion? Let Greenfield Bistro cater your next company party, banquet, or reception!\n\n• Lunch and dinner menus from $15 per guest\n• Free coffee, tea, and other beverages for groups of 30 or more\n• We deliver to any venue within 20 kilometers of downtown\n\nTo book, call 555-0187 at least two weeks before your event. Orders placed by June 30 will receive 10% off."
            }
          ],
          passageZh: "Greenfield 小酒館 — 活動外燴\n\n正在籌劃特別的場合嗎？讓 Greenfield 小酒館為您下一場公司派對、宴會或歡迎會提供餐飲！\n\n• 午餐和晚餐菜單每位來賓 15 美元起\n• 30 人以上的團體免費提供咖啡、茶和其他飲料\n• 我們可以送餐到市中心 20 公里內的任何場地\n\n預訂請至少在活動兩週前撥打 555-0187。6 月 30 日前下訂可享九折優惠。",
          questions: [
            {
              id: "d06r5q1", q: "What is being advertised?", qZh: "這份傳單在宣傳什麼？",
              options: ["A cooking class", "A new restaurant location", "A hotel banquet hall", "A food service for events"], answer: 3,
              explain: "標題 Event Catering 和第一段 Let Greenfield Bistro cater your next company party 都說明是「活動外燴服務」。(C) banquet 有出現在原文，但傳單賣的是餐飲，不是宴會廳場地。"
            },
            {
              id: "d06r5q2", q: "What is offered to groups of 30 or more?", qZh: "30 人以上的團體可以得到什麼？",
              options: ["A 10 percent discount", "Free drinks", "Free delivery", "A private room"], answer: 1,
              explain: "第二個重點：Free coffee, tea, and other beverages for groups of 30 or more。beverages = drinks（飲料）。(A) 打九折的條件是 6 月 30 日前下訂，不是人數 30 人——小心同樣是 30 的數字陷阱。"
            }
          ]
        }
      ]
    }
  },

  {
    day: 7,
    title: "複習：戶外與建築",
    minutes: 15,
    tips: {
      listening: "戶外照片先看大環境（街道、工地、建築物），再看細節。常考說法：walk along the sidewalk（沿人行道走）、cross the street（過馬路）、hold onto a railing（扶著欄杆）、under construction（施工中）。沒有人的照片，小心 is being + p.p.。",
      reading: "第一週綜合：先看四個選項是哪一種題目。同一個字不同詞性 → 看空格前後；全是代名詞 → 看位置（主格／受格／所有格／反身）；同一個動詞的主動和被動 → 看主詞會不會自己做、後面有沒有受詞。"
    },
    words: [
      { w: "construction", pos: "n.", zh: "建設；施工", ex: "The road is closed for construction.", exZh: "這條路因施工而封閉。" },
      { w: "renovate", pos: "v.", zh: "翻新；整修", ex: "We plan to renovate the office next month.", exZh: "我們計畫下個月整修辦公室。" },
      { w: "site", pos: "n.", zh: "地點；工地", ex: "All visitors must wear a helmet on site.", exZh: "所有訪客在工地都必須戴安全帽。" },
      { w: "facility", pos: "n.", zh: "設施；場所", ex: "The sports facility is open to all employees.", exZh: "運動設施開放給所有員工使用。" },
      { w: "entrance", pos: "n.", zh: "入口", ex: "Please use the side entrance today.", exZh: "今天請使用側門入口。" },
      { w: "lobby", pos: "n.", zh: "大廳", ex: "Let's meet in the hotel lobby.", exZh: "我們在飯店大廳見面吧。" },
      { w: "staircase", pos: "n.", zh: "樓梯（整座）", ex: "The staircase leads to the second floor.", exZh: "這座樓梯通往二樓。" },
      { w: "railing", pos: "n.", zh: "欄杆；扶手", ex: "Please hold the railing on the stairs.", exZh: "上下樓梯時請扶著扶手。" },
      { w: "sidewalk", pos: "n.", zh: "人行道", ex: "Some people are walking on the sidewalk.", exZh: "有些人正在人行道上走路。" },
      { w: "pedestrian", pos: "n.", zh: "行人", ex: "Pedestrians must use the crosswalk.", exZh: "行人必須走斑馬線。" }
    ],
    listening: {
      part: "Part 1 照片描述（戶外場景）",
      questions: [
        {
          type: "p1", id: "d07l1", scene: "👷🛒🏗️", sceneZh: "工地裡，一名戴安全帽的工人正推著一台裝滿磚塊的手推車。",
          options: ["A worker is climbing a ladder.", "A worker is pushing a wheelbarrow.", "A building is being painted.", "Some workers are taking a break."],
          optionsZh: ["一名工人正在爬梯子。", "一名工人正在推手推車。", "一棟建築物正在被油漆。", "一些工人正在休息。"],
          answer: 1, explain: "push a wheelbarrow = 推手推車（工地常見的單輪推車）。(A) 工地常有梯子，但他沒有在爬；(D) 他正在工作，不是在休息（take a break）。"
        },
        {
          type: "p1", id: "d07l2", scene: "🚶‍♀️🚶🚸🚦", sceneZh: "幾位行人正沿著斑馬線走過馬路。",
          options: ["Pedestrians are crossing a street.", "Some cars are parked on the sidewalk.", "People are waiting at a bus stop.", "A street is being repaired."],
          optionsZh: ["行人正在過馬路。", "一些車停在人行道上。", "人們正在公車站等車。", "一條街正在被修理。"],
          answer: 0, explain: "cross a street = 過馬路，pedestrian 是今天的單字「行人」。(B) sidewalk 是「人行道」，車子沒停在上面；(C) 他們在走路，不是在等車；(D) 沒有人在修路。"
        },
        {
          type: "p1", id: "d07l3", scene: "🏢🪜🛤️", sceneZh: "建築物外面有一座戶外樓梯，樓梯兩側都有金屬欄杆，照片中沒有人。",
          options: ["A man is holding onto a railing.", "Some stairs are being cleaned.", "Some people are walking down the stairs.", "A staircase has railings on both sides."],
          optionsZh: ["一名男子正扶著欄杆。", "一些樓梯正在被清潔。", "一些人正在走下樓梯。", "一座樓梯的兩側都有欄杆。"],
          answer: 3, explain: "照片沒有人，只能描述東西的狀態：樓梯兩側有欄杆。(A)(C) 都有人物動作；(B) are being cleaned（正在被清潔）也需要有人在做，所以都錯。"
        },
        {
          type: "p1", id: "d07l4", scene: "👩🚪🏢", sceneZh: "一名女子站在大樓入口外，正把玻璃門拉開準備走進去。",
          options: ["A woman is locking a door.", "A woman is sitting in a lobby.", "A woman is opening a glass door.", "A woman is cleaning a window."],
          optionsZh: ["一名女子正在鎖門。", "一名女子正坐在大廳裡。", "一名女子正在打開玻璃門。", "一名女子正在擦窗戶。"],
          answer: 2, explain: "open a door = 開門。(A) 有照片裡的 door，但動作是 lock（鎖）；(B) 她還在門外，沒有坐在大廳（lobby）裡；(D) 玻璃門不是窗戶，她也沒有在擦。"
        }
      ]
    },
    reading: {
      part: "Part 5 句子填空（第一週綜合）＋Part 7 短文（E-mail）",
      questions: [
        {
          type: "p5", id: "d07r1", q: "The ------ of the new sports facility will take about six months.", qZh: "新運動設施的興建大約需要六個月。",
          options: ["construct", "constructed", "construction", "constructive"], answer: 2,
          explain: "【詞性】The ___ of：the 後面、of 前面要放名詞，字尾 -tion 是名詞，選 construction（建設）。constructive 是 -ive 形容詞（有建設性的），不能放這裡。"
        },
        {
          type: "p5", id: "d07r2", q: "The hotel lobby is being ------ this week, so please use the side entrance.", qZh: "飯店大廳這週正在整修，所以請走側門入口。",
          options: ["renovated", "renovate", "renovating", "renovation"], answer: 0,
          explain: "【被動】大廳不會自己整修，是「被整修」。is being + p.p. = 正在被…，所以選過去分詞 renovated。陷阱是 renovating：is being renovating 不合文法。"
        },
        {
          type: "p5", id: "d07r3", q: "The workers brought ------ own tools to the construction site.", qZh: "工人們帶了他們自己的工具到工地。",
          options: ["they", "them", "themselves", "their"], answer: 3,
          explain: "【代名詞】空格後面是 own tools，own 前面一定用所有格：their own（他們自己的）。themselves 雖然有「自己」的意思，但不能放在名詞前面。"
        },
        {
          type: "p5", id: "d07r4", q: "Pedestrians should walk ------ near the construction site.", qZh: "行人在工地附近應該小心安全地行走。",
          options: ["safe", "safely", "safety", "saved"], answer: 1,
          explain: "【詞性】空格修飾動詞 walk（怎麼走），要用副詞，字尾 -ly 的 safely（安全地）是答案。safe 是形容詞，safety 是名詞（安全）。"
        },
        {
          type: "p7", id: "d07r5", title: "E-mail",
          passages: [
            {
              label: "E-mail",
              text: "To: All Staff\nFrom: Olivia Grant, Facilities Manager\nSubject: Main entrance closed\n\nDear Staff,\n\nStarting Monday, October 5, the main entrance of our building will be closed because the lobby is being renovated. The work is expected to take two weeks.\n\nDuring this time, please use the north entrance on Bay Street. There is a staircase and an elevator there. Also, part of the sidewalk in front of the building will be closed, so pedestrians should use the other side of the street.\n\nIf you have any questions, please contact me at extension 340.\n\nOlivia Grant"
            }
          ],
          passageZh: "收件人：全體員工\n寄件人：Olivia Grant，設施經理\n主旨：正門關閉\n\n各位同仁：\n\n從 10 月 5 日星期一起，因為大廳正在整修，我們大樓的正門將會關閉。工程預計需要兩週。\n\n這段期間，請使用位於 Bay 街的北側入口，那裡有樓梯和電梯。此外，大樓前方的部分人行道將會封閉，所以行人請走對面那一側。\n\n如有任何問題，請撥分機 340 與我聯絡。\n\nOlivia Grant",
          questions: [
            {
              id: "d07r5q1", q: "Why will the main entrance be closed?", qZh: "正門為什麼會關閉？",
              options: ["The lobby is being renovated.", "A new elevator is being installed.", "The sidewalk is being repaired.", "The building is being sold."], answer: 0,
              explain: "第一段：the main entrance ... will be closed because the lobby is being renovated。看到 because 就是原因。(B) elevator 只是說北側入口有電梯，沒說要裝新的；(C) 人行道是部分封閉，但原文沒說在修人行道。"
            },
            {
              id: "d07r5q2", q: "What are employees asked to do?", qZh: "員工被要求做什麼？",
              options: ["Work from home for two weeks", "Park their cars on Bay Street", "Use a different entrance", "Call the building owner"], answer: 2,
              explain: "第二段：please use the north entrance on Bay Street，也就是「改用另一個入口」。(B) Bay Street 有出現，但原文是說入口在那條街，不是叫大家停車；(D) 有問題要打給 Olivia（設施經理），不是大樓屋主。"
            }
          ]
        }
      ]
    }
  }
);
