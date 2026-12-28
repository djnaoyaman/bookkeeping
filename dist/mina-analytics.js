/* MINA Official • 2026-12-28. One explicitly opted-in stream, no automatic page views. */
(() => {
  'use strict';
  const host = 'https://djnaoyaman.github.io';
  const measurement = 'G-H8FLV1B8H1';
  const container = 'GTM-5C8NB8QH';
  const site = 'bookkeeping', category = 'education', group = 'learning';
  // Fixed public paths only. Keep this list in sync with the published edition.
  const pages = new Set(["/bookkeeping/", "/bookkeeping/about.html", "/bookkeeping/author.html", "/bookkeeping/exams/nissho.html", "/bookkeeping/exams/uscpa.html", "/bookkeeping/exams/zenkei.html", "/bookkeeping/lessons/index.html", "/bookkeeping/lessons/n2-industrial-lesson-01.html", "/bookkeeping/lessons/n2-industrial-lesson-02.html", "/bookkeeping/lessons/n2-industrial-lesson-03.html", "/bookkeeping/lessons/n2-industrial-lesson-04.html", "/bookkeeping/lessons/n2-industrial-lesson-05.html", "/bookkeeping/lessons/n2-industrial-lesson-06.html", "/bookkeeping/lessons/n2-industrial-lesson-07.html", "/bookkeeping/lessons/n2-industrial-lesson-08.html", "/bookkeeping/lessons/n2-industrial-lesson-09.html", "/bookkeeping/lessons/n2-industrial-lesson-10.html", "/bookkeeping/lessons/n2-industrial-lesson-11.html", "/bookkeeping/lessons/n2-industrial-lesson-12.html", "/bookkeeping/lessons/n3-lesson-01.html", "/bookkeeping/lessons/n3-lesson-02.html", "/bookkeeping/lessons/n3-lesson-03.html", "/bookkeeping/lessons/n3-lesson-04.html", "/bookkeeping/lessons/n3-lesson-05.html", "/bookkeeping/lessons/n3-lesson-06.html", "/bookkeeping/lessons/n3-lesson-07.html", "/bookkeeping/lessons/n3-lesson-08.html", "/bookkeeping/lessons/n3-lesson-09.html", "/bookkeeping/lessons/n3-lesson-10.html", "/bookkeeping/lessons/n3-lesson-11.html", "/bookkeeping/lessons/n3-lesson-12.html", "/bookkeeping/lessons/n3-lesson-13.html", "/bookkeeping/lessons/n3-lesson-14.html", "/bookkeeping/lessons/n3-lesson-15.html", "/bookkeeping/lessons/n3-lesson-16.html", "/bookkeeping/lessons/n3-lesson-17.html", "/bookkeeping/lessons/n3-lesson-18.html", "/bookkeeping/lessons/n3-lesson-19.html", "/bookkeeping/lessons/n3-lesson-20.html", "/bookkeeping/lessons/n3-lesson-21.html", "/bookkeeping/lessons/n3-lesson-22.html", "/bookkeeping/lessons/n3-lesson-23.html", "/bookkeeping/lessons/n3-lesson-24.html", "/bookkeeping/lessons/n3-lesson-25.html", "/bookkeeping/lessons/n3-lesson-26.html", "/bookkeeping/lessons/n3-lesson-27.html", "/bookkeeping/lessons/n3-lesson-28.html", "/bookkeeping/lessons/n3-lesson-29.html", "/bookkeeping/lessons/n3-lesson-30.html", "/bookkeeping/mock.html", "/bookkeeping/practice/nissho-1.html", "/bookkeeping/practice/nissho-10.html", "/bookkeeping/practice/nissho-11.html", "/bookkeeping/practice/nissho-12.html", "/bookkeeping/practice/nissho-13.html", "/bookkeeping/practice/nissho-14.html", "/bookkeeping/practice/nissho-15.html", "/bookkeeping/practice/nissho-16.html", "/bookkeeping/practice/nissho-17.html", "/bookkeeping/practice/nissho-18.html", "/bookkeeping/practice/nissho-19.html", "/bookkeeping/practice/nissho-2.html", "/bookkeeping/practice/nissho-20.html", "/bookkeeping/practice/nissho-21.html", "/bookkeeping/practice/nissho-22.html", "/bookkeeping/practice/nissho-23.html", "/bookkeeping/practice/nissho-24.html", "/bookkeeping/practice/nissho-3.html", "/bookkeeping/practice/nissho-4.html", "/bookkeeping/practice/nissho-5.html", "/bookkeeping/practice/nissho-6.html", "/bookkeeping/practice/nissho-7.html", "/bookkeeping/practice/nissho-8.html", "/bookkeeping/practice/nissho-9.html", "/bookkeeping/practice/uscpa-e14.html", "/bookkeeping/practice/uscpa-e15.html", "/bookkeeping/practice/uscpa-e16.html", "/bookkeeping/practice/uscpa-e17.html", "/bookkeeping/practice/uscpa-e18.html", "/bookkeeping/practice/uscpa-e19.html", "/bookkeeping/practice/uscpa-e20.html", "/bookkeeping/practice/uscpa-e21.html", "/bookkeeping/practice/uscpa-e22.html", "/bookkeeping/practice/uscpa-e23.html", "/bookkeeping/practice/uscpa-e24.html", "/bookkeeping/practice/uscpa-e25.html", "/bookkeeping/practice/uscpa-e26.html", "/bookkeeping/practice/uscpa-e27.html", "/bookkeeping/practice/uscpa-e28.html", "/bookkeeping/practice/uscpa-e29.html", "/bookkeeping/practice/uscpa-e30.html", "/bookkeeping/practice/uscpa-e31.html", "/bookkeeping/practice/zenkei-e0.html", "/bookkeeping/practice/zenkei-e1.html", "/bookkeeping/practice/zenkei-e10.html", "/bookkeeping/practice/zenkei-e11.html", "/bookkeeping/practice/zenkei-e12.html", "/bookkeeping/practice/zenkei-e13.html", "/bookkeeping/practice/zenkei-e2.html", "/bookkeeping/practice/zenkei-e3.html", "/bookkeeping/practice/zenkei-e4.html", "/bookkeeping/practice/zenkei-e5.html", "/bookkeeping/practice/zenkei-e6.html", "/bookkeeping/practice/zenkei-e7.html", "/bookkeeping/practice/zenkei-e8.html", "/bookkeeping/practice/zenkei-e9.html", "/bookkeeping/privacy.html"]);
  const normalize = () => { const p=location.pathname; if(p==='/bookkeeping/index.html')return '/bookkeeping/'; if(p.endsWith('/')&&!pages.has(p)&&pages.has(p+'index.html'))return p+'index.html'; return p; };
  const path = normalize();
  const initialURL = new URL(location.href);
  if (location.origin !== host || !pages.has(path) || window.top !== window.self || window.__minaOfficial) return;
  function init() {
  const panel = document.querySelector('[data-mina-consent]');
  if (!panel || window.__minaOfficial || window.gtag || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.__minaOfficial = true;
  const consent = 'mina:consent:' + site + ':v1';
  const disable = 'ga-disable-' + measurement;
  const internal = ['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
                    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa'];
  const item = path.slice('/bookkeeping/'.length).replace(/\.html$/,'').replace(/\/$/,'').replace(/\//g,'_') || 'index';
  const page = Object.freeze({
    site_id: site, site_category: category, content_group: group, content_id: item,
    page_location: host + path, page_title: 'IL MASTRO' + ' | ' + item, page_referrer: ''
  });
  let started = false, stopped = false, failed = false;
  const on = value => value === '1' || value === 'true';
  function choice() {
    try {
      const query = new URLSearchParams(location.search);
      const original = initialURL.searchParams;
      const both = [query, original];
      if (both.some(q=>q.has('q') || q.has('search'))) return 'blocked';
      if (both.some(q=>q.get('mina_no_track') === '1' || q.get('mina_internal') === '1')) {
        localStorage.setItem('mina:production','1');
        return 'blocked';
      }
      if (location.origin !== host || !pages.has(normalize()) || navigator.webdriver || /CodexBrowser|HeadlessChrome/i.test(navigator.userAgent || '') ||
          navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
          window.minaOptOut || window.__MINA_INTERNAL__ || window['ga-disable-G-837HXKXW8Q'] ||
          (window[disable] && !stopped) ||
          Object.keys(window).some(k => k.startsWith('ga-disable-') && k !== disable && window[k]) ||
          internal.some(k => on(localStorage.getItem(k)) || on(sessionStorage.getItem(k))) ||
          localStorage.getItem('analytics_consent') === 'denied' ||
          /(?:^|;\s*)(?:(?:mina_internal|mina_analytics_disabled|kpp_internal|mina:production|mina:opt-out)=(?:1|true)|analytics_consent=denied)(?:;|$)/.test(document.cookie) ||
          both.some(q=>[...q.keys()].some(k => /^(?:(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track)(?:$|[_-])|gtm_)/i.test(k))) ||
          both.some(q=>q.get('via') === 'test') || [location.hash,initialURL.hash].some(h=>/^#(?:preview|debug|qa|test|gtm_)/i.test(h))) return 'blocked';
      return localStorage.getItem(consent) === 'granted' ? 'granted' : 'denied';
    } catch { return 'blocked'; }
  }
  function stop() {
    if (started) {
      window[disable] = true;
      stopped = true;
    }
  }
  // Explicit lists prevent raw search terms, names and arbitrary URLs entering events.
  const once = new Set();
  const aggregate = Object.freeze({content_id:'index', page_location:host+'/bookkeeping/', page_title:'IL MASTRO'});
  function params(name, p) {
    if (name === 'share' && ['native','copy_link'].includes(p.method)) return {...aggregate,method:p.method};
    if (name === 'practice_start' || name === 'practice_complete') return {...aggregate};
    return null;
  }
  function tag() { window.dataLayer.push(arguments); }
  function publish(name, fields) {
    if (stopped || failed || document.prerendering || choice() !== 'granted') {
      if (started && choice() !== 'granted') stop();
      return false;
    }
    tag('event', name, {...page, ...fields, send_to:measurement});
    return true;
  }
  window.minaTrack = (name, p = {}) => {
    try {
      if (!started || name === 'page_view') return false;
      const safe = params(name, p);
      if (safe === null || (name !== 'share' && once.has(name)) || (name === 'practice_complete' && !once.has('practice_start'))) return false;
      const sent = publish(name, safe);
      if(sent && name !== 'share') once.add(name);
      return sent;
    } catch { return false; }
  };
  function start() {
    if (started || stopped || failed || document.prerendering || choice() !== 'granted') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied', personalization_storage:'denied'});
    tag('set',{...page, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, ads_data_redaction:true, url_passthrough:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tagScript = document.createElement('script');
    tagScript.async = true;
    tagScript.referrerPolicy = 'no-referrer';
    tagScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    tagScript.onerror = () => { failed = true; stop(); refresh(); };
    document.head.appendChild(tagScript);
    publish('page_view', {});
  }
  function button(label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mina-choice';
    b.textContent = label;
    return b;
  }
  const toggle = button('アクセス解析の設定');
  const details = document.createElement('span');
  details.className = 'mina-details';
  details.hidden = true;
  details.id = 'mina-analytics-details';
  toggle.setAttribute('aria-controls',details.id);
  toggle.setAttribute('aria-expanded','false');
  const yes = button('許可する'), no = button('許可しない');
  details.append(' このサイトの閲覧、演習開始・完了の集計、共有操作のみ、サイト改善のためGoogle アナリティクスで集計します。解答・成績・学習履歴は送りません。未成年の方は保護者の方と確認してから許可してください。許可するとCookieを使います。広告には利用しません。いつでも変更できます。 ',yes,' ',no);
  panel.append(toggle,details);
  function refresh() {
    const state = choice();
    if (state !== 'granted') stop();
    else try { start(); } catch { failed = true; stop(); }
    yes.disabled = state === 'blocked';
    toggle.setAttribute('aria-pressed',String(state === 'granted' && !failed && !stopped));
    toggle.textContent = 'アクセス解析の設定　' + (failed ? '読込失敗' : state !== 'granted' ? 'オフ' :
      stopped ? '次の表示からオン' : 'オン');
  }
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded',String(!details.hidden));
    refresh();
  });
  function choose(value) {
    try {
      if (value === 'denied' || choice() !== 'blocked') localStorage.setItem(consent,value);
    } catch { stop(); }
    details.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    refresh();
    toggle.focus();
  }
  yes.addEventListener('click', () => choose('granted'));
  no.addEventListener('click', () => choose('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e,refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e,refresh));
  refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
