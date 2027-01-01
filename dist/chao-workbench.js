(() => {
  'use strict';

  /* chao 工具箱 4.6.3 · 技能库板块入口（从 12 技能增强版 github-shell.js 移植，只保留「技能库」） */
  const bridge = window.chaoWorkbench;
  const root = document.getElementById('root');
  if (!root || !bridge) return;

  const iframe = document.createElement('iframe');
  iframe.id = 'chao-workbench';
  iframe.className = 'chao-library-frame';
  iframe.title = '技能库与目录诊断';
  iframe.setAttribute('sandbox', 'allow-scripts');
  iframe.setAttribute('referrerpolicy', 'no-referrer');
  iframe.hidden = true;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chao-workbench-link';
  button.setAttribute('aria-controls', iframe.id);
  button.setAttribute('aria-expanded', 'false');
  button.innerHTML = '<span class="chao-library-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h10a2 2 0 0 1 2 2v13H7a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2Zm-2 12a3 3 0 0 1 3-3h11M8 8h6"/></svg></span><span class="chao-library-label"><strong>技能库</strong><small>REA 分析与目录诊断</small></span><svg class="chao-library-chevron" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  const deskMethods = new Set(['skills','install','upgrade','restore','remove','repair','details','choose','reset','copy','open','source','inspect','report','analyze','cancelCheck','copyCheck','clearCheck']);
  let deskChannel, deskStarted = false, deskOpen = false, deskRequest;
  let shell;
  let previousScroll = 0;

  function send(type, detail = {}) {
    if (deskChannel) deskChannel.postMessage({ type, ...detail });
  }

  function theme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function showDesk(visible, request) {
    if (!shell) return;
    const panel = shell.querySelector(':scope > .settings-content');
    if (visible && !deskOpen && panel) previousScroll = panel.scrollTop;
    const changed = deskOpen !== visible;
    deskOpen = visible;
    shell.classList.toggle('chao-workbench-open', visible);
    button.setAttribute('aria-expanded', String(visible));
    iframe.hidden = !visible;
    if (visible) {
      if (request) deskRequest = request;
      if (!deskStarted) { deskStarted = true; iframe.src = 'chao-library://local/desk.html'; }
      if (deskChannel) { send('open', deskRequest); deskRequest = undefined; }
    } else if (changed && panel) panel.scrollTop = previousScroll;
  }

  button.addEventListener('click', () => showDesk(!deskOpen));

  window.addEventListener('chao-board', event => {
    const tab = ['skills','rea','paths'].includes(event.detail?.tab) ? event.detail.tab : 'skills';
    const id = /^[a-z0-9-]{1,32}$/.test(event.detail?.id ?? '') ? event.detail.id : undefined;
    showDesk(true, { tab, id });
  });
  window.addEventListener('chao-paths', () => { if (deskOpen) send('reload'); });
  window.addEventListener('chao-skills', () => { if (deskOpen) send('reload'); });

  document.addEventListener('click', (event) => {
    if (!deskOpen || !(event.target instanceof Element)) return;
    const originalNav = event.target.closest('.settings-nav .settings-nav-item');
    if (!originalNav) return;
    const label = originalNav.querySelector('.settings-nav-label')?.textContent;
    if (label !== '切换深色外观' && label !== '切换浅色外观') showDesk(false);
  }, true);

  window.addEventListener('message', event => {
    if (deskChannel || event.source !== iframe.contentWindow || event.origin !== 'null' || event.data?.namespace !== 'chao-workbench-v1' || event.data.type !== 'connect' || event.ports.length !== 1) return;
    const sender = event.ports[0];
    deskChannel = sender;
    sender.onmessage = async ({ data }) => {
      if (!data || !Number.isSafeInteger(data.id) || !deskMethods.has(data.method)) return;
      const sendResult = value => sender.postMessage({ type: 'result', id: data.id, value });
      if (!deskOpen && !['skills','details'].includes(data.method)) { sendResult({ ok: false, message: '请先打开技能库。' }); return; }
      try {
        const value = await bridge[data.method](data.args);
        sendResult(value);
        if (value?.ok && ['install','upgrade','restore','remove','repair'].includes(data.method)) window.dispatchEvent(new Event('chao-skills'));
        if (value?.ok && ['choose','reset'].includes(data.method)) window.dispatchEvent(new Event(data.args?.id === 'codex' ? 'chao-skills' : 'chao-paths'));
      } catch { sendResult({ ok: false, message: '本地请求未完成，请关闭窗口并重新打开后再试。' }); }
    };
    send('theme', { theme: theme() });
    if (deskOpen) { send('open', deskRequest); deskRequest = undefined; }
  });

  function mount() {
    const nextShell = root.querySelector('.settings-shell-full');
    const top = nextShell?.querySelector('.settings-nav-top');
    if (!nextShell || !top) return;
    if (shell && shell !== nextShell) {
      shell.classList.remove('chao-workbench-open');
      deskChannel?.close();
      deskChannel = undefined;
    }
    shell = nextShell;
    if (button.parentElement !== top) top.append(button);
    if (iframe.parentElement !== shell) shell.append(iframe);
    shell.classList.toggle('chao-workbench-open', deskOpen);
  }

  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  new MutationObserver(() => { send('theme', { theme: theme() }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  mount();
})();
