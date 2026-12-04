/**
 * Módulo de Simulación Paramétrica
 * Conecta los controles laterales con las etiquetas 3D y las variables físicas CSS.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Sliders
    const sliderTemp = document.getElementById('slider-temp');
    const sliderVib  = document.getElementById('slider-vib');
    const sliderHum  = document.getElementById('slider-hum');
    const btnReset   = document.getElementById('btn-reset');

    // Textos en el panel lateral
    const valTemp = document.getElementById('val-temp');
    const valVib  = document.getElementById('val-vib');
    const valHum  = document.getElementById('val-hum');

    // Etiquetas flotantes en el motor 3D
    const tagTemp = document.getElementById('tag-temp');
    const tagVib  = document.getElementById('tag-vib');
    const tagHum  = document.getElementById('tag-hum');

    // Elementos físicos del motor
    const motorBody   = document.getElementById('motor-body');
    const rpmDisplay  = document.getElementById('rpm-display');
    const statusBox   = document.getElementById('sim-status-box');
    const statusTitle = document.getElementById('sim-status-title');
    const statusDesc  = document.getElementById('sim-status-desc');

    const DEFAULTS = { temp: 68.4, vib: 2.35, hum: 44.0 };

    function updateSimulation() {
        const temp = parseFloat(sliderTemp.value);
        const vib  = parseFloat(sliderVib.value);
        const hum  = parseFloat(sliderHum.value);

        // 1. Actualizar valores numéricos en panel y en el modelo 3D
        valTemp.textContent = `${temp.toFixed(1)} °C`;
        tagTemp.textContent = `${temp.toFixed(1)} °C`;

        valVib.textContent  = `${vib.toFixed(2)} mm/s`;
        tagVib.textContent  = `${vib.toFixed(2)} mm/s`;

        valHum.textContent  = `${hum.toFixed(1)} %`;
        tagHum.textContent  = `${hum.toFixed(1)} %`;

        // 2. Modificar variables CSS de movimiento (vibración real en el motor 3D)
        const amplitude = (vib * 0.65).toFixed(2);
        const vibSpeed  = Math.max(0.04, 0.22 - (vib * 0.018)).toFixed(3);
        document.documentElement.style.setProperty('--vib-amplitude', `${amplitude}px`);
        document.documentElement.style.setProperty('--vib-speed', `${vibSpeed}s`);

        // 3. Efecto térmico visual en la carcasa
        if (temp >= 85) {
            motorBody.classList.add('overheat');
        } else {
            motorBody.classList.remove('overheat');
        }

        // 4. Ajuste simulado de RPM según carga/vibración
        const simulatedRpm = Math.round(1765 - (vib * 6) - (temp > 85 ? (temp - 85) * 4 : 0));
        rpmDisplay.innerHTML = `<span class="dot"></span> ${simulatedRpm.toLocaleString()} RPM`;

        // 5. Evaluación de estado diagnóstico
        statusBox.className = 'sim-status-box';
        if (temp >= 95 || vib >= 7.0 || hum >= 85) {
            statusBox.classList.add('danger');
            statusTitle.textContent = 'Estado: Alerta Crítica';
            statusDesc.textContent  = 'Umbral de seguridad excedido. Se recomienda paro preventivo.';
        } else if (temp >= 85 || vib >= 4.5 || hum >= 70) {
            statusBox.classList.add('warning');
            statusTitle.textContent = 'Estado: Precaución';
            statusDesc.textContent  = 'Parámetros elevados detectados en el monitoreo del motor.';
        } else {
            statusBox.classList.add('normal');
            statusTitle.textContent = 'Estado: Operación Óptima';
            statusDesc.textContent  = 'Todos los parámetros se encuentran dentro del rango nominal.';
        }
    }

    sliderTemp.addEventListener('input', updateSimulation);
    sliderVib.addEventListener('input', updateSimulation);
    sliderHum.addEventListener('input', updateSimulation);

    btnReset.addEventListener('click', () => {
        sliderTemp.value = DEFAULTS.temp;
        sliderVib.value  = DEFAULTS.vib;
        sliderHum.value  = DEFAULTS.hum;
        updateSimulation();
    });

    // Inicializar estado
    updateSimulation();
});
