import { initializeApp } from "https://gstatic.com";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
  onChildAdded,
  onDisconnect,
  serverTimestamp
} from "https://gstatic.com";

const firebaseConfig = {
  apiKey: "AIzaSyDS9FYoN4hjyYwZWTX2UdzM9CNoojN1FpA",
  authDomain: "https://firebaseapp.com",
  databaseURL: "https://firebasedatabase.app",
  projectId: "you-chat-b07a9",
  storageBucket: "you-chat-b07a9.firebasestorage.app",
  messagingSenderId: "405549966315",
  appId: "1:405549966315:web:09c1652c64f705c5a32fae"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Identificador único desta sessão no navegador
const sessionId = 'user_' + Math.random().toString(36).slice(2, 9);
let myName = localStorage.getItem('you_mp_name') || ('guest_' + Math.floor(100 + Math.random() * 899));
let currentRoom = '#almada';

function sanitizeRoom(room) {
  return room.replace(/[.#$\[\]()]/g, '_');
}

function escapeHtml(str) {
  return String(str).replace(/[&<>'"]/g, t => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[t]));
}

// 1. REGISTAR PRESENÇA ONLINE (USERS)
const presenceRef = ref(db, `online/${sessionId}`);
function updatePresence(xPos = 68) {
  set(presenceRef, {
    name: myName,
    room: currentRoom,
    x: Math.round(xPos),
    updatedAt: serverTimestamp()
  });
}
onDisconnect(presenceRef).remove();
updatePresence();

// Atualizar a lista USERS da barra lateral em tempo real
onValue(ref(db, 'online'), (snapshot) => {
  const usersBox = document.getElementById('users-content');
  if (!usersBox) return;

  const data = snapshot.val() || {};
  const list = Object.values(data);

  let html = `<div>⚡ ${list.length} online</div>`;
  list.forEach((u, i) => {
    const prefix = i === 0 ? '| \\ ' : '| | ';
    const label = u.name === myName ? `${u.name} (tu)` : u.name;
    html += `<div class="tree-item" onclick="if(typeof openPM==='function') openPM('${escapeHtml(u.name)}')">${prefix}${escapeHtml(label)}</div>`;
  });
  usersBox.innerHTML = html;
});

// 2. SINCRONIZAR MENSAGENS DO CHAT EM TEMPO REAL
let unsubscribeChat = null;

function listenToRoomChat(roomName) {
  currentRoom = roomName;
  updatePresence();

  const chatBox = document.getElementById('chat-messages');
  if (!chatBox) return;
  chatBox.innerHTML = '';

  const roomPath = sanitizeRoom(roomName);
  const msgsRef = ref(db, `rooms/${roomPath}/messages`);

  if (unsubscribeChat) unsubscribeChat();

  unsubscribeChat = onChildAdded(msgsRef, (snap) => {
    const m = snap.val();
    if (!m) return;

    const div = document.createElement('div');
    div.className = 'msg-line';
    const colorClass = m.user === 'sistema' ? 'msg-user-sys' : (m.user === myName ? 'msg-user-ze' : 'msg-user-rui');
    div.innerHTML = `<span class="msg-time">[${escapeHtml(m.time || '00:00')}]</span> <span class="${colorClass}">[${escapeHtml(m.user)}] say:</span> ${escapeHtml(m.text)}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  });
}

// 3. INTERCETAR O INPUT DO CHAT PARA ENVIAR PARA O FIREBASE
window.addEventListener('DOMContentLoaded', () => {
  listenToRoomChat('#almada');

  const input = document.getElementById('chat-input');
  if (input) {
    input.placeholder = `A falar como ${myName} (usa /nick nome para mudar)...`;

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && input.value.trim() !== '') {
        e.preventDefault();
        e.stopImmediatePropagation();

        const text = input.value.trim();
        input.value = '';

        // Comando /nick para escolher o nome no chat
        if (text.toLowerCase().startsWith('/nick ')) {
          const newNick = text.slice(6).trim().slice(0, 16);
          if (newNick) {
            myName = newNick;
            localStorage.setItem('you_mp_name', myName);
            input.placeholder = `A falar como ${myName}...`;
            updatePresence();
          }
          return;
        }

        const now = new Date().toTimeString().slice(0, 5);
        const roomPath = sanitizeRoom(currentRoom);
        push(ref(db, `rooms/${roomPath}/messages`), {
          time: now,
          user: myName,
          text: text
        });
      }
    }, true);
  }

  // Detetar cliques na casa para partilhar a posição do YOU
  const stage = document.getElementById('house-stage');
  if (stage) {
    stage.addEventListener('click', (e) => {
      const rect = stage.getBoundingClientRect();
      const pct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
      updatePresence(pct);
    });
  }

  // Detetar troca de sala no mapa
  document.querySelectorAll('[data-room]').forEach(el => {
    el.addEventListener('click', () => {
      const targetRoom = el.getAttribute('data-room');
      if (targetRoom) listenToRoomChat(targetRoom);
    });
  });
});
