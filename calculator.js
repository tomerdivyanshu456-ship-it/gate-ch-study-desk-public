function createScientificCalculator() {
  let entry = '0', fresh = true, degrees = true, memory = 0;
  let tokens = [];
  const priority = {'+':1,'−':1,'×':2,'÷':2,mod:2,'xʸ':3,'ʸ√x':3,'logᵧ':3};
  const binary = {
    '+':(a,b)=>a+b, '−':(a,b)=>a-b, '×':(a,b)=>a*b, '÷':(a,b)=>a/b,
    mod:(a,b)=>a%b, 'xʸ':(a,b)=>a**b,
    'ʸ√x':(a,b)=>b===0 ? NaN : a<0 && Math.abs(b%2)===1 ? -((-a)**(1/b)) : a**(1/b),
    'logᵧ':(a,b)=>b>0 && b!==1 ? Math.log(a)/Math.log(b) : NaN
  };
  const radians = x=>degrees ? x*Math.PI/180 : x;
  const angle = x=>degrees ? x*180/Math.PI : x;
  const unary = {
    sin:x=>Math.sin(radians(x)), cos:x=>Math.cos(radians(x)),
    tan:x=>Math.abs(Math.cos(radians(x)))<1e-15 ? NaN : Math.tan(radians(x)),
    'sin⁻¹':x=>angle(Math.asin(x)), 'cos⁻¹':x=>angle(Math.acos(x)), 'tan⁻¹':x=>angle(Math.atan(x)),
    sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,
    'sinh⁻¹':Math.asinh,'cosh⁻¹':Math.acosh,'tanh⁻¹':Math.atanh,
    '√':Math.sqrt,'∛':Math.cbrt,'x²':x=>x*x,'x³':x=>x*x*x,'1/x':x=>1/x,
    ln:Math.log,log:Math.log10,'log₂':Math.log2,'eˣ':Math.exp,'10ˣ':x=>10**x,
    '2ˣ':x=>2**x,'|x|':Math.abs,'%':x=>x/100,
    'n!':x=>{
      if (!Number.isInteger(x) || x<0 || x>170) return NaN;
      let result = 1;
      for (let i=2;i<=x;i++) result *= i;
      return result;
    }
  };
  function clear() {
    entry = '0';
    tokens = [];
    fresh = true;
  }
  function result(value) {
    if (!Number.isFinite(value)) throw Error('Invalid result');
    entry = String(value);
    fresh = true;
  }
  function calculate(values) {
    const stack = [], operators = [];
    function reduce() {
      const right = stack.pop(), left = stack.pop();
      const value = binary[operators.pop()](left,right);
      if (!Number.isFinite(value)) throw Error('Invalid operation');
      stack.push(value);
    }
    for (const item of values) {
      if (typeof item === 'number') stack.push(item);
      else {
        while (operators.length && priority[operators.at(-1)] >= priority[item]) reduce();
        operators.push(item);
      }
    }
    while (operators.length) reduce();
    return stack[0];
  }
  function closeGroup() {
    const start = tokens.lastIndexOf('(');
    if (start<0) return;
    const group = tokens.splice(start);
    result(calculate([...group.slice(1),Number(entry)]));
  }
  function input(key) {
    if (entry === 'Error' || key === 'AC') clear();
    const value = Number(entry);
    if (/^[0-9.]$/.test(key)) {
      if (fresh) entry = '0';
      fresh = false;
      if (key === '.' && /[.e]/.test(entry)) return;
      if (entry === '0' && key !== '.') entry = '';
      if (entry.length < 22) entry += key;
    } else if (key === 'CE') {
      entry = '0';
      fresh = true;
    } else if (key === '⌫') {
      entry = entry.slice(0,-1).replace(/e[+-]?$/,'');
      if (!entry || entry === '-') entry = '0';
      fresh = false;
    } else if (key === '±') {
      if (entry.includes('e') && !fresh) entry = entry.replace(/e(-?)/,(_,sign)=>sign ? 'e' : 'e-');
      else entry = entry.startsWith('-') ? entry.slice(1) : '-'+entry;
    } else if (key === 'EXP') {
      if (!entry.includes('e')) entry += 'e';
      fresh = false;
    } else if (key === 'Deg' || key === 'Rad') degrees = key === 'Deg';
    else if (key === 'MC') memory = 0;
    else if (key === 'MR') result(memory);
    else if (['MS','M+','M−'].includes(key)) {
      const next = key === 'MS' ? value : memory + (key === 'M+' ? value : -value);
      if (!Number.isFinite(next)) throw Error('Memory overflow');
      memory = next;
      fresh = true;
    } else if (key === 'π' || key === 'e') result(key === 'π' ? Math.PI : Math.E);
    else if (key === '(') {
      if (!fresh) tokens.push(value,'×');
      tokens.push('(');
      entry = '0';
      fresh = true;
    } else if (key === ')') closeGroup();
    else if (key === '=') {
      while (tokens.includes('(')) closeGroup();
      result(calculate([...tokens,Number(entry)]));
      tokens = [];
    } else if (Object.hasOwn(binary,key)) {
      tokens.push(value,key);
      fresh = true;
    } else if (Object.hasOwn(unary,key)) result(unary[key](value));
  }
  return key=>{
    try { input(key); }
    catch { clear(); entry = 'Error'; }
    return {entry,history:tokens.join(' '),degrees,memory};
  };
}

function setupCalculator() {
  const panel = document.createElement('aside');
  panel.id = 'scientific-pad';
  panel.hidden = true;
  panel.setAttribute('aria-label','Scientific calculator');
  const rows = [
    'Deg Rad MC MR MS M+ M− ⌫ CE AC',
    'sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ ( ) ± ÷',
    'sinh cosh tanh sinh⁻¹ cosh⁻¹ tanh⁻¹ 7 8 9 ×',
    'ln log log₂ logᵧ eˣ 10ˣ 4 5 6 −',
    'x² x³ xʸ √ ∛ ʸ√x 1 2 3 +',
    'π e 2ˣ n! 1/x |x| 0 . EXP ='
  ];
  panel.innerHTML = `<div class="pad-title"><strong>Scientific calculator</strong>
    <button type="button" aria-label="Close calculator">×</button></div>
    <div class="pad-screen"><small></small><output aria-live="polite">0</output></div>
    <div class="pad-keys">${rows.flatMap(row=>row.split(' ')).map(key=>
      `<button type="button" data-key="${key}">${key}</button>`).join('')}</div>
    <div class="pad-extra"><button type="button" data-key="mod">mod</button>
    <button type="button" data-key="%">%</button> Enter a number before sin, log or √.</div>`;
  document.body.append(panel);
  const press = createScientificCalculator();
  const title = panel.querySelector('.pad-title');
  let opener;
  function display(key) {
    const data = press(key);
    panel.querySelector('output').textContent = data.entry;
    panel.querySelector('small').textContent = (data.degrees ? 'DEG' : 'RAD') +
      (data.memory ? ' · M' : '') + '  ' + data.history;
    for (const mode of ['Deg','Rad']) {
      panel.querySelector('[data-key="'+mode+'"]').setAttribute('aria-pressed',String(data.degrees === (mode==='Deg')));
    }
  }
  function hide() {
    panel.hidden = true;
    if (opener?.isConnected) opener.focus({preventScroll:true});
  }
  title.querySelector('button').onclick = hide;
  display('AC');
  document.addEventListener('click',event=>{
    const button = event.target.closest('[data-calculator]');
    if (!button) return;
    opener = button;
    panel.hidden = false;
    position(panel.offsetLeft,panel.offsetTop);
    title.querySelector('button').focus({preventScroll:true});
  });
  panel.onclick = event=>{
    const key = event.target.closest('[data-key]')?.dataset.key;
    if (key) display(key);
  };
  function position(x,y) {
    panel.style.left = Math.max(0,Math.min(x,innerWidth-panel.offsetWidth))+'px';
    panel.style.top = Math.max(0,Math.min(y,innerHeight-panel.offsetHeight))+'px';
  }
  title.onpointerdown = event=>{
    if (event.target.closest('button')) return;
    const dx = event.clientX-panel.offsetLeft, dy = event.clientY-panel.offsetTop;
    title.setPointerCapture(event.pointerId);
    title.onpointermove = move=>position(move.clientX-dx,move.clientY-dy);
  };
  title.onlostpointercapture = ()=>{ title.onpointermove = null; };
  window.addEventListener('resize',()=>{if (!panel.hidden) position(panel.offsetLeft,panel.offsetTop);});
  window.addEventListener('hashchange',()=>{panel.hidden = true;});
  panel.onkeydown = event=>{
    if (event.key==='Escape') { hide(); return; }
    const aliases = {'*':'×','/':'÷','-':'−','^':'xʸ',Backspace:'⌫',Delete:'CE'};
    const key = aliases[event.key] ?? event.key;
    if (/^[0-9.()+−×÷=%]$/.test(key) || Object.hasOwn(aliases,event.key)) {
      event.preventDefault();
      display(key);
    }
  };
}
setupCalculator();
