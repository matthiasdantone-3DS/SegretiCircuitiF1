(function(){
  const cardsContainer = document.getElementById('cardsContainer');
  const emptyState = document.getElementById('emptyState');
  const searchInput = document.getElementById('search');
  const filterCircuit = document.getElementById('filterCircuit');
  const filterType = document.getElementById('filterType');
  const stats = document.getElementById('stats');
  const mapGrid = document.getElementById('mapGrid');

  // Popola filtri
  const circuits = [...new Set(CARDS.map(c=>c.circuit))].sort();
  circuits.forEach(c=>{
    const o=document.createElement('option'); o.value=c; o.textContent=c; filterCircuit.appendChild(o);
  });
  const types = [...new Set(CARDS.map(c=>c.type))].sort();
  types.forEach(t=>{
    const o=document.createElement('option'); o.value=t; o.textContent=t; filterType.appendChild(o);
  });

  // Mappe
  MAPS.forEach(m=>{
    const card=document.createElement('div'); card.className='map-card';
    card.innerHTML=`<h3>${escapeHtml(m.name)}</h3>${m.svg}`;
    mapGrid.appendChild(card);
  });

  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function matches(card, q, circuit, type){
    if(circuit && card.circuit!==circuit) return false;
    if(type && card.type!==type) return false;
    if(q){
      const hay=(card.title+' '+card.circuit+' '+card.type+' '+card.text+' '+card.curiosity).toLowerCase();
      if(!hay.includes(q.toLowerCase())) return false;
    }
    return true;
  }

  function renderCards(){
    const q=searchInput.value.trim();
    const circuit=filterCircuit.value;
    const type=filterType.value;
    cardsContainer.innerHTML='';
    const filtered=CARDS.filter(c=>matches(c,q,circuit,type));
    stats.textContent=`${filtered.length} schede su ${CARDS.length}`;
    if(filtered.length===0){ emptyState.hidden=false; return; }
    emptyState.hidden=true;
    filtered.forEach(card=>{
      const el=document.createElement('article');
      el.className='card';
      el.dataset.id=card.id;
      el.innerHTML=`
        <div class="card-header">
          <div>
            <h3 class="card-title">${escapeHtml(card.title)}</h3>
            <div class="card-circuit">${escapeHtml(card.circuit)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:.4rem">
            <span class="card-type">${escapeHtml(card.type)}</span>
            <button class="card-toggle" aria-label="Espandi o comprimi">−</button>
          </div>
        </div>
        ${card.svg}
        <div class="card-body">
          <p>${escapeHtml(card.text)}</p>
        </div>
        <div class="card-curiosity"><strong>Curiosità:</strong> ${escapeHtml(card.curiosity)}</div>
        <div class="card-actions">
          <button class="btn copy-btn" data-id="${card.id}">Copia scheda</button>
        </div>
      `;
      cardsContainer.appendChild(el);
    });
    // toggle
    cardsContainer.querySelectorAll('.card-toggle').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const card=btn.closest('.card');
        card.classList.toggle('collapsed');
        btn.textContent=card.classList.contains('collapsed')?'+':'−';
      });
    });
    // copy
    cardsContainer.querySelectorAll('.copy-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{
        const id=btn.dataset.id;
        const c=CARDS.find(x=>x.id===id);
        const text=`${c.title}\nCircuito: ${c.circuit}\nTipo: ${c.type}\n\n${c.text}\n\nCuriosità: ${c.curiosity}`;
        navigator.clipboard.writeText(text).then(()=>{
          btn.textContent='Copiato!';
          setTimeout(()=>btn.textContent='Copia scheda',1500);
        }).catch(()=>{ btn.textContent='Errore'; });
      });
    });
  }

  searchInput.addEventListener('input', renderCards);
  filterCircuit.addEventListener('change', renderCards);
  filterType.addEventListener('change', renderCards);
  renderCards();

  // Quiz
  const startBtn=document.getElementById('startQuiz');
  const quizArea=document.getElementById('quizArea');
  const quizResult=document.getElementById('quizResult');
  let quizQuestions=[];
  let quizIndex=0;
  let quizScore=0;
  let answered=false;

  function buildQuiz(){
    const shuffled=[...CARDS].sort(()=>Math.random()-0.5);
    quizQuestions=shuffled.slice(0,6).map(c=>({
      question:c.quiz.question,
      options:c.quiz.options,
      answer:c.quiz.answer,
      circuit:c.circuit
    }));
  }

  function renderQuestion(){
    answered=false;
    const q=quizQuestions[quizIndex];
    quizArea.innerHTML=`
      <div class="quiz-q">
        <h3>Domanda ${quizIndex+1} di ${quizQuestions.length}: ${escapeHtml(q.question)}</h3>
        <div class="quiz-options">
          ${q.options.map((o,i)=>`<button class="quiz-option" data-i="${i}">${escapeHtml(o)}</button>`).join('')}
        </div>
      </div>
    `;
    quizArea.querySelectorAll('.quiz-option').forEach(btn=>{
      btn.addEventListener('click',()=>{
        if(answered) return;
        answered=true;
        const i=parseInt(btn.dataset.i,10);
        const correct=q.answer;
        quizArea.querySelectorAll('.quiz-option').forEach(b=>{
          b.classList.add('disabled');
          const bi=parseInt(b.dataset.i,10);
          if(bi===correct) b.classList.add('correct');
        });
        if(i===correct){ quizScore++; btn.classList.add('correct'); }
        else { btn.classList.add('wrong'); }
        setTimeout(()=>{
          quizIndex++;
          if(quizIndex<quizQuestions.length){ renderQuestion(); }
          else { showResult(); }
        },900);
      });
    });
  }

  function showResult(){
    quizArea.hidden=true;
    quizResult.hidden=false;
    quizResult.innerHTML=`
      <div class="quiz-result-score">Punteggio: ${quizScore} / ${quizQuestions.length}</div>
      <p>${quizScore===quizQuestions.length?'Perfetto! Sei un esperto di circuiti F1.':quizScore>=4?'Ottimo risultato!':quizScore>=2?'Buon inizio, riprova!':'Rileggi le schede e riprova!'}</p>
      <button class="btn primary" id="retryQuiz">Riprova</button>
    `;
    document.getElementById('retryQuiz').addEventListener('click',()=>{
      quizResult.hidden=true;
      startQuiz();
    });
  }

  function startQuiz(){
    buildQuiz();
    quizIndex=0; quizScore=0;
    quizArea.hidden=false;
    quizResult.hidden=true;
    renderQuestion();
  }

  startBtn.addEventListener('click', startQuiz);
})();
