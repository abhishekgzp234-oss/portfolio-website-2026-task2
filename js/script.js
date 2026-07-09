const b=document.createElement('button');
b.innerText='🌙';
Object.assign(b.style,{position:'fixed',bottom:'20px',right:'20px',padding:'12px',border:'none',borderRadius:'8px'});
document.body.appendChild(b);
b.onclick=()=>document.body.classList.toggle('dark');