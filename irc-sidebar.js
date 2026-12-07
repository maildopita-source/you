(function() {
  const treeMenu = document.getElementById('tree-menu');
  const chatInput = document.getElementById('chat-input');
  if (!treeMenu) return;

  let focusedIndex = 0;
  const botState = { mod: true, auto: true, sound: true, sys: true };

  function getVisibleNodes() {
    return Array.from(treeMenu.querySelectorAll('.tree-node:not(.hidden)'));
  }

  function updateFocus(index) {
    const nodes = getVisibleNodes();
    if (!nodes.length) return;
    focusedIndex = (index + nodes.length) % nodes.length;
    nodes.forEach((n, i) => n.classList.toggle('focused', i === focusedIndex));
    nodes[focusedIndex].scrollIntoView({ block: 'nearest' });
  }

  function toggleSection(sectionNode) {
    const secName = sectionNode.dataset.section;
    const isExpanded = sectionNode.dataset.expanded === 'true';
    const nextState = !isExpanded;

    sectionNode.dataset.expanded = String(nextState);
    const ind = sectionNode.querySelector('.indicator');
    if (ind) ind.textContent = nextState ? '▼' : '►';

    treeMenu.querySelectorAll(`.tree-node[data-parent="${secName}"]`).forEach(child => {
      child.classList.toggle('hidden', !nextState);
    });
  }

  function sendTriggerOrCommand(cmd) {
    if (cmd === '/clear') {
      const chatBox = document.getElementById('chat-messages');
      if (chatBox) chatBox.innerHTML = '';
      return;
    }

    if (cmd === '/export') {
      const chatBox = document.getElementById('chat-messages');
      const text = chatBox ? chatBox.innerText : '';
      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `you-irc-log-${new Date().toISOString().slice(0, 10)}.txt`;
      a.click();
      return;
    }

    // Executa respostas locais de Bot se Auto-Resposta estiver ativa
    if (botState.auto && typeof addSystemMsg === 'function') {
      if (cmd === '!dado') {
        const roll = Math.floor(Math.random() * 20) + 1;
        addSystemMsg(`[BotDado] 🎲 Rolaste 1d20 e saiu: ${roll}`);
        return;
      }
      if (cmd === '!hora') {
        addSystemMsg(`[BotRelógio] 🕒 Hora do servidor: ${new Date().toLocaleTimeString('pt-PT')}`);
        return;
      }
    }
  }

  function activateNode(node) {
    if (!node) return;

    // 1. Expandir / Contrair secção
    if (node.classList.contains('tree-section')) {
      toggleSection(node);
      return;
    }

    const action = node.dataset.action;
    const val = node.dataset.value;

    // 2. Mudar de canal
    if (action === 'channel' && val) {
      treeMenu.querySelectorAll('[data-action="channel"] .status').forEach(s => {
        s.textContent = '';
        s.classList.add('off');
      });
      const st = node.querySelector('.status');
      if (st) { st.textContent = '[ativo]'; st.classList.remove('off'); }
      if (typeof enterChannel === 'function') enterChannel(val);
    }

    // 3. Preencher comando na caixa de texto
    if (action === 'insert' && val && chatInput) {
      chatInput.value = val;
      chatInput.focus();
    }

    // 4. Executar trigger / comando imediato
    if (action === 'run' && val) {
      sendTriggerOrCommand(val);
    }

    // 5. Ligar / Desligar Bot ou Filtro
    if (action === 'toggle') {
      const isOn = node.dataset.state === 'on';
      const next = !isOn;
      node.dataset.state = next ? 'on' : 'off';
      if (node.dataset.bot) botState[node.dataset.bot] = next;

      const st = node.querySelector('.status');
      if (st) {
        st.textContent = next ? '[ON]' : '[OFF]';
        st.classList.toggle('off', !next);
      }
    }
  }

  // Cliques com o rato
  treeMenu.addEventListener('click', (e) => {
    const node = e.target.closest('.tree-node');
    if (!node) return;
    const nodes = getVisibleNodes();
    focusedIndex = nodes.indexOf(node);
    updateFocus(focusedIndex);
    activateNode(node);
  });

  // Navegação completa por teclado
  treeMenu.addEventListener('keydown', (e) => {
    const nodes = getVisibleNodes();
    const current = nodes[focusedIndex];

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateFocus(focusedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateFocus(focusedIndex - 1);
    } else if (e.key === 'ArrowRight' && current?.classList.contains('tree-section') && current.dataset.expanded === 'false') {
      e.preventDefault();
      toggleSection(current);
    } else if (e.key === 'ArrowLeft' && current?.classList.contains('tree-section') && current.dataset.expanded === 'true') {
      e.preventDefault();
      toggleSection(current);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activateNode(current);
    }
  });

  // Atalho F2 para saltar rapidamente entre o chat e a coluna IRC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F2') {
      e.preventDefault();
      if (document.activeElement === treeMenu) {
        chatInput?.focus();
      } else {
        treeMenu.focus();
        updateFocus(focusedIndex);
      }
    }
  });

  // Também deteta !dado e !hora escritos manualmente no chat
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const txt = chatInput.value.trim().toLowerCase();
        if (txt === '!dado' || txt === '!hora' || txt === '/clear') {
          setTimeout(() => sendTriggerOrCommand(txt), 50);
        }
      }
    });
  }
})();
