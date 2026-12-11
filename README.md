# FITMIND Gym v3：AI × 健身房 × 热量管理

## 这个作品是什么

**FITMIND Gym 是面向健身房场景的 AI 辅助训练与饮食热量管理网页。** 它把训练记录、身体档案和热量账本放进同一个工作台，让 AI 可以结合这些实际记录做复盘，而不只是回答通用健身问题。

- **记录训练**：提供 30 个健身房动作与训练模板，逐组填写重量、次数和完成情况，支持组间休息计时。
- **管理热量**：填写身高、体重与目标热量差，自行记录食物摄入和活动消耗，查看热量盈余或赤字以及近 7 日趋势。
- **AI 协同**：读取已记录的数据做复盘、生成可编辑训练草案、将饮食描述解析为待核对条目；结构化结果先校验、再由用户选择采用。

[打开在线作品](https://yinac-git.github.io/fitmind-gym/) · [查看源代码](https://github.com/yinac-git/fitmind-gym)

首次体验可以点击网页右上角的“体验示例数据”。基础记录与可视化无需模型接口；AI 任务需要自行连接服务，或复制提示词到其他 AI 并将 JSON 结果粘贴回来。个人记录保存在当前浏览器。


## 打开网页
源码可直接双击 index.html 打开；提交包另附图片、样式和脚本均内嵌的单文件 HTML。
也可在源码目录运行 python -m http.server 8000，然后访问 http://localhost:8000。
无安装依赖或构建步骤。打开网页本身不等于已部署 GitHub Pages。

## 体验流程
1. 点击“体验示例数据”查看完整界面。示例不覆盖原记录；退出或刷新恢复自己的数据。
2. 编辑身体档案：身高、体重、年龄、公式性别参数、日常基线、目标热量差和训练经验。
3. 训练页选择规则模板及训练日，载入清单；修改kg、次数、增加/删除组，完成后勾选。
4. 动作库提供30个健身房动作，可按肌群、器械、名称筛选；动作要点与分类插画供参考。
5. 热量收支页按食物份量或食品标签录入摄入，按设备的活动热量录入额外消耗。
6. 记完饮食后勾选“已记录完整”。可切换总消耗直录，避免把运动读数重复相加。
7. 记录体重，查看近7日热量图与体重趋势。数据来自实际输入，不预测体重变化。
8. AI工作台有复盘、训练草案、饮食解析三项任务。生成结果先核对再采用。

## 三个AI功能
- 训练与能量复盘：将当天身体档案、训练组记录、活动、摄入、完整性、疲劳和备注作为上下文。
- 训练草案：模型从30个已知动作ID中选择，程序检查未知动作、重复、组数、次数和休息范围；人工选择采用后才写入当天训练。
- 饮食解析：把描述转成结构化估算；用户可编辑热量与名称，确认后再入账。
需自行配置支持跨域的 HTTPS OpenAI 兼容 chat completions 接口、模型和密钥；密钥只在当前页面内存中，不存储或导出。
没有接口也能“复制提示词给其他AI”，将结构化JSON结果粘贴回网页校验与预览。此方式需用户在其他AI工具中实际运行，页面不会伪造模型回答。
内置“本地数据洞察”和规则模板不属于大模型生成。

## 计算口径
静息消耗REE估算：10×kg + 6.25×cm − 5×年龄 + 男性参数5/女性参数−161。
日常基线：REE×用户选择的粗略日常系数（1.2–1.5），可改为手动基线。
估算模式总消耗 = 日常基线 + 额外净活动热量。
直录模式总消耗 = 用户输入的全天总值；活动明细不再相加。
热量差 = 摄入 − 总消耗。正数表示账面盈余，负数表示账面赤字。
目标摄入参考 = 总消耗 + 用户自定目标差。不是自动生成的医学饮食处方。
“kg×次数”仅统计已完成的外部负重训练，不等于热量。平板支撑等按秒记录，排除kg·次统计。
未记完整饮食时不应把漏记形成的差值当成真实全天赤字。
日期记录保存档案快照，后续修改体重不会默认改写已有历史快照。
食品热量库为可修改的近似演示参考，优先使用包装与餐品标注。

## 数据
localStorage键 fitmind-gym-v3，和旧版记录分开，不自动覆盖旧版。
导出JSON包含个人记录，不包含API密钥。导入前可先导出备份。
没有账号系统、云同步或医疗服务。仅适用于成人一般记录，不适用于未成年人、妊娠哺乳或需医疗营养指导的人群。
示例模式不持久化；退出后恢复进入前的数据。

## 检查
node --check app.js
node --test core.test.cjs
node ui.test.cjs
检查了数学口径、输入、备份、AI结果校验，以及模拟DOM下实际表单处理器和模拟模型响应。
没有可用浏览器控制接口，因此未完成真实浏览器视觉/兼容性验证。未连接真实付费模型，模拟响应不代表真实模型效果。
测试日志见 verification.txt。

## GitHub Pages
将 index.html、style.css、data.js、core.js、app.js、assets/ 和 README.md 上传到 GitHub 仓库。
Settings → Pages → Deploy from a branch → main → / (root) → Save。
等待实际地址生成后打开验证，并填写报告的成果链接和仓库链接。
课程的项目可见对话全文整理版、关键迭代和实验报告在课程私有提交包中单独附上，不需要放入公开仓库。该记录不是平台原始导出。

## 来源
Mifflin MD et al. A new predictive equation for resting energy expenditure in healthy individuals. AJCN,1990;51(2):241–247. https://pubmed.ncbi.nlm.nih.gov/2305711/
CDC. Physical Activity and Your Weight and Health. https://www.cdc.gov/healthy-weight-growth/physical-activity/
FDA. Calories on the Nutrition Facts Label. https://www.fda.gov/food/nutrition-facts-label/calories-nutrition-facts-label
NIDDK. About the Body Weight Planner. https://www.niddk.nih.gov/health-information/weight-management/body-weight-planner
ACE Exercise Library. https://www.acefitness.org/resources/everyone/exercise-library/
NASM Exercise Library. https://www.nasm.org/resource-center/exercise-library
背景与餐图沿用本项目AI生成素材，SVG用于分类示意，不冒充真实动作教学照片或专业个体化指导。


## 制作说明与文件职责
需求经过初稿、图文版、本地打开排查、Gym版重构四个阶段。用户提出场景和反馈，AI辅助代码、素材及文档制作。
index.html 是入口；style.css 控制布局与视觉；data.js 保存动作、食物参考与模板；core.js 提供纯计算、校验；app.js 连接表单、图表、记录与可选模型接口。assets/ 包含随包素材。
修改后可直接刷新，无需安装包。Node.js 仅用于自动化检查，不是网页运行依赖。

## 发布前自查
不要上传个人JSON备份、密码或API密钥。上传时确保 index.html 位于仓库根目录；assets/ 保留目录结构。部署后用实际 Pages 地址检查五个页面和图片，并填写报告封面。
