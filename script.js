(function(){
    "use strict";

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ============ CONTENT ============ */
    var SECTIONS = [
      {
        id:'about', code:'SEC_01', label:'ABOUT',
        title:'About',
        html: function(){
          return ''
          + '<p>Pre-final-year Electronics &amp; Communication Engineering student at KL University, working across VLSI/digital design, IoT, and Python-based AI/ML. Built and shipped independent projects &mdash; an offline voice assistant and a laser-based home security system &mdash; and completed an industrial internship in IoT systems.</p>'
          + '<p>Comfortable moving across the hardware&ndash;software boundary, with active practice in data structures &amp; algorithms. Currently serving as Event Management Lead for the RPA Technical Club.</p>'
          + '<div class="panel-section"><h3>Quick facts</h3>'
          + '<div class="stat-row"><span>Institution</span><b>KL University, Guntur</b></div>'
          + '<div class="stat-row"><span>Program</span><b>B.Tech, ECE (2024&ndash;2028)</b></div>'
          + '<div class="stat-row"><span>CGPA</span><b>8.59</b></div>'
          + '<div class="stat-row"><span>Scholarship</span><b>&#8377;1.22L merit (KL Entrance Exam)</b></div>'
          + '</div>';
        }
      },
      {
        id:'skills', code:'SEC_02', label:'SKILLS',
        title:'Skills',
        html: function(){
          function group(cat, items){
            var tags = items.map(function(i){ return '<span class="tag">'+i+'</span>'; }).join('');
            return '<div class="tag-group"><span class="cat">'+cat+'</span><div class="tags">'+tags+'</div></div>';
          }
          return group('Languages', ['Python','C','Verilog (HDL)'])
          + group('VLSI &amp; Digital Design', ['Verilog','Xilinx Vivado','EDA Playground','FPGA Prototyping','Logisim','MOSFET / NMOS / PMOS Device Design'])
          + group('IoT', ['TinkerCAD','Sensor Interfacing'])
          + group('Circuit Design', ['EasyEDA'])
          + group('Tools &amp; Platforms', ['Power BI','Fusion 360','AutoDesk','Git','Linux','MS Office']);
        }
      },
      {
        id:'projects', code:'SEC_03', label:'PROJECTS',
        title:'Projects',
        html: function(){
          return ''
          + '<div class="card">'
          +   '<h4>Jarvis &mdash; Offline Voice Assistant</h4>'
          +   '<span class="meta">PYTHON · SPEECH RECOGNITION · WINDOWS</span>'
          +   '<ul>'
          +     '<li>Built a voice assistant that runs fully offline, with no dependency on cloud speech APIs.</li>'
          +     '<li>Resolved multi-version Python environment conflicts on Windows for a stable, repeatable setup.</li>'
          +     '<li>Configured auto-launch on system login via a Windows Startup shortcut for always-on background use.</li>'
          +   '</ul>'
          +   '<a class="card-link" href="https://github.com/2400040230ece/Offline-Voice-Assistant.git" target="_blank" rel="noopener">VIEW REPO &rarr;</a>'
          + '</div>'
          + '<div class="card">'
          +   '<h4>Laser-Based Home Security System</h4>'
          +   '<span class="meta">EMBEDDED · SENSOR · HARDWARE</span>'
          +   '<ul>'
          +     '<li>Designed and implemented a laser-based intrusion detection system for home security.</li>'
          +     '<li>Used a laser beam and photo-sensor to create a perimeter around the protected area.</li>'
          +     '<li>Triggered an alarm when the laser beam was interrupted, indicating unauthorized entry.</li>'
          +   '</ul>'
          +   '<span class="card-note">REPO: not yet public</span>'
          + '</div>';
        }
      },
      {
        id:'education', code:'SEC_04', label:'EDUCATION',
        title:'Education &amp; Certifications',
        html: function(){
          return ''
          + '<div class="panel-section" style="border-top:none;margin-top:0;padding-top:0;">'
          + '<h3>Education</h3>'
          + '<div class="card" style="border-left-color:var(--cyan);">'
          + '<h4>B.Tech, Electronics &amp; Communication Engineering</h4>'
          + '<span class="meta">KONERU LAKSHMAIAH EDUCATION FOUNDATION (KL UNIVERSITY), GUNTUR · 2024&ndash;2028</span>'
          + '<ul><li>CGPA: 8.59</li><li>Awarded a merit scholarship worth &#8377;1.22 lakh for outstanding performance in the KL Entrance Examination.</li></ul>'
          + '</div></div>'
          + '<div class="panel-section"><h3>Certifications</h3>'
          + '<div class="card" style="border-left-color:var(--cyan);">'
          + '<h4>Technical Intern &mdash; IoT Systems &amp; Smart Solutions</h4>'
          + '<span class="meta">INDUSTRY INTERNSHIP</span>'
          + '<p style="margin-bottom:10px;">Completed a structured internship focused on IoT systems and smart-solution design.</p>'
          + '<a class="card-link" href="https://1drv.ms/b/c/7d0f70148c715317/IQAyoHo3ZlIOQ4HB0dZ574LJAQhcSZ8cbRyJcbu4FO41xlk?e=8yTOXk" target="_blank" rel="noopener">VIEW CERTIFICATE &rarr;</a>'
          + '</div>'
          + '<div class="card" style="border-left-color:var(--cyan);">'
          + '<h4>AI &amp; ML Using Python</h4>'
          + '<span class="meta">TARAS INDUSTRIAL CERTIFICATION</span>'
          + '<p style="margin-bottom:10px;">Certification covering Python programming, machine learning concepts, and industrial automation.</p>'
          + '<a class="card-link" href="https://1drv.ms/b/c/7d0f70148c715317/IQCoZJrB0RdeTZ269IgI0nfbAfUPGkQ-yxW_g9GydLo8BOw?e=EhZCf0" target="_blank" rel="noopener">VIEW CERTIFICATE &rarr;</a>'
          + '</div></div>';
        }
      },
      {
        id:'contact', code:'SEC_05', label:'CONTACT',
        title:'Contact',
        html: function(){
          return ''
          + '<a class="contact-row" href="mailto:2400040230ece@gmail.com"><span><span class="label">EMAIL</span><br/><span class="value">2400040230ece@gmail.com</span></span><span class="arrow">&rarr;</span></a>'
          + '<a class="contact-row" href="tel:+917032838531"><span><span class="label">PHONE</span><br/><span class="value">+91 70328 38531</span></span><span class="arrow">&rarr;</span></a>'
          + '<a class="contact-row" href="https://github.com/2400040230ece" target="_blank" rel="noopener"><span><span class="label">GITHUB</span><br/><span class="value">github.com/2400040230ece</span></span><span class="arrow">&rarr;</span></a>'
          + '<a class="contact-row" href="https://www.linkedin.com/in/jaganasrisanth/" target="_blank" rel="noopener"><span><span class="label">LINKEDIN</span><br/><span class="value">linkedin.com/in/jaganasrisanth</span></span><span class="arrow">&rarr;</span></a>';
        }
      }
    ];

    /* ============ THREE SETUP ============ */
    var container = document.getElementById('scene-container');
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, window.innerWidth/window.innerHeight, 0.1, 200);
    var renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(new THREE.Color(0x05070d), 1);
    container.appendChild(renderer.domElement);

    /* ---- glow texture (shared) ---- */
    function makeGlowTexture(){
      var c = document.createElement('canvas'); c.width = c.height = 128;
      var ctx = c.getContext('2d');
      var g = ctx.createRadialGradient(64,64,0,64,64,64);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.35, 'rgba(255,255,255,0.5)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0,0,128,128);
      return new THREE.CanvasTexture(c);
    }
    var glowTex = makeGlowTexture();

    function makeGlowSprite(hexColor, size){
      var mat = new THREE.SpriteMaterial({ map: glowTex, color: hexColor, transparent:true, blending:THREE.AdditiveBlending, depthWrite:false });
      var spr = new THREE.Sprite(mat);
      spr.scale.set(size, size, 1);
      return spr;
    }

    /* ---- starfield (two layers) ---- */
    function makeStars(count, spread, size, color, opacity){
      var geo = new THREE.BufferGeometry();
      var positions = new Float32Array(count*3);
      for (var i=0;i<count;i++){
        var r = spread * (0.3 + 0.7*Math.random());
        var theta = Math.random()*Math.PI*2;
        var phi = Math.acos(2*Math.random()-1);
        positions[i*3]   = r*Math.sin(phi)*Math.cos(theta);
        positions[i*3+1] = r*Math.cos(phi);
        positions[i*3+2] = r*Math.sin(phi)*Math.sin(theta);
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      var mat = new THREE.PointsMaterial({ color:color, size:size, sizeAttenuation:true, transparent:true, opacity:opacity, map:glowTex, depthWrite:false, blending:THREE.AdditiveBlending });
      return new THREE.Points(geo, mat);
    }
    var starsFar = makeStars(1400, 90, 0.55, 0xffffff, 0.55);
    var starsNear = makeStars(500, 45, 0.9, 0x9fd8ff, 0.75);
    scene.add(starsFar, starsNear);

    /* ---- constellation group (tilted) ---- */
    var constellation = new THREE.Group();
    constellation.rotation.x = -0.32;
    scene.add(constellation);

    var RING_RADIUS = window.innerWidth < 640 ? 3.6 : 5.0;

    /* hub */
    var hubGeo = new THREE.IcosahedronGeometry(0.42, 1);
    var hubMat = new THREE.MeshBasicMaterial({ color:0xffb454, wireframe:true });
    var hubMesh = new THREE.Mesh(hubGeo, hubMat);
    constellation.add(hubMesh);
    var hubGlow = makeGlowSprite(0xffb454, 2.6);
    constellation.add(hubGlow);

    /* orbit ring line */
    (function(){
      var pts = [];
      var seg = 128;
      for (var i=0;i<=seg;i++){
        var a = (i/seg)*Math.PI*2;
        pts.push(new THREE.Vector3(RING_RADIUS*Math.cos(a), 0, RING_RADIUS*Math.sin(a)));
      }
      var geo = new THREE.BufferGeometry().setFromPoints(pts);
      var mat = new THREE.LineBasicMaterial({ color:0x4ff3d6, transparent:true, opacity:0.18 });
      constellation.add(new THREE.Line(geo, mat));
    })();

    /* nodes + traces + pulses */
    var nodeObjs = []; // {data, mesh, glow, angle, pos, pulse}
    SECTIONS.forEach(function(sec, i){
      var angle = -Math.PI/2 + i * (Math.PI*2/SECTIONS.length);
      var pos = new THREE.Vector3(RING_RADIUS*Math.cos(angle), 0, RING_RADIUS*Math.sin(angle));

      var geo = new THREE.OctahedronGeometry(0.26, 0);
      var mat = new THREE.MeshBasicMaterial({ color:0x4ff3d6, wireframe:true });
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      constellation.add(mesh);

      var glow = makeGlowSprite(0x4ff3d6, 1.5);
      glow.position.copy(pos);
      constellation.add(glow);

      // trace line hub -> node
      var lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0), pos]);
      var lineMat = new THREE.LineBasicMaterial({ color:0x4ff3d6, transparent:true, opacity:0.35 });
      var line = new THREE.Line(lineGeo, lineMat);
      constellation.add(line);

      // pulse traveling along trace
      var pulse = makeGlowSprite(0x4ff3d6, 0.5);
      constellation.add(pulse);

      nodeObjs.push({ data:sec, mesh:mesh, glow:glow, line:line, lineMat:lineMat, pulse:pulse, angle:angle, pos:pos, pulseOffset:Math.random() });
    });

    /* ---- DOM labels ---- */
    var hubLabelEl = document.createElement('div');
    hubLabelEl.className = 'hub-label';
    hubLabelEl.textContent = 'YOU ARE HERE';
    document.body.appendChild(hubLabelEl);

    nodeObjs.forEach(function(n){
      var btn = document.createElement('button');
      btn.className = 'node-label';
      btn.setAttribute('data-id', n.data.id);
      btn.setAttribute('aria-label', 'Open ' + n.data.label);
      btn.innerHTML = '<span class="ring"></span><span class="txt"><span class="code">'+n.data.code+'</span><span class="label">'+n.data.label+'</span></span>';
      document.body.appendChild(btn);
      n.el = btn;
      btn.addEventListener('click', function(){ openSection(n.data.id); });
    });

    /* ============ CAMERA ORBIT CONTROL ============ */
    var cam = { radius:15, theta:Math.PI/2, phi:1.02 };
    var defaultCam = { radius:15, theta:Math.PI/2, phi:1.02 };
    var isDragging = false, lastX=0, lastY=0, lastInteract = Date.now();
    var animState = null; // {from, to, start, duration}

    function updateCameraPosition(){
      var x = cam.radius * Math.sin(cam.phi) * Math.cos(cam.theta);
      var y = cam.radius * Math.cos(cam.phi);
      var z = cam.radius * Math.sin(cam.phi) * Math.sin(cam.theta);
      camera.position.set(x,y,z);
      camera.lookAt(0,0,0);
    }
    updateCameraPosition();

    function shortestDelta(from, to){
      var d = (to - from) % (Math.PI*2);
      if (d > Math.PI) d -= Math.PI*2;
      if (d < -Math.PI) d += Math.PI*2;
      return d;
    }

    function warpTo(target, duration){
      var from = { radius:cam.radius, theta:cam.theta, phi:cam.phi };
      var thetaDelta = shortestDelta(from.theta, target.theta);
      animState = { from:from, thetaDelta:thetaDelta, to:target, start:performance.now(), duration:duration || 900 };
    }

    function easeInOutCubic(t){ return t<0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2; }

    container.addEventListener('pointerdown', function(e){
      isDragging = true; lastX = e.clientX; lastY = e.clientY;
      container.classList.add('dragging');
      container.setPointerCapture(e.pointerId);
      lastInteract = Date.now();
    });
    container.addEventListener('pointermove', function(e){
      lastInteract = Date.now();
      if (!isDragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      cam.theta -= dx * 0.0045;
      cam.phi -= dy * 0.0045;
      cam.phi = Math.max(0.35, Math.min(1.5, cam.phi));
      animState = null;
    });
    window.addEventListener('pointerup', function(){ isDragging = false; container.classList.remove('dragging'); });
    container.addEventListener('wheel', function(e){
      e.preventDefault();
      lastInteract = Date.now();
      cam.radius += e.deltaY * 0.012;
      cam.radius = Math.max(6, Math.min(26, cam.radius));
      animState = null;
    }, { passive:false });

    /* ============ PANEL / SECTIONS ============ */
    var panel = document.getElementById('panel');
    var panelBody = document.getElementById('panel-body');
    var warpFlash = document.getElementById('warp-flash');
    var activeId = null;

    function flash(){
      warpFlash.classList.remove('flash');
      void warpFlash.offsetWidth;
      warpFlash.classList.add('flash');
    }

    function setActiveNode(id){
      nodeObjs.forEach(function(n){
        var isActive = n.data.id === id;
        n.el.classList.toggle('active', isActive);
        var color = isActive ? 0xffb454 : 0x4ff3d6;
        n.mesh.material.color.setHex(color);
        n.glow.material.color.setHex(color);
        n.lineMat.color.setHex(color);
        n.lineMat.opacity = isActive ? 0.75 : 0.35;
        n.pulse.material.color.setHex(color);
      });
    }

    function openSection(id){
      var sec = SECTIONS.filter(function(s){ return s.id === id; })[0];
      if (!sec) return;
      activeId = id;
      flash();
      var node = nodeObjs.filter(function(n){ return n.data.id === id; })[0];
      warpTo({ radius:7.5, theta:node.angle, phi:0.88 }, 900);
      setActiveNode(id);
      panelBody.innerHTML = '<button class="panel-close" id="panel-close-btn">CLOSE ✕</button>'
        + '<span class="panel-eyebrow">' + sec.code + ' // ' + sec.label + '</span>'
        + '<h2 class="panel-title">' + sec.title + '</h2>'
        + sec.html();
      panel.classList.add('open');
      document.getElementById('panel-close-btn').addEventListener('click', closeSection);
    }
    function closeSection(){
      panel.classList.remove('open');
      activeId = null;
      setActiveNode(null);
      warpTo(defaultCam, 900);
    }

    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && activeId) closeSection();
    });

    /* ============ BOOT ============ */
    var boot = document.getElementById('boot');
    var bootLines = boot.querySelectorAll('.lines div');
    function runBoot(){
      bootLines.forEach(function(el, i){
        setTimeout(function(){ el.classList.add('show'); }, reduceMotion ? 0 : 260 * i);
      });
      setTimeout(hideBoot, reduceMotion ? 300 : 260*bootLines.length + 500);
    }
    function hideBoot(){ boot.classList.add('hidden'); }
    boot.addEventListener('click', hideBoot);
    runBoot();

    /* ============ RESIZE ============ */
    window.addEventListener('resize', function(){
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    /* ============ RENDER LOOP ============ */
    var clock = new THREE.Clock();
    function tick(){
      requestAnimationFrame(tick);
      var t = clock.getElapsedTime();

      if (!reduceMotion){
        starsFar.rotation.y = t * 0.004;
        starsNear.rotation.y = -t * 0.006;
        hubMesh.rotation.y = t * 0.25;
        hubMesh.rotation.x = t * 0.15;
      }

      // idle auto-rotate camera when untouched
      if (!isDragging && !animState && !reduceMotion && Date.now() - lastInteract > 2600){
        cam.theta += 0.0011;
      }

      // camera animation (warp)
      if (animState){
        var elapsed = performance.now() - animState.start;
        var p = Math.min(1, elapsed / animState.duration);
        var e2 = easeInOutCubic(p);
        cam.radius = animState.from.radius + (animState.to.radius - animState.from.radius) * e2;
        cam.phi = animState.from.phi + (animState.to.phi - animState.from.phi) * e2;
        cam.theta = animState.from.theta + animState.thetaDelta * e2;
        if (p >= 1) animState = null;
      }
      updateCameraPosition();

      // node idle bob + pulses
      nodeObjs.forEach(function(n){
        if (!reduceMotion){
          var bob = Math.sin(t*1.3 + n.angle*3) * 0.06;
          n.mesh.position.y = bob;
          n.glow.position.y = bob;
          n.mesh.rotation.y = t * 0.4;
          n.mesh.rotation.x = t * 0.3;
        }
        var pt = ((t*0.18) + n.pulseOffset) % 1;
        n.pulse.position.lerpVectors(hubMesh.position, n.mesh.position, pt);
        n.pulse.material.opacity = 0.9 * Math.sin(pt*Math.PI);
      });

      // project labels to screen
      var half_w = window.innerWidth/2, half_h = window.innerHeight/2;
      function project(obj3d, el){
        var v = new THREE.Vector3();
        obj3d.getWorldPosition(v);
        v.project(camera);
        var behind = v.z > 1;
        el.style.display = behind ? 'none' : 'flex';
        el.style.left = (v.x*half_w + half_w) + 'px';
        el.style.top = (-v.y*half_h + half_h) + 'px';
      }
      nodeObjs.forEach(function(n){ project(n.mesh, n.el); });
      hubLabelEl.style.display = 'block';
      var hv = new THREE.Vector3(); hubMesh.getWorldPosition(hv); hv.project(camera);
      hubLabelEl.style.left = (hv.x*half_w + half_w) + 'px';
      hubLabelEl.style.top = (-hv.y*half_h + half_h + 30) + 'px';

      renderer.render(scene, camera);
    }
    tick();

  })();
