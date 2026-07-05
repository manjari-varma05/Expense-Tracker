const b=document.getElementById('bal');
const incamt=document.getElementById('inc-amt');
const expamt=document.getElementById('exp-amt');
const tl=document.getElementById('tl');
const tf=document.getElementById('trans-form');
const d=document.getElementById('desc');
const a=document.getElementById('amnt');

let tr=JSON.parse(localStorage.getItem('transactions')) || [];
tf.addEventListener('submit',addtr);
function addtr(e){
  e.preventDefault();
  const desc=d.value.trim();
  const amt=parseFloat(a.value);
  tr.push({id:Date.now(),desc,amt}
);
localStorage.setItem('transactions',JSON.stringify(tr));
uptrli();
upsumm();
tf.reset();
}
function uptrli(){
  tl.innerHTML='';
  const st=[...tr].reverse();
  st.forEach((t)=>{
   const te= cte(t);
   tl.appendChild(te);
  })
}
function cte(tr){
  const li = document.createElement('li');

  li.classList.add('transaction');
  li.classList.add(tr.amt > 0 ? 'inc' : 'exp');

  li.innerHTML = `
    <span>${tr.desc}</span>
    <span>
      Rs. ${tr.amt.toFixed(2)}
      <button class="del-btn" onclick="removetr(${tr.id})">✖</button>
    </span>
  `;

  return li;
}
function upsumm(){


  const bal = tr.reduce((acc, trans) => acc + trans.amt, 0);
  const inc = tr.filter(t => t.amt > 0).reduce((acc, trans) => acc + trans.amt, 0);
  const exp = tr.filter(t => t.amt < 0).reduce((acc, trans) => acc + trans.amt, 0);

  console.log(bal, inc, exp);

  b.textContent = `Rs. ${bal.toFixed(2)}`;
  incamt.textContent = `Rs. ${inc.toFixed(2)}`;
  expamt.textContent = `Rs. ${Math.abs(exp).toFixed(2)}`;
}
function removetr(id){
  tr = tr.filter(t => t.id !== id);

  localStorage.setItem('transactions', JSON.stringify(tr));

  uptrli();
  upsumm();
}
uptrli();
upsumm();

