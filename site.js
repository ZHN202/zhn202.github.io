if (new URLSearchParams(window.location.search).get('lang') === 'zh') {
  document.documentElement.lang = 'zh-CN';
  document.title = '周浩男 · 学术主页';

  const primaryName = document.querySelector('#primary-name');
  const secondaryName = document.querySelector('#secondary-name');
  [primaryName.textContent, secondaryName.textContent] = [
    secondaryName.textContent,
    primaryName.textContent,
  ];
  secondaryName.lang = 'en';

  for (const element of document.querySelectorAll('[data-zh]')) {
    element.textContent = element.dataset.zh;
  }
  for (const element of document.querySelectorAll('[data-zh-label]')) {
    element.setAttribute('aria-label', element.dataset.zhLabel);
  }
  for (const link of document.querySelectorAll('a[data-zh-href]')) {
    link.href = link.dataset.zhHref;
  }

  const language = document.querySelector('.language');
  language.href = '?lang=en';
  language.textContent = 'English';
  language.lang = 'en';
  language.hreflang = 'en';
  language.setAttribute('aria-label', 'Read in English');
}
