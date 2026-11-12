const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
describe('2027 results experience', () => {
  let dom;
  afterEach(() => dom?.window.close());
  function load(adjust) {
    dom = new JSDOM(fs.readFileSync('season-2027/results.html','utf8'), { url: 'http://localhost/season-2027/results.html', runScripts:'outside-only' });
    dom.window.eval(fs.readFileSync('season-2027/results-data.js','utf8'));
    adjust?.(dom.window.BTCCResultsExample);
    dom.window.eval(fs.readFileSync('season-2027/results.js','utf8'));
    return dom.window;
  }
  it('opens the latest scored event with personal results and consistent example totals', () => {
    const w = load(), doc = w.document;
    assert.equal(doc.getElementById('result-event').value,'example-thruxton');
    assert.equal(doc.getElementById('result-personal').hidden,false);
    assert.equal(doc.getElementById('result-players').hidden,true);
    assert.equal(doc.getElementById('result-total').textContent,'184');
    assert.equal(doc.getElementById('result-finish').textContent,'3rd');
    assert.equal(doc.getElementById('result-champ-position').textContent,'4th');
    assert.match(doc.getElementById('result-movement').textContent,/Up 1 place/);
    assert.equal(doc.querySelectorAll('#result-picks details').length,4);
  });
  it('switches views without stacking tables and keeps driver positions inside detail', () => {
    const w=load(), doc=w.document;
    doc.querySelector('[data-view="players"]').click();
    assert.equal(doc.getElementById('result-personal').hidden,true);
    assert.equal(doc.querySelectorAll('#result-player-list .your-row').length,1);
    doc.querySelector('[data-view="drivers"]').click();
    assert.equal(doc.getElementById('result-players').hidden,true);
    assert.equal(doc.getElementById('result-drivers').hidden,false);
    assert.match(doc.querySelector('#result-driver-list details').textContent,/Finished/);
    assert.equal(doc.querySelectorAll('#result-driver-list details').length,6);
  });
  it('shows separate cumulative standings and returns to the event result', () => {
    const w=load(), doc=w.document;
    doc.getElementById('show-championship').click();
    assert.equal(doc.getElementById('result-championship').hidden,false);
    assert.equal(doc.getElementById('result-personal').hidden,true);
    assert.match(doc.querySelector('#result-champ-list .your-row').textContent,/604 pts/);
    doc.getElementById('back-to-result').click();
    assert.equal(doc.getElementById('result-personal').hidden,false);
  });
  it('compares saved example prediction with actual points in both directions', () => {
    const w=load(), doc=w.document;
    assert.equal(doc.getElementById('result-prediction-delta').textContent,'+23 pts');
    assert.equal(doc.getElementById('result-prediction-delta').closest('article').querySelector('#result-total').textContent, '184');
    assert.equal(doc.querySelector('.prediction-result'), null);
    assert.match(doc.getElementById('result-prediction-detail').textContent,/Predicted: 161 pts/);
    const select=doc.getElementById('result-event'); select.value='example-oulton'; select.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('result-prediction-delta').textContent,'−23 pts');
    assert.match(doc.getElementById('result-prediction-message').textContent,/below/);
  });
  it('handles an exact prediction and unavailable prediction without inventing zero', () => {
    const w=load(data => {
      data.events[0].players.find(p=>p.id==='alex').predictedPoints=null;
      data.events[1].players.find(p=>p.id==='alex').predictedPoints=184;
    }), doc=w.document;
    assert.match(doc.getElementById('result-prediction-message').textContent,/matched/);
    const select=doc.getElementById('result-event'); select.value='example-oulton'; select.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('result-prediction-delta').textContent,'—');
    assert.match(doc.getElementById('result-prediction-message').textContent,/unavailable/);
  });
  it('ranks players within each session and shares ranks for tied fantasy scores', () => {
    const w=load(data => { data.events[1].players[1].scores[0] = data.events[1].players[0].scores[0]; }), doc=w.document;
    doc.querySelector('[data-view="players"]').click();
    const cells=[...doc.querySelectorAll('#result-player-list .your-row .session-breakdown small')];
    assert.equal(cells.length,4);
    assert.equal(cells[0].textContent,'Fantasy finish 3rd');
    assert.equal(cells[1].textContent,'Fantasy finish 3rd');
    const first=doc.querySelector('#result-player-list details');
    assert.match(first.querySelector('.session-breakdown small').textContent,/Fantasy finish 1st/);
    assert.equal(doc.querySelectorAll('#result-player-list details')[1].querySelector('.session-breakdown small').textContent, 'Fantasy finish 1st');
  });
  it('keeps other championships collapsed and provides event-specific links and pot summary', () => {
    const w=load(), doc=w.document;
    assert.equal(doc.getElementById('championship-changes').open,false);
    assert.equal(doc.querySelectorAll('#category-changes a').length,9);
    assert.equal(doc.querySelectorAll('#team-change a').length,1);
    const wing=doc.querySelector('[aria-label="View Race To Pole (R2P) standings"]');
    assert.match(wing.textContent,/42 pts/); assert.match(wing.textContent,/6th/); assert.match(wing.textContent,/↓ 2/);
    assert.match(wing.href,/category=qualifying/); assert.match(wing.href,/example-thruxton/);
    assert.match(doc.getElementById('pot-peek-title').textContent,/£2.50/);
    const select=doc.getElementById('result-event');select.value='example-oulton';select.dispatchEvent(new w.Event('change'));
    assert.match(doc.getElementById('pot-peek-title').textContent,/pending/);
    assert.match(doc.getElementById('pot-peek-link').href,/example-oulton/);
  });
  it('balances metric cards with season-best context and cumulative championship points', () => {
    const w=load(), doc=w.document;
    assert.equal(doc.getElementById('result-champ-card-points').textContent,'604');
    assert.equal(doc.querySelectorAll('.result-metrics article > .prediction-inline').length,3);
    assert.doesNotMatch(doc.querySelector('.result-metrics').textContent,/Among fantasy players/);
    assert.match(doc.getElementById('result-finish-note').textContent,/Matched your best/);
    const select=doc.getElementById('result-event');select.value='example-oulton';select.dispatchEvent(new w.Event('change'));
    assert.match(doc.getElementById('result-finish-note').textContent,/Your best result/);
    assert.equal(doc.getElementById('result-champ-card-points').textContent,'420');
  });
  it('does not claim a personal best without earlier history', () => {
    const w=load(data=>{ data.priorEventFinishes=[]; data.events=data.events.filter(event=>event.id!=='example-oulton'); }),doc=w.document;
    assert.match(doc.getElementById('result-finish-note').textContent,/First recorded result/);
  });
  it('updates earlier weekends and hides stale scores when an event is pending', () => {
    const w=load(), doc=w.document, select=doc.getElementById('result-event');
    select.value='example-oulton';select.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('result-total').textContent,'172');
    select.value='example-next';select.dispatchEvent(new w.Event('change'));
    assert.equal(doc.getElementById('result-personal').hidden,true);
    assert.equal(doc.querySelectorAll('#result-picks details').length,0);
    assert.match(doc.getElementById('result-notice').textContent,/No scores/);
  });
});
