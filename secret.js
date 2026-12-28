/* Happy Garden — small secrets.
   Type "bud was here" and the elves start dancing. */
(function(){
  var toggle = document.getElementById('navToggle');
  var links  = document.getElementById('navLinks');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* touch screens: tuck the top bar away while scrolling down (nav-reveal.css) */
  var nav = document.querySelector('.nav'), last = window.scrollY;
  if(nav){
    window.addEventListener('scroll', function(){
      var y = Math.max(0, window.scrollY);
      if(Math.abs(y - last) < 8) return;
      var menuOpen = links && links.classList.contains('open');
      nav.classList.toggle('away', y > last && y > 80 && !menuOpen);
      last = y;
    }, { passive: true });
  }

  /* reveal the redacted bits on tap as well as hover */
  document.querySelectorAll('.redact').forEach(function(b){
    b.addEventListener('click', function(){ b.classList.toggle('shown'); });
  });

  /* ---- bud was here ---- */
  var PHRASE = 'bud was here', buf = '';

  function typing(e){
    if(e.metaKey || e.ctrlKey || e.altKey) return false;
    var t = e.target.tagName;
    if(t === 'INPUT' || t === 'TEXTAREA' || e.target.isContentEditable) return false;
    return e.key.length === 1;
  }

  /* is anything the viewer has just typed the start of the phrase? checking
     every suffix means a stray keypress earlier does not break the run */
  function building(str){
    for(var i = 0; i < str.length; i++){
      if(PHRASE.indexOf(str.slice(i)) === 0) return true;
    }
    return false;
  }

  window.addEventListener('keydown', function(e){
    if(!typing(e)) return;
    var next = (buf + e.key.toLowerCase()).slice(-PHRASE.length);
    /* only swallow the spacebar mid-phrase, so it still scrolls the page
       every other time */
    if(e.key === ' ' && building(next)) e.preventDefault();
    buf = next;
    if(buf === PHRASE){
      var row = document.querySelector('.release-dancers');
      if(row) row.classList.add('dancing');
    }
  });

  console.log('%c  Happy Garden  ', 'background:#1b4440;color:#eab634;font-size:15px;font-weight:700;padding:6px 10px;border-radius:4px;');
  console.log('%cthanks for poking around under the hood.\nsomebody left a message in here somewhere.\ncome say hi at a show sometime.', 'color:#9fb8ae;font-size:12px;line-height:1.6;');
})();
