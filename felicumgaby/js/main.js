// JavaScript para las sorpresas de Gaby

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. RELOJ EN TIEMPO REAL ---
    const dateTimeContainer = document.getElementById('date-time-container');

    function updateDateTime() {
        const now = new Date();
        const date = now.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const time = now.toLocaleTimeString('es-ES');
        dateTimeContainer.textContent = `${date} ${time}`;
    }

    // Actualizar inmediatamente y luego cada segundo
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // --- 2. ANIMACIÓN DE CONFETI EN CANVAS ---
    const canvas = document.getElementById('birthday-canvas');
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 150;
    const colors = ['#f1c40f', '#e74c3c', '#3498db', '#2ecc71', '#9b59b6', '#1abc9c', '#e84393'];

    function createParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height - height, // Empezar desde arriba, fuera de la pantalla
                vx: Math.random() * 4 - 2, // Velocidad horizontal
                vy: Math.random() * 5 + 2, // Velocidad vertical (caída)
                radius: Math.random() * 5 + 2,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function update() {
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            // Si la partícula sale por abajo, la reiniciamos arriba
            if (p.y > height + p.radius) {
                p.x = Math.random() * width;
                p.y = -p.radius;
            }
            // Si sale por los lados, la reiniciamos
            if (p.x < -p.radius || p.x > width + p.radius) {
                p.x = Math.random() * width;
                p.y = -p.radius;
            }
        });
    }

    function animate() {
        draw();
        update();
        requestAnimationFrame(animate);
    }

    createParticles();
    animate();
});
