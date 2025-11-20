
document.addEventListener('DOMContentLoaded',()=>{
    const page = document.querySelector('.page-fade');
    if(page) requestAnimationFrame(()=> page.classList.add('is-loaded'));

    
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const root = document.documentElement;
    if(stored){
        root.setAttribute('data-theme', stored);
    } else {
        root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }

    
    document.querySelectorAll('#theme-toggle').forEach(btn=>{
        btn.addEventListener('click', ()=>{
            const current = root.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateToggleIcon(next);
        });
    });

    function updateToggleIcon(theme){
        document.querySelectorAll('#theme-toggle i').forEach(i=>{
            i.className = (theme === 'dark') ? 'fas fa-moon' : 'fas fa-sun';
        });
    }
    updateToggleIcon(root.getAttribute('data-theme'));

    
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(a=>{
        if(a.href === location.href || (a.getAttribute('href') === location.pathname.split('/').pop())){
            a.classList.add('active');
        }
    });

    
    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
        anchor.addEventListener('click',function(e){
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) target.scrollIntoView({behavior:'smooth'});
        });
    });

    
    document.querySelectorAll('a[href]').forEach(a=>{
        const href = a.getAttribute('href');
        
        if(href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('http')){
            a.addEventListener('click', (e)=>{
                
                if(e.ctrlKey || e.metaKey) return;
                e.preventDefault();
                const page = document.querySelector('.page-fade');
                if(page){
                    page.classList.remove('is-loaded');
                    page.style.transition = 'opacity 240ms ease, transform 240ms ease';
                    setTimeout(()=>{ location.href = href; }, 220);
                } else {
                    location.href = href;
                }
            });
        }
    });


    const navbar = document.querySelector('.navbar');
    if(navbar){
        window.addEventListener('scroll', ()=>{
            if(window.scrollY > 40) navbar.style.backdropFilter = 'blur(8px)';
            else navbar.style.backdropFilter = 'blur(4px)';
        });
    }

});