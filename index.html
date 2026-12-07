<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>YOU — Esqueleto Base v13</title>
  <link rel="preconnect" href="https://googleapis.com">
  <link rel="preconnect" href="https://gstatic.com" crossorigin>
  <link href="https://googleapis.com" rel="stylesheet">
  <style>

    /* ==========================================================================
       1. FONTES PIXEL ART (Tiny5 + Tiny5 Light + VT323)
       ========================================================================== */
    @font-face {
      font-family: 'Tiny5';
      src: url('static/Tiny5-Regular.ttf') format('truetype');
      font-weight: 400;
      font-style: normal;
    }

    @font-face {
      font-family: 'Tiny5 Light';
      src: url('static/Tiny5-Light.ttf') format('truetype');
      font-weight: 300;
      font-style: normal;
    }

    @font-face {
      font-family: 'VT323';
      src: url('VT323-Regular.ttf') format('truetype');
      font-weight: normal;
      font-style: normal;
    }

    /* ==========================================================================
       2. VARIÁVEIS DE TEMA
       ========================================================================== */
    :root {
      --bg-app: #151c18;
      --bg-chat: transparent;
      --bg-house: #eeffa9;
      --bg-topic: #cc1242;
      --bg-input: #fdeee9;
      
      --border-sep: #094466;
      
      --text-main: #fdeee9;
      --text-dark: #6d2d52;
      --text-chat: #fdeee9;
      --text-topic: fdeee9;
      
      --font-ui: 'Tiny5', monospace;
      --font-ui-light: 'Tiny5 Light', 'Tiny5', monospace;
      --font-chat-body: 'VT323', monospace;
      --sidebar-width: 148px;
      --house-height: 180px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-smooth: never;
      -webkit-font-smoothing: none;
      -moz-osx-font-smoothing: grayscale;
    }

    body {
      background-color: var(--bg-app);
      color: var(--text-main);
      font-family: var(--font-ui);
      font-size: 16px;
      line-height: 1.15;
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      user-select: none;
    }

    /* ==========================================================================
       3. CONTENTOR PRINCIPAL DA APLICAÇÃO
       ========================================================================== */
    #app-container {
      width: 96vw;
      max-width: 1024px;
      height: 94vh;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      position: relative;
      z-index: 1;
    }

    /* ==========================================================================
       4. ÁREA SUPERIOR: CASA / CENÁRIO (#eeffa9) & CANAL FOCADO
       ========================================================================== */
    #house-wrapper {
      height: var(--house-height);
      background-color: var(--bg-house);
      color: var(--text-dark);
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      flex-shrink: 0;
      border: 0px solid var(--border-sep);
      transition: background-color 0.25s ease;

    }

    #house-wrapper {
      position: relative;
      background-color: #c5d17a; /* Tom verde-lima retro da imagem */
      color: #181c14;
      border-bottom: 4px solid #8c2323; /* Rodapé vermelho no chão da sala */
      flex-shrink: 0;
      overflow: hidden;
      /* Sombra interna nas bordas (efeito vignette) */
      box-shadow: inset 0 18px 28px rgba(0, 0, 0, 0.35),
                  inset 14px 0 20px rgba(0, 0, 0, 0.2),
                  inset -14px 0 20px rgba(0, 0, 0, 0.2);
    }

    /* Overlay da grelha pixelizada por cima de toda a sala e personagens */
    #house-wrapper::after {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      background-image: 
        linear-gradient(to right, rgba(0, 0, 0, 0.13) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(0, 0, 0, 0.13) 1px, transparent 1px);
      background-size: 3px 3px; /* Tamanho de cada "pixel" da grelha */
 }



    #channel-header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 6px 10px;
      z-index: 10;
      gap: 8px;
    }

    .nav-arrow {
      background: transparent;
      border: none;
      color: var(--text-dark);
      padding: 2px 6px;
      cursor: pointer;
      font-family: var(--font-ui);
      font-size: 24px;
      line-height: 1;
      flex-shrink: 0;
    }
    .nav-arrow:hover { color: #b8332a; }

    #channel-marquee-viewport {
      flex: 1;
      overflow: hidden;
      white-space: nowrap;
      position: relative;
    }

    .marquee-track {
      display: inline-flex;
      width: max-content;
      animation: marquee-scroll 18s linear infinite;
    }

    .marquee-track:hover {
      animation-play-state: paused;
    }

    .channel-marquee-item {
      display: inline-flex;
      align-items: baseline;
      gap: 12px;
      padding-right: 48px;
    }

    .ch-name-big {
      font-size: 24px;
      line-height: 1;
    }

    .ch-path-small {
      font-size: 16px;
      color: #2b2b26;
      line-height: 1;
    }

    @keyframes marquee-scroll {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    #house-stage {
      flex: 1;
      position: relative;
      width: 100%;
      cursor: pointer;
      overflow: hidden;
    }

    #house-furniture {
      position: absolute;
      bottom: 0;
      left: 24%;
      width: 280px;
      height: 135px;
      pointer-events: none;
      shape-rendering: crispEdges;
    }

    /* Avatar YOU fiel aos sprites originais (grelha 26x32) */
    #you-avatar {
      position: absolute;
      bottom: 0;
      left: 68%;
      width: 65px;
      height: 80px;
      transform: translateX(-50%);
      shape-rendering: crispEdges;
      pointer-events: none;
      z-index: 5;
    }

    #you-avatar.facing-left {
      transform: translateX(-50%) scaleX(-1);
    }

    /* ==========================================================================
       5. BARRA DE TÓPICO (ANIMADA DA DIREITA PARA A ESQUERDA)
       ========================================================================== */
    #topic-bar {
      background-color: var(--bg-topic);
      color: var(--text-topic);
      padding: 4px 0;
      font-size: 16px;
      line-height: 1.1;
      white-space: nowrap;
      overflow: hidden;
      flex-shrink: 0;
      margin-top: 4px;
      border-top: 2px solid var(--border-sep);
      border-bottom: 2px solid var(--border-sep);
    }

    .topic-marquee-track {
      display: inline-flex;
      width: max-content;
      animation: marquee-scroll 22s linear infinite;
    }

    .topic-marquee-track:hover {
      animation-play-state: paused;
    }

    .topic-marquee-item {
      padding-right: 60px;
    }

    /* ==========================================================================
       6. CORPO PRINCIPAL (COLUNA ESQUERDA + ÁREA CENTRAL)
       ========================================================================== */
   #main-body {
      flex: 1;
      display: flex;
      overflow: hidden;
      position: relative; /* Referência para posicionar o avatar no canto */
    }

    #sidebar {
      width: 120px;
      background-color: transparent;
      display: flex;
      flex-direction: column;
      padding: 4px 6px 4px 4px;
      gap: 6px;
      overflow-y: auto;
      overflow-x: hidden;
      flex-shrink: 0;
      border-right: 4x solid var(--border-sep);
    }

    .sidebar-section {
      background: transparent;
      border: none;
      padding: 0;
    }

    .box-header {
      font-size: 18px;
      line-height: 1.6;
      color: var(--text-main);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      margin-bottom: 3px;
    }

    .box-content {
      font-family: var(--font-ui); /* Muda para Tiny5 (ou escreve o nome de outra fonte) */
      font-size: 12px;             /* Tamanho específico só para o texto do INFO */
      line-height: 1;           /* Espaçamento entre linhas */
    }
      font-size: 15px;
      line-height: 1.15;
      color: #17aca6;
    }

    .box-content.collapsed {
      display: none;
    }

    .section-divider {
      color: var(--border-sep);
      font-size: 14px;
      line-height: 2;
      margin-top: 2px;
      overflow: hidden;
      white-space: nowrap;
    }

    .tree-item {
      cursor: pointer;
      padding: 2px 0;
      line-height: 1.15;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tree-item:hover {
      text-decoration: underline;
    }
    .tree-item.active {
      color: #f2e85c;
    }

    .friend-online {
      color: #cc1242;
    }

      #logo-head-slot {
      position: absolute;
      bottom: 21px; /* Alinha a base da camisola com o fundo da caixa branca */
      left: 60px;   /* Desloca para a direita para invadir o canto da caixa branca */
      z-index: 50;
      pointer-events: none;
    }

    #logo-head-slot svg {
      width: 66px !important;  /* Altura ideal para não subir até ao texto do INFO */
      height: auto !important;
      display: block;
    }

    #center-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      background-color: transparent;
      padding: 4px 0;
      gap: 6px;
      overflow: hidden;
      min-width: 0;
    }

    #chat-messages {
      flex: 1;
      background-color: var(--bg-chat);
      padding: 4px 4px;
      overflow-y: auto;
      color: var(--text-chat);
      font-family: var(--font-chat-body);
      font-size: 16px;
      line-height: 0.96;
      user-select: text;
    }

    .msg-line { margin-bottom: 4px; }
    
    .msg-time {
      font-family: var(--font-ui-light);
      font-weight: 300;
      font-size: 15px;
      color: #8c8c8e;
    }

    .msg-user-rui,
    .msg-user-ana,
    .msg-user-ze,
    .msg-user-sys {
      font-family: var(--font-ui);
      font-size: 16px;
    }

    .msg-user-rui { color: #c77dff; }
    .msg-user-ana { color: #72efdd; }
    .msg-user-ze  { color: #ffba08; }
    .msg-user-sys { color: #a3ab93; }

      #input-box-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
      background-color: #ffffff;
      color: #181c14;
      border: none;
      padding: 6px 12px 6px 66px; /* Espaço exato para o ombro não tapar o "say:" */
      margin-bottom: 6px;
      font-family: var(--font-ui);
      font-size: 16px;
      position: relative;
      z-index: 10;
    }

    #chat-input {
      flex: 1;
      background: transparent;
      border: none;
      color: #181c14;
      font-family: var(--font-chat-body);
      font-size: 19px;
      line-height: 1.05;
      outline: none;
    }

    /* Botões alinhados logo abaixo do "say:" */
    #system-buttons-bar {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      flex-shrink: 0;
      padding-top: 6px;
      padding-left: 24px;
      border-top: 1px solid #1a6f5f;
    }

    .sys-btn {
      background: transparent;
      border: none;
      color: var(--text-main);
      padding: 2px 4px;
      font-family: var(--font-ui);
      font-size: 16px;
      line-height: 1.1;
      cursor: pointer;
    }
    .sys-btn:hover { color: #f2e85c; }

    /* ==========================================================================
       7. JANELAS FLUTUANTES (PMs / MÓDULOS EXTRA)
       ========================================================================== */
    .floating-window {
      position: absolute;
      top: 250px;
      left: 200px;
      width: 300px;
      height: 220px;
      min-width: 220px;
      min-height: 150px;
      max-width: 600px;
      max-height: 500px;
      background-color: var(--bg-app);
      border: 2px solid var(--border-sep);
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      resize: both;
      overflow: hidden;
      box-shadow: 4px 4px 0px rgba(0,0,0,0.6);
      z-index: 100;
    }

    .fw-header {
      background-color: var(--bg-topic);
      color: var(--text-topic);
      padding: 3px 8px;
      font-family: var(--font-ui);
      font-size: 16px;
      line-height: 1.1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      cursor: move;
      border-bottom: 2px solid var(--border-sep);
    }

    .fw-close {
      cursor: pointer;
      padding: 0 4px;
      color: #b8332a;
    }

    .fw-body {
      flex: 1;
      padding: 8px;
      background-color: var(--bg-app);
      color: var(--text-main);
      font-family: var(--font-chat-body);
      font-size: 18px;
      line-height: 0.96;
      overflow-y: auto;
    }

    .fw-input {
      border-top: 1px solid var(--border-sep);
      padding: 4px 8px;
      background: var(--bg-input);
      display: flex;
    }
    .fw-input input {
      width: 100%;
      background: transparent;
      border: none;
      color: var(--text-main);
      font-family: var(--font-chat-body);
      font-size: 18px;
      line-height: 1.05;
      outline: none;
    }
  </style>
</head>
<body>

  <div id="app-container">

    <header id="house-wrapper">
      <div id="channel-header-bar">
        <button class="nav-arrow" id="btn-prev-channel" title="Canal aberto anterior">&lt;</button>
        
        <div id="channel-marquee-viewport">
          <div class="marquee-track" id="channel-marquee-track">
            <div class="channel-marquee-item">
              <span class="ch-name-big">#almada</span>
              <span class="ch-path-small">you:portugal\almada\rui_pita</span>
              <span class="ch-name-big">#alma</span>
            </div>
            <div class="channel-marquee-item">
              <span class="ch-name-big">#almada</span>
              <span class="ch-path-small">you:portugal\almada\rui_pita</span>
              <span class="ch-name-big">#alma</span>
            </div>
          </div>
        </div>

        <button class="nav-arrow" id="btn-next-channel" title="Próximo canal aberto">&gt;</button>
      </div>

      <div id="house-stage" title="Clica para mover o YOU pela sala">
        <svg id="house-furniture" viewBox="0 0 280 135" xmlns="http://w3.org">
          <rect x="10" y="96" width="38" height="6" fill="#6b4423"/>
          <rect x="26" y="102" width="6" height="27" fill="#6b4423"/>
          <rect x="14" y="129" width="30" height="6" fill="#4a2e16"/>
          <rect x="18" y="76" width="14" height="20" fill="#3a66d6"/>
          <rect x="28" y="76" width="6" height="20" fill="#7aa2f7"/>
          
          <rect x="104" y="25" width="62" height="110" fill="#1a6f5f"/>
          <rect x="110" y="31" width="50" height="104" fill="#592e46"/>
          <rect x="110" y="31" width="50" height="5" fill="#3d1e30"/>
          <rect x="118" y="75" width="6" height="14" fill="#c0c5ce"/>
          <rect x="118" y="89" width="6" height="6" fill="#2b2d30"/>
          
          <rect x="188" y="38" width="40" height="46" fill="#1a6f5f"/>
          <rect x="188" y="38" width="40" height="40" fill="#5c6b73"/>
          <rect x="194" y="44" width="12" height="28" fill="#ffffff"/>
          <rect x="210" y="44" width="12" height="28" fill="#ffffff"/>
          <rect x="200" y="50" width="6" height="6" fill="#181c14"/>
          <rect x="203" y="56" width="3" height="8" fill="#181c14"/>
        </svg>

        <svg id="you-avatar" viewBox="0 0 26 32" xmlns="http://w3.org">

          <svg id="pose-idle" viewBox="-4 0 26 32" width="26" height="32">
            <defs>
              <style>
                #pose-idle .st0 { fill: #763737; }
                #pose-idle .st1 { fill: #dcc007; }
                #pose-idle .st2 { fill: #b06a1c; }
                #pose-idle .st3 { fill: #a64600; }
                #pose-idle .st4 { fill: #cc9e6b; }
                #pose-idle .st5 { fill: #6f7745; }
                #pose-idle .st6 { fill: #1a1b16; }
                #pose-idle .st7 { fill: #fdc9b5; }
                #pose-idle .st8 { fill: #ff9b80; }
                #pose-idle .st9 { fill: #1a6f5f; }
                #pose-idle .st10 { fill: #cf4d11; }
                #pose-idle .st11 { fill: #e8ebe2; }
                #pose-idle .st12 { fill: #2b473a; }
                #pose-idle .st13 { fill: #de855c; }
                #pose-idle .st14 { fill: #fefefe; }


    /* ==========================================================================
       7. ASSISTENTE DE CRIAÇÃO DE AVATAR NO CHAT (ONBOARDING)
       ========================================================================== */
    .creator-card {
      background-color: #22271d;
      border: 2px solid var(--border-sep);
      padding: 10px 12px;
      margin: 8px 0;
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    .creator-preview-box {
      background-color: #eeffa9;
      border: 2px solid #181c14;
      width: 78px;
      height: 96px;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      padding-bottom: 4px;
      flex-shrink: 0;
    }

    .creator-preview-box svg {
      width: 58px;
      height: 72px;
      display: block;
    }

    .creator-controls {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 200px;
    }

    .creator-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-ui);
      font-size: 14px;
    }

    .creator-label {
      width: 75px;
      color: #f2e85c;
    }

    .swatch-group {
      display: flex;
      gap: 5px;
    }

    .color-swatch {
      width: 18px;
      height: 18px;
      border: 2px solid #0d0f0a;
      cursor: pointer;
    }

    .color-swatch:hover {
      transform: scale(1.15);
    }

    .color-swatch.selected {
      border: 2px solid #ffffff;
      box-shadow: 0 0 0 1px #181c14;
    }

    .creator-confirm-btn {
      margin-top: 6px;
      align-self: flex-start;
      background-color: #eeffa9;
      color: #181c14;
      border: 2px solid #181c14;
      font-family: var(--font-ui);
      font-size: 15px;
      padding: 4px 12px;
      cursor: pointer;
    }

    .creator-confirm-btn:hover {
      background-color: #f2e85c;
    }


              </style>
            </defs>
            <rect class="st7" x="4" y="4" width="12" height="12"/>
            <rect class="st6" x="6" y="8" width="2" height="2"/>
            <rect class="st6" x="14" y="8" width="2" height="2"/>
            <rect class="st13" x="10" y="10" width="2" height="2"/>
            <rect class="st8" x="4" y="10" width="2" height="2"/>
            <rect class="st2" x="16" y="4" width="2" height="12"/>
            <rect class="st2" x="4" y="2" width="12" height="2"/>
            <rect class="st4" x="4" width="12" height="2"/>
            <rect class="st3" x="2" y="2" width="2" height="14"/>
            <rect class="st0" y="6" width="2" height="10"/>
            <rect class="st7" y="10" width="2" height="2"/>
            <rect class="st7" x="16" y="10" width="2" height="2"/>
            <rect class="st8" x="6" y="10" width="2" height="2"/>
            <rect class="st8" x="14" y="10" width="2" height="2"/>
            <rect class="st4" x="2" width="2" height="2"/>
            <rect class="st0" y="2" width="2" height="4"/>
            <rect class="st9" x="2" y="16" width="14" height="8"/>
            <rect class="st7" x="4" y="16" width="10" height="2"/>
            <rect class="st9" x="4" y="16" width="2" height="4"/>
            <rect class="st7" x="8" y="18" width="4" height="2"/>
            <rect class="st12" x="2" y="16" width="4" height="2"/>
            <rect class="st12" x="6" y="18" width="2" height="2"/>
            <rect class="st11" x="8" y="18" width="4" height="2"/>
            <rect class="st6" x="2" y="24" width="14" height="2"/>
            <rect class="st13" x="6" y="16" width="8" height="2"/>
            <rect class="st11" x="10" y="20" width="2" height="2"/>
            <rect class="st9" x="16" y="18" width="2" height="4"/>
            <rect class="st9" y="18" width="2" height="4"/>
            <rect class="st7" x="16" y="22" width="2" height="2"/>
            <rect class="st7" y="22" width="2" height="2"/>
            <rect class="st1" x="10" y="24" width="2" height="2"/>
            <rect class="st5" x="2" y="26" width="14" height="2"/>
            <rect class="st5" x="2" y="28" width="4" height="2"/>
            <rect class="st5" x="12" y="28" width="4" height="2"/>
            <rect class="st6" x="2" y="30" width="6" height="2"/>
            <rect class="st6" x="12" y="30" width="6" height="2"/>
            <rect class="st14" x="8" y="12" width="4" height="2"/>
            <rect class="st10" x="8" y="14" width="4" height="2"/>
          </svg>

                   <svg id="pose-walk1" viewBox="-4 0 26 32" width="26" height="32" style="display:none;">
            <defs>
              <style>
                #pose-walk1 .st0 { fill: #763737; }
                #pose-walk1 .st1 { fill: #dcc007; }
                #pose-walk1 .st2 { fill: #b06a1c; }
                #pose-walk1 .st3 { fill: #a64600; }
                #pose-walk1 .st4 { fill: #cc9e6b; }
                #pose-walk1 .st5 { fill: #6f7745; }
                #pose-walk1 .st6 { fill: #1a1b16; }
                #pose-walk1 .st7 { fill: #fdc9b5; }
                #pose-walk1 .st8 { fill: #ff9b80; }
                #pose-walk1 .st9 { fill: #1a6f5f; }
                #pose-walk1 .st10 { fill: #cf4d11; }
                #pose-walk1 .st11 { fill: #e8ebe2; }
                #pose-walk1 .st12 { fill: #2b473a; }
                #pose-walk1 .st13 { fill: #de855c; }
                #pose-walk1 .st14 { fill: #fefefe; }
              </style>
            </defs>
            <rect class="st7" x="4" y="4" width="12" height="12"/>
            <rect class="st6" x="6" y="8" width="2" height="2"/>
            <rect class="st6" x="14" y="8" width="2" height="2"/>
            <rect class="st13" x="10" y="10" width="2" height="2"/>
            <rect class="st8" x="4" y="10" width="2" height="2"/>
            <rect class="st2" x="16" y="4" width="2" height="12"/>
            <rect class="st2" x="4" y="2" width="12" height="2"/>
            <rect class="st4" x="4" width="12" height="2"/>
            <rect class="st3" x="2" y="2" width="2" height="14"/>
            <rect class="st0" y="6" width="2" height="10"/>
            <rect class="st7" y="10" width="2" height="2"/>
            <rect class="st7" x="16" y="10" width="2" height="2"/>
            <rect class="st8" x="6" y="10" width="2" height="2"/>
            <rect class="st8" x="14" y="10" width="2" height="2"/>
            <rect class="st4" x="2" width="2" height="2"/>
            <rect class="st0" y="2" width="2" height="4"/>
            <rect class="st9" x="2" y="16" width="14" height="8"/>
            <rect class="st7" x="4" y="16" width="10" height="2"/>
            <rect class="st9" x="4" y="16" width="2" height="4"/>
            <rect class="st7" x="8" y="18" width="4" height="2"/>
            <rect class="st12" x="2" y="16" width="4" height="2"/>
            <rect class="st12" x="6" y="18" width="2" height="2"/>
            <rect class="st11" x="8" y="18" width="4" height="2"/>
            <rect class="st6" x="2" y="24" width="14" height="2"/>
            <rect class="st13" x="6" y="16" width="8" height="2"/>
            <rect class="st11" x="10" y="20" width="2" height="2"/>
            <rect class="st9" x="16" y="18" width="2" height="4"/>
            <rect class="st9" y="18" width="2" height="4"/>
            <rect class="st7" x="16" y="22" width="2" height="2"/>
            <rect class="st7" y="22" width="2" height="2"/>
            <rect class="st1" x="10" y="24" width="2" height="2"/>
            <rect class="st5" x="2" y="26" width="14" height="2"/>
            <rect class="st5" x="2" y="28" width="4" height="2"/>
            <rect class="st5" x="12" y="28" width="4" height="2"/>
            <rect class="st6" x="2" y="30" width="6" height="2"/>
            <rect class="st6" x="12" y="30" width="6" height="2"/>
            <rect class="st14" x="8" y="12" width="4" height="2"/>
            <rect class="st10" x="8" y="14" width="4" height="2"/>
          </svg>

          <svg id="pose-walk2" viewBox="18 0.1 26 32" width="26" height="32" style="display:none;">
            <defs>
              <style>
                #pose-walk2 .st0 { fill: #763737; }
                #pose-walk2 .st1 { fill: #dcc007; }
                #pose-walk2 .st2 { fill: #b06a1c; }
                #pose-walk2 .st3 { fill: #a64600; }
                #pose-walk2 .st4 { fill: #cc9e6b; }
                #pose-walk2 .st5 { fill: #6f7745; }
                #pose-walk2 .st6 { fill: #1a1b16; }
                #pose-walk2 .st7 { fill: #fdc9b5; }
                #pose-walk2 .st8 { fill: #ff9b80; }
                #pose-walk2 .st9 { fill: #1a6f5f; }
                #pose-walk2 .st10 { fill: #cf4d11; }
                #pose-walk2 .st11 { fill: #e8ebe2; }
                #pose-walk2 .st12 { fill: #2b473a; }
                #pose-walk2 .st13 { fill: #de855c; }
                #pose-walk2 .st14 { fill: #fefefe; }
              </style>
            </defs>
            <g>
              <rect class="st7" x="26" y="4.1" width="12" height="12"/>
              <rect class="st6" x="28" y="8.1" width="2" height="2"/>
              <rect class="st6" x="36" y="8.1" width="2" height="2"/>
              <rect class="st13" x="32" y="10.1" width="2" height="2"/>
              <rect class="st8" x="26" y="10.1" width="2" height="2"/>
              <rect class="st2" x="38" y="4.1" width="2" height="12"/>
              <rect class="st2" x="26" y="2.1" width="12" height="2"/>
              <rect class="st4" x="26" y=".1" width="12" height="2"/>
              <rect class="st3" x="24" y="2.1" width="2" height="14"/>
              <rect class="st0" x="22" y="6.1" width="2" height="10"/>
              <rect class="st7" x="22" y="10.1" width="2" height="2"/>
              <rect class="st7" x="38" y="10.1" width="2" height="2"/>
              <rect class="st8" x="28" y="10.1" width="2" height="2"/>
              <rect class="st8" x="36" y="10.1" width="2" height="2"/>
              <rect class="st4" x="24" y=".1" width="2" height="2"/>
              <rect class="st0" x="22" y="2.1" width="2" height="4"/>
              <rect class="st9" x="24" y="16.1" width="14" height="8"/>
              <rect class="st7" x="26" y="16.1" width="10" height="2"/>
              <rect class="st9" x="26" y="16.1" width="2" height="4"/>
              <rect class="st7" x="30" y="18.1" width="4" height="2"/>
              <rect class="st12" x="24" y="16.1" width="4" height="2"/>
              <rect class="st12" x="28" y="18.1" width="2" height="2"/>
              <rect class="st11" x="30" y="18.1" width="4" height="2"/>
              <rect class="st6" x="24" y="24.1" width="14" height="2"/>
              <rect class="st13" x="28" y="16.1" width="8" height="2"/>
              <rect class="st11" x="32" y="20.1" width="2" height="2"/>
              <rect class="st9" x="38" y="16.1" width="2" height="4"/>
              <rect class="st9" x="22" y="16.1" width="2" height="4"/>
              <rect class="st7" x="38" y="20.1" width="2" height="2"/>
              <rect class="st7" x="22" y="20.1" width="2" height="2"/>
              <rect class="st1" x="32" y="24.1" width="2" height="2"/>
              <rect class="st5" x="24" y="26.1" width="14" height="2"/>
              <rect class="st5" x="28" y="28.1" width="4" height="2"/>
              <rect class="st5" x="30" y="28.1" width="4" height="2"/>
              <rect class="st6" x="28" y="30.1" width="6" height="2"/>
              <rect class="st6" x="30" y="30.1" width="6" height="2"/>
              <rect class="st14" x="30" y="12.1" width="4" height="2"/>
              <rect class="st10" x="30" y="14.1" width="4" height="2"/>
            </g>
            <rect class="st10" x="30" y="14.1" width="4" height="2"/>
          </svg>

        </svg>
      </div>
    </header>

    <div id="topic-bar">
      <div class="topic-marquee-track" id="topic-marquee-track">
        <span class="topic-marquee-item">topic: say hello! The chatting is in the big window - purple f speech,</span>
        <span class="topic-marquee-item">topic: say hello! The chatting is in the big window - purple f speech,</span>
      </div>
    </div>

    <div id="main-body">
      <aside id="sidebar">
        <div class="sidebar-section">
          <div class="box-header" onclick="toggleBox('friends-content')">
            <span>※⭣USERS※※</span>
          </div>
          <div class="box-content" id="friends-content">
            <div style="margin-bottom: 3px;">⚡ 16 online</div>
            <div class="tree-item friend-online" onclick="openPM('pedro')">| \ pedro</div>
            <div class="tree-item friend-online" onclick="openPM('joao')">| | joao</div>
            <div class="tree-item friend-online" onclick="openPM('rui_pita')">| | rui_pita</div>
          </div>
          <div class="section-divider">※※※※※※※※※※</div>
        </div>

        <div class="sidebar-section">
          <div class="box-header" onclick="toggleBox('map-content')">
            <span>※⭣MAP※※※</span>
          </div>
          <div class="box-content" id="map-content">
            <div class="tree-item">⇒ ptserver</div>
            <div class="tree-item">⇒ portugal</div>
            <div class="tree-item active" data-room="#almada" onclick="enterChannel('#almada')">⇓⇒⭤ almada</div>
            <div class="tree-item" data-room="(home)rui_pita" onclick="enterChannel('(home)rui_pita')">⇓⇒ (home)rui_pita</div>
            <div class="tree-item" data-room="#cheers" onclick="enterChannel('#cheers')">⇓⇒ cheers</div>
          </div>
          <div class="section-divider">※※※※※※※※※※</div>
        </div>

        <div class="sidebar-section">
          <div class="box-header" onclick="toggleBox('info-content')">
            <span>※⭣INFO※※※</span>
          </div>
          <div class="box-content" id="info-content">
            <p>


General Commands
/away [message]
Leaves a message indicating that you are currently not paying attention to IRC. When someone sends you a message, they will automatically see your away message. Using /AWAY with no message marks you as no longer being away and removes your previous message.
/join #channel
Joins the specified channel.


            </p>
          </div>
          <div class="section-divider">※※※※※※※※※※</div>
        </div>
      </aside>

      <main id="center-area">
        <div id="chat-messages"></div>

        <div id="input-box-wrapper">
          <span style="color: #ff6b6b;">say:</span>
          <input type="text" id="chat-input" placeholder="Escreve uma mensagem..." autocomplete="off">
        </div>

        <div id="system-buttons-bar">
          <button class="sys-btn" onclick="addSystemMsg('Comandos disponíveis: /go [sala], /pm [user]')">commands</button>
          <button class="sys-btn" onclick="toggleBox('friends-content')">friends</button>
          <button class="sys-btn" onclick="addSystemMsg('Ajuda: Clica nas salas do MAP para abrir canais. Usa < e > para navegar entre canais abertos.')">help</button>
        <button class="sys-btn" onclick="resetUserProfile()">options</button>

        </div>
      </main>
<!-- LOGÓTIPO YOU TALK SOBREPOSTO NO CANTO INFERIOR ESQUERDO -->
      <div id="logo-head-slot">
<div id="logo-head-slot">
  <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="46 155 69 140">
    <defs>
      <style>
        #logo-head-slot .st0 { fill: #763737; }
        #logo-head-slot .st1 { fill: #b06a1c; }
        #logo-head-slot .st2 { fill: #a64600; }
        #logo-head-slot .st3 { fill: #09ffb3; }
        #logo-head-slot .st4 { fill: #fff; }
        #logo-head-slot .st5 { fill: #1a1b16; }
        #logo-head-slot .st6 { fill: #005f4d; }
        #logo-head-slot .st7 { fill: #fdc9b5; }
        #logo-head-slot .st8 { fill: #ff9b80; }
        #logo-head-slot .st9 { fill: #1a6f5f; }
        #logo-head-slot .st10 { fill: #cf4d11; }
        #logo-head-slot .st11 { fill: #ff04ff; }
        #logo-head-slot .st12 { fill: #de855c; }
        #logo-head-slot .st13 { fill: #fefefe; }
        #logo-head-slot .st14 { fill: #f7ff69; }
        #logo-head-slot .st15 { fill: #151c18; }
      </style>
    </defs>
    <g>
      <g>
        <rect class="st7" x="62.4" y="223.1" width="42.1" height="44"/>
        <g id="avatar-eyes-open">
          <rect class="st5" x="69.5" y="237.8" width="7" height="7.3"/>
          <rect class="st5" x="90.5" y="237.8" width="7" height="7.3"/>
        </g>
        <rect class="st12" x="83.5" y="245.1" width="7" height="7.3"/>
        <rect class="st8" x="62.4" y="245.1" width="7" height="7.3"/>
        <rect class="st8" x="97.5" y="245.1" width="7" height="7.3"/>
        <rect class="st1" x="104.5" y="223.1" width="7" height="44"/>
        <rect class="st1" x="62.4" y="215.8" width="42.1" height="7.3"/>
        <rect class="st0" x="48.4" y="230.5" width="7" height="36.7"/>
        <rect class="st7" x="48.4" y="245.1" width="7" height="7.3"/>
        <rect class="st7" x="104.5" y="245.1" width="7" height="7.3"/>
        <rect class="st8" x="69.5" y="245.1" width="7" height="7.3"/>
        <rect class="st13" x="76.5" y="252.5" width="14" height="7.3"/>
        <rect class="st10" x="76.5" y="259.8" width="14" height="7.3"/>
        <rect class="st2" x="55.4" y="230.5" width="7" height="36.7"/>
        <rect class="st1" x="55.4" y="223.1" width="7" height="7.3"/>
        <rect class="st1" x="69.5" y="208.5" width="28.1" height="7.3"/>
        <rect class="st6" x="69.5" y="274.5" width="8.8" height="7.3"/>
        <rect class="st6" x="90.2" y="274.5" width="7.4" height="7.3"/>
        <rect class="st9" x="97.5" y="274.5" width="7" height="7.3"/>
        <rect class="st9" x="62.4" y="274.5" width="7" height="7.3"/>
      </g>
      <rect class="st9" x="48.4" y="288" width="65.6" height="6.2"/>
      <rect class="st9" x="54.4" y="281.8" width="53.7" height="6.2"/>
      <rect class="st7" x="78.2" y="281.8" width="11.9" height="6.2"/>
      <polyline class="st8" points="90.2 269.3 90.2 281.8 78.2 281.8 78.2 269.3 90.2 269.3"/>
      <rect class="st7" x="69.5" y="267.1" width="28.1" height="7.3"/>
    </g>
    <g>
      <g>
        <path class="st11" d="M58.4,156v17.9h-5.1v-5h0s0,0,0,0v-5.9h0s0,0,0,0v-6.9h-6.9v18.8h6v5h-6v6.9h6.9v-5.9h6v-5.9h5.9v-5.9h0v-5.9h0v-6.9h-6.9Z"/>
        <g>
          <path class="st14" d="M82.2,156h-6.9v5.9h-5.9v12.9h5.9v5.9h6.9v-5.9h5.9v-5.9h0v-6.9h-5.9v-5.9ZM81.3,167.9v5.9h-5v-5h0v-5.9h5v5Z"/>
          <path class="st3" d="M104.2,156v17.9h-5.1v-5h0v-5.9h0v-6.9h-6.9v18.8h6v5.9h12.8v-11.9h0v-5.9h0v-6.9h-6.9Z"/>
        </g>
      </g>
      <polygon class="st4" points="112.3 205.2 112.3 193.3 108.4 193.3 108.4 189.3 52.9 189.3 52.9 193.3 48.9 193.3 48.9 205.2 52.8 205.2 52.8 209.2 52.9 209.2 56.9 209.2 56.9 213.1 60.9 213.1 60.9 217.1 72.8 217.1 72.8 213.1 68.8 213.1 68.8 209.2 76.7 209.2 108.4 209.2 108.4 205.2 112.3 205.2"/>
    </g>
    <g>
      <path class="st15" d="M58.9,195h-1.8v-1.8h1.8v1.8ZM61.4,195h-1.8v-1.8h1.8v1.8ZM61.4,197.5h-1.8v-1.8h1.8v1.8ZM61.4,200h-1.8v-1.8h1.8v1.8ZM61.4,202.5h-1.8v-1.8h1.8v1.8ZM61.4,205h-1.8v-1.8h1.8v1.8ZM63.8,195h-1.8v-1.8h1.8v1.8Z"/>
      <path class="st15" d="M68.4,197.5h-1.8v-1.8h1.8v1.8ZM68.4,200h-1.8v-1.8h1.8v1.8ZM68.4,202.5h-1.8v-1.8h1.8v1.8ZM68.4,205h-1.8v-1.8h1.8v1.8ZM70.9,195h-1.8v-1.8h1.8v1.8ZM70.9,200h-1.8v-1.8h1.8v1.8ZM73.4,195h-1.8v-1.8h1.8v1.8ZM73.4,200h-1.8v-1.8h1.8v1.8ZM75.9,197.5h-1.8v-1.8h1.8v1.8ZM75.9,200h-1.8v-1.8h1.8v1.8ZM75.9,202.5h-1.8v-1.8h1.8v1.8ZM75.9,205h-1.8v-1.8h1.8v1.8Z"/>
      <path class="st15" d="M80.4,195h-1.8v-1.8h1.8v1.8ZM80.4,197.5h-1.8v-1.8h1.8v1.8ZM80.4,200h-1.8v-1.8h1.8v1.8ZM80.4,202.5h-1.8v-1.8h1.8v1.8ZM80.4,205h-1.8v-1.8h1.8v1.8ZM82.9,205h-1.8v-1.8h1.8v1.8ZM85.4,205h-1.8v-1.8h1.8v1.8ZM87.9,205h-1.8v-1.8h1.8v1.8Z"/>
      <path class="st15" d="M92.4,195h-1.8v-1.8h1.8v1.8ZM92.4,197.5h-1.8v-1.8h1.8v1.8ZM92.4,200h-1.8v-1.8h1.8v1.8ZM92.4,202.5h-1.8v-1.8h1.8v1.8ZM92.4,205h-1.8v-1.8h1.8v1.8ZM94.9,200h-1.8v-1.8h1.8v1.8ZM97.4,197.5h-1.8v-1.8h1.8v1.8ZM97.4,202.5h-1.8v-1.8h1.8v1.8ZM99.9,195h-1.8v-1.8h1.8v1.8ZM99.9,205h-1.8v-1.8h1.8v1.8Z"/>
    </g>
  </svg>
</div>

    <script>
    /* ==========================================================================
       0. REFERÊNCIAS DO DOM & ESTADO INICIAL
       ========================================================================== */
    const chatInput = document.getElementById('chat-input');
    const youAvatar = document.getElementById('you-avatar');
    const houseStage = document.getElementById('house-stage');
    const houseWrapper = document.getElementById('house-wrapper');

    const poses = {
      idle: document.getElementById('pose-idle'),
      walk1: document.getElementById('pose-walk1'),
      walk2: document.getElementById('pose-walk2')
    };

    /* ==========================================================================
       1. DEFINIÇÃO DAS SALAS DO MUNDO & GESTÃO DE CANAIS ABERTOS
       ========================================================================== */
    const worldRooms = {
      '#almada': {
        name: '#almada',
        path: 'you:portugal\\almada\\rui_pita',
        topic: 'say hello! The chatting is in the big window - purple f speech,',
        houseBg: '#eeffa9',
        initialMessages: [
          { time: '14:32', user: 'rui', css: 'msg-user-rui', text: 'Ana: Boa! O que sugeres mudar no gráfico?' },
          { time: '14:32', user: 'ana', css: 'msg-user-ana', text: 'Tens toda a razão. Vou fazer essa alteração agora mesmo.' },
          { time: '14:32', user: 'ze',  css: 'msg-user-ze',  text: 'Bem-vindo ao canal #almada! Clica na casa acima para interagir com o YOU.' }
        ]
      },
      '(home)rui_pita': {
        name: '(home)rui_pita',
        path: 'you:portugal\\almada\\rui_pita',
        topic: 'Casa privada de Rui Pita — bem-vindo!',
        houseBg: '#d9f2ff',
        initialMessages: [
          { time: '14:35', user: 'sistema', css: 'msg-user-sys', text: 'Entraste na casa privada (home)rui_pita.' }
        ]
      },
      '#cheers': {
        name: '#cheers',
        path: 'you:portugal\\cheers',
        topic: 'Bar virtual Cheers — conversa livre e música',
        houseBg: '#ffe5c4',
        initialMessages: [
          { time: '14:40', user: 'sistema', css: 'msg-user-sys', text: 'Entraste no espaço público #cheers.' }
        ]
      }
    };

    let openChannels = ['#almada'];
    let activeChannelIndex = 0;

    const channelHistory = {
      '#almada': [...worldRooms['#almada'].initialMessages]
    };

    let youArrivalTimer = null;
    let youPresentRoom = '#almada';

    /* ==========================================================================
       2. COMPORTAMENTO AUTÓNOMO DO YOU NA CASA
       ========================================================================== */
    let youState = {
      x: 68,
      targetX: 68,
      action: 'idle',
      frame: 0,
      visible: true
    };

    function showPose(poseName) {
      Object.keys(poses).forEach(k => {
        if (poses[k]) {
          poses[k].style.display = (k === poseName) ? 'inline' : 'none';
        }
      });
    }

    function setYouVisibility(isVisible) {
      youState.visible = isVisible;
      if (youAvatar) {
        youAvatar.style.display = isVisible ? 'block' : 'none';
      }
      if (!isVisible) {
        youState.action = 'idle';
        showPose('idle');
      }
    }

    function scheduleYouArrival(roomKey) {
      if (youArrivalTimer) {
        clearTimeout(youArrivalTimer);
        youArrivalTimer = null;
      }

      if (youPresentRoom === roomKey && youState.visible) {
        return;
      }

      setYouVisibility(false);

      youArrivalTimer = setTimeout(() => {
        const currentActiveRoom = openChannels[activeChannelIndex];
        if (currentActiveRoom === roomKey && onboardingState === 'done') {
          youPresentRoom = roomKey;
          youState.x = 48 + Math.random() * 25;
          youState.targetX = youState.x;
          if (youAvatar) youAvatar.style.left = `${youState.x}%`;
          setYouVisibility(true);
        }
      }, 6500);
    }

    setInterval(() => {
      if (!youState.visible || !youAvatar) return;
      youState.frame++;

      if (youState.action === 'walk') {
        const walkSequence = ['walk1', 'walk2'];
        showPose(walkSequence[youState.frame % walkSequence.length]);

        const diff = youState.targetX - youState.x;
        if (Math.abs(diff) < 1.2) {
          youState.x = youState.targetX;
          youState.action = 'idle';
          showPose('idle');
        } else {
          const step = diff > 0 ? 1.4 : -1.4;
          youState.x += step;
          youAvatar.style.left = `${youState.x}%`;
          if (step < 0) {
            youAvatar.classList.add('facing-left');
          } else {
            youAvatar.classList.remove('facing-left');
          }
        }
      } else {
        showPose('idle');
      }
    }, 240);

    function scheduleAutonomousBehavior() {
      const delay = 3500 + Math.random() * 4500;
      setTimeout(() => {
        if (youState.visible && youState.action === 'idle') {
          if (Math.random() < 0.65) {
            youState.targetX = 12 + Math.random() * 78;
            youState.action = 'walk';
          }
        }
        scheduleAutonomousBehavior();
      }, delay);
    }
    scheduleAutonomousBehavior();

    if (houseStage) {
      houseStage.addEventListener('click', function(e) {
        if (!youState.visible) return;
        const rect = this.getBoundingClientRect();
        const clickPercent = ((e.clientX - rect.left) / rect.width) * 100;
        youState.targetX = Math.max(8, Math.min(92, clickPercent));
        youState.action = 'walk';
      });
    }

    /* ==========================================================================
       3. PISCAR OS OLHOS NO LOGÓTIPO
       ========================================================================== */
    function scheduleLogoBlink() {
      const eyesOpen = document.getElementById('avatar-eyes-open');
      if (!eyesOpen) return;

      const nextBlink = 4500 + Math.random() * 5000;
      setTimeout(() => {
        eyesOpen.style.opacity = '0';
        setTimeout(() => {
          eyesOpen.style.opacity = '1';
          scheduleLogoBlink();
        }, 130);
      }, nextBlink);
    }
    scheduleLogoBlink();

    /* ==========================================================================
       4. NAVEGAÇÃO ENTRE CANAIS & CHAT
       ========================================================================== */
    function escapeHTML(str) {
      return String(str).replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
      }[tag]));
    }

    function enterChannel(roomKey) {
      if (onboardingState !== 'done') return;
      const roomData = worldRooms[roomKey];
      if (!roomData) return;

      let idx = openChannels.indexOf(roomKey);
      if (idx === -1) {
        openChannels.push(roomKey);
        idx = openChannels.length - 1;
        channelHistory[roomKey] = [...roomData.initialMessages];
      }

      switchToChannelIndex(idx);
    }

    function switchToChannelIndex(index) {
      if (openChannels.length === 0) return;
      activeChannelIndex = (index + openChannels.length) % openChannels.length;

      const roomKey = openChannels[activeChannelIndex];
      const roomData = worldRooms[roomKey];

      const chTrack = document.getElementById('channel-marquee-track');
      if (chTrack) {
        const shortTag = roomData.name.replace('(home)', '#').slice(0, 5);
        const countIndicator = openChannels.length > 1 ? `[${activeChannelIndex + 1}/${openChannels.length}]` : '';
        const itemHTML = `
          <div class="channel-marquee-item">
            <span class="ch-name-big">${escapeHTML(roomData.name)}</span>
            <span class="ch-path-small">${escapeHTML(roomData.path)} ${countIndicator}</span>
            <span class="ch-name-big">${escapeHTML(shortTag)}</span>
          </div>
        `;
        chTrack.innerHTML = itemHTML + itemHTML;
      }

      const topicTrack = document.getElementById('topic-marquee-track');
      if (topicTrack) {
        const topicHTML = `<span class="topic-marquee-item">topic: ${escapeHTML(roomData.topic)}</span>`;
        topicTrack.innerHTML = topicHTML + topicHTML;
      }

      if (houseWrapper) {
        houseWrapper.style.backgroundColor = roomData.houseBg;
      }

      document.querySelectorAll('#map-content .tree-item').forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-room') === roomKey);
      });

      renderChatMessages(roomKey);
      scheduleYouArrival(roomKey);
    }

    const btnPrev = document.getElementById('btn-prev-channel');
    const btnNext = document.getElementById('btn-next-channel');
    if (btnPrev) btnPrev.addEventListener('click', () => switchToChannelIndex(activeChannelIndex - 1));
    if (btnNext) btnNext.addEventListener('click', () => switchToChannelIndex(activeChannelIndex + 1));

    function renderChatMessages(roomKey) {
      const chat = document.getElementById('chat-messages');
      if (!chat) return;
      chat.innerHTML = '';
      const msgs = channelHistory[roomKey] || [];
      msgs.forEach(m => {
        const div = document.createElement('div');
        div.className = 'msg-line';
        div.innerHTML = `<span class="msg-time">[${m.time}]</span> <span class="${m.css}">[${escapeHTML(m.user)}] say:</span> ${escapeHTML(m.text)}`;
        chat.appendChild(div);
      });
      chat.scrollTop = chat.scrollHeight;
    }

    function toggleBox(id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('collapsed');
    }

    function addChatMessage(user, text, roomKey = openChannels[activeChannelIndex]) {
      const now = new Date().toTimeString().slice(0, 5);
      const userClass = user === 'sistema' ? 'msg-user-sys' : 'msg-user-rui';

      if (!channelHistory[roomKey]) {
        channelHistory[roomKey] = [];
      }
      channelHistory[roomKey].push({ time: now, user, css: userClass, text });

      if (openChannels[activeChannelIndex] === roomKey && onboardingState === 'done') {
        renderChatMessages(roomKey);
      }
    }

    function addSystemMsg(text) {
      addChatMessage('sistema', text);
    }

    /* ==========================================================================
       5. PERFIL DO UTILIZADOR & CRIAÇÃO DO YOU NO CHAT
       ========================================================================== */
    const palettes = {
      hair: [
        { name: 'Castanho', main: '#b06a1c', mid: '#a64600', dark: '#763737', light: '#cc9e6b' },
        { name: 'Preto',    main: '#242424', mid: '#171717', dark: '#0d0d0d', light: '#454545' },
        { name: 'Loiro',    main: '#e6c229', mid: '#c99e14', dark: '#9e7608', light: '#fae06b' },
        { name: 'Ruivo',    main: '#c94318', mid: '#9e2b08', dark: '#6e1902', light: '#e86f48' },
        { name: 'Rosa',     main: '#e84393', mid: '#b8256c', dark: '#821148', light: '#ff7eb9' }
      ],
      skin: [
        { name: 'Claro',    base: '#fdc9b5', blush: '#ff9b80', shadow: '#de855c' },
        { name: 'Pêssego',  base: '#f5b08c', blush: '#e8836b', shadow: '#c96f4d' },
        { name: 'Moreno',   base: '#c9825b', blush: '#a85d40', shadow: '#8c4c2e' },
        { name: 'Escuro',   base: '#7a4930', blush: '#5e3220', shadow: '#4d2917' }
      ],
      shirt: [
        { name: 'Petróleo', main: '#1a6f5f', dark: '#2b473a' },
        { name: 'Vermelho', main: '#b82e2e', dark: '#7a1919' },
        { name: 'Azul',     main: '#295fa6', dark: '#183a69' },
        { name: 'Amarelo',  main: '#d4a71c', dark: '#94710b' },
        { name: 'Roxo',     main: '#6c3899', dark: '#451f66' }
      ],
      pants: [
        { name: 'Tropa',    main: '#6f7745' },
        { name: 'Ganga',    main: '#3b5984' },
        { name: 'Preto',    main: '#2b2b2b' },
        { name: 'Bege',     main: '#b59e7a' }
      ]
    };

    let userProfile = null;
    try {
      userProfile = JSON.parse(localStorage.getItem('you_user_profile'));
    } catch (e) {
      userProfile = null;
    }

    if (!userProfile) {
      userProfile = {
        name: '',
        hairIdx: 0,
        skinIdx: 0,
        shirtIdx: 0,
        pantsIdx: 0,
        completed: false
      };
    }

    let onboardingState = userProfile.completed ? 'done' : 'ask_name';

    function applyColorsToSvg(svgContainer) {
      if (!svgContainer) return;
      const h = palettes.hair[userProfile.hairIdx];
      const s = palettes.skin[userProfile.skinIdx];
      const t = palettes.shirt[userProfile.shirtIdx];
      const p = palettes.pants[userProfile.pantsIdx];

      svgContainer.querySelectorAll('.st2, #logo-head-slot .st1').forEach(el => el.style.fill = h.main);
      svgContainer.querySelectorAll('.st3, #logo-head-slot .st2').forEach(el => el.style.fill = h.mid);
      svgContainer.querySelectorAll('.st0, #logo-head-slot .st0').forEach(el => el.style.fill = h.dark);
      svgContainer.querySelectorAll('.st4').forEach(el => el.style.fill = h.light);

      svgContainer.querySelectorAll('.st7').forEach(el => el.style.fill = s.base);
      svgContainer.querySelectorAll('.st8').forEach(el => el.style.fill = s.blush);
      svgContainer.querySelectorAll('.st13, #logo-head-slot .st12').forEach(el => el.style.fill = s.shadow);

      svgContainer.querySelectorAll('.st9').forEach(el => el.style.fill = t.main);
      svgContainer.querySelectorAll('.st12, #logo-head-slot .st6').forEach(el => el.style.fill = t.dark);

      svgContainer.querySelectorAll('.st5').forEach(el => el.style.fill = p.main);
    }

    function applyUserAvatarColors() {
      applyColorsToSvg(document.getElementById('you-avatar'));
      applyColorsToSvg(document.getElementById('chat-avatar-preview'));
    }

    function appendRawSystemLine(text) {
      const chat = document.getElementById('chat-messages');
      if (!chat) return;
      const now = new Date().toTimeString().slice(0, 5);
      const div = document.createElement('div');
      div.className = 'msg-line';
      div.innerHTML = `<span class="msg-time">[${now}]</span> <span class="msg-user-sys">[sistema] say:</span> ${escapeHTML(text)}`;
      chat.appendChild(div);
      chat.scrollTop = chat.scrollHeight;
    }
    function resetUserProfile() {
      try {
        localStorage.removeItem('you_user_profile');
      } catch (e) {}

      userProfile = {
        name: '',
        hairIdx: 0,
        skinIdx: 0,
        shirtIdx: 0,
        pantsIdx: 0,
        completed: false
      };

      applyUserAvatarColors();
      startOnboardingWizard(false);
    }

    function startOnboardingWizard(isEditing = false) {
      const chat = document.getElementById('chat-messages');
      if (!chat) return;
      chat.innerHTML = '';
      setYouVisibility(false);

      if (!isEditing) {
        onboardingState = 'ask_name';
        if (chatInput) chatInput.placeholder = 'Escreve o teu nome e carrega Enter...';
        appendRawSystemLine('Bem-vindo ao YOU! Antes de entrares na sala, como te queres chamar?');
      } else {
        onboardingState = 'customize';
        if (chatInput) chatInput.placeholder = 'Escolhe as cores abaixo e clica em Confirmar...';
        renderAvatarCustomizerInChat();
      }
    }

    function renderAvatarCustomizerInChat() {
      const chat = document.getElementById('chat-messages');
      const poseIdle = document.getElementById('pose-idle');
      if (!chat || !poseIdle) return;

      appendRawSystemLine(`Olá ${userProfile.name}! Personaliza o teu YOU na pré-visualização abaixo:`);

      const idleClone = poseIdle.cloneNode(true);
      idleClone.id = 'preview-svg-node';
      idleClone.style.display = 'block';

      const card = document.createElement('div');
      card.className = 'creator-card';
      card.id = 'avatar-creator-card';

      card.innerHTML = `
        <div class="creator-preview-box" id="chat-avatar-preview"></div>
        <div class="creator-controls">
          <div class="creator-row">
            <span class="creator-label">Cabelo:</span>
            <div class="swatch-group" id="swatches-hair"></div>
          </div>
          <div class="creator-row">
            <span class="creator-label">Pele:</span>
            <div class="swatch-group" id="swatches-skin"></div>
          </div>
          <div class="creator-row">
            <span class="creator-label">Camisola:</span>
            <div class="swatch-group" id="swatches-shirt"></div>
          </div>
          <div class="creator-row">
            <span class="creator-label">Calças:</span>
            <div class="swatch-group" id="swatches-pants"></div>
          </div>
          <button class="creator-confirm-btn" onclick="finishOnboarding()">✔ ENTRAR COMO ${escapeHTML(userProfile.name.toUpperCase())}</button>
        </div>
      `;

      chat.appendChild(card);
      document.getElementById('chat-avatar-preview').appendChild(idleClone);

      buildSwatches('swatches-hair', palettes.hair, 'main', 'hairIdx');
      buildSwatches('swatches-skin', palettes.skin, 'base', 'skinIdx');
      buildSwatches('swatches-shirt', palettes.shirt, 'main', 'shirtIdx');
      buildSwatches('swatches-pants', palettes.pants, 'main', 'pantsIdx');

      applyColorsToSvg(document.getElementById('chat-avatar-preview'));
      chat.scrollTop = chat.scrollHeight;
    }

    function buildSwatches(containerId, list, colorProp, profileKey) {
      const container = document.getElementById(containerId);
      if (!container) return;
      list.forEach((item, idx) => {
        const btn = document.createElement('div');
        btn.className = 'color-swatch' + (userProfile[profileKey] === idx ? ' selected' : '');
        btn.style.backgroundColor = item[colorProp];
        btn.title = item.name;
        btn.onclick = () => {
          userProfile[profileKey] = idx;
          container.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
          btn.classList.add('selected');
          applyColorsToSvg(document.getElementById('chat-avatar-preview'));
        };
        container.appendChild(btn);
      });
    }

      function finishOnboarding() {
      userProfile.completed = true;
      try {
        localStorage.setItem('you_user_profile', JSON.stringify(userProfile));
      } catch (e) {}
      onboardingState = 'done';

      if (chatInput) chatInput.placeholder = 'Escreve uma mensagem...';
      applyUserAvatarColors();
      setYouVisibility(true);

      const currentRoom = openChannels[activeChannelIndex];
      renderChatMessages(currentRoom);
      addSystemMsg(`${userProfile.name} entrou na sala com o seu novo visual!`);
    }

    /* ==========================================================================
       6. EVENTO DE TECLADO NO INPUT & JANELAS DE PM
       ========================================================================== */
    if (chatInput) {
      chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim() !== '') {
          const val = this.value.trim();
          this.value = '';

          if (onboardingState === 'ask_name') {
            userProfile.name = val.slice(0, 16);
            onboardingState = 'customize';
            this.placeholder = 'Escolhe as cores acima e clica em Entrar...';
            renderAvatarCustomizerInChat();
            return;
          }

          if (onboardingState === 'customize') {
            appendRawSystemLine('Escolhe as cores do teu YOU acima e clica em "ENTRAR" para começar a falar.');
            return;
          }

          /* É AQUI QUE ENTRA O /reset */
          if (val.toLowerCase() === '/reset') {
            resetUserProfile();
            return;
          }

          const currentRoom = openChannels[activeChannelIndex];
          addChatMessage(userProfile.name || 'tu', val, currentRoom);

          if (youPresentRoom !== currentRoom || !youState.visible) {
            if (!youArrivalTimer) {
              scheduleYouArrival(currentRoom);
            }
          }
        }
      });
    }


    /* ==========================================================================
       6. EVENTO DE TECLADO NO INPUT & JANELAS DE PM
       ========================================================================== */
    if (chatInput) {
      chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim() !== '') {
          const val = this.value.trim();
          this.value = '';

          if (onboardingState === 'ask_name') {
            userProfile.name = val.slice(0, 16);
            onboardingState = 'customize';
            this.placeholder = 'Escolhe as cores acima e clica em Entrar...';
            renderAvatarCustomizerInChat();
            return;
          }

          if (onboardingState === 'customize') {
            appendRawSystemLine('Escolhe as cores do teu YOU acima e clica em "ENTRAR" para começar a falar.');
            return;
          }

          const currentRoom = openChannels[activeChannelIndex];
          addChatMessage(userProfile.name || 'tu', val, currentRoom);

          if (youPresentRoom !== currentRoom || !youState.visible) {
            if (!youArrivalTimer) {
              scheduleYouArrival(currentRoom);
            }
          }
        }
      });
    }

    let zIndexCounter = 100;

    function openPM(username) {
      const existing = document.getElementById(`pm-${username}`);
      if (existing) {
          existing.style.zIndex = ++zIndexCounter;
        return;
      }

      const win = document.createElement('div');
      win.className = 'floating-window';
      win.id = `pm-${username}`;
      win.style.zIndex = ++zIndexCounter;

      win.innerHTML = `
        <div class="fw-header">
          <span>PM: ${username}</span>
          <span class="fw-close" onclick="this.closest('.floating-window').remove()">X</span>
        </div>
        <div class="fw-body" id="pm-body-${username}">
          <div>Conversa privada com ${username}.</div>
        </div>
        <div class="fw-input">
          <input type="text" placeholder="Mensagem privada..." onkeypress="sendPM(event, '${username}', this)">
        </div>
      `;

      document.getElementById('app-container').appendChild(win);
      makeDraggable(win);
    }

    function sendPM(e, username, inputEl) {
      if (e.key === 'Enter' && inputEl.value.trim() !== '') {
        const body = document.getElementById(`pm-body-${username}`);
        const msg = document.createElement('div');
        msg.textContent = `${userProfile.name || 'tu'}: ${inputEl.value.trim()}`;
        body.appendChild(msg);
        body.scrollTop = body.scrollHeight;
        inputEl.value = '';
      }
    }

    function makeDraggable(el) {
      const header = el.querySelector('.fw-header');
      let isDragging = false, offsetX, offsetY;

      header.addEventListener('mousedown', (e) => {
        isDragging = true;
        el.style.zIndex = ++zIndexCounter;
        offsetX = e.clientX - el.offsetLeft;
        offsetY = e.clientY - el.offsetTop;
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        el.style.left = `${e.clientX - offsetX}px`;
        el.style.top = `${e.clientY - offsetY}px`;
      });

      document.addEventListener('mouseup', () => {
        isDragging = false;
      });
    }

    /* ==========================================================================
       7. ARRANQUE INICIAL
       ========================================================================== */
    if (!userProfile.completed) {
      startOnboardingWizard(false);
    } else {
      applyUserAvatarColors();
      renderChatMessages('#almada');
    }
  </script>
<script type="module" src="firebase-multiplayer.js"></script>
</body>
</html>
