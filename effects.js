// ContosBizarros.com - Efeitos e Easter Eggs
// <!-- Se voce esta lendo isso, procure por SEELENBERG -->

(function() {
  'use strict';

  // --- Console Messages ---
  function logConsoleMessages() {
    console.log('%c\u26a0 AVISO \u26a0', 'color:red;font-size:30px;font-weight:bold;text-shadow:2px 2px black;');
    console.log('%cVoc\u00ea n\u00e3o deveria estar aqui.', 'color:#00ff00;font-size:16px;font-family:monospace;');
    console.log('%cEles est\u00e3o observando.', 'color:#00ff00;font-size:12px;font-family:monospace;');
    console.log('%c[REGISTRO #0417] \u00daltimo acesso autorizado: 18/02/2009 04:33', 'color:#555;font-size:10px;');
    console.log('%cSe encontrar esta mensagem, pesquise: SEELENBERG', 'color:red;font-size:10px;font-family:monospace;');
  }

  // --- Visitor Counter Animation ---
  function animateCounter() {
    var counter = document.getElementById('visitor-count');
    if (!counter) return;
    var target = parseInt(counter.getAttribute('data-target') || '148221', 10);
    var duration = 2000;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased).toLocaleString('pt-BR');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // --- Random Screen Glitch ---
  function randomGlitch() {
    setInterval(function() {
      if (Math.random() < 0.03) {
        document.body.style.transform = 'translateX(' + ((Math.random() - 0.5) * 4) + 'px)';
        document.body.style.filter = 'hue-rotate(' + (Math.random() * 20) + 'deg)';
        setTimeout(function() {
          document.body.style.transform = 'none';
          document.body.style.filter = 'none';
        }, 50 + Math.random() * 100);
      }
    }, 3000);
  }

  // --- Shoutbox ---
  function initShoutbox() {
    var shoutbox = document.querySelector('.shoutbox');
    if (shoutbox) shoutbox.scrollTop = shoutbox.scrollHeight;
  }

  // --- Konami Code ---
  var konamiCode = [38,38,40,40,37,39,37,39,66,65];
  var konamiIndex = 0;

  document.addEventListener('keydown', function(e) {
    if (e.keyCode === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        konamiIndex = 0;
        activateEasterEgg();
      }
    } else {
      konamiIndex = 0;
    }
  });

  function activateEasterEgg() {
    document.body.style.transition = 'filter 2s';
    document.body.style.filter = 'invert(1) hue-rotate(180deg)';

    var msg = document.createElement('div');
    msg.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:99999;font-family:monospace;font-size:24px;color:red;text-shadow:0 0 10px red;text-align:center;padding:20px;background:rgba(0,0,0,0.9);border:2px solid red;';
    msg.innerHTML = 'VOC\u00ca ENCONTROU O SEGREDO<br><br><span style="font-size:14px">A fam\u00edlia Huber agradece sua visita.</span>';
    document.body.appendChild(msg);

    setTimeout(function() {
      document.body.style.filter = 'none';
      msg.remove();
    }, 5000);
  }

  // --- Matrix Rain ---
  function initMatrixRain() {
    var canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    var ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    var chars = '\u30a2\u30a4\u30a6\u30a8\u30aa\u30ab\u30ad\u30af\u30b1\u30b3\u30b5\u30b7\u30b9\u30bb\u30bd\u30bf\u30c1\u30c4\u30c6\u30c8\u30ca\u30cb\u30cc\u30cd\u30ce\u30cf\u30d2\u30d5\u30d8\u30db\u30de\u30df\u30e0\u30e1\u30e2\u30e4\u30e6\u30e8\u30e9\u30ea\u30eb\u30ec\u30ed\u30ef\u30f2\u30f30123456789ABCDEF';
    var fontSize = 14;
    var columns = Math.floor(canvas.width / fontSize);
    var drops = [];
    for (var i = 0; i < columns; i++) drops[i] = 1;

    function draw() {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#0f0';
      ctx.font = fontSize + 'px monospace';

      for (var i = 0; i < drops.length; i++) {
        var char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }

    setInterval(draw, 40);
    window.addEventListener('resize', function() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // --- Random Notifications ---
  function randomNotification() {
    var users = ['An0nym0us','DarkVisitor','Ghost_404','Err0r_','[REMOVIDO]','NullUser','v0id','Samara_13','L.Huber'];
    var actions = ['entrou no chat.','est\u00e1 observando.','acessou os arquivos.','desconectou.','est\u00e1 digitando...','saiu sem rastros.'];

    setInterval(function() {
      if (Math.random() < 0.12) {
        var user = users[Math.floor(Math.random() * users.length)];
        var action = actions[Math.floor(Math.random() * actions.length)];

        var el = document.createElement('div');
        el.className = 'notification';
        el.textContent = user + ' ' + action;
        document.body.appendChild(el);

        setTimeout(function() { el.classList.add('show'); }, 10);
        setTimeout(function() {
          el.classList.remove('show');
          setTimeout(function() { el.remove(); }, 500);
        }, 3500);
      }
    }, 7000);
  }

  // --- Ambient Sound ---
  function initAmbientSound() {
    var btn = document.getElementById('sound-toggle');
    if (!btn) return;

    var audioCtx = null;
    var playing = false;
    var nodes = {};

    function createDrone() {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var gain = audioCtx.createGain();
      gain.gain.value = 0.03;
      gain.connect(audioCtx.destination);

      var osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 55;
      osc1.connect(gain);
      osc1.start();

      var osc2 = audioCtx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = 82.5;
      var gain2 = audioCtx.createGain();
      gain2.gain.value = 0.015;
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.start();

      // LFO for eerie modulation
      var lfo = audioCtx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.2;
      var lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 3;
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfo.start();

      nodes = { gain: gain, osc1: osc1, osc2: osc2, gain2: gain2, lfo: lfo, lfoGain: lfoGain };
    }

    btn.addEventListener('click', function() {
      if (!playing) {
        createDrone();
        btn.textContent = '\u266b SOM: ON';
        playing = true;
      } else {
        if (audioCtx) audioCtx.close();
        btn.textContent = '\u266b SOM: OFF';
        playing = false;
      }
    });
  }

  // --- Cursor Trail ---
  function initCursorTrail() {
    if (window.innerWidth < 768) return;
    document.addEventListener('mousemove', function(e) {
      if (Math.random() > 0.7) return;
      var dot = document.createElement('div');
      dot.style.cssText = 'position:fixed;width:2px;height:2px;background:#00ff00;border-radius:50%;pointer-events:none;z-index:9997;transition:opacity 1s;left:' + e.clientX + 'px;top:' + e.clientY + 'px;';
      document.body.appendChild(dot);
      setTimeout(function() { dot.style.opacity = '0'; }, 10);
      setTimeout(function() { dot.remove(); }, 1000);
    });
  }

  // --- Init ---
  document.addEventListener('DOMContentLoaded', function() {
    logConsoleMessages();
    animateCounter();
    initShoutbox();
    randomGlitch();
    initMatrixRain();
    randomNotification();
    initAmbientSound();
    initCursorTrail();
  });

})();
