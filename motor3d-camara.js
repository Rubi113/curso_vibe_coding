/**
 * Módulo de Cámara 3D
 * Gestiona los ángulos predefinidos y la rotación libre arrastrando con el mouse.
 */
document.addEventListener('DOMContentLoaded', () => {
    const assembly = document.getElementById('motor-assembly');
    const scene = document.getElementById('scene-3d');
    const camButtons = document.querySelectorAll('.cam-btn');

    let rotX = -22;
    let rotY = -36;
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    const presets = {
        iso:  { x: -22, y: -36 },
        top:  { x: -68, y: -15 },
        side: { x: -8,  y: -85 }
    };

    function applyRotation() {
        assembly.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }

    // Botones de vista predefinida
    camButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            camButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const view = btn.dataset.cam;
            if (presets[view]) {
                rotX = presets[view].x;
                rotY = presets[view].y;
                assembly.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
                applyRotation();
            }
        });
    });

    // Rotación libre con clic y arrastre sobre el visor 3D
    scene.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        assembly.style.transition = 'none';
        camButtons.forEach(b => b.classList.remove('active'));
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;

        rotY += deltaX * 0.45;
        rotX -= deltaY * 0.45;
        rotX = Math.max(-85, Math.min(25, rotX)); // Limita el giro vertical

        applyRotation();
        startX = e.clientX;
        startY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });
});
