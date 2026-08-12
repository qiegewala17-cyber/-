function toggleMenu(){document.querySelector('.nav-links').classList.toggle('open')}
function showWx(){alert('微信号：yyfc36588\n\n请复制后到微信添加好友')}
window.addEventListener('scroll',()=>{
  const nav=document.querySelector('nav');
  nav.style.boxShadow=window.scrollY>50?'0 4px 20px rgba(0,0,0,0.3)':'0 2px 10px rgba(0,0,0,0.2)';
});
document.querySelectorAll('video').forEach(v => {
  v.addEventListener('click', function() {
    if (this.paused) this.play();
    else this.pause();
  });
});
