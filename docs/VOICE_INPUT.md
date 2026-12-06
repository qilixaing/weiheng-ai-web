# 服务器中英语音输入

浏览器只采集录音，不下载或运行识别模型。停止后通过同源 POST /api/speech/transcribe 上传 PCM WAV，本站服务器常驻 Node Worker 转写，结果填回现有输入框，由用户核对后发送。语音识别本身不扣 AI 积分。

当前引擎：sherpa-onnx-node 2.0.3，SenseVoiceSmall INT8，language=auto，useInverseTextNormalization=1。替换原中文 Vosk 小模型及 WASM 兼容层，支持中英混说和数字书写转换。音频 PCM 在服务端按 16-bit 满量程归一化到 [-1,1]；解码发生于独立 Worker，不阻塞 HTTP 主线程，不用通用聊天模型猜测或重写原话。

录音仅在内存中处理，不写入数据库、磁盘或日志，不转发第三方。取消或切换页面会丢弃未上传录音；上传中取消会中止请求及对应识别任务。最终发送的文字沿用原有聊天保存逻辑。

助手页激活时访问 GET /api/speech/status，提前加载服务端模型。单次最长 60 秒；同时只允许一个识别任务占用 CPU，忙碌时提示稍后重试。保留同源检查、账号禁用检查及请求频率限制。

模型及词表保存在 data/speech-models/sensevoice-2024-07-17（Git 忽略，HTTP 不公开）。SPEECH_MODEL_DIR 可覆盖目录；主服务也支持从 VITABALANCE_DATA_DIR 下读取模型。运行 node scripts/prepare-speech-model.mjs [原tar.bz2路径] 可下载、校验并安装。

固定来源：https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17.tar.bz2
原包 SHA-256：7d1efa2138a65b0b488df37f8b89e3d91a60676e416f515b952358d83dfd347e
准备脚本只提取固定模型、词表和 README，并记录逐文件哈希、来源、作者、模型名及许可到 manifest.json。

SenseVoiceSmall 作者：FunAudioLLM / Alibaba Group；ONNX 转换：k2-fsa/sherpa-onnx。模型适用 FunASR Model Open Source License Agreement 1.1，全文保存在 server/models/SENSEVOICE_MODEL_LICENSE.txt，安装脚本也将其复制到模型目录。运行时 sherpa-onnx 为 Apache-2.0。原模型及官方许可说明：https://github.com/FunAudioLLM/SenseVoice 。

回归样本为 Microsoft Huihui / Zira 生成的合成音频（非用户录音）：
- 中文饮食短句，保持米饭和鸡腿。
- 纯英文及数字，检查 Hello、12345、120、rice。
- 中文用量，检查 120克米饭、250毫升牛奶。
- 中英混合，检查 hello、你好、120、rice、eggs、250、milk。
- 营养术语，检查 B12、D3、250。

本机短句解码约 0.15～0.36 秒（不含上传）。这仅验证这些合成样本，不代表任意口音、噪声下的总体准确率。保留用户核对后发送，不自动改写饮食记录。

部署需要安装新 package-lock.json 对应的运行时依赖、准备服务端模型并重启服务。旧的只换代码并复用依赖部署脚本会拒绝依赖变化，不能跳过检查直接上线。当前工作只修改本地，未部署云端。

## 语音到记录与语音播报

语音识别结束后只把文字填回输入框，不自动弹出食物卡。输入框有非空白文字时，在语音按钮左侧显示“识别食物”；手打文字同样适用。点击该按钮才通过 voiceMeal 的数量/单位解析提出可编辑食物，录音或转写期间禁用该按钮。清空输入框后隐藏按钮。

不自动写入数据库。只有确认卡的明确确认才调用 saveVoiceRecord：追加当天旧记录、按确认编号去重，并保留无关未保存草稿。未选中具体目录样本的食物营养保持未知。鸡蛋、碗装米饭等按份量换算会标记估重；毫升不直接充当克数，未知重量待补。

SpeechPlayback 使用浏览器 speechSynthesis，由用户点击播报助手回复摘要或方案摘要，不新增 AI 请求；优先选择本机中文声音，实际声音由浏览器提供。开始录音和离开页面会停止播报。真人评测材料及核验边界见 SPEECH_EVALUATION.md。
