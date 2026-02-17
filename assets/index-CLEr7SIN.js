(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();const v=["strike","strike","strike","strike","strike","defend","defend","defend","defend","bash"],i={strike:{id:"strike",name:"Strike",cost:1,type:"attack",value:6,description:"Deal 6 damage.",rarity:"starter"},bash:{id:"bash",name:"Bash",cost:2,type:"attack",value:8,vulnerable:2,description:"Deal 8 damage. Apply 2 Vulnerable.",rarity:"starter"},heavyStrike:{id:"heavyStrike",name:"Heavy Strike",cost:2,type:"attack",value:14,description:"Deal 14 damage.",rarity:"common"},cleave:{id:"cleave",name:"Cleave",cost:1,type:"attack",value:8,description:"Deal 8 damage.",rarity:"common"},pommelStrike:{id:"pommelStrike",name:"Pommel Strike",cost:1,type:"attack",value:9,draw:1,description:"Deal 9 damage. Draw 1 card.",rarity:"uncommon"},defend:{id:"defend",name:"Defend",cost:1,type:"defend",value:5,description:"Gain 5 Block.",rarity:"starter"},ironWave:{id:"ironWave",name:"Iron Wave",cost:1,type:"defend",value:5,attackValue:5,description:"Gain 5 Block. Deal 5 damage.",rarity:"common"},shieldBash:{id:"shieldBash",name:"Shield Bash",cost:2,type:"defend",value:12,description:"Gain 12 Block.",rarity:"uncommon"},heal:{id:"heal",name:"Bandage",cost:1,type:"skill",value:6,description:"Heal 6 HP.",rarity:"common"},flex:{id:"flex",name:"Flex",cost:0,type:"skill",strength:3,value:0,description:"Gain 3 Strength this turn.",rarity:"uncommon"}},T=Object.keys(i).filter(e=>i[e].rarity!=="starter");function R(e=3){const t=[...T],n=[];for(let a=0;a<e&&t.length>0;a++){const r=Math.floor(Math.random()*t.length);n.push(t.splice(r,1)[0])}return n}const B={slime:{id:"slime",name:"Slime",hp:28,pattern:[{type:"attack",value:5,label:"Tackle"},{type:"attack",value:8,label:"Slam"},{type:"defend",value:3,label:"Harden"}]},goblin:{id:"goblin",name:"Goblin",hp:24,pattern:[{type:"attack",value:7,label:"Stab"},{type:"attack",value:4,label:"Scratch"},{type:"attack",value:10,label:"Frenzy"}]},skeleton:{id:"skeleton",name:"Skeleton",hp:36,pattern:[{type:"defend",value:6,label:"Shield Up"},{type:"attack",value:11,label:"Bone Slash"},{type:"attack",value:6,label:"Rattle"}]},dragon:{id:"dragon",name:"Dragon",hp:70,pattern:[{type:"attack",value:8,label:"Claw"},{type:"defend",value:8,label:"Scale Armor"},{type:"attack",value:15,label:"Fire Breath"},{type:"attack",value:10,label:"Tail Whip"}]}},b=["slime","goblin","skeleton","dragon"];function F(e){const t=B[e];return{...t,maxHp:t.hp,block:0,vulnerable:0,patternIndex:0}}function k(e){return e.pattern[e.patternIndex%e.pattern.length]}function I(e){e.patternIndex=(e.patternIndex+1)%e.pattern.length}const A=5,p=3;function $(){return{phase:"title",floor:0,player:{hp:60,maxHp:60,block:0,energy:p,strength:0,tempStrength:0},deck:[...v],hand:[],drawPile:[],discardPile:[],enemy:null,rewardChoices:[],log:[],turnCount:0}}function m(e){for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}function O(e){e.phase="combat",e.floor=0,e.player={hp:60,maxHp:60,block:0,energy:p,strength:0,tempStrength:0},e.deck=[...v],e.hand=[],e.drawPile=[],e.discardPile=[],e.log=[],e.turnCount=0,u(e)}function u(e){const t=b[e.floor];e.enemy=F(t),e.hand=[],e.drawPile=m([...e.deck]),e.discardPile=[],e.turnCount=0,e.log=[`Floor ${e.floor+1}: ${e.enemy.name} appears!`],w(e)}function w(e){e.player.energy=p,e.player.block=0,e.turnCount++,S(e,A)}function S(e,t){for(let n=0;n<t;n++){if(e.drawPile.length===0){if(e.discardPile.length===0)break;e.drawPile=m([...e.discardPile]),e.discardPile=[],e.log.push("Deck reshuffled.")}e.hand.push(e.drawPile.pop())}}function L(e,t){if(e.phase!=="combat")return!1;const n=e.hand[t],a=i[n];if(!a||a.cost>e.player.energy)return!1;e.player.energy-=a.cost,e.hand.splice(t,1);const r=e.player.strength+e.player.tempStrength,s=e.enemy.vulnerable>0?1.5:1;if(a.type==="attack"){const o=Math.floor((a.value+r)*s);y(e,o),e.log.push(`You play ${a.name} for ${o} damage.`),a.vulnerable&&(e.enemy.vulnerable+=a.vulnerable,e.log.push(`${e.enemy.name} is Vulnerable for ${a.vulnerable} turns.`))}else if(a.type==="defend"){if(e.player.block+=a.value,e.log.push(`You play ${a.name} gaining ${a.value} Block.`),a.attackValue){const o=Math.floor((a.attackValue+r)*s);y(e,o),e.log.push(`${a.name} also deals ${o} damage.`)}}else a.type==="skill"&&(a.value>0&&(e.player.hp=Math.min(e.player.maxHp,e.player.hp+a.value),e.log.push(`You play ${a.name} healing ${a.value} HP.`)),a.strength&&(e.player.tempStrength+=a.strength,e.log.push(`You play ${a.name} gaining ${a.strength} temporary Strength.`)));return a.draw&&(S(e,a.draw),e.log.push(`Draw ${a.draw} card(s).`)),e.enemy.hp<=0?(e.log.push(`${e.enemy.name} defeated!`),N(e),!0):(e.discardPile.push(n),!0)}function y(e,t){if(e.enemy.block>0){const n=Math.min(e.enemy.block,t);e.enemy.block-=n,t-=n}e.enemy.hp=Math.max(0,e.enemy.hp-t)}function g(e){if(e.phase==="combat"){if(e.player.tempStrength=0,e.discardPile.push(...e.hand),e.hand=[],Y(e),e.player.hp<=0){e.phase="gameover",e.log.push("You have been defeated...");return}w(e)}}function Y(e){const t=k(e.enemy);if(e.enemy.block=0,e.enemy.vulnerable>0&&e.enemy.vulnerable--,t.type==="attack"){let n=t.value;if(e.player.block>0){const a=Math.min(e.player.block,n);e.player.block-=a,n-=a}e.player.hp=Math.max(0,e.player.hp-n),e.log.push(`${e.enemy.name} uses ${t.label} for ${t.value} damage.`)}else t.type==="defend"&&(e.enemy.block+=t.value,e.log.push(`${e.enemy.name} uses ${t.label} gaining ${t.value} Block.`));I(e.enemy)}function N(e){e.floor>=b.length-1?(e.phase="victory",e.log.push("You have conquered the dungeon!")):(e.rewardChoices=R(3),e.phase="reward")}function G(e,t){if(e.phase!=="reward")return;const n=e.rewardChoices[t];n&&(e.deck.push(n),e.log.push(`Added ${i[n].name} to your deck.`));const a=Math.floor(e.player.maxHp*.15);e.player.hp=Math.min(e.player.maxHp,e.player.hp+a),e.log.push(`Healed ${a} HP between floors.`),e.floor++,e.phase="combat",u(e)}function _(e){if(e.phase!=="reward")return;const t=Math.floor(e.player.maxHp*.15);e.player.hp=Math.min(e.player.maxHp,e.player.hp+t),e.log.push(`Healed ${t} HP between floors.`),e.floor++,e.phase="combat",u(e)}const j={slime:"🟢",goblin:"👺",skeleton:"💀",dragon:"🐉"};let l=$();function H(){const e=document.getElementById("app");switch(l.phase){case"title":e.innerHTML=V();break;case"combat":e.innerHTML=W();break;case"reward":e.innerHTML=q();break;case"gameover":e.innerHTML=f(!1);break;case"victory":e.innerHTML=f(!0);break}K()}function V(){return`
    <div class="title-screen">
      <h1>CARD DUNGEON</h1>
      <p>Build your deck. Defeat 3 monsters and a boss. Survive the dungeon.</p>
      <button class="btn" data-action="start">Begin Run</button>
    </div>
  `}function W(){const e=l.player,t=l.enemy,n=k(t),a=Math.max(0,t.hp/t.maxHp*100),r=Math.max(0,e.hp/e.maxHp*100),s=l.floor<3?`Floor ${l.floor+1} / 4`:"BOSS";let o="";for(let c=0;c<3;c++)o+=`<span class="energy-orb ${c<e.energy?"filled":"empty"}">${c<e.energy?e.energy:""}</span>`;const P=n.type==="attack"?"intent-attack":"intent-defend",h=n.type==="attack"?"⚔️":"🛡️",x=n.type==="attack"?`${h} ${n.label} (${n.value} dmg)`:`${h} ${n.label} (+${n.value} block)`,E=l.hand.map((c,D)=>{const d=i[c],C=d.cost<=e.energy;return`
      <div class="card ${`card-type-${d.type}`} ${C?"":"unplayable"}" data-action="play" data-index="${D}">
        <div class="card-header">
          <span class="card-name">${d.name}</span>
          <span class="card-cost">${d.cost}</span>
        </div>
        <span class="card-type">${d.type}</span>
        <span class="card-desc">${d.description}</span>
      </div>
    `}).join(""),M=l.log.slice(-5).map(c=>`<div class="log-entry">${c}</div>`).join("");return`
    <div class="combat">
      <div class="top-bar">
        <span class="floor-label">${s}</span>
        <div class="energy">${o}</div>
      </div>

      <div class="enemy-area">
        <div class="enemy-sprite">${j[t.id]||"👾"}</div>
        <div class="enemy-name">${t.name}</div>
        <div class="hp-bar-container">
          <div class="hp-bar" style="width: ${a}%"></div>
        </div>
        <div class="enemy-stats">
          <span class="stat-hp">HP: ${t.hp}/${t.maxHp}</span>
          ${t.block>0?`<span class="stat-block">Block: ${t.block}</span>`:""}
          ${t.vulnerable>0?`<span class="stat-vulnerable">Vuln: ${t.vulnerable}</span>`:""}
        </div>
        <div class="enemy-intent ${P}">${x}</div>
      </div>

      <div class="player-area">
        <div class="player-stats">
          <span class="stat-hp">HP: ${e.hp}/${e.maxHp}</span>
          ${e.block>0?`<span class="stat-block">Block: ${e.block}</span>`:""}
          ${e.strength+e.tempStrength>0?`<span style="color:#cc8844">Str: +${e.strength+e.tempStrength}</span>`:""}
        </div>
        <div class="player-hp-bar-container">
          <div class="player-hp-bar" style="width: ${r}%"></div>
        </div>
        <button class="btn btn-end-turn" data-action="endturn">End Turn</button>
      </div>

      <div class="hand">${E}</div>

      <div class="deck-info">
        <span>Draw: ${l.drawPile.length}</span>
        <span>Discard: ${l.discardPile.length}</span>
        <span>Deck: ${l.deck.length} cards</span>
      </div>

      <div class="log">${M}</div>
    </div>
  `}function q(){return`
    <div class="reward-screen">
      <h2>Victory! Choose a Card</h2>
      <div class="reward-choices">${l.rewardChoices.map((t,n)=>{const a=i[t];return`
      <div class="reward-card" data-action="reward" data-index="${n}">
        <span class="card-cost" style="margin: 0 auto 8px">${a.cost}</span>
        <div class="card-name">${a.name}</div>
        <span class="card-type">${a.type}</span>
        <div class="card-desc">${a.description}</div>
      </div>
    `}).join("")}</div>
      <button class="btn btn-skip" data-action="skip">Skip Reward</button>
    </div>
  `}function f(e){const t=e?"victory":"gameover",n=e?"Dungeon Conquered!":"Defeated...",a=e?`You cleared all 4 floors with ${l.player.hp} HP remaining.`:`You fell on Floor ${l.floor+1}. The dungeon claims another soul.`;return`
    <div class="end-screen ${t}">
      <h1>${n}</h1>
      <p>${a}</p>
      <button class="btn" data-action="restart">Try Again</button>
    </div>
  `}function K(){document.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",U)})}function U(e){const t=e.currentTarget;switch(t.dataset.action){case"start":case"restart":l=$(),O(l);break;case"play":{const a=parseInt(t.dataset.index,10),r=l.hand[a];if(i[r].cost>l.player.energy)return;L(l,a);break}case"endturn":g(l);break;case"reward":G(l,parseInt(t.dataset.index,10));break;case"skip":_(l);break}H()}H();
