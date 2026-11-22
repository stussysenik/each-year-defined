/* Each Year Defined — render + behaviour.
   State is immutable; the surface is a pure function of it. */
(function () {
  'use strict';

  var years = window.YEARS;
  var allDomains = window.DOMAINS;
  var totalFinds = years.reduce(function (n, y) { return n + y.finds.length; }, 0);

  var state = Object.freeze({ year: 1969, domains: Object.freeze([]) });

  function $(id) { return document.getElementById(id); }

  var nodes = {
    siteList: $('siteList'),
    domainFilters: $('domainFilters'),
    clearFilters: $('clearFilters'),
    siteNo: $('siteNo'),
    yearDisplay: $('yearDisplay'),
    seal: $('seal'),
    thesis: $('thesis'),
    fieldNote: $('fieldNote'),
    headMeta: $('headMeta'),
    findCount: $('findCount'),
    strata: $('strata'),
    stats: $('stats'),
    dist: $('dist'),
    stampYear: $('stampYear'),
    footerCount: $('footerCount'),
    siteRange: $('siteRange'),
    methodBtn: $('methodBtn'),
    methodClose: $('methodClose'),
    methodDialog: $('methodDialog')
  };

  function site() {
    return years.find(function (y) { return y.year === state.year; });
  }

  function indexOfYear() {
    return years.findIndex(function (y) { return y.year === state.year; });
  }

  function visibleFinds(s) {
    if (state.domains.length === 0) return s.finds;
    return s.finds.filter(function (f) { return state.domains.indexOf(f.domain) !== -1; });
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function buildSiteList() {
    var max = years.reduce(function (m, y) { return Math.max(m, y.finds.length); }, 0);
    nodes.siteList.innerHTML = years.map(function (y) {
      var w = Math.round((y.finds.length / max) * 100);
      return '<div class="site-wrap" role="listitem">' +
        '<button class="site" type="button" data-year="' + y.year + '" aria-pressed="false">' +
          '<span class="site-year">' + y.year + '</span>' +
          '<span class="site-theme">' + y.seal + '</span>' +
          '<span class="site-depth" aria-hidden="true"><i style="width:' + w + '%"></i></span>' +
        '</button></div>';
    }).join('');
  }

  function buildDomainFilters() {
    nodes.domainFilters.innerHTML = allDomains.map(function (d) {
      return '<button class="domain" type="button" data-domain="' + d + '" aria-pressed="false">' + d + '</button>';
    }).join('');
  }

  function findMarkup(f, i) {
    return '<article class="find" style="--i:' + i + '">' +
      '<div class="find-index">' + f.id + '</div>' +
      '<div class="find-main">' +
        '<div class="find-tags"><span class="domain-tag">' + f.domain + '</span><span class="when">' + f.when.toUpperCase() + '</span></div>' +
        '<h3 class="find-title">' + f.title + '</h3>' +
        '<div class="find-where">' + f.where + '</div>' +
        '<p class="find-body">' + f.body + '</p>' +
        '<div class="find-why"><span class="glyph">∴</span><span><b>THEN</b> ' + f.why + '</span></div>' +
        '<div class="find-after"><span class="glyph">↗</span><span><b>AFTER</b> ' + f.after + '</span></div>' +
      '</div>' +
      '<div class="find-depth"><span class="find-num">' + pad(i + 1) + '</span><span>DEPTH</span></div>' +
    '</article>';
  }

  function renderStats(s, visible) {
    var present = allDomains.filter(function (d) {
      return s.finds.some(function (f) { return f.domain === d; });
    });
    nodes.stats.innerHTML =
      '<div class="stat"><div class="stat-label">FINDS</div><div class="stat-value">' + pad(visible.length) + '<small>/' + pad(s.finds.length) + '</small></div></div>' +
      '<div class="stat"><div class="stat-label">DOMAINS</div><div class="stat-value">' + pad(present.length) + '</div></div>' +
      '<div class="stat"><div class="stat-label">INDEX</div><div class="stat-value">' + pad(indexOfYear() + 1) + '<small>/' + pad(years.length) + '</small></div></div>';

    var counts = present.map(function (d) {
      return {
        domain: d,
        n: s.finds.filter(function (f) { return f.domain === d; }).length
      };
    });
    var max = counts.reduce(function (m, c) { return Math.max(m, c.n); }, 1);
    nodes.dist.innerHTML = counts.map(function (c) {
      return '<div class="dist-row" data-dist="' + c.domain + '">' +
        '<span class="dist-label">' + c.domain + '</span>' +
        '<span class="dist-track"><i style="width:' + Math.round((c.n / max) * 100) + '%"></i></span>' +
        '<span class="dist-n">' + c.n + '</span></div>';
    }).join('');
  }

  function render(opts) {
    opts = opts || {};
    var s = site();
    var visible = visibleFinds(s);
    var present = allDomains.filter(function (d) {
      return s.finds.some(function (f) { return f.domain === d; });
    });

    nodes.siteNo.textContent = pad(indexOfYear() + 1) + ' / ' + pad(years.length);
    nodes.yearDisplay.textContent = s.year;
    nodes.seal.textContent = s.seal;
    nodes.thesis.textContent = s.title;
    nodes.fieldNote.textContent = s.note;
    nodes.headMeta.innerHTML = 'DEPOSIT ' + s.year +
      '&nbsp;&nbsp;·&nbsp;&nbsp;' + s.finds.length + ' FINDS' +
      '&nbsp;&nbsp;·&nbsp;&nbsp;' + present.length + ' DOMAINS' +
      '&nbsp;&nbsp;·&nbsp;&nbsp;SITE ' + pad(indexOfYear() + 1);
    nodes.findCount.textContent = pad(visible.length) + ' / ' + pad(s.finds.length);
    nodes.strata.innerHTML = visible.map(findMarkup).join('');
    nodes.stampYear.textContent = s.year;
    nodes.footerCount.textContent = years.length + ' SITES / ' + totalFinds + ' FINDS';

    Array.prototype.forEach.call(nodes.siteList.querySelectorAll('.site'), function (b) {
      var active = Number(b.dataset.year) === state.year;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    Array.prototype.forEach.call(nodes.domainFilters.querySelectorAll('.domain'), function (b) {
      var active = state.domains.indexOf(b.dataset.domain) !== -1;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    Array.prototype.forEach.call(nodes.dist.querySelectorAll('.dist-row'), function (r) {
      r.classList.toggle('is-filtered', state.domains.indexOf(r.dataset.dist) !== -1);
      r.classList.toggle('is-muted', state.domains.length > 0 && state.domains.indexOf(r.dataset.dist) === -1);
    });

    renderStats(s, visible);

    if (opts.top && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function setYear(year) {
    if (year === state.year) return;
    state = Object.freeze({ year: year, domains: Object.freeze([]) });
    render({ top: true });
  }

  function toggleDomain(d) {
    var next = state.domains.indexOf(d) !== -1
      ? state.domains.filter(function (x) { return x !== d; })
      : state.domains.concat([d]);
    state = Object.freeze({ year: state.year, domains: Object.freeze(next) });
    render();
  }

  document.addEventListener('click', function (e) {
    var yearBtn = e.target.closest('[data-year]');
    if (yearBtn) { setYear(Number(yearBtn.dataset.year)); return; }
    var domainBtn = e.target.closest('[data-domain]');
    if (domainBtn) { toggleDomain(domainBtn.dataset.domain); return; }
    if (e.target.closest('#clearFilters')) {
      state = Object.freeze({ year: state.year, domains: Object.freeze([]) });
      render();
    }
  });

  nodes.methodBtn.addEventListener('click', function () {
    if (typeof nodes.methodDialog.showModal === 'function') nodes.methodDialog.showModal();
    else nodes.methodDialog.setAttribute('open', '');
  });
  nodes.methodClose.addEventListener('click', function () { nodes.methodDialog.close(); });
  nodes.methodDialog.addEventListener('click', function (e) {
    if (e.target === nodes.methodDialog) nodes.methodDialog.close();
  });

  document.addEventListener('keydown', function (e) {
    if (nodes.methodDialog.open) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var i = indexOfYear() + (e.key === 'ArrowRight' ? 1 : -1);
    if (i < 0 || i >= years.length) return;
    e.preventDefault();
    setYear(years[i].year);
  });

  nodes.siteRange.textContent = years[0].year + '—' + years[years.length - 1].year;
  buildSiteList();
  buildDomainFilters();
  render();
})();
