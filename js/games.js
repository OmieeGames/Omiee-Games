const GAME_LIST = [
{id:'tap-rush',name:'Tap Rush',icon:'⚡',category:'Reflex',color:'#36f2e5',description:'Tap the target as many times as you can.',instructions:'Tap the glowing target 20 times. Beat your time!',},
{id:'reaction-test',name:'Reaction Test',icon:'⏱️',category:'Reflex',color:'#ff4fc8',description:'Wait for green, then react fast.',instructions:'Press start, wait for green, then tap as quickly as possible.'},
{id:'number-guess',name:'Number Hunt',icon:'🔢',category:'Brain',color:'#8b6cff',description:'Find the secret number in fewer guesses.',instructions:'Guess the hidden number from 1 to 100.'},
{id:'quick-math',name:'Quick Math',icon:'➗',category:'Brain',color:'#c7ff5e',description:'Solve as many quick sums as you can.',instructions:'Answer as many arithmetic questions as possible in 30 seconds.'},
{id:'memory-match',name:'Memory Match',icon:'🧠',category:'Puzzle',color:'#ff4fc8',description:'Flip cards and find matching pairs.',instructions:'Find all matching pairs with as few moves as possible.'},
{id:'tic-tac-toe',name:'Tic Tac Toe',icon:'❎',category:'Puzzle',color:'#36f2e5',description:'Classic X and O against the computer.',instructions:'You are X. Make a line of three before the computer.'},
{id:'rock-paper',name:'Rock Paper Scissors',icon:'✊',category:'Arcade',color:'#8b6cff',description:'Pick your move and beat the computer.',instructions:'Choose rock, paper or scissors. First to 5 wins.'},
{id:'coin-flip',name:'Lucky Flip',icon:'🪙',category:'Arcade',color:'#c7ff5e',description:'Call heads or tails and test your luck.',instructions:'Choose heads or tails. Try to get a streak.'},
{id:'color-match',name:'Color Match',icon:'🎨',category:'Reflex',color:'#ff4fc8',description:'Choose the color named on screen.',instructions:'Click the color that matches the displayed color name.'},
{id:'simon-sequence',name:'Simon Sequence',icon:'🟣',category:'Brain',color:'#8b6cff',description:'Remember and repeat the growing pattern.',instructions:'Watch the sequence, then repeat it using the four pads.'},
{id:'whack-dot',name:'Whack-a-Dot',icon:'🎯',category:'Arcade',color:'#36f2e5',description:'Catch the dot before it moves away.',instructions:'Tap the highlighted grid cell as many times as possible in 20 seconds.'},
{id:'word-scramble',name:'Word Scramble',icon:'🔤',category:'Brain',color:'#c7ff5e',description:'Unscramble the mixed-up word.',instructions:'Unscramble the letters. Solve as many as you can.'},
{id:'higher-lower',name:'Higher or Lower',icon:'📈',category:'Brain',color:'#8b6cff',description:'Predict whether the next number is higher.',instructions:'Guess whether the next random number will be higher or lower.'},
{id:'grid-runner',name:'Grid Runner',icon:'🏃',category:'Arcade',color:'#36f2e5',description:'Move through the grid and collect stars.',instructions:'Use arrow keys or buttons to collect stars. Avoid the red blocks.'},
{id:'mini-sudoku',name:'Mini Sudoku',icon:'🔲',category:'Puzzle',color:'#ff4fc8',description:'Complete a tiny 4×4 number puzzle.',instructions:'Fill each row, column and 2×2 box with 1–4.'},
{id:'typing-sprint',name:'Typing Sprint',icon:'⌨️',category:'Reflex',color:'#c7ff5e',description:'Type the shown word before time runs out.',instructions:'Type each word correctly. You have 30 seconds.'},
{id:'target-aim',name:'Target Aim',icon:'🟠',category:'Reflex',color:'#ff4fc8',description:'Hit the moving target in the arena.',instructions:'Click the target 15 times. It moves after each hit.'},
{id:'safe-cracker',name:'Code Cracker',icon:'🔐',category:'Brain',color:'#8b6cff',description:'Crack the 3-digit secret code.',instructions:'Guess the 3-digit code. Feedback tells you correct digits in the right place.'},
{id:'paddle-bounce',name:'Paddle Bounce',icon:'🏓',category:'Arcade',color:'#36f2e5',description:'Keep the bouncing ball in play.',instructions:'Move the paddle with mouse, touch or arrow keys. Keep the ball bouncing.'},
{id:'pattern-puzzle',name:'Pattern Path',icon:'🧩',category:'Puzzle',color:'#c7ff5e',description:'Work out the next number in each pattern.',instructions:'Choose the missing next number from four options.'}
];

function launchGame(game, root, say, scoreBest){
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
  const btn=(txt,fn)=>{const b=el('button','game-btn',txt);b.addEventListener('click',fn);return b;};
  const row=()=>{const r=el('div','game-row');root.append(r);return r;};
  const note=t=>root.append(el('div','game-note',t));
  const stat=t=>root.append(el('div','stage-stat',t));
  const rand=n=>Math.floor(Math.random()*n);
  let timers=[],handlers=[];
  const later=(fn,ms)=>{const t=setTimeout(fn,ms);timers.push(t);return t;};
  const interval=(fn,ms)=>{const t=setInterval(fn,ms);timers.push(t);return t;};
  const listen=(target,event,fn)=>{target.addEventListener(event,fn);handlers.push([target,event,fn]);};
  const finish=(score,msg)=>{say(msg||'Round complete!');if(scoreBest)scoreBest(Math.max(0,Math.floor(score||0)));};
  const cleanup=()=>{timers.forEach(clearTimeout);timers.forEach(clearInterval);handlers.forEach(([t,e,f])=>t.removeEventListener(e,f));};
  const heading=(text)=>root.append(el('div','game-big',text));
  const canvas=(w,h)=>{const c=el('canvas','stage-canvas');c.width=w;c.height=h;root.append(c);return [c,c.getContext('2d')];};
  const keyboard=(fn)=>listen(document,'keydown',fn);

  if(game.id==='tap-rush'){
    let count=0,start=Date.now();const target=btn('TAP ME!',hit);target.style.cssText='font-size:25px;padding:28px 42px;border-radius:50%;background:#173d4a;border:2px solid #36f2e5;color:#36f2e5;box-shadow:0 0 28px #36f2e566';
    const s=stat('Hits: 0 / 20');function hit(){if(count>=20)return;count++;s.textContent=`Hits: ${count} / 20`;target.textContent=count===20?'DONE!':'TAP ME!';if(count===20)finish(Math.round(20000/(Date.now()-start)*100),'Finished in '+((Date.now()-start)/1000).toFixed(2)+' seconds!');}
  }
  else if(game.id==='reaction-test'){
    const b=btn('START TEST',start);const s=stat('Press start, then wait for green.');let began=0,armed=false,waiting=false,done=false;
    function start(){if(waiting||armed)return;waiting=true;done=false;b.textContent='WAIT...';b.style.background='';s.textContent='Stay ready...';later(()=>{b.textContent='TAP NOW!';b.style.background='#176b48';began=performance.now();armed=true;waiting=false;},1000+rand(3000));}
    listen(b,'click',()=>{if(armed){let ms=Math.round(performance.now()-began);armed=false;done=true;b.textContent='TRY AGAIN';b.style.background='';s.textContent=ms+' ms reaction time';finish(Math.max(0,1000-ms),ms+' ms — '+(ms<250?'Lightning fast!':'Nice try!'));}else if(waiting){waiting=false;b.textContent='START AGAIN';s.textContent='Too soon! Try again.';}else if(done){start();}});
  }
  else if(game.id==='number-guess'){
    const secret=1+rand(100);let attempts=0;heading('1 — 100');const input=el('input','game-input');input.type='number';input.min=1;input.max=100;input.placeholder='Your guess';const b=btn('GUESS',check);const s=stat('Enter a number and press guess.');root.append(input);row().append(b);
    function check(){let n=Number(input.value);if(!Number.isInteger(n)||n<1||n>100){s.textContent='Enter a whole number from 1 to 100.';return;}attempts++;if(n===secret){s.textContent='Correct! The number was '+secret+'.';finish(Math.max(1,120-attempts*10),'Solved in '+attempts+' guesses!');b.disabled=true;}else s.textContent=n<secret?'Too low — try higher.':'Too high — try lower.';input.value='';input.focus();}
    listen(input,'keydown',e=>{if(e.key==='Enter')check();});
  }
  else if(game.id==='quick-math'){
    let time=30,points=0,a,b,op,answer;const s=stat('Time: 30s · Score: 0');const q=heading('Ready?');const input=el('input','game-input');input.type='number';input.placeholder='Answer';const go=btn('SUBMIT',check);root.append(input);row().append(go);
    function next(){a=1+rand(20);b=1+rand(12);op=['+','−','×'][rand(3)];answer=op==='+'?a+b:op==='−'?a-b:a*b;q.textContent=`${a} ${op} ${b} = ?`;input.value='';input.focus();}
    function check(){if(Number(input.value)===answer){points++;s.textContent=`Time: ${time}s · Score: ${points}`;next();}else s.textContent=`Not quite. Try again · Score: ${points}`;}
    next();const t=interval(()=>{time--;s.textContent=`Time: ${time}s · Score: ${points}`;if(time<=0){cleanup();go.disabled=true;finish(points*10,'Time up! You scored '+points+'.');}},1000);
    listen(input,'keydown',e=>{if(e.key==='Enter')check();});
  }
  else if(game.id==='memory-match'){
    const icons=['🍉','🚀','🎲','🐼','🍀','🎧'];const deck=[...icons,...icons].sort(()=>Math.random()-.5);let opened=[],matched=0,moves=0,locked=false;const s=stat('Pairs: 0 / 6 · Moves: 0');const board=el('div','tile-grid');root.append(board);
    deck.forEach((v,i)=>{const b=el('button','tile','?');board.append(b);listen(b,'click',()=>{if(locked||b.classList.contains('matched')||opened.includes(i))return;b.textContent=v;b.classList.add('revealed');opened.push(i);if(opened.length===2){moves++;let [x,y]=opened;if(deck[x]===deck[y]){[x,y].forEach(k=>board.children[k].classList.add('matched'));matched++;opened=[];s.textContent=`Pairs: ${matched} / 6 · Moves: ${moves}`;if(matched===6)finish(Math.max(1,700-moves*20),'All pairs found in '+moves+' moves!');}else{locked=true;later(()=>{[x,y].forEach(k=>{board.children[k].textContent='?';board.children[k].classList.remove('revealed');});opened=[];locked=false;s.textContent=`Pairs: ${matched} / 6 · Moves: ${moves}`;},650);}}});});
  }
  else if(game.id==='tic-tac-toe'){
    let cells=Array(9).fill(''),over=false;const board=el('div','game-board');board.style.gridTemplateColumns='repeat(3,1fr)';root.append(board);const s=stat('You are X.');const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    function outcome(){for(const w of wins){if(cells[w[0]]&&cells[w[0]]===cells[w[1]]&&cells[w[1]]===cells[w[2]])return cells[w[0]];}return cells.every(Boolean)?'draw':null;}
    function draw(){board.innerHTML='';cells.forEach((v,i)=>{const b=el('button','game-cell',v);b.addEventListener('click',()=>move(i));board.append(b);});}
    function move(i){if(over||cells[i])return;cells[i]='X';let o=outcome();if(o){end(o);return;}let empt=cells.map((v,i)=>v?null:i).filter(v=>v!==null);if(empt.length){cells[empt[rand(empt.length)]]='O';o=outcome();if(o)end(o);}draw();}
    function end(o){over=true;s.textContent=o==='draw'?'Draw game!':o==='X'?'You win!':'Computer wins!';if(o==='X')finish(100,'You won!');else finish(o==='draw'?20:0,s.textContent);}
    draw();
  }
  else if(game.id==='rock-paper'){
    let you=0,bot=0;const s=stat('You 0 — 0 Computer');const result=heading('First to 5');const r=row();['✊ Rock','✋ Paper','✌️ Scissors'].forEach((name,i)=>r.append(btn(name,()=>play(i))));
    function play(n){if(you>=5||bot>=5)return;let c=rand(3),res=n===c?'Draw':(n-c+3)%3===1?'You win round':'Computer wins round';if(n!==c){if((n-c+3)%3===1)you++;else bot++;}result.textContent=res;s.textContent=`You ${you} — ${bot} Computer`;if(you===5||bot===5)finish(you*20,'Match over. '+(you>bot?'You won!':'Computer won!'));}
  }
  else if(game.id==='coin-flip'){
    let streak=0,best=0;const s=stat('Streak: 0');const result=heading('Call it!');const r=row();['HEADS','TAILS'].forEach((v,i)=>r.append(btn(v,()=>{let landed=rand(2);if(i===landed){streak++;best=Math.max(best,streak);result.textContent=(landed?'TAILS':'HEADS')+' — Correct!';}else{result.textContent=(landed?'TAILS':'HEADS')+' — Try again!';streak=0;}s.textContent='Streak: '+streak;finish(best*10,'Best streak: '+best);})));
  }
  else if(game.id==='color-match'){
    const names=['CYAN','PINK','VIOLET','LIME'];const hex=['#36f2e5','#ff4fc8','#8b6cff','#c7ff5e'];let points=0,time=20,correct=0;const q=heading('');const s=stat('Score: 0 · Time: 20');const r=row();
    function next(){let target=rand(4);q.textContent='TAP '+names[target];r.innerHTML='';hex.forEach((h,i)=>{const b=btn('●',()=>{if(i===target){points++;correct++;}else points=Math.max(0,points-1);s.textContent=`Score: ${points} · Time: ${time}`;next();});b.style.color=h;b.style.fontSize='25px';r.append(b);});}
    next();interval(()=>{time--;s.textContent=`Score: ${points} · Time: ${time}`;if(time<=0)finish(points*10,'Time up! Correct taps: '+correct);},1000);
  }
  else if(game.id==='simon-sequence'){
    const seq=[],player=[];let level=0,playing=false;const colors2=['#ff4f70','#36c9e8','#c7ff5e','#a477ff'];const pad=el('div','color-pad');root.append(pad);const s=stat('Press start to begin.');const start=btn('START SEQUENCE',next);root.append(start);
    colors2.forEach((c,i)=>{const b=el('button');b.style.background=c;pad.append(b);listen(b,'click',()=>{if(playing)return;player.push(i);if(player[player.length-1]!==seq[player.length-1]){s.textContent='Wrong pattern. Reached level '+level;finish(level*20,'Game over at level '+level+'.');playing=true;return;}if(player.length===seq.length){level++;s.textContent='Correct! Level '+level;playing=true;later(next,650);}});});
    function flash(i){pad.children[i].classList.add('lit');later(()=>pad.children[i].classList.remove('lit'),350);}
    function next(){seq.push(rand(4));player.length=0;playing=true;s.textContent='Watch the pattern — level '+(level+1);seq.forEach((v,i)=>later(()=>flash(v),500+i*650));later(()=>{playing=false;s.textContent='Your turn! Repeat '+seq.length+' pads.';},500+seq.length*650);}
  }
  else if(game.id==='whack-dot'){
    let points=0,time=20,current=-1;const board=el('div','game-board');board.style.gridTemplateColumns='repeat(4,1fr)';root.append(board);const s=stat('Score: 0 · Time: 20');const cells=[];for(let i=0;i<16;i++){let b=el('button','game-cell','');board.append(b);cells.push(b);listen(b,'click',()=>{if(i===current){points++;s.textContent=`Score: ${points} · Time: ${time}`;place();}});}
    function place(){cells.forEach(b=>b.style.background='#172341');current=rand(16);cells[current].style.background='#ff4fc8';cells[current].textContent='●';}
    place();interval(()=>{time--;s.textContent=`Score: ${points} · Time: ${time}`;if(time<=0)finish(points*10,'Time up! You hit '+points+' dots.');},1000);
  }
  else if(game.id==='word-scramble'){
    const words=['PLANET','GARDEN','PUZZLE','ROCKET','POCKET','SILVER','ORANGE','BRIGHT','STREAM','MONKEY'];let points=0,word='',mix='';const q=heading('');const input=el('input','game-input');input.placeholder='Your word';const s=stat('Solved: 0');const go=btn('CHECK',check);root.append(input);row().append(go);
    function next(){word=words[rand(words.length)];mix=word.split('').sort(()=>Math.random()-.5).join('');if(mix===word)mix=word.slice(1)+word[0];q.textContent=mix.split('').join(' ');input.value='';input.focus();}
    function check(){if(input.value.trim().toUpperCase()===word){points++;s.textContent='Solved: '+points+' ✓';next();}else s.textContent='Not yet — try again.';}
    listen(input,'keydown',e=>{if(e.key==='Enter')check();});next();
  }
  else if(game.id==='higher-lower'){
    let current=1+rand(99),points=0;const q=heading(current);const s=stat('Correct predictions: 0');const r=row();function pick(dir){let n=1+rand(99);q.textContent=n;let ok=dir==='higher'?n>current:n<current;if(n===current)ok=true;if(ok){points++;s.textContent='Correct! Score: '+points;}else{s.textContent='That was '+(n>current?'higher':'lower')+'.';finish(points*20,'Final score: '+points);r.querySelectorAll('button').forEach(b=>b.disabled=true);}current=n;}r.append(btn('⬆ HIGHER',()=>pick('higher')),btn('⬇ LOWER',()=>pick('lower')));
  }
  else if(game.id==='grid-runner'){
    let x=0,y=0,points=0,obstacles=[];const [c,ctx]=canvas(320,320);const s=stat('Stars: 0');const size=32;for(let i=0;i<14;i++){let ox=rand(10),oy=rand(10);if((ox||oy)&&!(ox===9&&oy===9))obstacles.push([ox,oy]);}let star=[9,9];
    function draw(){ctx.fillStyle='#071020';ctx.fillRect(0,0,320,320);ctx.strokeStyle='#172b4c';for(let i=0;i<=10;i++){ctx.beginPath();ctx.moveTo(i*32,0);ctx.lineTo(i*32,320);ctx.moveTo(0,i*32);ctx.lineTo(320,i*32);ctx.stroke();}obstacles.forEach(([a,b])=>{ctx.fillStyle='#ff4f79';ctx.fillRect(a*32+5,b*32+5,22,22);});ctx.fillStyle='#c7ff5e';ctx.fillRect(star[0]*32+8,star[1]*32+8,16,16);ctx.fillStyle='#36f2e5';ctx.fillRect(x*32+5,y*32+5,22,22);}
    function move(dx,dy){let nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>9||ny>9)return;if(obstacles.some(([a,b])=>a===nx&&b===ny)){finish(points*10,'You bumped into a block. Stars: '+points);return;}x=nx;y=ny;if(x===star[0]&&y===star[1]){points++;s.textContent='Stars: '+points;star=[rand(10),rand(10)];}draw();}
    keyboard(e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0,e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0);}});
    const r=row();[['↑',0,-1],['←',-1,0],['↓',0,1],['→',1,0]].forEach(([t,dx,dy])=>r.append(btn(t,()=>move(dx,dy))));draw();
  }
  else if(game.id==='mini-sudoku'){
    const solution=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1];let vals=solution.map((v,i)=>[0,3,5,6,9,10,12,15].includes(i)?v:0);const board=el('div','game-board');board.style.gridTemplateColumns='repeat(4,1fr)';root.append(board);const s=stat('Fill the empty cells with 1–4.');function draw(){board.innerHTML='';vals.forEach((v,i)=>{const b=el('button','game-cell',v||'·');if([0,3,5,6,9,10,12,15].includes(i)){b.disabled=true;b.style.color='#36f2e5';}else b.addEventListener('click',()=>{vals[i]=vals[i]%4+1;b.textContent=vals[i];if(vals.every((v,j)=>v===solution[j])){s.textContent='Perfect puzzle!';finish(100,'Puzzle solved!');}});board.append(b);});}draw();note('Tap a blank square to cycle through 1, 2, 3, 4.');
  }
  else if(game.id==='typing-sprint'){
    const words=['neon','arcade','pixel','rocket','planet','puzzle','om iee'.replace(' ',''),'gaming','cosmic','energy','matrix','comet'];let points=0,time=30,word='';const q=heading('');const input=el('input','game-input');input.placeholder='Type here';const s=stat('Words: 0 · Time: 30');root.append(input);function next(){word=words[rand(words.length)];q.textContent=word;input.value='';input.focus();}listen(input,'input',()=>{if(input.value.toLowerCase()===word){points++;s.textContent=`Words: ${points} · Time: ${time}`;next();}});interval(()=>{time--;s.textContent=`Words: ${points} · Time: ${time}`;if(time<=0)finish(points*15,'You typed '+points+' words.');},1000);next();
  }
  else if(game.id==='target-aim'){
    let hits=0;const [c,ctx]=canvas(320,230);let target={x:150,y:110};function draw(){ctx.fillStyle='#071020';ctx.fillRect(0,0,320,230);ctx.strokeStyle='#26395f';for(let x=0;x<320;x+=20){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,230);ctx.stroke();}ctx.beginPath();ctx.arc(target.x,target.y,17,0,Math.PI*2);ctx.fillStyle='#ff4fc8';ctx.shadowColor='#ff4fc8';ctx.shadowBlur=18;ctx.fill();ctx.shadowBlur=0;ctx.beginPath();ctx.arc(target.x,target.y,6,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();}
    const s=stat('Targets hit: 0 / 15');listen(c,'click',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height;if(Math.hypot(x-target.x,y-target.y)<22){hits++;s.textContent='Targets hit: '+hits+' / 15';target={x:25+rand(270),y:25+rand(180)};draw();if(hits===15)finish(150,'All 15 targets hit!');}});draw();
  }
  else if(game.id==='safe-cracker'){
    const code=(''+rand(10)+rand(10)+rand(10));let tries=0;const q=heading('???');const input=el('input','game-input');input.maxLength=3;input.placeholder='3 digits';const go=btn('UNLOCK',check);const s=stat('Guess the secret 3-digit code.');root.append(input);row().append(go);function check(){let v=input.value;if(!/^\d{3}$/.test(v)){s.textContent='Enter exactly three digits.';return;}tries++;let right=[0,1,2].filter(i=>v[i]===code[i]).length;q.textContent='• • •';if(v===code){q.textContent='UNLOCKED';finish(Math.max(10,200-tries*10),'Code cracked in '+tries+' tries!');go.disabled=true;}else s.textContent=right+' digit(s) in the correct position. Try again.';input.value='';}listen(input,'keydown',e=>{if(e.key==='Enter')check();});
  }
  else if(game.id==='paddle-bounce'){
    const [c,ctx]=canvas(340,240);let x=160,y=100,vx=2.7,vy=2.6,paddle=125,score=0,running=true;const s=stat('Keep the ball bouncing!');function draw(){ctx.fillStyle='#071020';ctx.fillRect(0,0,340,240);ctx.fillStyle='#36f2e5';ctx.fillRect(paddle,220,90,9);ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fillStyle='#ff4fc8';ctx.fill();ctx.fillStyle='#c7ff5e';ctx.font='12px sans-serif';ctx.fillText('Score '+score,10,18);}
    function tick(){if(!running)return;x+=vx;y+=vy;if(x<7||x>333)vx*=-1;if(y<7)vy*=-1;if(y>213&&y<232&&x>paddle-7&&x<paddle+97){vy=-Math.abs(vy);score++;s.textContent='Bounces: '+score;}if(y>245){running=false;finish(score*10,'Game over. Bounces: '+score);return;}draw();timers.push(requestAnimationFrame(tick));}function setP(e){const r=c.getBoundingClientRect();paddle=Math.max(0,Math.min(250,(e.clientX-r.left)*c.width/r.width-45));}listen(c,'pointermove',setP);keyboard(e=>{if(e.key==='ArrowLeft')paddle=Math.max(0,paddle-18);if(e.key==='ArrowRight')paddle=Math.min(250,paddle+18);});draw();tick();return ()=>{running=false;cleanup();};
  }
  else if(game.id==='pattern-puzzle'){
    const patterns=[{q:'2, 4, 6, 8, ?',a:10,o:[9,10,12,14]},{q:'3, 6, 12, 24, ?',a:48,o:[36,42,48,50]},{q:'1, 1, 2, 3, 5, ?',a:8,o:[6,7,8,9]},{q:'5, 10, 15, 20, ?',a:25,o:[22,25,30,35]},{q:'100, 90, 80, 70, ?',a:60,o:[55,60,65,75]},{q:'1, 4, 9, 16, ?',a:25,o:[20,24,25,36]}];let points=0,round=0;const q=heading('');const r=row();const s=stat('Solve the sequence.');function next(){if(round>=patterns.length){finish(points*20,'You solved '+points+' of 6 patterns!');r.innerHTML='';return;}const p=patterns[round++];q.textContent=p.q;r.innerHTML='';p.o.sort(()=>Math.random()-.5).forEach(v=>r.append(btn(v,()=>{if(v===p.a){points++;s.textContent='Correct!';}else s.textContent='Not quite — answer was '+p.a+'.';next();})));}next();
  }
  return cleanup;
}
