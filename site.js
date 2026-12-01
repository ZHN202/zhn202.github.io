if (new URLSearchParams(window.location.search).get('lang') === 'en') {
  document.documentElement.lang = 'en';
  document.title = 'Haonan Zhou · Academic Homepage';

  const primaryName = document.querySelector('#primary-name');
  const secondaryName = document.querySelector('#secondary-name');
  [primaryName.textContent, secondaryName.textContent] = [
    secondaryName.textContent,
    primaryName.textContent,
  ];
  secondaryName.lang = 'zh-CN';

  for (const element of document.querySelectorAll('[data-en]')) {
    element.textContent = element.dataset.en;
  }
  for (const element of document.querySelectorAll('[data-en-label]')) {
    element.setAttribute('aria-label', element.dataset.enLabel);
  }

  const language = document.querySelector('.language');
  language.href = '?lang=zh';
  language.textContent = '中文';
  language.lang = 'zh-CN';
  language.hreflang = 'zh-CN';
  language.setAttribute('aria-label', '查看中文版');
}
