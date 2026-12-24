// Each test: [what is checked, expected, actual]
const showTests=(list)=>{const ok=list.filter(t=>String(t[1])===String(t[2])).length;
  testSum.textContent=`${ok} of ${list.length} pass`;
  tests.innerHTML=list.map(t=>{const p=String(t[1])===String(t[2]);return `<tr><td>${esc(t[0])}</td><td>${esc(t[1])}</td><td><span class="tag ${p?'Pass':'Fail'}">${p?'Pass':'Fail'}</span>${p?'':' got '+esc(t[2])}</td></tr>`}).join('')};
