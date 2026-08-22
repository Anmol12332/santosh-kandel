/* 
   ========================================================================
   SANTOSH KANDEL - AI CONTENT CREATOR PORTFOLIO SCRIPT
   Core: Three.js Media Studio backdrop, Scroll dolly choreography, 
         5-Step process triggers, Card 3D tilt, Magnetic cursor.
   ========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- GLOBAL CONFIG & STATE ---
    const isMobile = window.innerWidth <= 1024;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // WebGL Camera and Core parameters that ScrollTrigger will interpolate
    const sceneState = {
        camX: 0, camY: 0, camZ: 32,         // Start far back in darkness
        camRotX: 0, camRotY: 0,
        coreX: 0, coreY: 0, coreZ: 0,
        coreEnergy: 0.05,                   // Energy pulse scale
        coreRotSpeed: 0.1,
        nodesOpacity: 0.05,
        archOpacity: 0.01
    };

    // --- 1. SYSTEM BOOTING LOADER ---
    initLoader(() => {
        runCinematicIntro();
    });

    function initLoader(callback) {
        const loader = document.getElementById('loader');
        const progressBar = document.getElementById('loader-progress');
        const percentText = document.getElementById('loader-percent');
        const sysText = document.getElementById('loader-sys-text');
        
        if (!loader) {
            callback();
            return;
        }

        const bootMessages = [
            "LINKING_CREATIVE_NODE...",
            "ESTABLISHING_STORY_LAYERS...",
            "COMPILING_ANAMORPHIC_LIGHTS...",
            "LOADING_CHARACTER_RECORDS...",
            "SYNCHRONIZING_IMAGINATION_CORE...",
            "STUDIO_ONLINE"
        ];

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 9) + 4;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                
                if (progressBar) progressBar.style.width = '100%';
                if (percentText) percentText.textContent = '100%';
                if (sysText) sysText.textContent = "CORE_ONLINE";
                
                setTimeout(() => {
                    gsap.to(loader, {
                        opacity: 0,
                        duration: 0.8,
                        ease: "power2.out",
                        onComplete: () => {
                            loader.style.display = 'none';
                            callback();
                        }
                    });
                }, 400);
            } else {
                if (progressBar) progressBar.style.width = progress + '%';
                if (percentText) percentText.textContent = (progress < 10 ? '0' : '') + progress + '%';
                
                const msgIdx = Math.floor((progress / 100) * bootMessages.length);
                if (sysText) sysText.textContent = bootMessages[Math.min(msgIdx, bootMessages.length - 1)];
            }
        }, 30);
    }

    // --- 2. CINEMATIC INTRO SEQUENCE ---
    function runCinematicIntro() {
        document.body.classList.add('cinematic-intro-active');
        const overlay = document.getElementById('cinematic-overlay');
        if (overlay) overlay.style.display = 'flex';

        const introTl = gsap.timeline({
            onComplete: () => {
                // Fade out overlay
                gsap.to('#cinematic-overlay', {
                    opacity: 0,
                    duration: 1.2,
                    ease: "power2.out",
                    onComplete: () => {
                        if (overlay) overlay.style.display = 'none';
                        document.body.classList.remove('cinematic-intro-active');
                        initScrollAnimations();
                    }
                });
                // Fade in header and homepage content
                gsap.to('.cinematic-fade', {
                    opacity: 1,
                    y: 0,
                    stagger: 0.15,
                    duration: 1.2,
                    ease: "power2.out"
                });
            }
        });

        if (isMobile) {
            // Simplify for mobile screens to preserve performance
            introTl.to(sceneState, {
                coreEnergy: 1.0,
                coreRotSpeed: 0.6,
                nodesOpacity: 0.5,
                archOpacity: 0.5,
                camZ: 8.5,
                duration: 2.0,
                ease: "power3.inOut",
                onStart: () => {
                    updateIntroWord("SANTOSH KANDEL", "AI CONTENT CREATOR");
                }
            });
            return;
        }

        // Full Advanced 3D camera journey on desktop
        // Step 1: WRITING (Dolly to panel 1)
        introTl.to(sceneState, {
            camX: -2.8, camY: 1.3, camZ: 3.5,
            coreEnergy: 0.25, coreRotSpeed: 0.3,
            nodesOpacity: 0.1, archOpacity: 0.05,
            duration: 2.5,
            ease: "power2.inOut",
            onStart: () => {
                updateIntroWord("WRITING", "AI NARRATIVE SCRIPT // SYNCHRONIZING");
            }
        })
        // Step 2: IMAGINATION (Pan to panel 4)
        .to(sceneState, {
            camX: 3.2, camY: 1.4, camZ: -4.5,
            coreEnergy: 0.5, coreRotSpeed: 0.6,
            nodesOpacity: 0.2, archOpacity: 0.1,
            duration: 2.8,
            ease: "power2.inOut",
            onStart: () => {
                updateIntroWord("IMAGINATION", "SURREAL VIRTUAL WORLDS // RENDERING");
            }
        })
        // Step 3: GRID (Dolly out to reveal grid matrix)
        .to(sceneState, {
            camX: 0, camY: 0, camZ: 12.0,
            coreEnergy: 0.7, coreRotSpeed: 1.0,
            nodesOpacity: 0.4, archOpacity: 0.2,
            duration: 2.8,
            ease: "power2.inOut",
            onStart: () => {
                updateIntroWord("GRID", "3D MEDIA MATRICES // STACKING");
            }
        })
        // Step 4: CREATIVE (Orbit surrounding artwork)
        .to(sceneState, {
            camX: 1.8, camY: -0.5, camZ: 6.0,
            coreEnergy: 0.9, coreRotSpeed: 1.4,
            nodesOpacity: 0.6, archOpacity: 0.4,
            duration: 2.8,
            ease: "power2.inOut",
            onStart: () => {
                updateIntroWord("CREATIVE", "GENERATIVE SYNTHESIS // ONLINE");
            }
        })
        // Step 5: NET (Animate glowing connections)
        .to(sceneState, {
            camX: 0, camY: 0, camZ: 14.0,
            coreEnergy: 1.0, coreRotSpeed: 1.8,
            nodesOpacity: 0.8, archOpacity: 0.7,
            duration: 2.8,
            ease: "power2.inOut",
            onStart: () => {
                updateIntroWord("NET", "NEURAL SIGNAL CORES // LINKED");
            }
        })
        // Step 6: Home state reveal (Dolly to final home view)
        .to(sceneState, {
            camX: 3.2, camY: 0, camZ: 8.5,
            coreX: 3.2, coreY: 0, coreZ: 0,
            duration: 2.8,
            ease: "power3.inOut",
            onStart: () => {
                const txt = document.getElementById('intro-word-text');
                const sub = document.getElementById('intro-word-sub');
                if (txt && sub) {
                    gsap.to(txt, { opacity: 0, filter: 'blur(10px)', scale: 1.1, duration: 1.0 });
                    gsap.to(sub, { opacity: 0, duration: 1.0 });
                }
            }
        });
    }

    function updateIntroWord(word, subtitle) {
        const textEl = document.getElementById('intro-word-text');
        const subEl = document.getElementById('intro-word-sub');
        if (!textEl || !subEl) return;

        gsap.killTweensOf([textEl, subEl]);
        
        textEl.textContent = word;
        subEl.textContent = subtitle;

        gsap.timeline()
            .set(textEl, { opacity: 0, filter: 'blur(10px)', scale: 0.95 })
            .set(subEl, { opacity: 0 })
            .to(textEl, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.8, ease: "power2.out" })
            .to(subEl, { opacity: 0.8, duration: 0.6 }, "-=0.4")
            .to(textEl, { opacity: 0, filter: 'blur(10px)', scale: 1.05, duration: 0.8, delay: 1.0, ease: "power2.in" })
            .to(subEl, { opacity: 0, duration: 0.6 }, "-=0.6");
    }

    // --- 3. AUTO-HIDE HEADER ON SCROLL DIRECTION ---
    let lastScrollTop = 0;
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            const st = window.pageYOffset || document.documentElement.scrollTop;
            if (st > lastScrollTop && st > 150) {
                // Scroll down - hide nav
                header.classList.add('header-hidden');
            } else {
                // Scroll up - show nav
                header.classList.remove('header-hidden');
            }
            lastScrollTop = st <= 0 ? 0 : st;
        });
    }

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Nav active highlights on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    const scrollDown = document.getElementById('scroll-to-about');
    if (scrollDown) {
        scrollDown.addEventListener('click', () => {
            const contentSection = document.getElementById('content');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // --- 4. COPY EMAIL SHORTCUT ---
    const emailCard = document.getElementById('email-card');
    const emailText = document.getElementById('email-text');

    if (emailCard && emailText) {
        emailCard.addEventListener('click', () => {
            const email = "Santoshkandel232@gmail.com";
            navigator.clipboard.writeText(email).then(() => {
                showToast('Email address copied to clipboard!');
            }).catch(err => {
                console.error('Could not copy email: ', err);
            });
        });
    }

    function showToast(message) {
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) {
            existingToast.remove();
        }

        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;

        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%) translateY(20px)',
            background: 'var(--glass-bg)',
            border: '1px solid var(--accent-teal)',
            color: 'var(--text-primary)',
            padding: '0.8rem 1.8rem',
            borderRadius: '4px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), 0 0 15px rgba(0, 210, 255, 0.15)',
            zIndex: '99999',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            opacity: '0',
            transition: 'transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.4s ease',
            backdropFilter: 'blur(10px)',
            fontSize: '0.85rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            fontWeight: '600'
        });

        document.body.appendChild(toast);

        const icon = toast.querySelector('i');
        if (icon) icon.style.color = 'var(--accent-teal)';

        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 50);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 2800);
    }

    // --- 5. UNIFIED PREMIUM THREE.JS 3D BACKDROP (CREATIVE STUDIO) ---
    let threeEngineActive = false;
    initHero3D();

    function initHero3D() {
        const canvas = document.getElementById('canvas-3d');
        if (!canvas) return;

        function hasWebGL() {
            try {
                const c = document.createElement('canvas');
                return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
            } catch (e) {
                return false;
            }
        }

        if (!hasWebGL()) {
            const fallback = document.querySelector('.avatar-wrapper');
            if (fallback) fallback.style.display = 'block';
            return;
        }

        const scene = new THREE.Scene();
        
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, sceneState.camZ);
        scene.add(camera);

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
        
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.2 : 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        // Cinematic lighting
        const ambientLight = new THREE.AmbientLight(0x050608, 2.0);
        scene.add(ambientLight);

        // Core glowing energy point light
        const coreLight = new THREE.PointLight(0x00d2ff, 5.0, 18);
        scene.add(coreLight);

        // Rim light
        const rimLight = new THREE.DirectionalLight(0xffffff, 2.5);
        rimLight.position.set(6, 6, 3);
        scene.add(rimLight);

        const worldGroup = new THREE.Group();
        scene.add(worldGroup);

        const coreGroup = new THREE.Group();
        worldGroup.add(coreGroup);

        // Layer 1: Glowing energy nucleus
        const coreEnergyGeo = new THREE.SphereGeometry(0.35, 32, 32);
        const coreEnergyMat = new THREE.MeshBasicMaterial({
            color: 0x00d2ff,
            transparent: true,
            opacity: 0.95
        });
        const coreEnergyMesh = new THREE.Mesh(coreEnergyGeo, coreEnergyMat);
        coreGroup.add(coreEnergyMesh);

        // Layer 2: Refractive outer glass shell
        const shellGeo = new THREE.DodecahedronGeometry(1.25, 0);
        const shellMat = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            emissive: 0x8c7bff,
            emissiveIntensity: 0.18,
            transparent: true,
            opacity: 0.25,
            roughness: 0.06,
            metalness: 0.15,
            transmission: 0.9,     // Glass transparency
            thickness: 1.4,        // Physical glass refraction
            ior: 1.52,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            flatShading: true
        });
        const shellMesh = new THREE.Mesh(shellGeo, shellMat);
        coreGroup.add(shellMesh);

        const shellWireMat = new THREE.MeshBasicMaterial({
            color: 0x8c7bff,
            wireframe: true,
            transparent: true,
            opacity: 0.22
        });
        const shellWireMesh = new THREE.Mesh(shellGeo, shellWireMat);
        coreGroup.add(shellWireMesh);

        // Layer 3: Concentric mechanical orbital rings
        const ringsGroup = new THREE.Group();
        coreGroup.add(ringsGroup);

        const ring1Geo = new THREE.TorusGeometry(1.9, 0.016, 8, 80);
        const ring1Mat = new THREE.MeshPhysicalMaterial({ color: 0x00d2ff, metalness: 0.95, roughness: 0.1, transparent: true });
        const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
        ringsGroup.add(ring1);

        const ring2Geo = new THREE.TorusGeometry(2.3, 0.012, 6, 80);
        const ring2Mat = new THREE.MeshPhysicalMaterial({ color: 0x8c7bff, metalness: 0.95, roughness: 0.1, transparent: true });
        const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
        ring2.rotation.x = Math.PI / 2.3;
        ringsGroup.add(ring2);

        const ring3Geo = new THREE.TorusGeometry(2.7, 0.01, 6, 80);
        const ring3Mat = new THREE.MeshPhysicalMaterial({ color: 0x00d2ff, metalness: 0.95, roughness: 0.1, transparent: true });
        const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
        ring3.rotation.y = Math.PI / 3;
        ringsGroup.add(ring3);

        // Layer 4: Texture-mapped floating screen panels (Imagination fragments)
        const textureLoader = new THREE.TextureLoader();
        const texChatbot = textureLoader.load('./assets/project-chatbot.jpg');
        const texContent = textureLoader.load('./assets/project-content.jpg');
        const texPython = textureLoader.load('C:/Users/DELL/.gemini/antigravity/brain/41173b6d-548e-4eca-af1c-f756f0fd642e/project_chronos_new_1787410464862.jpg');
        const texWeb = textureLoader.load('./assets/project-web.jpg');

        const panelGeo = new THREE.PlaneGeometry(1.6, 1.0); // 16:10 aspect
        const textures = [texChatbot, texContent, texPython, texWeb];
        const panelPositions = [
            new THREE.Vector3(-2.8, 1.3, 2.0),
            new THREE.Vector3(2.8, -1.1, -1.0),
            new THREE.Vector3(-3.2, -1.4, -4.0),
            new THREE.Vector3(3.2, 1.4, -6.0)
        ];
        const panels = [];

        for (let i = 0; i < 4; i++) {
            const panelMat = new THREE.MeshBasicMaterial({
                map: textures[i],
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.65
            });
            const panel = new THREE.Mesh(panelGeo, panelMat);
            panel.position.copy(panelPositions[i]);
            panel.rotation.y = (Math.random() - 0.5) * 0.4;
            panel.rotation.x = (Math.random() - 0.5) * 0.2;
            coreGroup.add(panel);
            panels.push(panel);

            // Connect panels to core with fine lines
            const linePoints = [new THREE.Vector3(0, 0, 0), panelPositions[i]];
            const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
            const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({
                color: 0x00d2ff,
                transparent: true,
                opacity: 0.12
            }));
            coreGroup.add(line);
        }

        // Layer 5: Glowing neural node cluster
        const neuralNodeCount = isMobile ? 8 : 16;
        const neuralNodes = [];
        const neuralNodeGroup = new THREE.Group();
        coreGroup.add(neuralNodeGroup);

        const nodeGeo = new THREE.SphereGeometry(0.045, 8, 8);
        const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff });

        for (let i = 0; i < neuralNodeCount; i++) {
            const node = new THREE.Mesh(nodeGeo, nodeMat);
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const dist = 3.1 + Math.random() * 1.5;

            node.position.set(
                dist * Math.sin(phi) * Math.cos(theta),
                dist * Math.sin(phi) * Math.sin(theta),
                dist * Math.cos(phi)
            );
            neuralNodeGroup.add(node);
            neuralNodes.push(node);
        }

        // Connect nodes to center
        const lineMat = new THREE.LineBasicMaterial({
            color: 0x8c7bff,
            transparent: true,
            opacity: 0.08
        });
        neuralNodes.forEach(node => {
            const points = [new THREE.Vector3(0, 0, 0), node.position];
            const lGeo = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(lGeo, lineMat);
            coreGroup.add(line);
        });

        // Layer 6: Atmospheric dust particles
        const dustCount = isMobile ? 80 : 250;
        const dustGeo = new THREE.BufferGeometry();
        const dustPositions = new Float32Array(dustCount * 3);

        for (let i = 0; i < dustCount; i++) {
            dustPositions[i * 3] = (Math.random() - 0.5) * 22;
            dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
            dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 1;
        }

        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
        const dustMat = new THREE.PointsMaterial({
            color: 0x8c7bff,
            size: 0.055,
            transparent: true,
            opacity: 0.35
        });
        const dustCloud = new THREE.Points(dustGeo, dustMat);
        scene.add(dustCloud);

        // Layer 7: Architectural Platform Grid
        const gridGroup = new THREE.Group();
        worldGroup.add(gridGroup);

        const platformGrid = new THREE.GridHelper(80, 20, 0x8c7bff, 0x030305);
        platformGrid.position.y = -5.0;
        platformGrid.material.transparent = true;
        platformGrid.material.opacity = 0.02;
        gridGroup.add(platformGrid);

        // Torus Gateways
        const gateGeo = new THREE.TorusGeometry(12, 0.025, 6, 64);
        const gateMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff, transparent: true, opacity: 0.08 });
        for (let i = 0; i < 4; i++) {
            const gate = new THREE.Mesh(gateGeo, gateMat);
            gate.position.set(0, 0, 16 - i * 15);
            gridGroup.add(gate);
        }

        // --- GSAP SCROLL-TRIGGER CHOREOGRAPHY ---
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            const scrollTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: "body",
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1.2
                }
            });

            // Hero -> Content
            scrollTimeline.to(sceneState, {
                camX: isMobile ? 0 : 1.2, camY: 0.3, camZ: 7.0,
                coreX: isMobile ? 0 : 1.8, coreY: 0.1, coreZ: -1.0,
                coreRotSpeed: 1.3,
                duration: 1,
                ease: "none"
            })
            // Content -> Videos
            .to(sceneState, {
                camX: isMobile ? 0 : -1.8, camY: -0.4, camZ: 4.5,
                coreX: isMobile ? 0 : -2.4, coreY: -0.2, coreZ: 1.0,
                coreRotSpeed: 2.0,
                duration: 1,
                ease: "none"
            })
            // Videos -> Characters
            .to(sceneState, {
                camX: isMobile ? 0 : 2.0, camY: 0.6, camZ: 9.0,
                coreX: isMobile ? 0 : 2.8, coreY: 0.3, coreZ: -0.5,
                coreRotSpeed: 1.0,
                duration: 1,
                ease: "none"
            })
            // Characters -> About/Contact
            .to(sceneState, {
                camX: 0, camY: 0, camZ: 14.0,
                coreX: 0, coreY: 0, coreZ: 0,
                coreRotSpeed: 0.4,
                duration: 1,
                ease: "none"
            });
        }

        // --- MOUSE PARALLAX ---
        let mouseX = 0, mouseY = 0;
        let targetX = 0, targetY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
        });

        // Resize Canvas Handler
        function resizeScene() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
        window.addEventListener('resize', resizeScene);

        // IntersectionObserver Throttling
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                threeEngineActive = entry.isIntersecting;
            });
        }, { threshold: 0.02 });
        obs.observe(document.body);

        // Project Hologram labels from 3D to screen coordinates
        const labels = [
            { id: 'holo-label-status', obj: coreEnergyMesh, ox: 1.4, oy: 0.3 },
            { id: 'holo-label-network', obj: ring1, ox: -2.0, oy: -0.6 },
            { id: 'holo-label-engine', obj: ring2, ox: 2.0, oy: 0.5 },
            { id: 'holo-label-core', obj: ring3, ox: -2.2, oy: 1.0 },
            { id: 'holo-label-ambient', obj: shellMesh, ox: 0, oy: -1.6 }
        ];

        const tempV = new THREE.Vector3();
        function updateLabels() {
            if (isMobile) {
                labels.forEach(l => {
                    const el = document.getElementById(l.id);
                    if (el) el.style.display = 'none';
                });
                return;
            }

            labels.forEach(l => {
                const el = document.getElementById(l.id);
                if (el && l.obj) {
                    l.obj.getWorldPosition(tempV);
                    tempV.x += l.ox;
                    tempV.y += l.oy;

                    tempV.project(camera);

                    if (tempV.z > 1 || Math.abs(tempV.x) > 1.1 || Math.abs(tempV.y) > 1.1) {
                        el.classList.remove('visible');
                        el.style.display = 'none';
                        return;
                    }

                    el.style.display = 'block';
                    el.classList.add('visible');

                    const x = (tempV.x * 0.5 + 0.5) * window.innerWidth;
                    const y = (tempV.y * -0.5 + 0.5) * window.innerHeight;

                    el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
                }
            });
        }

        // --- ANIMATION RENDERING LOOP ---
        const clock = new THREE.Clock();

        function renderScene() {
            if (!threeEngineActive) {
                requestAnimationFrame(renderScene);
                return;
            }

            const elapsedTime = clock.getElapsedTime();

            if (!isReducedMotion) {
                const rotMult = sceneState.coreRotSpeed;
                
                // Heartbeat glow core scale
                const pulse = 1.0 + Math.sin(elapsedTime * 2.6) * 0.05 * sceneState.coreEnergy;
                coreEnergyMesh.scale.set(pulse, pulse, pulse);
                coreLight.intensity = (5 + Math.sin(elapsedTime * 4.2) * 1.5) * sceneState.coreEnergy;

                // Rotate physical glass shell
                shellMesh.rotation.y = elapsedTime * 0.05 * rotMult;
                shellMesh.rotation.x = elapsedTime * 0.02 * rotMult;
                shellWireMesh.rotation.y = elapsedTime * 0.05 * rotMult;
                shellWireMesh.rotation.x = elapsedTime * 0.02 * rotMult;
                
                shellMesh.material.opacity = 0.25 * sceneState.coreEnergy;
                shellWireMesh.material.opacity = 0.22 * sceneState.coreEnergy;

                // Rotate mechanical rings
                ring1.rotation.z = elapsedTime * 0.1 * rotMult;
                ring2.rotation.z = -elapsedTime * 0.14 * rotMult;
                ring3.rotation.z = elapsedTime * 0.18 * rotMult;

                // Animate floating panels (subtle drift)
                panels.forEach((p, idx) => {
                    p.position.y = panelPositions[idx].y + Math.sin(elapsedTime + idx) * 0.08;
                    p.rotation.y += Math.sin(elapsedTime * 0.5 + idx) * 0.0003;
                });

                // Neural node rotation
                neuralNodeGroup.rotation.y = elapsedTime * 0.03 * rotMult;

                // Dust cloud drift
                dustCloud.rotation.y = elapsedTime * 0.008;

                // Grids
                platformGrid.material.opacity = 0.02 * sceneState.archOpacity;
                gateMat.opacity = 0.08 * sceneState.archOpacity;
            }

            // Mouse parallax pan
            const lerpFactor = isReducedMotion ? 1.0 : 0.07;
            targetX += (mouseX * 0.7 - targetX) * lerpFactor;
            targetY += (mouseY * 0.7 - targetY) * lerpFactor;

            // Camera movement path coordinates mapping
            const finalCamX = sceneState.camX + targetX * 1.2;
            const finalCamY = sceneState.camY - targetY * 1.2;
            camera.position.x += (finalCamX - camera.position.x) * lerpFactor;
            camera.position.y += (finalCamY - camera.position.y) * lerpFactor;
            camera.position.z += (sceneState.camZ - camera.position.z) * lerpFactor;

            camera.rotation.x += ((sceneState.camRotX - targetY * 0.05) - camera.rotation.x) * lerpFactor;
            camera.rotation.y += ((sceneState.camRotY + targetX * 0.05) - camera.rotation.y) * lerpFactor;

            coreGroup.position.x += (sceneState.coreX - coreGroup.position.x) * lerpFactor;
            coreGroup.position.y += (sceneState.coreY - coreGroup.position.y) * lerpFactor;
            coreGroup.position.z += (sceneState.coreZ - coreGroup.position.z) * lerpFactor;

            updateLabels();

            renderer.render(scene, camera);
            requestAnimationFrame(renderScene);
        }

        renderScene();
    }

    // --- 6. SCROLL-ACTIVATED PROCESS TIMELINE (5 STEPS) ---
    initProcessTimeline();

    function initProcessTimeline() {
        const processTrack = document.getElementById('process');
        const steps = document.querySelectorAll('.process-step-node');
        const processBar = document.getElementById('process-bar');

        if (!processTrack || !steps.length || !processBar) return;

        window.addEventListener('scroll', () => {
            const rect = processTrack.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            
            const startScrollY = viewHeight * 0.8;
            const totalScrollableDistance = rect.height + viewHeight * 0.3;
            const currentScrollProgress = startScrollY - rect.top;

            const progress = Math.min(Math.max(currentScrollProgress / totalScrollableDistance, 0), 1);
            
            if (window.innerWidth > 768) {
                processBar.style.width = (progress * 100) + "%";
            }

            // Stagger node triggers sequentially (5 steps)
            const activeStepCount = Math.floor(progress * 6.0);
            steps.forEach((step, idx) => {
                if (idx < activeStepCount) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        });
    }

    // --- 7. MOVIE POSTER CARDS TILT & IMAGE PARALLAX ---
    initProjectMediaParallax();

    function initProjectMediaParallax() {
        if (window.matchMedia('(hover: none)').matches || isReducedMotion) return;

        const cards = document.querySelectorAll('.project-card-wrapper');
        cards.forEach(card => {
            const inner = card.querySelector('.project-card-inner');
            const img = card.querySelector('.project-media-wrapper img');

            if (!inner || !img) return;

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                const maxTilt = 8;
                const rotX = -y * maxTilt;
                const rotY = x * maxTilt;

                inner.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;
                
                // Image parallax
                const imgOffset = 18;
                const moveX = -x * imgOffset;
                const moveY = -y * imgOffset;
                img.style.transform = `scale(1.05) translate3d(${moveX}px, ${moveY}px, 0)`;
            });

            card.addEventListener('mouseleave', () => {
                inner.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                img.style.transform = `scale(1) translate3d(0, 0, 0)`;
            });
        });
    }

    // --- 8. GSAP SCROLL-TRIGGER SECTION REVEALS ---
    function initScrollAnimations() {
        if (isReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        gsap.registerPlugin(ScrollTrigger);

        // Section tags and headers
        const headings = document.querySelectorAll('.section-tag, .section-title, .section-subtitle');
        headings.forEach(heading => {
            gsap.from(heading, {
                scrollTrigger: {
                    trigger: heading,
                    start: 'top 92%',
                    toggleActions: 'play none none none'
                },
                opacity: 0,
                y: 25,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        // Content format cards grid reveal
        gsap.from('.content-format-card', {
            scrollTrigger: {
                trigger: '.content-showcase-grid',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out'
        });

        // Movie poster cards stagger reveal
        gsap.from('.project-card-wrapper', {
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 60,
            duration: 1.0,
            stagger: 0.16,
            ease: 'power3.out'
        });

        // Character cards stagger
        gsap.from('.character-card', {
            scrollTrigger: {
                trigger: '.character-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power2.out'
        });

        // Asymmetric image gallery grid
        gsap.from('.visuals-masonry-item', {
            scrollTrigger: {
                trigger: '.visuals-masonry-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            scale: 0.96,
            y: 40,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out'
        });

        // About cards
        gsap.from('.focus-item', {
            scrollTrigger: {
                trigger: '.about-focus-grid',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 35,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out'
        });

        // Toolkit grid reveal
        gsap.from('.toolkit-card', {
            scrollTrigger: {
                trigger: '.toolkit-grid',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out'
        });

        // Social links block reveal
        gsap.from('.social-block-link', {
            scrollTrigger: {
                trigger: '.social-links-container',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out'
        });

        // Contact info rows
        gsap.from('.contact-detail-row', {
            scrollTrigger: {
                trigger: '.contact-details-list',
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            x: -30,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power2.out'
        });
    }

    // --- 9. CUSTOM CURSOR TRAIL SYSTEM ---
    initCustomCursor();

    function initCustomCursor() {
        if (window.matchMedia('(hover: none)').matches) return;

        const dot = document.getElementById('custom-cursor-dot');
        const ring = document.getElementById('custom-cursor-ring');
        if (!dot || !ring) return;

        let mouseX = -100, mouseY = -100;
        let ringX = -100, ringY = -100;
        let hasMoved = false;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (!hasMoved) {
                dot.style.opacity = '1';
                ring.style.opacity = '1';
                hasMoved = true;
            }

            dot.style.left = mouseX + 'px';
            dot.style.top = mouseY + 'px';
        });

        function animateCursorRing() {
            const lerpFactor = isReducedMotion ? 1.0 : 0.12;
            ringX += (mouseX - ringX) * lerpFactor;
            ringY += (mouseY - ringY) * lerpFactor;

            ring.style.left = ringX + 'px';
            ring.style.top = ringY + 'px';

            requestAnimationFrame(animateCursorRing);
        }
        animateCursorRing();

        // Hover expansions
        const hoverTargets = document.querySelectorAll('a, button, .project-card-inner, .filter-btn, .social-block-link, .visuals-masonry-item, .character-card, .content-format-card');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            target.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });

        document.addEventListener('mouseleave', () => {
            dot.style.opacity = '0';
            ring.style.opacity = '0';
            hasMoved = false;
        });
    }

    // --- 10. CONTACT FORM TRANSMISSION ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('form-name');
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'TRANSMITTING_SECURE_LINK <i class="fa-solid fa-spinner fa-spin" style="margin-left: 0.5rem;"></i>';

            setTimeout(() => {
                showToast(`TRANSMISSION SUCCESSFUL. Thank you, ${nameInput.value}!`);
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            }, 1200);
        });
    }

    // --- 11. BACK TO TOP BUTTON ---
    const backToTopBtn = document.getElementById('back-to-top-btn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- 12. CREATIVE BROADCAST FEED WORKSPACE ---
    initBroadcastFeed();

    function initBroadcastFeed() {
        const editToggle = document.getElementById('feed-edit-toggle');
        const feedGrid = document.getElementById('social-feed-grid');
        const fileInput = document.getElementById('feed-file-input');
        const cardTriggers = document.querySelectorAll('.edit-card-trigger');

        if (!feedGrid || !editToggle || !fileInput) return;

        let activeStorageKey = null;
        let activeImgElement = null;

        // Toggle edit uploader overlays
        editToggle.addEventListener('click', () => {
            const isActive = feedGrid.classList.toggle('feed-edit-active');
            editToggle.classList.toggle('active', isActive);
            editToggle.querySelector('span').textContent = isActive ? 'EDIT_MODE: ON' : 'EDIT_MODE: OFF';
            showToast(isActive ? 'EDIT MODE ENABLED. CLICK ANY CARD COVER TO REPLACE VISUAL.' : 'EDIT MODE DISABLED.');
        });

        // Trigger file input click when click overlay
        cardTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                activeStorageKey = trigger.getAttribute('data-storage-key');
                
                // Find parent card's image
                const card = trigger.closest('.feed-card');
                if (card) {
                    activeImgElement = card.querySelector('.feed-card-media img');
                }
                fileInput.click();
            });
        });

        // Handle image loading and local storage mapping
        fileInput.addEventListener('change', () => {
            const file = fileInput.files[0];
            if (file && activeStorageKey && activeImgElement) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64Data = e.target.result;
                    
                    // Save in local storage
                    localStorage.setItem(activeStorageKey, base64Data);
                    
                    // Update visual source
                    activeImgElement.src = base64Data;
                    
                    showToast('ASSET UPLOADED AND PERSISTED SUCCESSFULLY!');
                };
                reader.readAsDataURL(file);
            }
        });

        // Load persisted assets on boot
        const persistedKeys = [
            { key: 'feed_hero_img', id: 'feed-img-hero' },
            { key: 'feed_card_2_img', id: 'feed-img-2' },
            { key: 'feed_card_3_img', id: 'feed-img-3' },
            { key: 'feed_card_4_img', id: 'feed-img-4' },
            { key: 'feed_card_5_img', id: 'feed-img-5' }
        ];

        persistedKeys.forEach(item => {
            const data = localStorage.getItem(item.key);
            if (data) {
                const img = document.getElementById(item.id);
                if (img) img.src = data;
            }
        });

        // Filter bar triggers
        const filterButtons = document.querySelectorAll('.social-filter-btn');
        const feedCards = document.querySelectorAll('.feed-card');

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterVal = btn.getAttribute('data-social-filter');

                feedCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterVal === 'all' || category === filterVal) {
                        card.style.display = 'flex';
                        gsap.to(card, {
                            opacity: 1,
                            scale: 1,
                            duration: 0.4,
                            ease: "power2.out"
                        });
                    } else {
                        gsap.to(card, {
                            opacity: 0,
                            scale: 0.95,
                            duration: 0.3,
                            ease: "power2.in",
                            onComplete: () => {
                                card.style.display = 'none';
                            }
                        });
                    }
                });
            });
        });

        // Magnetic cursor expanders for uploader cards
        const hoverTargets = document.querySelectorAll('.edit-card-trigger, .social-dock-btn, .social-filter-btn');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            target.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    // --- 13. SANTOSH AI CHATBOT WORKSPACE ---
    initSantoshAI();

    function initSantoshAI() {
        const launcher = document.getElementById('chatbot-launcher');
        const container = document.getElementById('chatbot-container');
        const closeBtn = document.getElementById('chatbot-close-btn');
        const sendBtn = document.getElementById('chatbot-send-btn');
        const inputField = document.getElementById('chatbot-input');
        const messagesArea = document.getElementById('chatbot-messages');

        if (!launcher || !container || !closeBtn || !sendBtn || !inputField || !messagesArea) return;

        let chatInitialized = false;

        // Toggle open / close
        launcher.addEventListener('click', () => {
            const isOpen = container.classList.toggle('open');
            if (isOpen && !chatInitialized) {
                sendWelcomeMessage();
                chatInitialized = true;
            }
            if (isOpen) {
                inputField.focus();
            }
        });

        closeBtn.addEventListener('click', () => {
            container.classList.remove('open');
        });

        // Trigger send on enter key
        inputField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleUserSend();
            }
        });

        sendBtn.addEventListener('click', () => {
            handleUserSend();
        });

        function sendWelcomeMessage() {
            appendMessage("Hi 👋 I'm Santosh's AI Assistant.", "assistant");
            appendMessage("Ask me about his AI content, videos, creative work, AI tools, or collaboration.", "assistant", [
                { text: "VIEW AI CONTENT", type: "action" },
                { text: "MY AI VIDEOS", type: "action" },
                { text: "ABOUT SANTOSH", type: "action" },
                { text: "AI TOOLS", type: "action" },
                { text: "WORK WITH ME", type: "action" }
            ]);
        }

        function handleUserSend() {
            const text = inputField.value.trim();
            if (!text) return;

            // User bubble
            appendMessage(text, "user");
            inputField.value = "";

            // Show typing indicator
            const typingBubble = showTypingIndicator();

            setTimeout(() => {
                // Remove typing indicator
                typingBubble.remove();

                // Compute bot response
                const response = getAIResponse(text);
                appendMessage(response.text, "assistant", response.suggestions);
            }, 1000);
        }

        function appendMessage(text, sender, suggestions = []) {
            const bubble = document.createElement('div');
            bubble.className = `chatbot-bubble ${sender}`;
            
            // Format line breaks and bold tags
            let formattedText = text.replace(/\n/g, '<br>');
            formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            
            bubble.innerHTML = `<p>${formattedText}</p>`;

            // If suggestions are provided, append them below text
            if (suggestions && suggestions.length > 0) {
                const suggWrapper = document.createElement('div');
                suggWrapper.className = 'chatbot-suggestions-wrapper';
                
                suggestions.forEach(item => {
                    const chip = document.createElement('button');
                    chip.className = 'chatbot-suggestion-btn';
                    chip.textContent = item.text;
                    
                    // Bind specific triggers
                    chip.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (item.type === "scroll" && item.target) {
                            const targetEl = document.querySelector(item.target);
                            if (targetEl) {
                                container.classList.remove('open');
                                targetEl.scrollIntoView({ behavior: "smooth" });
                            }
                        } else if (item.type === "action") {
                            // Map buttons to text searches in the chat box
                            inputField.value = item.text;
                            handleUserSend();
                        }
                    });
                    
                    suggWrapper.appendChild(chip);
                });
                
                bubble.appendChild(suggWrapper);
            }

            messagesArea.appendChild(bubble);
            
            // Scroll to bottom
            messagesArea.scrollTop = messagesArea.scrollHeight;
        }

        function showTypingIndicator() {
            const bubble = document.createElement('div');
            bubble.className = 'chatbot-bubble assistant';
            bubble.innerHTML = `
                <div class="typing-indicator-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            `;
            messagesArea.appendChild(bubble);
            messagesArea.scrollTop = messagesArea.scrollHeight;
            return bubble;
        }

        function getAIResponse(input) {
            const query = input.toLowerCase().trim();
            
            // Welcome greets
            if (containsAny(query, ['hi', 'hello', 'hey', 'start', 'greet', 'welcome'])) {
                return {
                    text: "Hello! I am Santosh's AI Assistant. How can I help you explore his creative work today?",
                    suggestions: [
                        { text: "MY AI VIDEOS", type: "action" },
                        { text: "ABOUT SANTOSH", type: "action" }
                    ]
                };
            }
            // Videos
            if (containsAny(query, ['video', 'movie', 'film', 'trailer', 'commercial', 'short', 'chronos', 'digital shift', 'kathmandu'])) {
                return {
                    text: "Santosh has created several outstanding AI videos: \n\n1. **'The Digital Shift'** - An AI cinematic short exploring human and AI integration.\n2. **'Chronos'** - A widescreen sci-fi trailer featuring synthetic clockwork characters.\n3. **'Echoes of Kathmandu'** - A visual documentary of Nepal's heritage merged into cyberpunk styles.\n4. **'Viral Commercial Reel'** - High-conversion social marketing visuals.",
                    suggestions: [
                        { text: "Explore AI videos →", type: "scroll", target: "#videos" },
                        { text: "Contact Santosh →", type: "scroll", target: "#contact" }
                    ]
                };
            }
            // Characters
            if (containsAny(query, ['character', 'actor', 'model', 'avatar', 'archiv', 'vesper', 'wanderer', 'aria'])) {
                return {
                    text: "Santosh designs recurring digital actors with high physical consistency:\n\n* **The Archivist**: Keeper of memories in quantum storage rings.\n* **Vespera**: Synthetic scout mapping deep outer rim anomalies.\n* **The Wanderer**: Autonomous explorer walking alien sands.\n* **Aria**: Biometric singer mapping waves into light colors.",
                    suggestions: [
                        { text: "See AI characters →", type: "scroll", target: "#characters" }
                    ]
                };
            }
            // Tools
            if (containsAny(query, ['tool', 'software', 'technology', 'midjourney', 'runway', 'sdxl', 'stable diffusion', 'elevenlabs', 'suno', 'luma'])) {
                return {
                    text: "Santosh's creative toolkit includes: \n\n* **Video Generation**: Runway Gen-2/3, Luma Dream Machine\n* **Image Creation**: Midjourney v6, Stable Diffusion XL, Magnific AI\n* **Audio & Voice**: ElevenLabs (speech), Suno AI (music)\n* **Editing**: Adobe Premiere Pro, CapCut",
                    suggestions: [
                        { text: "See his AI tools →", type: "scroll", target: "#toolkit" }
                    ]
                };
            }
            // About Santosh
            if (containsAny(query, ['about', 'santosh', 'who is', 'creator', 'location', 'nepal', 'bardiya'])) {
                return {
                    text: "Santosh Kandel is an AI Content Creator based in Bardiya, Nepal. He specializes in turning imaginative ideas into cinematic videos, visuals, character designs, and digital short films using generative models. He acts as a digital creator and art director, not as a programmer.",
                    suggestions: [
                        { text: "Read biography →", type: "scroll", target: "#about" }
                    ]
                };
            }
            // Collaboration
            if (containsAny(query, ['contact', 'hire', 'email', 'phone', 'call', 'collaborat', 'work', 'project'])) {
                return {
                    text: "You can collaborate with Santosh directly:\n\n* **Email**: Santoshkandel232@gmail.com\n* **Phones**: +977 9805192390 (Nepal) or +974 51856031 (Qatar)\n\nFeel free to send a message via the contact form on this page!",
                    suggestions: [
                        { text: "Contact Santosh →", type: "scroll", target: "#contact" }
                    ]
                };
            }
            // Visuals
            if (containsAny(query, ['visual', 'image', 'gallery', 'picture', 'art'])) {
                return {
                    text: "Santosh has a dedicated spatial gallery on the page containing concept pieces like 'Neon Pagoda', 'Biometric Network', and 'Anamorphic Sands'. Click any card to explore.",
                    suggestions: [
                        { text: "See image gallery →", type: "scroll", target: "#visuals" }
                    ]
                };
            }
            // Social Feeds
            if (containsAny(query, ['social', 'facebook', 'linkedin', 'instagram', 'tiktok', 'youtube'])) {
                return {
                    text: "You can follow Santosh Kandel across his social channels: \n\n* **YouTube**: Santosh AI Cinema\n* **Facebook**: @santoshkandel\n* **LinkedIn**: Santosh Kandel\n* **Instagram**: @santosh_kandel",
                    suggestions: [
                        { text: "See social feeds →", type: "scroll", target: "#social" }
                    ]
                };
            }

            // Fallback
            return {
                text: "I don't have that specific information in my database. Feel free to ask about Santosh's AI content, videos, characters, tools, or how to contact him!",
                suggestions: [
                    { text: "ABOUT SANTOSH", type: "action" },
                    { text: "WORK WITH ME", type: "action" }
                ]
            };
        }

        function containsAny(text, keywords) {
            return keywords.some(kw => text.includes(kw));
        }

        // Magnetic cursor triggers
        const chatTargets = document.querySelectorAll('.chatbot-launcher, .chatbot-close-btn, .chatbot-send-btn, .chatbot-suggestion-btn');
        chatTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            target.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

});
