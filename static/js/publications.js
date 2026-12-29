// Filters the publication list by words, topic, and student-led status.
{
  const $ = (s) => document.querySelector(s);
  const items = [...document.querySelectorAll('#list li')];
  const chips = [...document.querySelectorAll('#topics button')];
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").toLowerCase();
  const text = new Map(items.map((li) => [li, plain(li.textContent)]));
  let topic = '';

  const apply = () => {
    const words = plain($('#q').value).split(/\s+/).filter(Boolean);
    let n = 0;
    for (const li of items) {
      const show = (!topic || li.dataset.t.split(' ').includes(topic)) &&
        (!$('#led').checked || 'led' in li.dataset) && words.every((w) => text.get(li).includes(w));
      li.hidden = !show;
      if (show) n++;
    }
    for (const y of document.querySelectorAll('#list .year')) y.hidden = !y.querySelector('li:not([hidden])');
    for (const c of chips) c.setAttribute('aria-pressed', c.dataset.t === topic);
    $('#count').textContent = n === items.length ? `Showing all ${n} articles` : `Showing ${n} of ${items.length} articles`;
    $('#none').hidden = n > 0;
  };
  const fromHash = () => {
    const h = location.hash.slice(1);
    topic = chips.some((c) => c.dataset.t === h) ? h : '';
    apply();
  };
  for (const c of chips) c.addEventListener('click', () => {
    topic = c.dataset.t;
    history.replaceState(null, '', topic ? '#' + topic : location.pathname + location.search);
    apply();
  });
  $('#q').addEventListener('input', apply);
  $('#led').addEventListener('change', apply);
  $('.find').addEventListener('submit', (e) => e.preventDefault());
  addEventListener('hashchange', fromHash);
  fromHash();
}
