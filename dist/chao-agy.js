(() => {
  'use strict';

  /* chao 工具箱 v4.7.10 ·「反重力增强」板块
     把从chao（chao）拆出来的两项能力接进工具箱：
       1. 全界面简体中文（agy-zh：2950 词条动态注入，不改 app.asar）
       2. 零改盘模式（agarmor --zero-patch：memembed 内存重定向，不改盘上的 binary/asar）
     只新增侧栏入口与面板，其余板块不动；所有动作走 window.hs.agarmor(action)。 */

  const hs = window.hs;
  const root = document.getElementById('root');
  if (!root || !hs || typeof hs.agarmor !== 'function') return;

  const ICON = '<span class="chao-library-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.2"/><path d="M3.8 12h16.4M12 3.8c2.4 2.3 3.7 5 3.7 8.2s-1.3 5.9-3.7 8.2c-2.4-2.3-3.7-5-3.7-8.2s1.3-5.9 3.7-8.2Z"/></svg></span>';
  const CHEVRON = '<svg class="chao-library-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chao-workbench-link chao-agy-link';
  button.setAttribute('aria-controls', 'chao-agy-panel');
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = ICON + '<span class="chao-library-label"><strong>反重力增强</strong><small>全界面汉化 · 零改盘模式</small></span>' + CHEVRON;

  const panel = document.createElement('div');
  panel.id = 'chao-agy-panel';
  panel.className = 'chao-agy-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="chao-agy-inner">
      <header class="chao-agy-head">
        <div>
          <h2 class="chao-agy-title">反重力增强</h2>
          <p class="chao-agy-sub">Antigravity 2.43.x · 两项能力都随包携带，复用工具箱自带 Node，无需另装环境</p>
        </div>
        <span class="chao-agy-badge">v4.7.10</span>
      </header>
      <div class="chao-agy-note">
        <strong>说明：</strong>「全界面汉化」是随包的 agy-zh 模块，靠 CDP 动态注入 2950 条词条，<b>不改 app.asar</b>，与破甲内核共存；「零改盘模式」走 agarmor 的 memembed 内存重定向，<b>不在盘上改 binary / asar</b>，装完用「零改盘校验」复核；「绕地区」只写用户级代理环境变量与路由配置，不动客户端文件。
      </div>

      <section class="chao-agy-section">
        <h3 class="chao-agy-h3">1. 全界面简体中文</h3>
        <p class="chao-agy-desc">安装后重启 Antigravity 生效：界面、菜单、设置项全部中文（含守护进程，登录与数据不动）。</p>
        <div class="chao-agy-actions">
          <button type="button" class="chao-agy-btn primary" data-act="zh-install">安装汉化</button>
          <button type="button" class="chao-agy-btn ghost" data-act="zh-status">查看汉化状态</button>
          <button type="button" class="chao-agy-btn ghost" data-act="zh-uninstall">卸载汉化（还原原版界面）</button>
        </div>
      </section>

      <section class="chao-agy-section">
        <h3 class="chao-agy-h3">2. 零改盘模式（可选）</h3>
        <p class="chao-agy-desc">零改盘＝不走落盘补丁，改用内存重定向（不动 binary / asar）。注意：点它会先把你已装的落盘装甲撤掉，装完是「零改盘模式」；想回到普通装甲，回主面板点「一键安装」即可（会重新写回 binary / asar）。两种模式选一种用就行。</p>
        <div class="chao-agy-actions">
          <button type="button" class="chao-agy-btn primary" data-act="install-zero">零改盘安装</button>
          <button type="button" class="chao-agy-btn ghost" data-act="verify-zero">零改盘校验</button>
        </div>
      </section>

      <section class="chao-agy-section">
        <h3 class="chao-agy-h3">3. 绕地区（代理环境变量）</h3>
        <p class="chao-agy-desc">给 Antigravity 写用户级 HTTP_PROXY / HTTPS_PROXY / NO_PROXY 与 CLOUD_CODE_URL 路由，解决 oauth2.googleapis.com 握手超时；只动用户环境变量，可一键还原。</p>
        <div class="chao-agy-actions">
          <button type="button" class="chao-agy-btn primary" data-act="envroute">写入代理环境</button>
          <button type="button" class="chao-agy-btn ghost" data-act="envroute-off">还原代理环境</button>
        </div>
      </section>

      <section class="chao-agy-section chao-agy-logwrap">
        <div class="chao-agy-loghead">
          <h3 class="chao-agy-h3">运行日志</h3>
          <span class="chao-agy-state" data-role="state">就绪</span>
        </div>
        <pre class="chao-agy-log" data-role="log"></pre>
      </section>
    </div>`;

  const logEl = panel.querySelector('[data-role="log"]');
  const stateEl = panel.querySelector('[data-role="state"]');
  const allBtns = Array.from(panel.querySelectorAll('.chao-agy-btn'));

  let busy = false;
  let logText = '';

  function setBusy(next, label) {
    busy = !!next;
    allBtns.forEach((b) => { b.disabled = busy; });
    stateEl.textContent = busy ? '运行中…' : '就绪';
    if (label) stateEl.textContent = busy ? ('运行中… ' + label) : label;
  }

  function appendLog(text) {
    if (!text) return;
    logText = (logText + text).slice(-40000);
    logEl.textContent = logText;
    logEl.scrollTop = logEl.scrollHeight;
  }

  if (typeof hs.onAgarmorLog === 'function') {
    hs.onAgarmorLog((payload) => {
      if (!open) return;
      if (!payload || typeof payload.text !== 'string') return;
      appendLog(payload.text);
    });
  }
  if (typeof hs.onAgarmorStatus === 'function') {
    hs.onAgarmorStatus((payload) => {
      if (!open) return;
      if (payload && payload.state === 'done') {
        setBusy(false, payload.code === 0 ? '完成' : ('结束（退出码 ' + payload.code + '）'));
      }
    });
  }

  async function run(action, label) {
    if (busy) return;
    logText = '';
    logEl.textContent = '';
    setBusy(true, label);
    appendLog('$ chao 反重力增强 → ' + label + '\n');
    try {
      const res = await hs.agarmor(action);
      if (res && res.ok === false) {
        appendLog('\n[失败] ' + (res.error || ('退出码 ' + res.code)) + '\n');
        setBusy(false, '失败');
        return;
      }
      setBusy(false, (res && typeof res.code === 'number' && res.code !== 0) ? ('结束（退出码 ' + res.code + '）') : '完成');
    } catch (err) {
      appendLog('\n[错误] ' + String((err && err.message) || err) + '\n');
      setBusy(false, '失败');
    }
  }

  const LABELS = {
    'zh-install': '安装全界面汉化',
    'zh-status': '汉化状态',
    'zh-uninstall': '卸载全界面汉化',
    'install-zero': '零改盘安装',
    'verify-zero': '零改盘校验',
    'envroute': '写入代理环境',
    'envroute-off': '还原代理环境',
  };

  panel.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('.chao-agy-btn') : null;
    if (!target) return;
    const act = target.getAttribute('data-act');
    if (!act || !LABELS[act]) return;
    run(act, LABELS[act]);
  });

  /* ---------- 与侧栏、技能库/Muse 板块互斥 ---------- */
  let shell;
  let open = false;
  let previousScroll = 0;

  const classObserver = new MutationObserver(() => {
    if (!shell || !open) return;
    if (shell.classList.contains('chao-workbench-open') || shell.classList.contains('chao-muse-open')) setOpen(false);
  });

  function setOpen(next) {
    if (!shell) return;
    next = !!next;
    if (next && !open) {
      const other = shell.querySelector('.chao-workbench-link[aria-expanded="true"], .chao-muse-link[aria-expanded="true"]');
      if (other && other !== button) other.click();
    }
    const content = shell.querySelector(':scope > .settings-content');
    if (next && !open && content) previousScroll = content.scrollTop;
    const changed = open !== next;
    open = next;
    shell.classList.toggle('chao-agy-open', open);
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (!open && changed && content) content.scrollTop = previousScroll;
  }

  button.addEventListener('click', () => setOpen(!open));

  document.addEventListener('click', (event) => {
    if (!open || !(event.target instanceof Element)) return;
    if (event.target.closest('.chao-agy-panel') || event.target.closest('.chao-agy-link')) return;
    if (event.target.closest('.chao-workbench-link') || event.target.closest('.chao-muse-link')) { setOpen(false); return; }
    const navItem = event.target.closest('.settings-nav .settings-nav-item');
    if (navItem) {
      const label = navItem.querySelector('.settings-nav-label')?.textContent || '';
      if (label.indexOf('外观') === -1) setOpen(false);
    }
  }, true);

  function mount() {
    const nextShell = root.querySelector('.settings-shell-full');
    const top = nextShell?.querySelector('.settings-nav-top');
    if (!nextShell || !top) return;
    if (shell && shell !== nextShell) {
      shell.classList.remove('chao-agy-open');
      classObserver.disconnect();
      shell = undefined;
    }
    shell = nextShell;
    classObserver.observe(shell, { attributes: true, attributeFilter: ['class'] });
    if (button.parentElement !== top) top.append(button);
    if (panel.parentElement !== shell) shell.append(panel);
    shell.classList.toggle('chao-agy-open', open);
    panel.hidden = !open;
  }

  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  mount();
})();
