/**
 * Caelo Chinese UI Plugin
 * - Overlay translation for English UI strings (Caelo has no real UI i18n)
 * - Floating toggle: open/close Chinese UI
 * - Preference persisted in localStorage key: caelo.zh.plugin.enabled
 *
 * Note: Settings "Chinese" under Voice only sets voice_language, not UI language.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'caelo.zh.plugin.enabled';
  const ATTR_SKIP = 'data-caelo-zh-skip';
  const ATTR_ORIG = 'data-caelo-zh-orig';
  const ATTR_ORIG_PH = 'data-caelo-zh-orig-ph';
  const ATTR_ORIG_TITLE = 'data-caelo-zh-orig-title';
  const ATTR_ORIG_ARIA = 'data-caelo-zh-orig-aria';

  // Exact phrase map (prefer longer keys when sorting).
  const DICT = {
    // Nav / modules
    'Chat': '聊天',
    'Code': '代码',
    'Image': '图像',
    'Video': '视频',
    'Gallery': '图库',
    'Voice': '语音',
    'History': '历史',
    'Extensions': '扩展',
    'Settings': '设置',

    // Connection / status
    'Starting backend…': '正在启动后端…',
    'Starting backend...': '正在启动后端…',
    'Connected': '已连接',
    'Connection error': '连接错误',
    'Backend stopped': '后端已停止',
    'Not signed in': '未登录',
    'Not connected.': '未连接。',
    'Disconnected': '已断开',
    'Connecting…': '连接中…',
    'Connecting...': '连接中…',
    'Conversation connection error': '会话连接错误',
    'WebSocket connection error': 'WebSocket 连接错误',
    'Realtime error': '实时连接错误',

    // Settings
    'Account, API key, output folder and model preferences.': '账号、API 密钥、输出目录与模型偏好。',
    'Model source': '模型凭证来源',
    'Choose which credential Caelo uses for xAI calls.': '选择 Caelo 调用 xAI 时使用的凭证。',
    'Currently using:': '当前使用：',
    'xAI Account (SuperGrok / X Premium+)': 'xAI 账号（SuperGrok / X Premium+）',
    'xAI account (OAuth)': 'xAI 账号（OAuth）',
    'xAI account': 'xAI 账号',
    'xAI API Key': 'xAI API 密钥',
    'API key': 'API 密钥',
    'Environment (.env)': '环境变量（.env）',
    'Not configured': '未配置',
    'Auto': '自动',
    'Sign in with xAI account': '使用 xAI 账号登录',
    'Sign out': '退出登录',
    'Signing in…': '正在登录…',
    'Signing in...': '正在登录…',
    'Signed in.': '已登录。',
    'Signed out.': '已退出登录。',
    'Complete the sign-in in your browser…': '请在浏览器中完成登录…',
    'Complete the sign-in in your browser...': '请在浏览器中完成登录…',
    'API key saved.': 'API 密钥已保存。',
    'API key removed.': 'API 密钥已删除。',
    'A key is stored.': '已保存密钥。',
    'No key stored.': '尚未保存密钥。',
    'Enter API key…': '输入 API 密钥…',
    'Enter API key...': '输入 API 密钥…',
    'Enter a new key to replace…': '输入新密钥以替换…',
    'Enter a new key to replace...': '输入新密钥以替换…',
    'Model preferences saved.': '模型偏好已保存。',
    'Model source updated.': '模型来源已更新。',
    'Output folder updated.': '输出目录已更新。',
    'Voice preferences saved.': '语音偏好已保存。',
    'Default Models': '默认模型',
    'Appearance': '外观',
    'Choose how Caelo looks.': '选择 Caelo 的外观。',
    'Light': '浅色',
    'Dark': '深色',
    'System': '跟随系统',
    'Generation Output Folder': '生成文件输出目录',
    'Browse': '浏览',
    'Default voice and language for read-aloud, speech and the Talk pipeline.': '朗读、语音识别与对话模式的默认声音与语言。',
    'Language': '语言',
    'English': '英语',
    'Polish': '波兰语',
    'Spanish': '西班牙语',
    'French': '法语',
    'German': '德语',
    'Italian': '意大利语',
    'Portuguese': '葡萄牙语',
    'Russian': '俄语',
    'Japanese': '日语',
    'Chinese': '中文',
    'Korean': '韩语',
    'Check for updates': '检查更新',
    'Save': '保存',
    'Cancel': '取消',
    'Remove': '移除',
    'Delete': '删除',
    'Edit': '编辑',
    'Open': '打开',
    'Refresh': '刷新',
    'Clear': '清除',
    'Import': '导入',
    'Install': '安装',
    'Uninstall': '卸载',
    'Reinstall': '重新安装',
    'Load': '加载',
    'Export .md': '导出 Markdown',
    'Export chat as Markdown': '将聊天导出为 Markdown',
    'Copy': '复制',
    'Copied': '已复制',
    'Copy message': '复制消息',
    'Copy prompt': '复制提示词',
    'Retry': '重试',
    'Failed': '失败',
    'Done': '完成',
    'Cancelled': '已取消',
    'Idle': '空闲',
    'Jobs': '任务',
    'Queue': '队列',
    'Queued': '排队中',
    'On': '开',
    'Off': '关',
    'Enabled': '已启用',
    'Name': '名称',
    'Label': '标签',
    'Description': '描述',
    'Type': '类型',
    'Model': '模型',
    'Sources': '来源',
    'Web': '网页',
    'Project': '项目',
    'Workflow': '工作流',
    'Template': '模板',
    'Templates': '模板',
    'Catalog': '目录',
    'Marketplace': '市场',
    'Package registry': '扩展包注册表',
    'Registry URL (optional)': '注册表 URL（可选）',
    'Choose .caelopkg file': '选择 .caelopkg 文件',
    'Import a package': '导入扩展包',
    'Install blocked — payload integrity failed.': '安装被阻止 — 包完整性校验失败。',
    'Installed': '已安装',
    'Added': '已添加',
    'integrity ok': '完整性正常',
    'integrity FAILED': '完整性失败',

    // Chat
    'New chat': '新对话',
    'Hide chats': '隐藏会话列表',
    'Show chats': '显示会话列表',
    'Type a message…': '输入消息…',
    'Type a message...': '输入消息…',
    'Send': '发送',
    'Send message': '发送消息',
    'Send failed.': '发送失败。',
    'Stop generating': '停止生成',
    'Thinking…': '思考中…',
    'Thinking...': '思考中…',
    'Searching…': '搜索中…',
    'Searching...': '搜索中…',
    'Live search': '实时搜索',
    'Live search: off': '实时搜索：关',
    'Search the web & X': '搜索网页和 X',
    'Could not save chat history (browser storage is full).': '无法保存聊天记录（浏览器存储已满）。',
    'Show more': '显示更多',
    'Show less': '显示更少',
    'Attachment': '附件',
    'Add images': '添加图片',
    'Add document (PDF, sheet…)': '添加文档（PDF、表格…）',
    'Add document to project knowledge': '添加到项目知识库',
    'Dictate': '听写',
    'Dictate a message': '听写消息',
    'Stop dictation and transcribe': '停止听写并转写',
    'Not recording': '未在录音',
    'Recording…': '录音中…',
    'Recording...': '录音中…',
    'Listening': '正在听',
    'Listening…': '正在听…',
    'Listening...': '正在听…',
    'Transcribe': '转写',
    'Transcribing': '转写中',
    'Transcribing…': '转写中…',
    'Transcribing...': '转写中…',
    'Transcript': '转写文本',
    'Speech-to-text failed.': '语音转文字失败。',
    'Microphone access was denied.': '麦克风权限被拒绝。',
    'Audio capture is unavailable in this environment.': '当前环境无法使用音频采集。',
    'Speak': '朗读',
    'Speaking': '朗读中',
    'Stop': '停止',
    'Start': '开始',
    'Talk': '对话',
    'Live': '实时',
    'Start a conversation': '开始对话',
    'Start conversation': '开始对话',
    'End conversation': '结束对话',
    'Type something for Caelo to read aloud…': '输入要让 Caelo 朗读的内容…',
    'Type something for Caelo to read aloud...': '输入要让 Caelo 朗读的内容…',
    'Dictate, talk with Caelo, transcribe, or read text aloud.': '听写、与 Caelo 对话、转写或朗读文本。',
    'Audio usage this session (BYO-key)': '本会话音频用量（自备密钥）',
    'Optional instructions to steer the voice agent (e.g. Speak like a pirate)…': '可选：引导语音助手的指令（例如：像海盗一样说话）…',
    'Optional instructions to steer the voice agent (e.g. Speak like a pirate)...': '可选：引导语音助手的指令（例如：像海盗一样说话）…',

    // Image / video / gallery
    'Generate': '生成',
    'Aspect': '比例',
    'Resolution': '分辨率',
    'Variants': '变体数量',
    'Variations': '变体',
    'Make variations of this image': '基于此图生成变体',
    'Click to enlarge': '点击放大',
    'Enlarged image': '放大图像',
    'Generated (enlarged)': '已生成（放大）',
    'Recent images': '最近图片',
    'Recent videos': '最近视频',
    'All media': '全部媒体',
    'Filter media': '筛选媒体',
    'Filter by mode': '按模式筛选',
    'All modes': '全部模式',
    'All projects': '全部项目',
    'Reuse prompt': '复用提示词',
    'Save to disk': '保存到磁盘',
    'Delete artifact': '删除作品',
    'This artifact can\'t be used as input.': '此作品不能作为输入。',
    'This image cannot be used as a reference.': '此图片不能作为参考图。',
    'image decode failed': '图像解码失败',
    'Image → video': '图像 → 视频',
    'Text → video': '文本 → 视频',
    'Edit video': '编辑视频',
    'Extend video': '延长视频',
    'Extend': '延长',
    'Duration in seconds': '时长（秒）',
    'Seconds to add': '要延长的秒数',
    'First frame': '首帧',
    'Replace frame': '替换帧',
    'Replace video': '替换视频',
    'Upload video': '上传视频',
    'Could not load this video.': '无法加载此视频。',
    'Video too large to reuse.': '视频过大，无法复用。',
    'Optional: drop a still image here to animate it (image-to-video).': '可选：将静帧图片拖到此处做图生视频。',
    'Describe the motion — e.g. slow zoom-in, camera pans left…': '描述运动，例如缓慢推近、镜头左移…',
    'Describe the motion — e.g. slow zoom-in, camera pans left...': '描述运动，例如缓慢推近、镜头左移…',
    'A photorealistic mountain lake at golden hour…': '黄金时段写实风格的山中湖泊…',
    'A drone shot flying over a neon city at night…': '夜间无人机航拍霓虹都市…',
    'The shot pans to an over-the-shoulder perspective…': '镜头平移到过肩视角…',
    'Change the background to a snowy night…': '把背景改成雪夜…',
    'Give the woman a silver necklace…': '给这位女士加一条银项链…',
    'Original': '原始',
    'Every image and video you\'ve generated — preview, open, or send to another mode.': '你生成过的所有图片和视频——预览、打开或发送到其他模式。',
    'Everything across modes — search by content or prompt.': '跨模式的全部内容——按内容或提示词搜索。',
    'Search history': '搜索历史',
    'Search history…': '搜索历史…',
    'Search history...': '搜索历史…',
    'Clear finished': '清除已完成',
    'Rendering…': '渲染中…',
    'Rendering...': '渲染中…',
    'Creating…': '创建中…',
    'Creating...': '创建中…',
    'Loading…': '加载中…',
    'Loading...': '加载中…',
    'Synthesizing…': '合成中…',
    'Synthesizing...': '合成中…',

    // Projects / code
    'New project': '新项目',
    'New project name': '新项目名称',
    'New project…': '新项目…',
    'New project...': '新项目…',
    'Manage project': '管理项目',
    'Switch project': '切换项目',
    'Delete project': '删除项目',
    'Project name': '项目名称',
    'Project settings': '项目设置',
    'Project templates': '项目模板',
    'Project instructions': '项目指令',
    'Instructions (added to every chat in this project)': '项目说明（会加入该项目的每次聊天）',
    'Optional instructions that steer the assistant…': '可选：引导助手的说明…',
    'Optional instructions that steer the assistant...': '可选：引导助手的说明…',
    'Back to project list': '返回项目列表',
    'Scaffold a new project from a ready-made layout. You pick the destination folder.': '从现成布局脚手架新建项目，你选择目标文件夹。',
    'Code (agent)': '代码（智能体）',
    'File tools': '文件工具',
    'Open file': '打开文件',
    'Send to': '发送到',
    'Send to…': '发送到…',
    'Send to...': '发送到…',
    'Send video to': '将视频发送到',
    'Attach all to message (': '全部附加到消息（',

    // Extensions
    'MCP Servers': 'MCP 服务器',
    'MCP servers, slash commands, hooks, skills — and a marketplace to share them.': 'MCP 服务器、斜杠命令、钩子、技能，以及共享市场。',
    'Connect external tools/data to chat and the agent.': '将外部工具/数据连接到聊天和智能体。',
    'Add an MCP server': '添加 MCP 服务器',
    'Add server': '添加服务器',
    'Remove server': '移除服务器',
    'Export server': '导出服务器',
    'Servers': '服务器',
    'Server URL': '服务器 URL',
    'Authorization (optional)': '授权（可选）',
    'Bearer …': 'Bearer …',
    'Transport': '传输方式',
    'stdio (local)': 'stdio（本地）',
    'remote (xAI-side)': '远程（xAI 侧）',
    'Runs a local process (MCP server)': '运行本地进程（MCP 服务器）',
    'Accesses the network': '访问网络',
    'Writes files into your project': '向项目写入文件',
    'Command (argv)': '命令（argv）',
    'Command (with args)': '命令（含参数）',
    'Commands': '命令',
    'Slash commands': '斜杠命令',
    'Add a command': '添加命令',
    'Add command': '添加命令',
    'Remove command': '移除命令',
    'Export command': '导出命令',
    'Name (no slash)': '名称（不含斜杠）',
    'What this command does': '此命令的作用',
    'Hooks': '钩子',
    'Add a hook': '添加钩子',
    'Add hook': '添加钩子',
    'Remove hook': '移除钩子',
    'What this hook does': '此钩子的作用',
    'Event': '事件',
    'Pattern (regex)': '模式（正则）',
    'Match tools (comma-separated, optional)': '匹配工具（逗号分隔，可选）',
    'Skills': '技能',
    'Create skill': '创建技能',
    'Export skill': '导出技能',
    'Delete skill': '删除技能',
    'What this role does': '此角色的作用',
    'Roles': '角色',
    'Role id': '角色 ID',
    'Delete role': '删除角色',
    'Subagents': '子智能体',
    'Subagents running at once': '同时运行的子智能体数',
    'Team limits': '团队限制',
    'Save limits': '保存限制',
    'Hard caps that keep a delegated run from runaway cost or resource use.': '限制委托任务的成本与资源上限，防止失控。',
    'Max subagents': '最大子智能体数',
    'Max parallel': '最大并行数',
    'Max depth': '最大深度',
    'Max iters': '最大迭代数',
    'Timeout (s)': '超时（秒）',
    'Turn budget': '回合预算',
    'Total LLM turns per team run': '每次团队运行的总 LLM 回合数',
    'Per delegate call': '每次委托调用',
    'Per subagent': '每个子智能体',
    'Per subagent loop': '每个子智能体循环',
    'Fixed at 1 (no grandchildren)': '固定为 1（无孙级）',
    'Inputs (what the orchestrator may pass in)': '输入（编排器可传入的内容）',
    'Outputs (what the subagent should return)': '输出（子智能体应返回的内容）',
    'Prompt/instructions only — no actions declared': '仅提示/指令 — 未声明动作',
    'Work in an isolated worktree (mutating role — changes reviewed at merge)': '在隔离 worktree 中工作（变更角色 — 合并时审查更改）',
    'Language Servers': '语言服务器',
    'Add a language server': '添加语言服务器',
    'Extensions (ext:language, comma-separated)': '扩展名（ext:language，逗号分隔）',
    'Audit log': '审计日志',
    'Recent tool calls, blocks and hook scripts.': '最近的工具调用、阻止项与钩子脚本。',
    'My Workflow': '我的工作流',
    'Blank': '空白',
    'Researcher': '研究员',
    'Checklist': '清单',
    'Name (optional)': '名称（可选）',
    'Add field': '添加字段',
    'Remove field': '移除字段',
    'Reset to default': '恢复默认',
    'Saving overrides the built-in default.': '保存后会覆盖内置默认值。',
    'Target': '目标',
    'Temperature': '温度',
    'Temperature: ': '温度：',
    'System & temperature': '系统提示与温度',
    'System prompt': '系统提示词',
    'e.g. Always answer in Polish and keep responses short.': '例如：始终用中文回答，并保持简洁。',
    'e.g. Filesystem': '例如：文件系统',
    'Based on document': '基于文档',
    'Close (Esc)': '关闭（Esc）',
    'Open in ': '打开于 ',
    'OS sandbox unavailable on ': '操作系统沙箱在以下平台不可用：',
    'update → v': '更新 → v',
    'mcp: ': 'mcp：',
    'Eve · energetic': 'Eve · 活力',
    'Ara · warm': 'Ara · 温暖',
    'Rex · confident': 'Rex · 自信',
    'Sal · balanced': 'Sal · 均衡',
    'Leo · authoritative': 'Leo · 权威',

    // Common short
    'Add': '添加',
    'Back': '返回',
    'Yes': '是',
    'No': '否',
    'OK': '确定',
    'Close': '关闭',
    'Continue': '继续',
    'Apply': '应用',
    'Confirm': '确认',
    'Search': '搜索',
    'Filter': '筛选',
    'More': '更多',
    'Less': '更少',
    'Help': '帮助',
    'About': '关于',
    'Home': '主页',
    'Profile': '个人资料',
    'Account': '账号',
    'Preferences': '偏好设置',
    'General': '通用',
    'Advanced': '高级',
    'Danger': '危险操作',
    'Warning': '警告',
    'Error': '错误',
    'Success': '成功',
    'Info': '信息',
    'Images': '图片',
    'Files': '文件',
    'Folder': '文件夹',
    'Path': '路径',
    'Status': '状态',
    'Version': '版本',
    'Download': '下载',
    'Upload': '上传',
    'Preview': '预览',
    'Select': '选择',
    'Selected': '已选择',
    'None': '无',
    'Unknown': '未知',
    'Optional': '可选',
    'Required': '必填',
    'Default': '默认',
    'Custom': '自定义',
    'Enable': '启用',
    'Disable': '禁用',
    'Disabled': '已禁用',
    'Running': '运行中',
    'Stopped': '已停止',
    'Ready': '就绪',
    'Busy': '忙碌',
    'Online': '在线',
    'Offline': '离线',
    'Record': '录音',
    'Restart': '重启',
    'Stop & transcribe': '停止并转写'
  };

  // Longer keys first for replace.
  const SORTED_KEYS = Object.keys(DICT).sort((a, b) => b.length - a.length);

  function isEnabled() {
    const v = localStorage.getItem(STORAGE_KEY);
    // Default ON for Chinese users.
    if (v === null) return true;
    return v === '1' || v === 'true';
  }

  function setEnabled(on) {
    localStorage.setItem(STORAGE_KEY, on ? '1' : '0');
  }

  function translateText(text) {
    if (!text) return text;
    const raw = text;
    const trimmed = text.trim();
    if (!trimmed) return text;
    if (DICT[trimmed]) {
      return raw.replace(trimmed, DICT[trimmed]);
    }
    // Soft match for ellipsis variants
    const alt = trimmed
      .replace(/\u2026/g, '...')
      .replace(/\.\.\./g, '…');
    if (DICT[alt]) return raw.replace(trimmed, DICT[alt]);
    if (DICT[trimmed.replace(/\u2026/g, '...')]) {
      return raw.replace(trimmed, DICT[trimmed.replace(/\u2026/g, '...')]);
    }
    // Partial phrase replacement for composite labels
    let out = raw;
    for (const k of SORTED_KEYS) {
      if (k.length < 4) continue;
      if (out.includes(k)) out = out.split(k).join(DICT[k]);
    }
    return out;
  }

  function shouldSkip(node) {
    if (!node || !node.parentElement) return true;
    const el = node.parentElement;
    if (el.closest('#' + PANEL_ID)) return true;
    if (el.closest('script, style, code, pre, textarea, input, [contenteditable="true"]')) return true;
    if (el.closest('[' + ATTR_SKIP + ']')) return true;
    return false;
  }

  function processTextNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    if (shouldSkip(node)) return;
    const current = node.nodeValue;
    if (!current || !current.trim()) return;
    if (!node[ATTR_ORIG]) node[ATTR_ORIG] = current;
    if (isEnabled()) {
      const translated = translateText(node[ATTR_ORIG]);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    } else if (node[ATTR_ORIG] != null) {
      node.nodeValue = node[ATTR_ORIG];
    }
  }

  function processElementAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.closest && el.closest('#' + PANEL_ID)) return;
    if (el.hasAttribute && el.hasAttribute(ATTR_SKIP)) return;

    const attrs = [
      { name: 'placeholder', store: ATTR_ORIG_PH },
      { name: 'title', store: ATTR_ORIG_TITLE },
      { name: 'aria-label', store: ATTR_ORIG_ARIA }
    ];
    for (const a of attrs) {
      if (!el.hasAttribute(a.name)) continue;
      const cur = el.getAttribute(a.name);
      if (!cur) continue;
      if (!el.hasAttribute(a.store)) el.setAttribute(a.store, cur);
      const orig = el.getAttribute(a.store);
      if (isEnabled()) {
        const t = translateText(orig);
        if (t !== cur) el.setAttribute(a.name, t);
      } else {
        el.setAttribute(a.name, orig);
      }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      processTextNode(root);
      return;
    }
    if (root.nodeType === 1) {
      if (root.id === PANEL_ID) return;
      processElementAttrs(root);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let n;
      while ((n = walker.nextNode())) processTextNode(n);
      root.querySelectorAll && root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(processElementAttrs);
    }
  }

  let observer = null;
  let scheduled = false;

  function scheduleWalk(target) {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      walk(target || document.body);
    });
  }

  function startObserver() {
    if (observer) return;
    observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData') {
          processTextNode(m.target);
        } else if (m.type === 'childList') {
          m.addedNodes.forEach((n) => walk(n));
        } else if (m.type === 'attributes') {
          processElementAttrs(m.target);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'title', 'aria-label']
    });
  }

  const PANEL_ID = 'caelo-zh-plugin-panel';

  function ensurePanel() {
    if (document.getElementById(PANEL_ID)) return;
    const style = document.createElement('style');
    style.setAttribute(ATTR_SKIP, '1');
    style.textContent = `
#${PANEL_ID}{position:fixed;right:16px;bottom:16px;z-index:2147483646;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
#${PANEL_ID} .caelo-zh-fab{display:flex;align-items:center;gap:8px;border:1px solid rgba(139,92,246,.45);background:rgba(17,17,24,.92);color:#f5f5f7;border-radius:999px;padding:10px 14px;box-shadow:0 10px 30px rgba(0,0,0,.35);cursor:pointer;backdrop-filter:blur(10px);font-size:13px;line-height:1;user-select:none}
#${PANEL_ID} .caelo-zh-fab:hover{border-color:rgba(139,92,246,.8)}
#${PANEL_ID} .caelo-zh-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.15)}
#${PANEL_ID} .caelo-zh-dot.off{background:#a1a1aa;box-shadow:none}
#${PANEL_ID} .caelo-zh-card{display:none;position:absolute;right:0;bottom:48px;width:260px;background:rgba(17,17,24,.96);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px;box-shadow:0 16px 40px rgba(0,0,0,.45);color:#f5f5f7}
#${PANEL_ID}.open .caelo-zh-card{display:block}
#${PANEL_ID} .caelo-zh-title{font-size:13px;font-weight:600;margin-bottom:6px}
#${PANEL_ID} .caelo-zh-desc{font-size:12px;color:#a1a1aa;line-height:1.45;margin-bottom:10px}
#${PANEL_ID} .caelo-zh-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}
#${PANEL_ID} .caelo-zh-label{font-size:12px}
#${PANEL_ID} .caelo-zh-switch{position:relative;width:42px;height:24px;border-radius:999px;background:#3f3f46;border:none;cursor:pointer;padding:0}
#${PANEL_ID} .caelo-zh-switch.on{background:#7c3aed}
#${PANEL_ID} .caelo-zh-knob{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s ease}
#${PANEL_ID} .caelo-zh-switch.on .caelo-zh-knob{transform:translateX(18px)}
#${PANEL_ID} .caelo-zh-note{font-size:11px;color:#71717a;line-height:1.4}
`;
    document.documentElement.appendChild(style);

    const root = document.createElement('div');
    root.id = PANEL_ID;
    root.setAttribute(ATTR_SKIP, '1');
    root.innerHTML = `
      <div class="caelo-zh-card" data-caelo-zh-skip="1">
        <div class="caelo-zh-title">Caelo 中文界面插件</div>
        <div class="caelo-zh-desc">覆盖翻译官方英文界面。软件设置里的「Chinese」只影响语音语言，不会切换 UI。</div>
        <div class="caelo-zh-row">
          <span class="caelo-zh-label">启用中文界面</span>
          <button type="button" class="caelo-zh-switch" id="caelo-zh-toggle" aria-label="切换中文界面">
            <span class="caelo-zh-knob"></span>
          </button>
        </div>
        <div class="caelo-zh-note">状态会记住。更新/重装 Caelo 后可能需要重新安装本插件。</div>
      </div>
      <button type="button" class="caelo-zh-fab" id="caelo-zh-fab" title="中文界面插件">
        <span class="caelo-zh-dot" id="caelo-zh-dot"></span>
        <span id="caelo-zh-fab-text">中文</span>
      </button>
    `;
    document.documentElement.appendChild(root);

    const fab = root.querySelector('#caelo-zh-fab');
    const toggle = root.querySelector('#caelo-zh-toggle');
    const dot = root.querySelector('#caelo-zh-dot');
    const fabText = root.querySelector('#caelo-zh-fab-text');

    function syncUi() {
      const on = isEnabled();
      toggle.classList.toggle('on', on);
      dot.classList.toggle('off', !on);
      fabText.textContent = on ? '中文·开' : '中文·关';
      document.documentElement.lang = on ? 'zh-CN' : 'en';
    }

    fab.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      root.classList.toggle('open');
    });

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setEnabled(!isEnabled());
      syncUi();
      // Force re-walk to apply/restore
      scheduleWalk(document.body);
      // Second pass for late React renders
      setTimeout(() => scheduleWalk(document.body), 50);
      setTimeout(() => scheduleWalk(document.body), 250);
    });

    document.addEventListener('click', (e) => {
      if (!root.contains(e.target)) root.classList.remove('open');
    }, true);

    syncUi();
  }

  function boot() {
    ensurePanel();
    startObserver();
    scheduleWalk(document.body);
    // Catch React hydration / route changes
    setInterval(() => {
      if (isEnabled()) scheduleWalk(document.body);
    }, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Public API for debugging
  window.CaeloZhPlugin = {
    enable() { setEnabled(true); scheduleWalk(document.body); },
    disable() { setEnabled(false); scheduleWalk(document.body); },
    isEnabled,
    dict: DICT
  };
})();
