(function () {
  'use strict';
  var TABS = ['tasks', 'shelf', 'dex', 'pet'];
  var $ = function (id) { return document.getElementById(id); };
  var toastTimer;

  function toast(msg, tipo) {
    var t = $('toast');
    t.textContent = '';
    t.className = tipo === 'erro' ? 'erro' : '';
    void t.offsetWidth;
    t.textContent = String(msg);
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }

  function showTab() {
    var h = (location.hash || '').replace('#', '');
    var tab = TABS.indexOf(h) >= 0 ? h : 'tasks';
    TABS.forEach(function (n) {
      $('tab-' + n).hidden = n !== tab;
    });
    document.querySelectorAll('#nav button').forEach(function (b) {
      if (b.dataset.tab === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }

  function updateHud(store, manifest) {
    var s = store.get(), need = QuestLogic.xpToNext(s.level), pct = Math.min(100, Math.round(s.xp / need * 100));
    $('hud-level').textContent = 'Nv ' + s.level;
    $('hud-fill').style.width = pct + '%';
    $('hud-bar').setAttribute('aria-valuenow', pct);
    $('hud-xp').textContent = s.xp + '/' + need + ' XP';
    var b = store.bonus();
    var n = typeof b === 'number' ? b : (b && (b.xp != null ? b.xp : b.pct));
    $('hud-bonus').textContent = n ? '+' + (Math.round((n < 1 ? n * 100 : n) * 10) / 10) + '% XP' : '';
  }

  function fail(err) {
    console.error(err);
    var e = $('boot-error');
    e.hidden = false;
    e.textContent = '';
    var p = document.createElement('p');
    p.textContent = 'Ops! Não foi possível iniciar o Quest Notas. Seus dados continuam salvos. Tente recarregar a página.';
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Recarregar';
    b.onclick = function () { location.reload(); };
    e.appendChild(p); e.appendChild(b);
  }

  async function boot() {
    document.querySelectorAll('#nav button').forEach(function (b) {
      b.addEventListener('click', function () {
        if (location.hash !== '#' + b.dataset.tab) location.hash = b.dataset.tab; else showTab();
        var s = window.QuestSfx; if (s) try { s.play('tap'); } catch (e) {}
      });
    });
    window.addEventListener('hashchange', showTab);
    showTab();

    // Pacote opcional de uso pessoal (não versionado): se existir, substitui o tema padrão CC0.
    var tema = window.__TEMA || (/[?&]tema=pokemon\b/.test(location.search) ? 'pokemon' : '');
    if (!tema) { try { tema = localStorage.getItem('quest-notas-tema') || ''; } catch (e) {} }
    if (/[?&]tema=pokemon\b/.test(location.search)) { try { localStorage.setItem('quest-notas-tema', 'pokemon'); } catch (e) {} }
    if (/[?&]tema=padrao\b/.test(location.search)) { tema = ''; try { localStorage.removeItem('quest-notas-tema'); } catch (e) {} }
    var res = tema === 'pokemon' ? await fetch('assets-pokemon/manifest.json').catch(function () { return null; }) : null;
    if (!res || !res.ok) res = await fetch('assets/manifest.json');
    if (!res.ok) throw new Error('manifest ' + res.status);
    var manifest = await res.json();
    window.QuestPaths = manifest.paths || {};
    if (manifest.remote && window.QuestRemote) window.QuestRemote.init(manifest);
    var store = QuestStore;
    store.init(manifest);
    await QuestGame.init({ canvas: $('stage'), manifest: manifest, store: store });
    var ctx = { store: store, game: QuestGame, manifest: manifest, toast: toast, sfx: window.QuestSfx };
    QuestUI.Tasks.mount($('tab-tasks'), ctx);
    QuestUI.Shelf.mount($('tab-shelf'), ctx);
    QuestUI.Dex.mount($('tab-dex'), ctx);
    QuestUI.Pet.mount($('tab-pet'), ctx);
    if (manifest.credits) { var cr = document.createElement('p'); cr.className = 'credits'; cr.textContent = manifest.credits; cr.style.cssText = 'margin:14px 8px;font-size:11px;color:#8a85b8'; $('tab-pet').appendChild(cr); }
    if (QuestUI.Teste) QuestUI.Teste.mount($('tab-pet'), ctx);
    store.subscribe(function () { updateHud(store, manifest); });
    updateHud(store, manifest);
    if (store.get().line == null) QuestUI.Pet.showStarterPicker(function () { QuestGame.refresh(); });

    var host = location.hostname;
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || host === 'localhost' || host === '127.0.0.1')) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
  }

  boot().catch(fail);
})();
