# 打呼交響樂團

把打呼的人指揮成一支交響樂團。手機網頁節奏遊戲，直式玩，建議戴耳機。

**直接玩：** https://gajuioredvmn.github.io/snore-orchestra/

莫眠三年沒睡。睡不著的他發現，隔壁床的呼嚕聲，剛好是莫札特。

## 怎麼玩

- 羊拿著手帕降落傘飄下來，碰到鼻子的那一下就點，打呼聲會唱出旋律
- 長音按住、一排人滑過去、甩一下、狂點，每個地方的手感不一樣
- 每一首都由管弦樂開場，樂手一組一組睡著離場；之後的低音、和弦、節奏、旋律全部都是打呼聲
- 旋律每一顆音都唱在原曲的音高上；沒輪到你點的音，旁邊的人會幫忙接著唱
- 指揮得越穩，加進來的打呼聲越多，大家睡得越熟，房間會慢慢變成音樂廳
- 失手太多，就會有人醒來
- 一支手機也可以兩個人玩，一人指揮一半的床

| 關卡 | 地方 | 曲子 |
|---|---|---|
| 第一樂章 | 山屋通鋪 | 莫札特〈小夜曲〉 |
| 第二樂章 | 末班區間車 | 宜蘭民謠〈丟丟銅仔〉 |
| 第三樂章 | 教召寢室 | 葛利格〈山大王的宮殿〉 |
| 第四樂章 | 老家客廳 | 老約翰・史特勞斯〈拉德茨基進行曲〉 |
| 終樂章 | 音樂廳 | 貝多芬〈快樂頌〉 |
| 安可一 | 圖書館 | 柴可夫斯基〈糖梅仙子之舞〉 |
| 安可二 | 電影院 | 羅西尼〈威廉・泰爾序曲〉 |
| 安可三 | 安眠診所 | 貝多芬〈命運〉 |

## 檔案

- `index.html`、`g.js`、`a/`：遊戲本體，整個資料夾放到任何網站都能跑
- `source/src`：遊戲程式（three.js＋WebAudio）
- `source/chart`：譜面產生器（單人、雙人）
- `source/music`：編曲（`song1.py`～`song8.py`）、打呼樂隊（`band.py`）、每個人的打呼樂器（`inst.py`）、每首歌專用的旋律鼾聲（`sing.py`、`tune.py`）、盲猜測驗（`guess.py`：只聽 8 秒打呼聲猜是哪一首）
- `source/art`：人物與場景（用 Blender 的 Python 介面做模型、打光、算圖）
- `source/voice`：台詞與配音
- `source/tools`：打包圖、字型
- `source/t`：自動測試（模擬玩家、流程、穿模檢查、把遊戲實際發出的聲音錄下來 `rec.py`）

重新打包：在 `source` 裡 `npm install`，再 `node build.mjs`。腳本裡的路徑寫的是 `/home/claude/snore`，換地方要改。

## 素材來源

- 打呼聲：真人（和一隻狗）的打呼錄音，全部 CC0，來自 Freesound：sirplus、scarfield、Erik Pritzens、toiletrolltube、trentbh、mingusassin、milton.
- 管弦樂取樣：VSCO 2 Community Edition（CC0）
- 樂曲都是公有領域，音符資料參考 Mutopia Project 和 PDMX
- 配音：VoxCPM2（Apache-2.0）合成
- 字型：Dela Gothic One、Huninn、Iansui、LXGW Marker Gothic、Rampart One、Yuji Boku、Noto Sans TC、Noto Serif TC（SIL OFL）
- three.js、meshoptimizer（MIT）
