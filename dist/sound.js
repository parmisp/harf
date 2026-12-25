let soundEnabled=true;
try{soundEnabled=localStorage.getItem('harf-sound')!=='off'}catch{}
function soundButton(){return `<button class="sound-toggle" data-sound-toggle onclick="toggleSound()" aria-label="Turn sound ${soundEnabled?'off':'on'}" aria-pressed="${soundEnabled}">Sound ${soundEnabled?'on':'off'}</button>`}
function syncSoundButtons(){document.querySelectorAll('[data-sound-toggle]').forEach(b=>{b.textContent='Sound '+(soundEnabled?'on':'off');b.setAttribute('aria-label','Turn sound '+(soundEnabled?'off':'on'));b.setAttribute('aria-pressed',String(soundEnabled));b.title=soundEnabled?'Mute all lesson audio':'Enable lesson audio'})}
function toggleSound(){soundEnabled=!soundEnabled;if(!soundEnabled){stopAudio();mediaEpoch++}try{localStorage.setItem('harf-sound',soundEnabled?'on':'off')}catch{}syncSoundButtons()}
syncSoundButtons();
