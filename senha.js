/*
  Trava de acesso simples da Biblioteca Técnica · Dr. Matheus Melo
  Senha atual: guardada como código (hash), não aparece em texto.
  Para TROCAR a senha: peça ao Claude um novo hash, ou gere em
  https://emn178.github.io/online-tools/sha256.html digitando  biblioteca-tecnica:SUASENHA
  e cole o resultado em HASH abaixo.
  Observação: é uma trava de porta, não proteção forte.
*/
(function () {
  'use strict';
  var HASH = '020d77937ffd5110d16def5a39be9398db606b5f41921e5daa8ce61ff320b16f';
  var KEY = 'biblioteca-tecnica-acesso';

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function remember() { try { localStorage.setItem(KEY, HASH); } catch (e) {} }
  if (saved() === HASH) return;

  var root = document.documentElement;
  root.style.visibility = 'hidden';

  function sha256(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }

  function build() {
    var dark = matchMedia('(prefers-color-scheme: dark)').matches;
    var box = document.createElement('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'gate-title');
    box.style.cssText = 'visibility:visible;position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;font:16px/1.5 system-ui,-apple-system,sans-serif;' +
      (dark ? 'background:#12151f;color:#eef0f7' : 'background:#f4f5f8;color:#1e2436');
    var card = dark ? '#1b1f2c' : '#fff', line = dark ? '#363c52' : '#dde0ea', accent = dark ? '#b9c6f0' : '#2b3a55', btnInk = dark ? '#12151f' : '#fff';
    box.innerHTML =
      '<form style="width:min(360px,100%);background:' + card + ';border:1px solid ' + line + ';border-radius:18px;padding:24px">' +
        '<p id="gate-title" style="margin:0;font:normal 1.9rem/1.05 Georgia,serif;letter-spacing:-.04em">Biblioteca técnica</p>' +
        '<p style="margin:8px 0 18px;opacity:.75;font-size:.92rem">Acesso restrito à equipe. Digite a senha.</p>' +
        '<label for="gate-pass" style="display:block;font-weight:700;margin-bottom:6px">Senha</label>' +
        '<input id="gate-pass" type="password" inputmode="numeric" autocomplete="current-password" required ' +
          'style="width:100%;min-height:48px;padding:10px 12px;font:inherit;font-size:16px;border:1px solid ' + line + ';border-radius:10px;background:transparent;color:inherit">' +
        '<button type="submit" style="width:100%;min-height:48px;margin-top:12px;font:inherit;font-weight:700;border:0;border-radius:10px;cursor:pointer;background:' + accent + ';color:' + btnInk + '">Entrar</button>' +
        '<p id="gate-msg" role="status" style="min-height:1.4em;margin:10px 0 0;font-size:.9rem;color:#c0392b"></p>' +
      '</form>';
    document.body.appendChild(box);
    var input = box.querySelector('#gate-pass'), msg = box.querySelector('#gate-msg');
    input.focus();
    box.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      sha256('biblioteca-tecnica:' + input.value.trim()).then(function (h) {
        if (h === HASH) { remember(); box.remove(); root.style.visibility = ''; }
        else { msg.textContent = 'Senha incorreta.'; input.select(); }
      }).catch(function () { msg.textContent = 'Este navegador não conseguiu verificar a senha.'; });
    });
  }

  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
