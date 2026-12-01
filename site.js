const languageButton = document.querySelector('.language');
const alternateName = document.querySelector('.alternate-name');
const filterGroup = document.querySelector('.filters');
const filterButtons = [...filterGroup.querySelectorAll('button')];
const papers = [...document.querySelectorAll('.paper')];
const filterStatus = document.querySelector('#filter-status');

const translations = [...document.querySelectorAll('[data-zh], [data-label-zh], [data-alt-zh]')]
  .map((element) => ({
    element,
    text: element.textContent,
    label: element.getAttribute('aria-label'),
    alt: element.getAttribute('alt'),
  }));

function showLanguage(isChinese) {
  document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
  for (const { element, text, label, alt } of translations) {
    if (element.dataset.zh) {
      element.textContent = isChinese ? element.dataset.zh : text;
    }
    if (element.dataset.labelZh) {
      element.setAttribute('aria-label', isChinese ? element.dataset.labelZh : label);
    }
    if (element.dataset.altZh) {
      element.alt = isChinese ? element.dataset.altZh : alt;
    }
  }

  document.title = isChinese ? '周浩男 · 学术主页' : 'Haonan Zhou · Academic Homepage';
  alternateName.textContent = isChinese ? 'Haonan Zhou' : '周浩男';
  alternateName.lang = isChinese ? 'en' : 'zh-CN';
  languageButton.textContent = isChinese ? 'EN' : '中文';
  languageButton.lang = isChinese ? 'en' : 'zh-CN';
  languageButton.setAttribute('aria-label', isChinese ? 'Switch to English' : '切换至中文');
}

const url = new URL(window.location.href);
showLanguage(url.searchParams.get('lang') === 'zh');

languageButton.addEventListener('click', () => {
  const isChinese = document.documentElement.lang === 'en';
  const nextUrl = new URL(window.location.href);
  if (isChinese) {
    nextUrl.searchParams.set('lang', 'zh');
  } else {
    nextUrl.searchParams.delete('lang');
  }
  if (window.location.protocol !== 'file:') {
    window.history.replaceState(null, '', nextUrl);
  }
  showLanguage(isChinese);
  filterStatus.textContent = '';
});
languageButton.hidden = false;

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    for (const filter of filterButtons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }

    let visible = 0;
    for (const paper of papers) {
      paper.hidden = button.dataset.filter !== 'all' && paper.dataset.status !== button.dataset.filter;
      if (!paper.hidden) {
        visible += 1;
      }
    }
    filterStatus.textContent = document.documentElement.lang === 'en'
      ? `${visible} publications shown`
      : `显示 ${visible} 篇论文`;
  });
}
filterGroup.hidden = false;
