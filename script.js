// -------------------------
// 1. MOBILE NAVIGATION
// -------------------------
const mobileBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// -------------------------
// 2. THREE.JS INITIALIZATION (Subtle Background)
// -------------------------
const container = document.getElementById('webgl-container');
if(container) {
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0c0c0e, 0.02);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Subtle Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x4da6ff, 0.5);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xb400ff, 0.3);
    fillLight.position.set(-5, -5, 2);
    scene.add(fillLight);

    // Particles (Dust/Stars)
    const particlesGeo = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 40; 
        posArray[i+1] = (Math.random() - 0.5) * 40; 
        posArray[i+2] = (Math.random() - 0.5) * 30 - 10;
    }
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({ 
        size: 0.03, 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.2, 
        blending: THREE.AdditiveBlending 
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // Minimal floating geometry
    const geomGroup = new THREE.Group();
    scene.add(geomGroup);
    
    const mat = new THREE.MeshStandardMaterial({ 
        color: 0x222222, 
        metalness: 0.8, 
        roughness: 0.2, 
        transparent: true, 
        opacity: 0.15,
        wireframe: true
    });
    
    for(let i=0; i<3; i++) {
        const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(Math.random() * 2 + 1, 0), mat);
        mesh.position.set((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 15, -10 - Math.random() * 5);
        mesh.userData = {
            rx: (Math.random() - 0.5) * 0.01,
            ry: (Math.random() - 0.5) * 0.01
        };
        geomGroup.add(mesh);
    }

    // Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) * 0.0005;
        mouseY = (event.clientY - windowHalfY) * 0.0005;
    });

    const clock = new THREE.Clock();
    function animate() {
        requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        targetX = mouseX * 2;
        targetY = mouseY * 2;
        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (-targetY - camera.position.y) * 0.05;

        particlesMesh.rotation.y = time * 0.01;
        particlesMesh.rotation.x = time * 0.005;
        
        geomGroup.children.forEach(child => {
            child.rotation.x += child.userData.rx;
            child.rotation.y += child.userData.ry;
        });

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// -------------------------
// 3. GSAP ANIMATIONS
// -------------------------
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle fade-up for section contents
    const animatedElements = document.querySelectorAll('.section-heading, .section-sub, .cap-card, .use-case-card, .project-card, .step, .contact-box');
    
    animatedElements.forEach(el => {
        gsap.fromTo(el, 
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });
}

// -------------------------
// 4. CHATBOT LOGIC
// -------------------------
document.addEventListener('DOMContentLoaded', () => {
    const chatBtn = document.getElementById('chatbot-button');
    const chatWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatBody = document.getElementById('chatbot-body');
    const quickActions = document.querySelectorAll('.quick-action');

    // Toggle chat
    if (chatBtn && chatWindow) {
        chatBtn.addEventListener('click', () => {
            chatWindow.classList.toggle('hidden');
            if (!chatWindow.classList.contains('hidden') && typeof init3DAvatar === 'function') init3DAvatar();
        });

        chatClose.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
        });
    }

    // Handle sending messages
    const addMessage = (text, sender = 'user') => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message ' + sender;
        msgDiv.innerHTML = '<div class="msg-content">' + text + '</div>';
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const handleSend = () => {
        const val = chatInput.value.trim();
        if (val) {
            addMessage(val, 'user');
            chatInput.value = '';
            
            // Simulated AI Response (Placeholder for future API)
            setTimeout(() => {
                addMessage("Thanks for reaching out! I'm a simulated assistant right now, but I'll soon be fully connected to help you with AI content, automation workflows, and exploring Solo Yatri's creative capabilities.", 'bot');
            }, 1000);
        }
    };

    if (chatSend && chatInput) {
        chatSend.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }

    // Quick Actions
    if (quickActions) {
        quickActions.forEach(btn => {
            btn.addEventListener('click', () => {
                addMessage(btn.innerText, 'user');
                setTimeout(() => {
                    addMessage('Great choice! I can tell you more about ' + btn.innerText.replace(/[^\w\s]/g, '').trim() + ' or assist you in starting a project once my API is connected.', 'bot');
                }, 800);
            });
        });
    }
});


// -------------------------
// 5. 3D AVATAR LOGIC
// -------------------------
let avatarScene, avatarCamera, avatarRenderer, avatarModel, avatarMixer;
let avatarLoaded = false;
let avatarClock = new THREE.Clock();
let avatarMouseX = 0;
let avatarMouseY = 0;

function init3DAvatar() {
    if (avatarLoaded) return;
    avatarLoaded = true;

    const container = document.getElementById("chat-3d-avatar-container");
    if (!container) return;

    // Check WebGL support
    try {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (!ctx) throw new Error("WebGL not supported");
    } catch (e) {
        console.warn("WebGL fallback");
        return;
    }

    avatarScene = new THREE.Scene();

    const rect = container.getBoundingClientRect();
    avatarCamera = new THREE.PerspectiveCamera(45, rect.width / rect.height, 0.1, 100);
    // Position camera closer to face
    avatarCamera.position.set(0, 0, 1.5);

    avatarRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    avatarRenderer.setSize(rect.width, rect.height);
    avatarRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    avatarRenderer.outputEncoding = THREE.sRGBEncoding;
    avatarRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(avatarRenderer.domElement);

    // Fade out fallback image
    const fallbackImg = document.getElementById("chat-avatar-fallback");
    if (fallbackImg) fallbackImg.style.opacity = "0";

    // Lighting (Premium, subtle blue/gold)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    avatarScene.add(ambientLight);

    const blueLight = new THREE.DirectionalLight(0x4da6ff, 1.2);
    blueLight.position.set(-2, 2, 2);
    avatarScene.add(blueLight);

    const goldLight = new THREE.DirectionalLight(0xffb74d, 0.8);
    goldLight.position.set(2, -1, 1);
    avatarScene.add(goldLight);
    
    const fillLight = new THREE.PointLight(0xffffff, 0.3);
    fillLight.position.set(0, 1.5, 2);
    avatarScene.add(fillLight);

    const loader = new THREE.GLTFLoader();
    // Load local asset
    loader.load("assets/ai_assistant.glb", (gltf) => {
        avatarModel = gltf.scene;
        
        // Adjust Michelle model scale and position so head is in frame
        avatarModel.scale.set(1.4, 1.4, 1.4);
        avatarModel.position.set(0, -2.0, 0); 
        
        // Enhance materials
        avatarModel.traverse((child) => {
            if (child.isMesh) {
                child.material.roughness = 0.4;
                child.material.metalness = 0.2;
                if(child.material.name.includes("Skin") || child.material.name.includes("face") || child.material.name.toLowerCase().includes("skin")) {
                    child.material.roughness = 0.3;
                }
            }
        });

        avatarScene.add(avatarModel);

        if (gltf.animations && gltf.animations.length > 0) {
            avatarMixer = new THREE.AnimationMixer(avatarModel);
            const action = avatarMixer.clipAction(gltf.animations[0]);
            action.play();
        }

        animateAvatar();
    }, undefined, (error) => {
        console.error("Failed to load 3D avatar:", error);
        if (fallbackImg) fallbackImg.style.opacity = "1";
    });

    document.addEventListener("mousemove", (event) => {
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        avatarMouseX = (event.clientX - windowHalfX) * 0.001;
        avatarMouseY = (event.clientY - windowHalfY) * 0.001;
    });
}

function animateAvatar() {
    requestAnimationFrame(animateAvatar);
    const delta = avatarClock.getDelta();
    const time = avatarClock.getElapsedTime();

    if (avatarMixer) avatarMixer.update(delta);

    if (avatarModel) {
        // Idle animation
        const targetRotY = avatarMouseX * 0.5;
        const targetRotX = avatarMouseY * 0.3;
        
        // Very subtle breathing movement (y position)
        const breatheY = Math.sin(time * 1.0) * 0.01;
        
        // Smooth interpolation
        avatarModel.rotation.y += (targetRotY - avatarModel.rotation.y) * 0.05;
        avatarModel.rotation.x += (targetRotX - avatarModel.rotation.x) * 0.05;
        
        // Subtle head movement offset
        avatarModel.position.y = -2.0 + breatheY;
    }

    avatarRenderer.render(avatarScene, avatarCamera);
}





// -------------------------
// 6. 3D NEPAL FLAG LOGIC
// -------------------------
function init3DNepalFlag() {
    const container = document.getElementById("hero-nepal-flag-container");
    if (!container) return;
    
    try {
        const canvas = document.createElement("canvas");
        if (!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))) return;
    } catch(e) { return; }

    const scene = new THREE.Scene();
    const rect = container.getBoundingClientRect();
    const camera = new THREE.PerspectiveCamera(40, rect.width / rect.height, 0.1, 10);
    camera.position.set(0, 0, 2.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Add subtle shadow capability
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    // Premium cinematic lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(-2, 3, 4);
    
    scene.add(dirLight);
    
    const backLight = new THREE.DirectionalLight(0x4da6ff, 0.5);
    backLight.position.set(2, -1, -2);
    scene.add(backLight);

    // Plane Geometry for cloth
    const geometry = new THREE.PlaneGeometry(1.0, 1.22, 40, 40);
    const pos = geometry.attributes.position;
    const initialZ = new Float32Array(pos.count);
    for(let i=0; i<pos.count; i++) initialZ[i] = pos.getZ(i);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load("data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiIHdpZHRoPSI3MjYiIGhlaWdodD0iODg1IiB2aWV3Qm94PSItMTcuNTgyIC00LjY2NCA3MS41NzEgODcuMjQ2Ij4KPHRpdGxlPkZsYWcgb2YgTmVwYWw8L3RpdGxlPgo8IS0tIENvZGluZyBhY2NvcmRpbmcgdG8gdGhlIG9mZmljaWFsIGNvbnN0cnVjdGlvbiBpbiAmcXVvdDtDb25zdGl0dXRpb24gb2YgdGhlIEtpbmdkb20gb2YgTmVwYWwsIEFydGljbGUgNSwgU2NoZWR1bGUgMSZxdW90OywgYWRvcHRlZCBpbiBOb3ZlbWJlciAxOTkwIC0tPgo8dXNlIHhsaW5rOmhyZWY9IiNhIiBzdHJva2U9IiMwMDM4OTMiIHN0cm9rZS13aWR0aD0iNS4xNjUiLz48cGF0aCBpZD0iYSIgZD0iTSAtMTUsMzcuNTczNTkzMTI4OCBoIDYwIEwgLTE1LDAgdiA4MCBoIDYwIEwgLTE1LDIwIHoiIGZpbGw9IiNEQzE0M0MiLz48ZyBmaWxsPSIjZmZmIj48cGF0aCBkPSJNIC0xMS45NTAyNzY5NDMxLDIzLjQ4MzQ5NTcwNTUgQSAxMi44NDAwOTc0MjMzLDEyLjg0MDA5NzQyMzMgMCAwLDAgMTEuOTUwMjc2OTQzMSwyMy40ODM0OTU3MDU1IEEgMTEuOTUwMjc2OTQzMSAxMS45NTAyNzY5NDMxIDAgMCwxIC0xMS45NTAyNzY5NDMxLDIzLjQ4MzQ5NTcwNTUiLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDI5LjA0NSkgc2NhbGUoNS41NjEwNikiPjxjaXJjbGUgcj0iMSIvPjxnIGlkPSJkIj48ZyBpZD0iYyI+PHBhdGggaWQ9ImIiIGQ9Ik0gMC4xOTUwOTAzMjIwMTYsLTAuOTgwNzg1MjgwNDAzIEwgMCwtMS4zODg3ODQxMDk3NTAgTCAtMC4xOTUwOTAzMjIwMTYsLTAuOTgwNzg1MjgwNDAzIiB0cmFuc2Zvcm09InJvdGF0ZSgxMS4yNSkiLz48dXNlIHhsaW5rOmhyZWY9IiNiIiB0cmFuc2Zvcm09InJvdGF0ZSgyMi41KSIvPjx1c2UgeGxpbms6aHJlZj0iI2IiIHRyYW5zZm9ybT0icm90YXRlKDQ1KSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNjIiB0cmFuc2Zvcm09InJvdGF0ZSg2Ny41KSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNkIiB0cmFuc2Zvcm09InNjYWxlKC0xIDEpIi8+PC9nPjxnIHRyYW5zZm9ybT0ibWF0cml4KDguMTQzNCAwIDAgOC4xNDM0IDAgNTguNzg3KSI+PGNpcmNsZSByPSIxIi8+PGcgaWQ9ImciPjxnIGlkPSJmIj48cGF0aCBpZD0iZSIgZD0iTSAwLjI1ODgxOTA0NTEwMywwLjk2NTkyNTgyNjI4OSBMIDAsMS41NzY3NDkyODU1MzcgTCAtMC4yNTg4MTkwNDUxMDMsMC45NjU5MjU4MjYyODkiLz48dXNlIHhsaW5rOmhyZWY9IiNlIiB0cmFuc2Zvcm09InJvdGF0ZSgxODApIi8+PC9nPjx1c2UgeGxpbms6aHJlZj0iI2YiIHRyYW5zZm9ybT0icm90YXRlKDkwKSIvPjwvZz48dXNlIHhsaW5rOmhyZWY9IiNnIiB0cmFuc2Zvcm09InJvdGF0ZSgzMCkiLz48dXNlIHhsaW5rOmhyZWY9IiNnIiB0cmFuc2Zvcm09InJvdGF0ZSg2MCkiLz48L2c+PC9nPgo8L3N2Zz4=", (texture) => {
        texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
        // Prevent color distortion
        texture.encoding = THREE.sRGBEncoding;
        
        const material = new THREE.MeshStandardMaterial({
            map: texture,
            transparent: true,
            side: THREE.DoubleSide,
            roughness: 0.9,
            metalness: 0.1,
            alphaTest: 0.05,
            depthWrite: false,
            depthTest: false
        });

        const flag = new THREE.Mesh(geometry, material);
        
        
        // Gentle rotation for 3D depth
        flag.rotation.y = Math.PI / 8;
        flag.rotation.z = -0.02;
        scene.add(flag);

        const clock = new THREE.Clock();

        function animateFlag() {
            requestAnimationFrame(animateFlag);
            const time = clock.getElapsedTime();

            // Realistic cloth simulation
            for(let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                // Anchor left side exactly where the flagpole would be (x = -0.5)
                const anchorWeight = Math.max(0, (x + 0.5)); 
                
                // Natural fabric folds and wind ripples
                const wave1 = Math.sin(x * 6 - time * 1.5) * 0.06;
                const wave2 = Math.sin(x * 12 - time * 2.5) * 0.02;
                const wave3 = Math.cos(pos.getY(i) * 5 - time * 1.0) * 0.02;
                
                pos.setZ(i, initialZ[i] + (wave1 + wave2 + wave3) * anchorWeight);
            }
            pos.needsUpdate = true;
            geometry.computeVertexNormals();

            // Very subtle floating
            flag.position.y = Math.sin(time * 1.5) * 0.02;

            renderer.render(scene, camera);
        }
        animateFlag();
        window.addEventListener('resize', () => {
            const newRect = container.getBoundingClientRect();
            camera.aspect = newRect.width / newRect.height;
            camera.updateProjectionMatrix();
            renderer.setSize(newRect.width, newRect.height);
        });
    });
}
document.addEventListener("DOMContentLoaded", init3DNepalFlag);







