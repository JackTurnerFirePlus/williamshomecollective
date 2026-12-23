function drawerOpen(){document.getElementById('drawer').classList.add('open');document.body.style.overflow='hidden'}
function drawerClose(){document.getElementById('drawer').classList.remove('open');document.body.style.overflow=''}
document.addEventListener('keydown',function(e){if(e.key==='Escape')drawerClose()});
document.addEventListener('click',function(e){if(e.target.closest('.drawer-links a'))drawerClose()});
