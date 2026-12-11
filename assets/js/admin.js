export default function showAdmin({ source, filename }) {
  const repository = 'https://github.com/illus0r/ivandianov.com';
  const spacer = document.createElement('div');
  const host = document.createElement('div');
  // Keep the site's styles and the menu's styles independent.
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    :host { position: fixed; bottom: 0; left: 0; z-index: 1000; max-width: 100%; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 1em; padding: .4em .6em; background: #000; color: #fff; }
    a { color: inherit; white-space: nowrap; text-decoration: none; }
    button { all: unset; cursor: pointer; }
    button:focus-visible { outline: auto; }
  </style><nav aria-label="Редактирование"></nav>`;
  const menu = root.querySelector('nav');
  const addLink = (label, href) => {
    const link = document.createElement('a');
    link.textContent = label;
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    menu.append(link);
  };

  addLink('открыть на гитхабе', `${repository}/blob/main/${source.split('/').map(encodeURIComponent).join('/')}`);
  if (filename) {
    const thread = filename.includes('/threads/');
    const ru = source.startsWith('content/ru/');
    const now = new Date();
    const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const title = thread ? '' : `title: "${ru ? 'Новая статья' : 'New post'}"\n`;
    const value = `---\n${title}date: ${date}\ndraft: false\n---\n\n${ru ? 'Текст записи.' : 'Post text.'}\n`;
    const url = new URL(`${repository}/new/main`);
    url.searchParams.set('filename', filename);
    url.searchParams.set('value', value);
    addLink(thread ? '+тредпост' : '+пост', url.href);
  }

  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Закрыть меню редактирования');
  close.onclick = () => {
    try { localStorage.removeItem('site-admin'); } catch {}
    observer.disconnect();
    spacer.remove();
  };
  menu.append(close);
  spacer.append(host);
  document.body.append(spacer);
  // Leave room to reach the footer without changing existing styles.
  const observer = new ResizeObserver(() => { spacer.style.height = `${host.offsetHeight}px`; });
  observer.observe(host);
}
