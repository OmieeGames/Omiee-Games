(() => {
  const grid = document.getElementById('gameGrid');
  const modal = document.getElementById('gameModal');
  const stage = document.getElementById('gameStage');
  const message = document.getElementById('gameMessage');
  const search = document.getElementById('searchInput');
  const filters = document.getElementById('filters');
  let activeFilter = 'All', activeGame = null, cleanupGame = null, deferredInstall = null;

  const colors = ['#36f2e5','#ff4fc8','#8b6cff','#c7ff5e'];
  function renderGames(){
    const term = search.value.trim().toLowerCase();
    const items = GAME_LIST.filter(g => (activeFilter==='All'||g.category===activeFilter) && (g.name+' '+g.description+' '+g.category).toLowerCase().includes(term));
    grid.innerHTML = items.map(g => `<button class="game-card" data-id="${g.id}" style="--glow:${g.color}"><span class="game-icon">${g.icon}</span><h3>${g.name}</h3><p>${g.description}</p><span class="card-bottom"><span class="category-tag">${g.category}</span><span class="play-tag">PLAY ↗</span></span></button>`).join('');
    document.getElementById('emptyState').hidden = items.length !== 0;
  }
  function bestKey(id){ return 'omiee-best-'+id; }
  function showMessage(text){ message.textContent = text; }
  function updateBest(score){
    const key=bestKey(activeGame.id), old=Number(localStorage.getItem(key)||0);
    if(score>old){localStorage.setItem(key,String(score));document.getElementById('bestScore').textContent='BEST: '+score;showMessage('New personal best: '+score+'!');}
  }
  function openGame(id){
    const game=GAME_LIST.find(g=>g.id===id); if(!game)return;
    if(cleanupGame){cleanupGame();cleanupGame=null;}
    activeGame=game; stage.innerHTML=''; document.getElementById('gameTitle').textContent=game.name;
    document.getElementById('gameCategory').textContent=game.category.toUpperCase();
    document.getElementById('gameInstructions').textContent=game.instructions;
    document.getElementById('bestScore').textContent='BEST: '+(localStorage.getItem(bestKey(id))||0);
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
    showMessage('Good luck. Have fun!');
    cleanupGame=launchGame(game,stage,showMessage,updateBest)||null;
  }
  function closeGame(){
    if(cleanupGame){cleanupGame();cleanupGame=null;}
    modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';
    stage.innerHTML='';activeGame=null;
  }
  grid.addEventListener('click',e=>{const card=e.target.closest('[data-id]');if(card)openGame(card.dataset.id);});
  search.addEventListener('input',renderGames);
  filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;filters.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));renderGames();});
  document.getElementById('closeGame').addEventListener('click',closeGame);
  document.getElementById('restartGame').addEventListener('click',()=>{if(activeGame)openGame(activeGame.id);});
  modal.addEventListener('click',e=>{if(e.target===modal)closeGame();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))closeGame();});
  document.getElementById('year').textContent=new Date().getFullYear();
  document.getElementById('themeBtn').addEventListener('click',()=>document.body.classList.toggle('light'));
  function connection(){const el=document.getElementById('connectionStatus');el.innerHTML=navigator.onLine?'<i></i> ONLINE':'<i style="background:#ff719f;box-shadow:0 0 9px #ff719f"></i> OFFLINE';}
  addEventListener('online',connection);addEventListener('offline',connection);connection();renderGames();

  if('serviceWorker' in navigator && location.protocol!=='file:'){
    window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').then(()=>console.log('Offline support ready')).catch(err=>console.warn('Service worker:',err)));
  }
  const installBtn=document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;installBtn.hidden=false;});
  installBtn.addEventListener('click',async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;installBtn.hidden=true;});
  window.addEventListener('appinstalled',()=>{installBtn.hidden=true;});
})();
