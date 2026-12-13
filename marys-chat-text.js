(() => {
  const label = document.documentElement.lang.toLowerCase().startsWith('es')
    ? 'Envíenos un mensaje' : 'Text us';
  const marker = 'data-ls-chat-text';
  let watchedRoot;

  function addLink(root) {
    const header = root.querySelector('.bpWebchat .bpHeaderContainer');
    if (!header || header.nextElementSibling?.hasAttribute(marker)) return;
    root.querySelector(`[${marker}]`)?.remove();

    const row = document.createElement('div');
    row.setAttribute(marker, '');
    row.style.cssText = 'position:relative;z-index:1;transform:translateY(64px);box-sizing:border-box;flex:0 0 auto;padding:0 16px 8px;display:flex;justify-content:flex-end';
    const link = document.createElement('a');
    link.href = 'sms:+13058107333';
    link.textContent = label;
    link.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:1px solid #bbc8de;border-radius:8px;background:#fff;color:#16244d;font:600 14px/1.2 system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px';
    row.append(link);
    header.after(row);
  }

  function attach() {
    const root = document.getElementById('fab-root')?.shadowRoot;
    if (!root || root === watchedRoot) return;
    watchedRoot = root;
    setupObserver.disconnect();
    const rootObserver = new MutationObserver(() => addLink(root));
    rootObserver.observe(root, { childList: true, subtree: true });
    addLink(root);
  }

  // The existing embed initializes asynchronously. Keep its launcher, panel and close behavior.
  const setupObserver = new MutationObserver(attach);
  setupObserver.observe(document.body, { childList: true, subtree: true });
  window.botpress?.on?.('webchat:initialized', attach);
  attach();
})();
