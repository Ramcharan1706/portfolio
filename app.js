'use strict';
(function () {
  function init() {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
    const projects = JSON.parse($('#project-data').textContent);
    const byId = new Map(projects.map(p => [p.slug, p]));
    // The gallery also works without JavaScript. Reuse its URLs in both views.
    const cards = $$('.project-card');
    cards.forEach(card => {
      const project = byId.get(card.dataset.id);
      if (!project) return;
      project.repo = $('.repo-link:not(.demo-link)', card)?.href;
      project.live = $('.demo-link', card)?.href;
    });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canGsap = !reduce && typeof window.gsap !== 'undefined';
    const hasScrollTrigger = canGsap && typeof window.ScrollTrigger !== 'undefined';
    const gsap = window.gsap;
    const spotlight = $('#spotlight');
    const spotlightObject = $('#spotlight-object');
    const spotlightCopy = $('.spotlight-copy');
    const dotRow = $('#slide-dots');
    let index = 0;
    const artWords = {evidence:'AI', voice:'VOICE', chain:'WEB3', web:'WEB'};
    const format = n => String(n).padStart(2, '0');
    const make = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text !== undefined) node.textContent = text;
      return node;
    };
    const makeLink = (href, text, cls) => {
      const link = make('a', cls, text);
      link.href = href; link.target = '_blank'; link.rel='noopener';
      return link;
    };
    const tagList = tech => {
      const list = make('div', 'chips');
      tech.forEach(t => list.append(make('span', '', t)));
      return list;
    };
    const saveButton = (project, extraClass = 'round-button') => {
      const button = make('button', extraClass);
      button.type = 'button'; button.dataset.save = project.slug;
      const mark = make('span', 'bookmark-icon');
      mark.setAttribute('aria-hidden','true');
      button.append(mark);
      updateSaveButton(button);
      return button;
    };

    // A cart-like shortlist lets visitors save useful work locally, with no account.
    const savedKey = 'charanverse-pop-saved';
    function readSaved() {
      try {
        const data = JSON.parse(localStorage.getItem(savedKey) || '[]');
        if (Array.isArray(data)) return new Set(data.filter(id => byId.has(id)));
      } catch {}
      return new Set();
    }
    let saved = readSaved();
    function updateSaveButton(button) {
      const project = byId.get(button.dataset.save);
      if (!project) return;
      const selected = saved.has(project.slug);
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', (selected ? 'Remove ' : 'Save ') + project.name + (selected ? ' from saved projects' : ''));
      if (button.classList.contains('drawer-save')) {
        let label = button.querySelector('.save-text');
        if (!label) {label=make('span','save-text');button.append(label);}
        label.textContent = selected ? 'Saved' : 'Save project';
      }
    }
    function syncSaved() {
      $$('.saved-count').forEach(counter => counter.textContent = String(saved.size));
      $$('[data-save]').forEach(updateSaveButton);
    }
    function toggleSaved(id) {
      if (!byId.has(id)) return;
      if (saved.has(id)) saved.delete(id); else saved.add(id);
      try { localStorage.setItem(savedKey, JSON.stringify([...saved])); } catch {}
      syncSaved();
      if (drawerMode === 'saved' && drawer.open) renderSaved();
    }

    // Product-inspired project carousel: previous/next, direct selection, arrows, swipes.
    projects.forEach((project, position) => {
      const dot = make('button', 'slide-dot');
      dot.type='button'; dot.setAttribute('aria-label', 'Show ' + project.name);
      dot.title=project.name;
      dot.addEventListener('click', () => showProject(position));
      dotRow.append(dot);
    });
    const dots = $$('.slide-dot', dotRow);
    function showProject(position, animate = true) {
      index = (position + projects.length) % projects.length;
      const p = projects[index];
      spotlight.className = spotlight.className.replace(/theme-[a-z]+/g,'').trim() + ' theme-' + p.theme;
      $('#spotlight-type').textContent = p.type;
      $('#spotlight-title').textContent = p.name;
      $('#spotlight-desc').textContent = p.desc;
      $('#spotlight-tags').replaceChildren(...p.tech.map(t => make('span','',t)));
      $('#spotlight-case').dataset.case=p.slug;
      const repo = $('#spotlight-repo');
      repo.hidden = !p.repo;
      if (p.repo) repo.href = p.repo;
      else repo.removeAttribute('href');
      const demo=$('#spotlight-demo');
      demo.hidden=!p.live;
      if(p.live){demo.href=p.live;demo.setAttribute('aria-label','Open '+p.name+' live demo');}
      else demo.removeAttribute('href');
      repo.setAttribute('aria-label','View '+p.name+' GitHub repository');
      $('#spotlight-artword').textContent=artWords[p.art] || 'CODE';
      $('#spotlight-artlabel').textContent=p.artlabel;
      spotlightObject.className='spotlight-object art-'+p.art;
      $('#spotlight-save').dataset.save=p.slug;
      $('#slide-count').textContent=format(index+1)+' / '+format(projects.length);
      dots.forEach((dot, i) => {
        const active=i===index;
        dot.classList.toggle('active',active);
        if(active) dot.setAttribute('aria-current','true'); else dot.removeAttribute('aria-current');
      });
      updateSaveButton($('#spotlight-save'));
      if(canGsap && animate) {
        gsap.fromTo(spotlightCopy, {opacity:0, x:-18}, {opacity:1,x:0,duration:.40,ease:'power2.out',overwrite:true});
        gsap.fromTo(spotlightObject, {opacity:0, x:35, scale:.82, rotation:5}, {opacity:1,x:0,scale:1,rotation:-3,duration:.65,ease:'back.out(1.2)',overwrite:true});
        gsap.fromTo($('#spotlight-artword'),{opacity:0,scale:.93},{opacity:.95,scale:1,duration:.50,overwrite:true});
      } else if (animate && !reduce && typeof spotlightObject.animate === 'function') {
        spotlightObject.animate([{opacity:.15,transform:'translateX(20px) scale(.88)'},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:450,easing:'ease-out'});
      }
    }
    $('#previous-project').addEventListener('click', () => showProject(index-1));
    $('#next-project').addEventListener('click', () => showProject(index+1));
    spotlight.addEventListener('keydown', event => {
      if (event.key==='ArrowLeft' || event.key==='ArrowRight') {
        if (event.target.closest('a,input,textarea')) return;
        event.preventDefault(); showProject(index+(event.key==='ArrowLeft'?-1:1));
      }
    });
    let swipeStart=null;
    $('.spotlight-art').addEventListener('touchstart',event=>{
      swipeStart=event.touches.length===1 ? event.touches[0] : null;
    },{passive:true});
    $('.spotlight-art').addEventListener('touchcancel',()=>{swipeStart=null;},{passive:true});
    $('.spotlight-art').addEventListener('touchend',event=>{
      if(swipeStart===null)return;
      const end=event.changedTouches[0];
      const dx=end.clientX-swipeStart.clientX, dy=end.clientY-swipeStart.clientY;
      swipeStart=null;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)) showProject(index+(dx>0?-1:1));
    },{passive:true});

    // Project filters. The complete gallery is ordinary HTML, even without JavaScript.
    const filterButtons=$$('.filter');
    function filterGallery(category) {
      let count=0;
      filterButtons.forEach(button => {
        const selected=button.dataset.filter===category;
        button.classList.toggle('active',selected);
        button.setAttribute('aria-pressed',String(selected));
      });
      cards.forEach(card=>{
        card.hidden=category!=='all'&&!card.dataset.categories.split(' ').includes(category);
        if(!card.hidden){
          count++;card.classList.add('is-visible');
          if(canGsap) gsap.set(card,{clearProps:'opacity,transform'});
        }
      });
      $('#gallery-count').textContent=count+' '+(category==='all'?'featured':'matching')+' project'+(count===1?'':'s');
      if(hasScrollTrigger) ScrollTrigger.refresh();
    }
    filterButtons.forEach(button=>button.addEventListener('click',()=>filterGallery(button.dataset.filter)));

    // One accessible native dialog serves as the case-study and shortlist drawer.
    const drawer=$('#drawer'),drawerBody=$('#drawer-body'),drawerTitle=$('#drawer-title'),close=$('.close-drawer');
    let drawerMode='',returnFocus=null,backToSaved=false;
    function openDrawer(trigger) {
      if(!drawer.open) {
        returnFocus=trigger;
        drawer.showModal();
        document.body.style.overflow='hidden';
      }
      close.focus();
    }
    function showCase(id, trigger, fromSaved=false) {
      const p=byId.get(id);if(!p)return;
      drawerMode='case';backToSaved=fromSaved;
      drawerTitle.textContent='Project details';
      const fragment=document.createDocumentFragment();
      if(backToSaved){const back=make('button','drawer-back','← Saved projects');back.type='button';back.addEventListener('click',()=>{renderSaved();close.focus();});fragment.append(back);}
      const art=make('div','drawer-art theme-'+p.theme);
      art.setAttribute('aria-hidden','true');art.append(make('span','art-object art-'+p.art));
      fragment.append(art,make('p','drawer-category',p.type),make('h3','drawer-project-name',p.name),make('p','drawer-desc',p.desc),tagList(p.tech));
      const actions=make('div','drawer-actions');
      if(p.repo)actions.append(makeLink(p.repo,'GitHub ↗','pill-button dark'));
      if(p.live)actions.append(makeLink(p.live,'Live demo ↗','pill-button ink-outline'));
      actions.append(saveButton(p,'drawer-save'));
      fragment.append(actions);
      p.details.forEach(([title, text])=>{
        const part=make('section','drawer-detail');
        part.append(make('h3','',title),make('p','',text));fragment.append(part);
      });
      drawerBody.replaceChildren(fragment);
      openDrawer(trigger);drawer.scrollTop=0;
    }
    function renderSaved() {
      drawerMode='saved';backToSaved=false;drawerTitle.textContent='Saved projects';
      drawerBody.replaceChildren();
      if(!saved.size) {
        const empty=make('div','empty-saved');
        empty.append(make('h3','','Your shortlist is empty.'),make('p','','Save the projects you want to revisit. Your list stays in this browser.'));
        const browse=make('button','pill-button dark','Browse projects ↘');browse.type='button';
        browse.addEventListener('click',()=>{drawer.close();$('#work').scrollIntoView({behavior:reduce?'auto':'smooth'});});empty.append(browse);drawerBody.append(empty);
      } else {
        drawerBody.append(make('p','saved-summary',saved.size+' saved project'+(saved.size===1?'':'s')+'. Select a project to open its case study.'));
        saved.forEach(id=>{
          const p=byId.get(id);if(!p)return;
          const item=make('div','saved-item');
          const thumb=make('span','saved-thumb theme-'+p.theme+' art-'+p.art);thumb.setAttribute('aria-hidden','true');
          const text=make('div'),title=make('button','saved-title',p.name);title.type='button';
          title.addEventListener('click',()=>showCase(id,title,true));
          text.append(title,make('p','saved-meta',p.type));
          const remove=make('button','remove-saved','Remove');remove.type='button';
          remove.setAttribute('aria-label','Remove '+p.name+' from saved projects');
          remove.addEventListener('click',()=>{toggleSaved(id);const next=$('.remove-saved',drawerBody);(next||close).focus();});
          item.append(thumb,text,remove);drawerBody.append(item);
        });
      }
    }
    function showSaved(trigger) {renderSaved();openDrawer(trigger);drawer.scrollTop=0;}
    document.addEventListener('click',event=>{
      const save=event.target.closest('[data-save]');
      if(save){toggleSaved(save.dataset.save);return;}
      const project=event.target.closest('[data-case]');
      if(project){showCase(project.dataset.case,project);return;}
      const show=event.target.closest('[data-open-saved]');
      if(show)showSaved(show);
    });
    close.addEventListener('click',()=>drawer.close());
    drawer.addEventListener('click',event=>{const r=drawer.getBoundingClientRect();if(event.target===drawer&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))drawer.close();});
    drawer.addEventListener('close',()=>{
      document.body.style.overflow='';drawerBody.replaceChildren();drawerMode='';
      if(returnFocus&&returnFocus.isConnected) returnFocus.focus();
      returnFocus=null;
    });
    window.addEventListener('storage', event => {
      if (event.key !== savedKey && event.key !== null) return;
      saved = readSaved();
      syncSaved();
      if (drawerMode === 'saved' && drawer.open) renderSaved();
    });
    syncSaved();
    showProject(0,false);

    // Compact responsive navigation and active-section indication.
    const menu=$('.menu-toggle'),nav=$('#nav-links');
    function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
    menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
    $$('a',nav).forEach(link=>link.addEventListener('click',()=>setMenu(false)));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});
    document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target))setMenu(false);});
    document.addEventListener('focusin',event=>{
      if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target))setMenu(false);
    });
    window.addEventListener('resize',()=>{if(innerWidth>780)setMenu(false);});
    const sections=$$('main section[id]'),navLinks=$$('a',nav);
    let scheduled=false;
    function updateNav(){
      scheduled=false;
      let current='home';
      for(const section of sections)if(section.getBoundingClientRect().top<150)current=section.id;
      navLinks.forEach(link=>{if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    }
    window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateNav);}},{passive:true});updateNav();

    // Native details/summary provides accessible FAQ and workshop accordions.
    // Only one FAQ is opened at a time; it remains usable without JavaScript.
    const faqs=$$('.faq-list details');
    faqs.forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)faqs.forEach(other=>{if(other!==detail)other.open=false;});}));

    // The contact form uses native HTTPS POST to FormSubmit. No email app,
    // local persistence, or simulated success is involved.
    $('#year').textContent=String(new Date().getFullYear());

    // GSAP + ScrollTrigger enhance smooth entrances. CSS provides an offline fallback.
    if (canGsap) {
      gsap.fromTo('.hero-title > span',{y:35,opacity:0},{y:0,opacity:1,duration:.82,stagger:.13,ease:'power3.out'});
      gsap.fromTo('.hero-portrait img',{y:45,opacity:0},{y:0,opacity:1,duration:.95,ease:'power3.out',delay:.15});
      gsap.fromTo('.hero-bottom > *',{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.09,ease:'power2.out',delay:.35});
      gsap.fromTo('.float-item',{opacity:0,scale:.75},{opacity:1,scale:1,duration:.65,stagger:.1,ease:'back.out(1.4)',delay:.48});
      gsap.to('.float-art',{y:-12,rotation:3,duration:2.8,repeat:-1,yoyo:true,stagger:{each:.35,from:'random'},ease:'sine.inOut',delay:1});
      gsap.to('.hero-portrait img',{y:-8,duration:2.9,repeat:-1,yoyo:true,ease:'sine.inOut',delay:1.2});
      if(hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        $$('.reveal').forEach(el=>gsap.fromTo(el,{opacity:0,y:24},{opacity:1,y:0,duration:.66,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 91%',once:true}}));
        gsap.to('.hero-ring',{rotation:12,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}});
      }
    }
    if(!reduce&&!hasScrollTrigger){
      document.documentElement.classList.add('motion-fallback');
      if(canGsap)document.documentElement.classList.add('has-gsap');
      if('IntersectionObserver' in window){
        const observer=new IntersectionObserver(entries=>{
          entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});
        },{threshold:.07,rootMargin:'0px 0px 30px'});
        $$('.reveal').forEach(el=>{el.classList.add('will-reveal');observer.observe(el);});
      }
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
