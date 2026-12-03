export const PRIVACY_POLICY_VERSION = '2026-11-27';

export const GUEST_STORAGE_NOTE = '游客的档案、饮食记录、对话、照片和报告保存在当前浏览器，不跨设备同步。';
export const ACCOUNT_STORAGE_NOTE = '登录后，档案、饮食记录、草稿及识别结果、膳食方案、文字对话、最新一张饮食照片和已发送的聊天照片按账号同步。分析报告及聊天文件文字附件保存在原浏览器。';
export const LOCAL_REPORT_NOTE = 'AI 营养报告仅保存在生成它的浏览器，不随账号同步。';

export const PRIVACY_POLICY_ITEMS = [
  '注册和登录会处理你提交的账号标识（邮箱或本地测试账号）；密码经加盐哈希后保存，网站不以明文保存密码。',
  GUEST_STORAGE_NOTE + ACCOUNT_STORAGE_NOTE,
  '使用 AI 功能时，网站会把该任务所需的信息发给配置的 AI 服务。开启自动识别或自动分析后，选图或保存记录可触发相应 AI 请求。',
  '联网检索仅发送当前问题文本，不携带个人档案、饮食记录、附件或历史记忆。',
  '系统管理员可出于运营与评审目的访问存储数据，访问行为留有审计记录。',
  '请勿输入完成服务不必要的敏感信息。营养内容仅供一般饮食管理参考，不用于疾病诊断或替代专业医疗建议。',
];
