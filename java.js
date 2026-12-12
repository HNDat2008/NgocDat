const DB_URL = "https://hndat-b8007-default-rtdb.asia-southeast1.firebasedatabase.app/";

(function () {
            'use strict';

            /* ---------------------------------------------------------
               1. DỮ LIỆU KỸ NĂNG & DỰ ÁN
               --------------------------------------------------------- */
            const skillsData = [
                { name: 'C++ (STL / Algorithms)', cat: 'core', level: 92, tag: 'Thành thạo', badge: 'C++' },
                { name: 'Java (Core / OOP)', cat: 'core', level: 89, tag: 'Thành thạo', badge: 'JV' },
                { name: 'Python', cat: 'core', level: 90, tag: 'Thành thạo', badge: 'PY' },
                { name: 'JavaScript (ES6+)', cat: 'core', level: 91, tag: 'Thành thạo', badge: 'JS' },
                { name: 'HTML5 & CSS3', cat: 'frontend', level: 94, tag: 'Chuyên sâu', badge: 'UI' },
                { name: 'React & Tailwind CSS', cat: 'frontend', level: 88, tag: 'Nâng cao', badge: 'RE' },
                { name: 'Java Spring Boot', cat: 'backend', level: 86, tag: 'Nâng cao', badge: 'SB' },
                { name: 'Node.js & Express', cat: 'backend', level: 85, tag: 'Nâng cao', badge: 'ND' },
                { name: 'Django / FastAPI', cat: 'backend', level: 86, tag: 'Nâng cao', badge: 'FA' },
                { name: 'SQL (MySQL / PostgreSQL)', cat: 'backend', level: 85, tag: 'Nâng cao', badge: 'SQL' },
                { name: 'MongoDB & Redis', cat: 'backend', level: 82, tag: 'Khá tốt', badge: 'DB' },
                { name: 'Git, Docker & Linux', cat: 'tools', level: 85, tag: 'Nâng cao', badge: 'OPS' }
            ];

            const projectsData = [
                {
                    id: 1,
                    title: 'Hệ thống Quản lý Bán hàng Spring Boot',
                    shortDesc: 'Nền tảng bán hàng & quản lý kho doanh nghiệp xây dựng trên Java Spring Boot và SQL.',
                    desc: 'Hệ thống quản lý bán hàng toàn diện hỗ trợ phân quyền nhân viên, quản lý đơn hàng thời gian thực, kiểm kho tự động và báo cáo doanh thu trực quan.',
                    arch: 'Kiến trúc Layered RESTful API (Spring Boot + Spring Security JWT) kết hợp PostgreSQL, Redis Cache và giao diện SPA.',
                    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
                    features: [
                        'Xác thực & phân quyền người dùng an toàn bằng JWT.',
                        'Tối ưu tốc độ truy vấn tồn kho và hóa đơn nhờ Redis Cache.',
                        'Xuất báo cáo doanh thu theo ngày/tháng tự động.'
                    ],
                    visual: 'spring'
                },
                {
                    id: 2,
                    title: 'Python Data Analytics & AI Assistant',
                    shortDesc: 'Công cụ phân tích dữ liệu, trực quan hóa xu hướng và dự đoán thông minh bằng Python.',
                    desc: 'Ứng dụng Backend Python FastAPI kết hợp các mô hình Machine Learning giúp xử lý dữ liệu lớn, phát hiện bất thường và tóm tắt thông tin tự động.',
                    arch: 'Pipeline xử lý dữ liệu bất đồng bộ với FastAPI, Pandas, Scikit-learn và API Streaming phản hồi nhanh.',
                    tech: ['Python', 'FastAPI', 'Pandas', 'AI / ML', 'MongoDB'],
                    features: [
                        'Tự động làm sạch và phân tích tập dữ liệu CSV/JSON dung lượng lớn.',
                        'Dự đoán xu hướng bằng mô hình học máy với độ chính xác cao.',
                        'Cung cấp REST API tài liệu hóa tự động qua Swagger.'
                    ],
                    visual: 'python'
                },
                {
                    id: 3,
                    title: 'C++ Pathfinding & Mini Game Engine',
                    shortDesc: 'Engine thuật toán tìm đường (A*, Dijkstra) và mô phỏng vật lý 2D hiệu năng cao bằng C++.',
                    desc: 'Dự án tối ưu hóa cấu trúc dữ liệu và thuật toán trong C++ hiện đại, cho phép tạo mê cung động, trực quan hóa tìm đường ngắn nhất ở 60 FPS.',
                    arch: 'Kiến trúc hướng đối tượng (ECS cơ bản) trong C++20 tối ưu bộ nhớ và vòng lặp thời gian thực.',
                    tech: ['C++20', 'STL', 'Algorithms', 'OOP', 'CMake'],
                    features: [
                        'Triển khai chính xác thuật toán A*, Dijkstra, BFS và DFS.',
                        'Quản lý bộ nhớ an toàn bằng Smart Pointers.',
                        'Hiệu năng xử lý hàng nghìn nút đồ thị trong vài mili-giây.'
                    ],
                    visual: 'cpp'
                },
                {
                    id: 4,
                    title: 'DevHub Full-Stack Web App',
                    shortDesc: 'Ứng dụng web quản lý dự án & làm việc nhóm thời gian thực bằng React, Node.js và WebSocket.',
                    desc: 'Nền tảng cộng tác dành cho sinh viên IT theo dõi tiến độ Kanban, trao đổi trực tiếp và tích hợp theo dõi commit Git.',
                    arch: 'MERN Stack (MongoDB, Express, React, Node.js) kết hợp Socket.IO cho đồng bộ dữ liệu tức thì.',
                    tech: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'WebSocket'],
                    features: [
                        'Bảng công việc Kanban kéo thả mượt mà, đồng bộ thời gian thực.',
                        'Hệ thống thông báo tức thì và phòng chat theo từng dự án.',
                        'Giao diện Dark Mode tối ưu cho cả máy tính và điện thoại.'
                    ],
                    visual: 'web'
                }
            ];

            /* ---------------------------------------------------------
               2. HÌNH MINH HỌA INLINE SVG CHO DỰ ÁN (KHÔNG BAO GIỜ LỖI)
               --------------------------------------------------------- */
            function getProjectSVG(type) {
                if (type === 'spring') {
                    return `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="200" fill="#071024"/>
                        <rect x="24" y="24" width="352" height="152" rx="12" fill="#0f172a" stroke="#00f0ff" stroke-opacity="0.4"/>
                        <rect x="42" y="42" width="110" height="14" rx="5" fill="#22c55e" opacity="0.8"/>
                        <rect x="42" y="72" width="96" height="84" rx="8" fill="#1e293b" stroke="#00f0ff" stroke-opacity="0.35"/>
                        <rect x="152" y="72" width="96" height="84" rx="8" fill="#1e293b" stroke="#3b82f6" stroke-opacity="0.35"/>
                        <rect x="262" y="72" width="96" height="84" rx="8" fill="#1e293b" stroke="#a855f7" stroke-opacity="0.35"/>
                        <path d="M62 128 L85 104 L102 118 L124 92" fill="none" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
                        <circle cx="200" cy="112" r="20" fill="#3b82f6" opacity="0.28"/>
                        <text x="200" y="117" text-anchor="middle" fill="#93c5fd" font-family="monospace" font-size="12" font-weight="bold">API</text>
                        <rect x="280" y="96" width="60" height="10" rx="4" fill="#a855f7" opacity="0.7"/>
                        <rect x="280" y="116" width="42" height="10" rx="4" fill="#94a3b8" opacity="0.5"/>
                    </svg>`;
                }
                if (type === 'python') {
                    return `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="200" fill="#0a071a"/>
                        <g stroke="#a855f7" stroke-opacity="0.45" stroke-width="1.5">
                            <line x1="85" y1="55" x2="200" y2="100"/><line x1="85" y1="145" x2="200" y2="100"/>
                            <line x1="315" y1="55" x2="200" y2="100"/><line x1="315" y1="145" x2="200" y2="100"/>
                            <line x1="85" y1="55" x2="85" y2="145"/><line x1="315" y1="55" x2="315" y2="145"/>
                        </g>
                        <circle cx="200" cy="100" r="30" fill="#1e1b4b" stroke="#c084fc" stroke-width="2.5"/>
                        <text x="200" y="106" text-anchor="middle" fill="#f3e8ff" font-family="monospace" font-size="16" font-weight="bold">AI</text>
                        <circle cx="85" cy="55" r="11" fill="#00f0ff"/><circle cx="85" cy="145" r="11" fill="#3b82f6"/>
                        <circle cx="315" cy="55" r="11" fill="#ec4899"/><circle cx="315" cy="145" r="11" fill="#22c55e"/>
                    </svg>`;
                }
                if (type === 'cpp') {
                    return `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                        <rect width="400" height="200" fill="#050b18"/>
                        <g stroke="#1e293b" stroke-width="1">
                            <path d="M40 20 V180 M80 20 V180 M120 20 V180 M160 20 V180 M200 20 V180 M240 20 V180 M280 20 V180 M320 20 V180 M360 20 V180"/>
                            <path d="M20 40 H380 M20 80 H380 M20 120 H380 M20 160 H380"/>
                        </g>
                        <path d="M60 140 L100 140 L100 100 L180 100 L180 60 L260 60 L260 100 L340 100" fill="none" stroke="#00f0ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
                        <rect x="125" y="125" width="30" height="30" rx="5" fill="#334155"/>
                        <rect x="205" y="85" width="30" height="30" rx="5" fill="#334155"/>
                        <circle cx="60" cy="140" r="10" fill="#22c55e"/>
                        <circle cx="340" cy="100" r="10" fill="#ec4899"/>
                    </svg>`;
                }
                return `<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#06121a"/>
                    <rect x="26" y="22" width="348" height="156" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.45"/>
                    <circle cx="46" cy="38" r="4.5" fill="#ef4444"/><circle cx="60" cy="38" r="4.5" fill="#f59e0b"/><circle cx="74" cy="38" r="4.5" fill="#22c55e"/>
                    <rect x="42" y="60" width="96" height="100" rx="8" fill="#1e293b"/>
                    <rect x="152" y="60" width="96" height="100" rx="8" fill="#1e293b"/>
                    <rect x="262" y="60" width="96" height="100" rx="8" fill="#1e293b"/>
                    <rect x="52" y="74" width="76" height="16" rx="4" fill="#00f0ff" opacity="0.65"/>
                    <rect x="162" y="74" width="76" height="16" rx="4" fill="#a855f7" opacity="0.65"/>
                    <rect x="272" y="74" width="76" height="16" rx="4" fill="#22c55e" opacity="0.65"/>
                </svg>`;
            }

            /* ---------------------------------------------------------
               3. TOAST NOTIFICATION & COPY HELPER
               --------------------------------------------------------- */
            function showToast(message) {
                const container = document.getElementById('toast-container');
                if (!container) return;
                const toast = document.createElement('div');
                toast.className = 'toast font-mono';
                toast.textContent = message;
                container.appendChild(toast);
                setTimeout(() => {
                    toast.style.opacity = '0';
                    toast.style.transition = 'opacity 0.3s ease';
                    setTimeout(() => toast.remove(), 300);
                }, 2800);
            }

            function copyToClipboard(text) {
                try {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                    showToast('✓ Đã sao chép: ' + text);
                } catch (err) {
                    showToast('Không thể sao chép tự động.');
                }
            }

            /* ---------------------------------------------------------
               4. MÀN HÌNH LOADING CYBERPUNK HUD (PRELOADER)
               --------------------------------------------------------- */
            let preloaderTimer = null;
            function runPreloader() {
                const preloader = document.getElementById('preloader');
                const logsEl = document.getElementById('boot-logs');
                const barEl = document.getElementById('boot-bar');
                const pctEl = document.getElementById('boot-percent');
                if (!preloader || !logsEl || !barEl || !pctEl) return;

                if (preloaderTimer) clearInterval(preloaderTimer);

                preloader.classList.remove('preloader-hidden', 'preloader-open');
                logsEl.innerHTML = '';
                barEl.style.width = '0%';
                pctEl.textContent = '0%';

                const bootMessages = [
                    { pct: 12, text: '[OK] Mounting C++20 / STL Core...' },
                    { pct: 32, text: '[OK] Loading Java Spring Boot & Python AI...' },
                    { pct: 55, text: '[OK] Initializing JavaScript & Canvas Engine...' },
                    { pct: 78, text: '[OK] Verifying Profile: HA NGOC DAT...' },
                    { pct: 95, text: '[OK] System Ready. Launching Interface...' }
                ];

                let progress = 0;
                let msgIdx = 0;

                preloaderTimer = setInterval(() => {
                    progress += 4;
                    if (progress > 100) progress = 100;

                    barEl.style.width = progress + '%';
                    pctEl.textContent = progress + '%';

                    while (msgIdx < bootMessages.length && progress >= bootMessages[msgIdx].pct) {
                        const line = document.createElement('div');
                        line.textContent = bootMessages[msgIdx].text;
                        line.style.color = msgIdx === bootMessages.length - 1 ? '#4ade80' : '#cbd5e1';
                        logsEl.appendChild(line);
                        msgIdx++;
                    }

                    if (progress >= 100) {
                        clearInterval(preloaderTimer);
                        setTimeout(() => {
                            preloader.classList.add('preloader-open');
                            setTimeout(() => {
                                preloader.classList.add('preloader-hidden');
                            }, 880);
                        }, 220);
                    }
                }, 85); // ~2.2 giây hoàn tất
            }

            /* ---------------------------------------------------------
               5. RENDER SKILLS & PROJECTS + MODAL
               --------------------------------------------------------- */
            function renderSkills(filter) {
                const grid = document.getElementById('skills-grid');
                if (!grid) return;
                const list = filter === 'all' ? skillsData : skillsData.filter(s => s.cat === filter);

                grid.innerHTML = list.map(s => `
                    <div class="glass-card tilt-card skill-card">
                        <div class="skill-top">
                            <div class="skill-info">
                                <div class="skill-icon font-mono accent-text" style="font-weight:700; font-size:13px;">${s.badge}</div>
                                <div>
                                    <div class="skill-name font-display">${s.name}</div>
                                    <div class="skill-tag font-mono">${s.tag}</div>
                                </div>
                            </div>
                            <span class="skill-pct font-mono">${s.level}%</span>
                        </div>
                        <div class="skill-bar-bg">
                            <div class="skill-bar-fill" data-width="${s.level}%"></div>
                        </div>
                    </div>
                `).join('');

                requestAnimationFrame(() => {
                    setTimeout(() => {
                        grid.querySelectorAll('.skill-bar-fill').forEach(bar => {
                            bar.style.width = bar.dataset.width;
                        });
                    }, 60);
                });

                bindCardEffects();
            }

            function renderProjects() {
                const grid = document.getElementById('projects-grid');
                if (!grid) return;
                grid.innerHTML = projectsData.map(p => `
                    <article class="glass-card tilt-card project-card" data-project-id="${p.id}">
                        <div class="project-thumb">
                            ${getProjectSVG(p.visual)}
                            <span class="project-badge font-mono">Xem chi tiết ↗</span>
                        </div>
                        <div class="project-body">
                            <div>
                                <h3 class="project-title font-display">${p.title}</h3>
                                <p class="project-desc">${p.shortDesc}</p>
                            </div>
                            <div class="tag-list font-mono">
                                ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
                            </div>
                        </div>
                    </article>
                `).join('');

                grid.querySelectorAll('.project-card').forEach(card => {
                    card.addEventListener('click', () => {
                        openProjectModal(Number(card.dataset.projectId));
                    });
                });

                bindCardEffects();
            }

            function openProjectModal(id) {
                const p = projectsData.find(item => item.id === id);
                const modal = document.getElementById('project-modal');
                if (!p || !modal) return;

                document.getElementById('modal-title').textContent = p.title;
                document.getElementById('modal-visual').innerHTML = getProjectSVG(p.visual);
                document.getElementById('modal-tags').innerHTML = p.tech.map(t => `<span class="tech-tag font-mono">${t}</span>`).join('');
                document.getElementById('modal-desc').textContent = p.desc;
                document.getElementById('modal-arch').textContent = p.arch;
                document.getElementById('modal-features').innerHTML = p.features.map(f => `<li><span class="accent-text">▹</span><span>${f}</span></li>`).join('');

                modal.classList.add('open');
                document.body.style.overflow = 'hidden';
            }

            function closeProjectModal() {
                const modal = document.getElementById('project-modal');
                if (!modal) return;
                modal.classList.remove('open');
                document.body.style.overflow = '';
            }

            /* ---------------------------------------------------------
               6. HIỆU ỨNG 3D TILT & ÁNH SÁNG SPOTLIGHT THEO CHUỘT
               --------------------------------------------------------- */
            function bindCardEffects() {
                document.querySelectorAll('.glass-card').forEach(card => {
                    card.onmousemove = (e) => {
                        const rect = card.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        card.style.setProperty('--mouse-x', x + 'px');
                        card.style.setProperty('--mouse-y', y + 'px');

                        if (card.classList.contains('tilt-card') && window.innerWidth > 768) {
                            const cx = rect.width / 2;
                            const cy = rect.height / 2;
                            const rx = ((y - cy) / cy) * -5.5;
                            const ry = ((x - cx) / cx) * 5.5;
                            card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`;
                        }
                    };
                    card.onmouseleave = () => {
                        if (card.classList.contains('tilt-card')) {
                            card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
                        }
                    };
                });
            }

            /* ---------------------------------------------------------
               7. THEME SWITCHER & TYPING ANIMATION
               --------------------------------------------------------- */
            function setTheme(theme) {
                document.body.setAttribute('data-theme', theme);
                document.querySelectorAll('[data-theme-btn]').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.themeBtn === theme);
                });
            }

            const typingRoles = [
                'Sinh viên Kỹ thuật Phần mềm',
                'C++ & Java Developer',
                'Python & Backend Engineer',
                'Frontend & UI/UX Enthusiast'
            ];
            let rIdx = 0, cIdx = 0, deleting = false;
            function startTyping() {
                const el = document.getElementById('typewriter');
                if (!el) return;
                const word = typingRoles[rIdx];
                el.textContent = deleting ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);

                let delay = deleting ? 42 : 80;
                if (!deleting && cIdx === word.length) {
                    delay = 1600;
                    deleting = true;
                } else if (deleting && cIdx === 0) {
                    deleting = false;
                    rIdx = (rIdx + 1) % typingRoles.length;
                    delay = 350;
                }
                setTimeout(startTyping, delay);
            }

            /* ---------------------------------------------------------
               8. TERMINAL TƯƠNG TÁC
               --------------------------------------------------------- */
            let matrixMode = false;

            function appendTerm(html) {
                const out = document.getElementById('terminal-output');
                if (!out) return;
                const div = document.createElement('div');
                div.innerHTML = html;
                out.appendChild(div);
                out.scrollTop = out.scrollHeight;
            }

            function executeCommand(raw) {
                const cmd = raw.trim().toLowerCase();
                if (!cmd) return;

                appendTerm(`<span style="color:#4ade80;">dat@portfolio:~$</span> <span style="color:#fff;">${cmd}</span>`);

                if (cmd === 'clear') {
                    const out = document.getElementById('terminal-output');
                    if (out) out.innerHTML = '';
                    return;
                }

                switch (cmd) {
                    case 'help':
                        appendTerm(`<div style="padding-left:10px; border-left:2px solid var(--accent); color:#cbd5e1;">
                            <b style="color:var(--accent);">about</b>    - Giới thiệu về Hà Ngọc Đạt<br>
                            <b style="color:var(--accent);">skills</b>   - Danh sách kỹ năng lập trình<br>
                            <b style="color:var(--accent);">projects</b> - Các dự án tiêu biểu<br>
                            <b style="color:var(--accent);">contact</b>  - SĐT &amp; Email liên hệ<br>
                            <b style="color:#4ade80;">matrix</b>   - Bật/Tắt hiệu ứng nền Matrix Rain<br>
                            <b style="color:#fbbf24;">reboot</b>   - Chạy lại màn hình Loading HUD<br>
                            <b style="color:#f87171;">clear</b>    - Xóa màn hình terminal
                        </div>`);
                        break;
                    case 'about':
                        appendTerm(`<div>👨‍💻 <strong style="color:#fff;">Hà Ngọc Đạt</strong> — Sinh viên Kỹ thuật Phần mềm | Full-Stack &amp; Systems Developer. Đam mê C++, Java, Python và kiến trúc web hiện đại.</div>`);
                        break;
                    case 'skills':
                        appendTerm(`<div style="color:#7dd3fc;">[Core] C++, Java, Python, JavaScript (ES6+)<br>[Frontend] HTML5, CSS3, React, Tailwind CSS<br>[Backend &amp; DB] Spring Boot, Node.js, Django/FastAPI, SQL, MongoDB<br>[Tools] Git, Docker, Linux</div>`);
                        break;
                    case 'projects':
                        appendTerm(`<div>1. Hệ thống Quản lý Bán hàng Spring Boot<br>2. Python Data Analytics &amp; AI Assistant<br>3. C++ Pathfinding &amp; Mini Game Engine<br>4. DevHub Full-Stack Web App</div>`);
                        break;
                    case 'contact':
                        appendTerm(`<div style="color:#4ade80;">📞 SĐT: 0935009614<br>📧 Email: hangocdat401@gmail.com</div>`);
                        break;
                    case 'matrix':
                        matrixMode = !matrixMode;
                        if (matrixMode) {
                            setTheme('green');
                            appendTerm(`<div style="color:#4ade80; font-weight:700;">⚡ MATRIX RAIN ACTIVATED! (Gõ 'matrix' lần nữa để tắt)</div>`);
                        } else {
                            appendTerm(`<div style="color:var(--accent);">✨ Đã quay lại chế độ mạng lưới hạt Particle Network.</div>`);
                        }
                        break;
                    case 'reboot':
                        appendTerm(`<div style="color:#fbbf24;">🔄 Đang khởi động lại hệ thống...</div>`);
                        setTimeout(runPreloader, 300);
                        break;
                    default:
                        appendTerm(`<div style="color:#f87171;">Lệnh '${cmd}' không hợp lệ. Gõ <strong style="color:#fff;">help</strong> để xem danh sách lệnh.</div>`);
                }
            }

            /* ---------------------------------------------------------
               9. CANVAS NỀN: PARTICLE NETWORK + MATRIX RAIN
               --------------------------------------------------------- */
            function initCanvas() {
                const canvas = document.getElementById('bg-canvas');
                if (!canvas) return;
                const ctx = canvas.getContext('2d');
                let w = 0, h = 0;
                let particles = [];
                let drops = [];
                const mouse = { x: -999, y: -999 };
                const chars = '01C++JAVAPYTHONJS<>/{}[]$#@';

                function resize() {
                    w = canvas.width = window.innerWidth;
                    h = canvas.height = window.innerHeight;
                    const count = Math.min(75, Math.floor((w * h) / 16000));
                    particles = Array.from({ length: count }, () => ({
                        x: Math.random() * w,
                        y: Math.random() * h,
                        vx: (Math.random() - 0.5) * 0.65,
                        vy: (Math.random() - 0.5) * 0.65,
                        r: Math.random() * 1.8 + 1
                    }));
                    const cols = Math.floor(w / 18);
                    drops = Array.from({ length: cols }, () => Math.random() * -40);
                }

                window.addEventListener('resize', resize);
                window.addEventListener('mousemove', e => {
                    mouse.x = e.clientX;
                    mouse.y = e.clientY;
                });
                resize();

                function animate() {
                    const accentRgb = getComputedStyle(document.body).getPropertyValue('--accent-rgb').trim() || '0, 240, 255';

                    if (matrixMode) {
                        ctx.fillStyle = 'rgba(3, 15, 10, 0.08)';
                        ctx.fillRect(0, 0, w, h);
                        ctx.fillStyle = `rgb(${accentRgb})`;
                        ctx.font = '14px JetBrains Mono, monospace';
                        for (let i = 0; i < drops.length; i++) {
                            const ch = chars[Math.floor(Math.random() * chars.length)];
                            ctx.fillText(ch, i * 18, drops[i] * 18);
                            if (drops[i] * 18 > h && Math.random() > 0.975) drops[i] = 0;
                            drops[i]++;
                        }
                    } else {
                        ctx.clearRect(0, 0, w, h);
                        for (let i = 0; i < particles.length; i++) {
                            const p = particles[i];
                            p.x += p.vx;
                            p.y += p.vy;
                            if (p.x < 0 || p.x > w) p.vx *= -1;
                            if (p.y < 0 || p.y > h) p.vy *= -1;

                            ctx.beginPath();
                            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                            ctx.fillStyle = `rgba(${accentRgb}, 0.65)`;
                            ctx.fill();

                            for (let j = i + 1; j < particles.length; j++) {
                                const q = particles[j];
                                const dx = p.x - q.x;
                                const dy = p.y - q.y;
                                const dist = Math.hypot(dx, dy);
                                if (dist < 130) {
                                    ctx.beginPath();
                                    ctx.moveTo(p.x, p.y);
                                    ctx.lineTo(q.x, q.y);
                                    ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - dist / 130) * 0.22})`;
                                    ctx.lineWidth = 1;
                                    ctx.stroke();
                                }
                            }

                            const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                            if (md < 160) {
                                ctx.beginPath();
                                ctx.moveTo(p.x, p.y);
                                ctx.lineTo(mouse.x, mouse.y);
                                ctx.strokeStyle = `rgba(${accentRgb}, ${(1 - md / 160) * 0.45})`;
                                ctx.lineWidth = 1.2;
                                ctx.stroke();
                            }
                        }
                    }
                    requestAnimationFrame(animate);
                }
                animate();
            }

            /* ---------------------------------------------------------
               10. SCROLL REVEAL, COUNTERS & SỰ KIỆN KHỞI TẠO
               --------------------------------------------------------- */
            function initScrollEffects() {
                const progressEl = document.getElementById('scroll-progress');
                window.addEventListener('scroll', () => {
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
                    if (progressEl) progressEl.style.width = pct + '%';
                });

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            entry.target.querySelectorAll('.counter').forEach(counter => {
                                if (counter.dataset.done) return;
                                counter.dataset.done = '1';
                                const target = Number(counter.dataset.target);
                                let current = 0;
                                const step = Math.max(1, Math.ceil(target / 35));
                                const timer = setInterval(() => {
                                    current += step;
                                    if (current >= target) {
                                        counter.textContent = target;
                                        clearInterval(timer);
                                    } else {
                                        counter.textContent = current;
                                    }
                                }, 30);
                            });
                        }
                    });
                }, { threshold: 0.12 });

                document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
            }

            window.addEventListener('load', () => {
                runPreloader();
                initCanvas();
                startTyping();
                renderSkills('all');
                renderProjects();
                bindCardEffects();
                initScrollEffects();

                // Bộ lọc kỹ năng
                document.querySelectorAll('#skill-filters .filter-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        document.querySelectorAll('#skill-filters .filter-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        renderSkills(btn.dataset.filter);
                    });
                });

                // Đổi theme
                document.querySelectorAll('[data-theme-btn]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        setTheme(btn.dataset.themeBtn);
                        showToast('Đã đổi bảng màu giao diện!');
                    });
                });

                // Nút Reboot & Matrix trên Navbar
                const rebootBtn = document.getElementById('reboot-btn');
                if (rebootBtn) rebootBtn.addEventListener('click', runPreloader);

                const matrixBtn = document.getElementById('matrix-toggle-btn');
                if (matrixBtn) {
                    matrixBtn.addEventListener('click', () => {
                        matrixMode = !matrixMode;
                        if (matrixMode) setTheme('green');
                        showToast(matrixMode ? 'Đã bật chế độ Matrix Rain!' : 'Đã quay lại Particle Network!');
                    });
                }

                // Menu Mobile
                const mobileToggle = document.getElementById('mobile-toggle');
                const mobileMenu = document.getElementById('mobile-menu');
                if (mobileToggle && mobileMenu) {
                    mobileToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
                    mobileMenu.querySelectorAll('a').forEach(a => {
                        a.addEventListener('click', () => mobileMenu.classList.remove('open'));
                    });
                }

                // Terminal form & chips
                const termForm = document.getElementById('terminal-form');
                const termInput = document.getElementById('terminal-input');
                if (termForm && termInput) {
                    termForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        executeCommand(termInput.value);
                        termInput.value = '';
                    });
                }
                document.querySelectorAll('.chip-btn').forEach(chip => {
                    chip.addEventListener('click', () => executeCommand(chip.dataset.cmd));
                });

                // Modal đóng bằng nút X, nền tối hoặc phím ESC
                const modalClose = document.getElementById('modal-close');
                const modalBackdrop = document.getElementById('project-modal');
                if (modalClose) modalClose.addEventListener('click', closeProjectModal);
                if (modalBackdrop) {
                    modalBackdrop.addEventListener('click', (e) => {
                        if (e.target === modalBackdrop) closeProjectModal();
                    });
                }
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') closeProjectModal();
                });

                // Nút Copy SĐT & Email
                document.querySelectorAll('[data-copy]').forEach(btn => {
                    btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy));
                });

                // Form liên hệ
                const contactForm = document.getElementById('contact-form');
                if (contactForm) {
                    contactForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const name = document.getElementById('c-name').value.trim();
                        const email = document.getElementById('c-email').value.trim();
                        const msg = document.getElementById('c-msg').value.trim();
                        if (!name || !email || !msg) {
                            showToast('Vui lòng điền đầy đủ thông tin bắt buộc!');
                            return;
                        }
                        showToast('✓ Đã gửi tin nhắn tới Hà Ngọc Đạt thành công!');
                        contactForm.reset();
                    });
                }
            });
        })();