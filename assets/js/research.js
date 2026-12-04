(function () {
  'use strict';

  var script = document.currentScript;
  var root = script && script.src ? script.src.replace(/assets\/js\/research\.js(?:\?.*)?$/, '') : '';

  function resolve(path) {
    if (!path) return '';
    if (/^(?:https?:)?\/\//.test(path) || path.charAt(0) === '/') return path;
    return root + path;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function initMenu() {
    var nav = document.querySelector('.nav');
    var button = document.getElementById('menuToggle');
    if (!nav || !button) return;
    button.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function renderFeatured(article) {
    var mount = document.querySelector('[data-featured]');
    if (!mount || !article) return;
    mount.textContent = '';
    var link = el('a', 'featured');
    link.href = resolve(article.url);

    var media = el('div', 'featured-media');
    var image = el('img');
    image.src = resolve(article.image);
    image.alt = 'Illustrative visual for ' + article.title;
    image.loading = 'lazy';
    image.decoding = 'async';
    media.appendChild(image);
    media.appendChild(el('span', 'label', 'FEATURED / DEMONSTRATION'));

    var body = el('div', 'featured-body');
    var meta = el('div', 'paper-meta');
    meta.appendChild(el('span', null, article.category));
    meta.appendChild(el('span', 'status', article.status));
    meta.appendChild(el('span', null, article.readingTime));
    var title = el('h3');
    title.textContent = article.title;
    var abstract = el('p', 'paper-abstract', article.abstract);
    var tags = el('div', 'tags');
    article.keywords.forEach(function (keyword) { tags.appendChild(el('span', null, keyword)); });
    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(abstract);
    body.appendChild(tags);
    body.appendChild(el('span', 'text-link', 'READ THE SAMPLE ARTICLE →'));

    link.appendChild(media);
    link.appendChild(body);
    mount.appendChild(link);
  }

  function renderLatest(articles) {
    var mount = document.querySelector('[data-latest]');
    if (!mount) return;
    mount.textContent = '';
    articles.forEach(function (article, index) {
      var link = el('a', 'latest-item');
      link.href = resolve(article.url);
      link.appendChild(el('span', 'latest-number', String(index + 1).padStart(2, '0')));
      var main = el('div');
      main.appendChild(el('h3', null, article.title));
      main.appendChild(el('p', null, article.category + ' / ' + article.status));
      link.appendChild(main);
      var meta = el('span', 'latest-meta');
      meta.textContent = article.readingTime + ' / demonstration';
      link.appendChild(meta);
      link.appendChild(el('span', 'latest-arrow', '↗'));
      mount.appendChild(link);
    });
  }

  function renderCategories(categories) {
    var mount = document.querySelector('[data-categories]');
    if (!mount) return;
    mount.textContent = '';
    categories.forEach(function (category, index) {
      var card = el('article', 'category-card');
      card.appendChild(el('span', 'label', String(index + 1).padStart(2, '0') + ' / TOPIC'));
      card.appendChild(el('h3', null, category.label));
      card.appendChild(el('p', null, category.description));
      mount.appendChild(card);
    });
  }

  function renderArchive(articles) {
    var mount = document.querySelector('[data-archive]');
    if (!mount) return;
    mount.textContent = '';
    if (!articles.length) {
      mount.appendChild(el('p', 'archive-empty', 'No matching demonstration articles.'));
      return;
    }
    articles.forEach(function (article, index) {
      var link = el('a', 'archive-item');
      link.href = resolve(article.url);
      link.setAttribute('data-search', (article.title + ' ' + article.category + ' ' + article.keywords.join(' ')).toLowerCase());
      link.appendChild(el('span', 'latest-number', String(index + 1).padStart(2, '0')));
      var main = el('div');
      main.appendChild(el('h3', null, article.title));
      main.appendChild(el('p', null, article.abstract));
      link.appendChild(main);
      var meta = el('span', 'meta');
      meta.textContent = article.category + ' / ' + article.readingTime + ' / demo';
      link.appendChild(meta);
      mount.appendChild(link);
    });
  }

  function initSearch() {
    var input = document.getElementById('researchSearch');
    var mount = document.querySelector('[data-archive]');
    if (!input || !mount) return;
    input.addEventListener('input', function () {
      var query = input.value.trim().toLowerCase();
      var items = mount.querySelectorAll('.archive-item');
      var visible = 0;
      items.forEach(function (item) {
        var match = !query || item.getAttribute('data-search').indexOf(query) !== -1;
        item.hidden = !match;
        if (match) visible += 1;
      });
      var empty = mount.querySelector('.archive-empty');
      if (empty) empty.remove();
      if (!visible) {
        mount.appendChild(el('p', 'archive-empty', 'No matching demonstration articles.'));
      }
    });
  }

  function initArticle() {
    var body = document.querySelector('.article-body');
    var progress = document.querySelector('.progress span');
    if (body && progress) {
      var update = function () {
        var rect = body.getBoundingClientRect();
        var total = body.offsetHeight - window.innerHeight * 0.4;
        var passed = Math.min(Math.max(-rect.top + window.innerHeight * 0.2, 0), Math.max(total, 1));
        progress.style.transform = 'scaleX(' + (passed / Math.max(total, 1)).toFixed(4) + ')';
      };
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      update();
    }

    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.article-toc a'));
    var sections = tocLinks.map(function (link) {
      return document.getElementById(link.hash.slice(1));
    }).filter(Boolean);
    if (sections.length) {
      var setActive = function () {
        var current = sections[0];
        sections.forEach(function (section) {
          if (section.getBoundingClientRect().top < window.innerHeight * 0.3) current = section;
        });
        tocLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.hash.slice(1) === current.id);
        });
      };
      window.addEventListener('scroll', setActive, { passive: true });
      setActive();
    }

    var share = document.querySelector('[data-share]');
    if (share) {
      share.addEventListener('click', function () {
        var payload = { title: document.title, text: 'Demonstration research article from research.henokakriso.com', url: window.location.href };
        if (navigator.share) {
          navigator.share(payload).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            share.textContent = 'Link copied';
          }).catch(function () {
            share.textContent = 'Copy unavailable';
          });
        }
      });
    }
  }

  function boot() {
    initMenu();
    initArticle();
    fetch(root + 'data/research.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Research data unavailable');
        return response.json();
      })
      .then(function (data) {
        var articles = data && Array.isArray(data.articles) ? data.articles : [];
        var featured = articles.filter(function (article) { return article.featured; })[0] || articles[0];
        renderFeatured(featured);
        renderLatest(articles);
        renderArchive(articles);
        initSearch();
      })
      .catch(function () {
        var mount = document.querySelector('[data-archive]');
        if (mount) mount.textContent = 'Research data could not be loaded.';
      });
    fetch(root + 'data/categories.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Categories unavailable');
        return response.json();
      })
      .then(function (data) {
        renderCategories(data && Array.isArray(data.categories) ? data.categories : []);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
