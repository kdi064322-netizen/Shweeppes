function filterMenu(cat, event){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.card').forEach(c=>{
    c.style.display = (cat==='all' || c.dataset.cat===cat) ? 'block' : 'none';
  });
}

document.querySelectorAll('.order').forEach(b=>{
  b.addEventListener('click',()=>{
    b.textContent='تمت الإضافة ✓';
    b.style.background='#2b2117';
    b.style.color='#fff';
    setTimeout(()=>{
      b.textContent='أضف للسلة';
      b.style.background='#fdf0e0';
      b.style.color='#2b2117'
    },1500);
  });
});