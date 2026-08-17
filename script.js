 var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Terminal typing effect ---------- */
  var lines = [
    {p:'root@adedamola:~$ ', t:'whoami', out:false},
    {p:'', t:'Alagbe Adedamola', out:true},
    {p:'root@adedamola:~$ ', t:'cat status.txt', out:false},
    {p:'', t:'100 Level | Cybersecurity Student', out:true},
    {p:'', t:'Building my defenses, one layer at a time.', out:true, dim:true}
  ];
  var termEl = document.getElementById('terminal-text');

  function typeLines(lines, el, done){
    var li = 0;
    function nextLine(){
      if(li >= lines.length){ if(done) done(); return; }
      var line = lines[li];
      var row = document.createElement('div');
      var promptSpan = document.createElement('span');
      promptSpan.className = 'prompt';
      promptSpan.textContent = line.p;
      var textSpan = document.createElement('span');
      textSpan.className = line.out ? (line.dim ? 'dim' : 'out') : '';
      row.appendChild(promptSpan);
      row.appendChild(textSpan);
      el.appendChild(row);
      var ci = 0;
      var speed = reduceMotion ? 0 : 26;
      function typeChar(){
        if(ci < line.t.length){
          textSpan.textContent += line.t[ci];
          ci++;
          setTimeout(typeChar, speed);
        } else {
          li++;
          setTimeout(nextLine, 260);
        }
      }
      typeChar();
    }
    nextLine();
  }
  typeLines(lines, termEl, function(){
    var cur = document.createElement('span');
    cur.className = 'cursor';
    termEl.appendChild(cur);
  });

  /* ---------- Network canvas background ---------- */
  var canvas = document.getElementById('network-canvas');
  var ctx = canvas.getContext('2d');
  var W, H, nodes = [];
  var NODE_COUNT = window.innerWidth < 700 ? 26 : 55;

  function resize(){
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize);

  function initNodes(){
    nodes = [];
    for(var i=0;i<NODE_COUNT;i++){
      nodes.push({
        x: Math.random()*W,
        y: Math.random()*H,
        vx: (Math.random()-0.5)*0.25,
        vy: (Math.random()-0.5)*0.25
      });
    }
  }

  function draw(){
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<nodes.length;i++){
      var n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if(n.x < 0 || n.x > W) n.vx *= -1;
      if(n.y < 0 || n.y > H) n.vy *= -1;
    }
    for(var i=0;i<nodes.length;i++){
      for(var j=i+1;j<nodes.length;j++){
        var a = nodes[i], b = nodes[j];
        var dx = a.x-b.x, dy = a.y-b.y;
        var dist = Math.sqrt(dx*dx+dy*dy);
        if(dist < 150){
          ctx.strokeStyle = 'rgba(8,66,140,' + (0.14*(1-dist/150)) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }
    for(var i=0;i<nodes.length;i++){
      ctx.fillStyle = 'rgba(8,66,140,0.55)';
      ctx.beginPath();
      ctx.arc(nodes[i].x, nodes[i].y, 2, 0, Math.PI*2);
      ctx.fill();
    }
    if(!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  initNodes();
  draw();

  /* ---------- GSAP 3D scroll animations ---------- */
  if(window.gsap && window.ScrollTrigger && !reduceMotion){
    gsap.registerPlugin(ScrollTrigger);

    gsap.set('#hero-terminal', {transformPerspective:1000});
    gsap.fromTo('#hero-terminal',
      {rotateX:8, y:40, opacity:0},
      {rotateX:0, y:0, opacity:1, duration:1.1, ease:'power3.out', delay:.2});

    document.querySelectorAll('.layer-inner').forEach(function(el){
      gsap.fromTo(el,
        {rotateX:12, y:70, opacity:0, transformPerspective:1000, transformOrigin:'top center'},
        {
          rotateX:0, y:0, opacity:1, duration:1,
          ease:'power3.out',
          scrollTrigger:{
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none reverse'
          }
        });
    });

    document.querySelectorAll('.module').forEach(function(card, i){
      gsap.fromTo(card,
        {rotateY: i % 2 === 0 ? -10 : 10, y:30, opacity:0},
        {
          rotateY:0, y:0, opacity:1, duration:.8, ease:'power2.out',
          scrollTrigger:{trigger:card, start:'top 88%', toggleActions:'play none none reverse'}
        });
      var bar = card.querySelector('.bar i');
      var fill = card.getAttribute('data-fill')/100;
      gsap.to(bar, {
        scaleX: fill, duration:1.2, ease:'power2.out',
        scrollTrigger:{trigger:card, start:'top 85%'}
      });
    });

    document.querySelectorAll('.project-card').forEach(function(card, i){
      gsap.fromTo(card,
        {rotateX:14, y:50, opacity:0, transformPerspective:900},
        {
          rotateX:0, y:0, opacity:1, duration:.9, ease:'power3.out',
          scrollTrigger:{trigger:card, start:'top 90%', toggleActions:'play none none reverse'}
        });
    });

    gsap.to('#network-canvas', {
      opacity: 0.4,
      scrollTrigger:{trigger:'#hero', start:'top top', end:'bottom top', scrub:true}
    });
  }

  /* ---------- Mobile nav toggle ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var navUl = document.querySelector('nav ul');
  toggle.addEventListener('click', function(){
    var open = navUl.style.display === 'flex';
    navUl.style.display = open ? 'none' : 'flex';
    navUl.style.cssText += 'position:absolute;top:64px;right:20px;background:#fff;flex-direction:column;padding:16px 20px;border-radius:10px;box-shadow:0 10px 30px rgba(8,66,140,.15);gap:16px;' + (open ? 'display:none;' : 'display:flex;');
  });