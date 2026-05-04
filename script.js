const canvas = document.getElementById('polarCanvas');
const ctx = canvas.getContext('2d');
const rInput = document.getElementById('r-input');
const thetaInput = document.getElementById('theta-input');
const rVal = document.getElementById('r-val');
const thetaVal = document.getElementById('theta-val');
const curveSelect = document.getElementById('curve-select');

const width = canvas.width;
const height = canvas.height;
const originX = width / 2;
const originY = height / 2;
const scale = 25;

function degToRad(degrees) {
    return degrees * (Math.PI / 180);
}

function drawGrid() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;

    for (let r = 1; r <= 12; r++) {
        ctx.beginPath();
        ctx.arc(originX, originY, r * scale, 0, 2 * Math.PI);
        ctx.stroke();
    }

    for (let angle = 0; angle < 360; angle += 30) {
        let rad = degToRad(angle);
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + 12 * scale * Math.cos(rad), originY - 12 * scale * Math.sin(rad)); 
        ctx.stroke();
    }
}

function drawPoint(r, thetaDeg) {
    let thetaRad = degToRad(thetaDeg);
    let x = originX + (r * scale) * Math.cos(thetaRad);
    let y = originY - (r * scale) * Math.sin(thetaRad);

    ctx.beginPath();
    ctx.moveTo(originX, originY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#00ffcc';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, 2 * Math.PI);
    ctx.fillStyle = '#ff0055';
    ctx.fill();
}

function drawCurve(type) {
    ctx.beginPath();
    ctx.strokeStyle = '#ff0055';
    ctx.lineWidth = 2;
    let maxAngle = type === 'spiral' ? 8 * Math.PI : 2 * Math.PI; 
    
    for (let theta = 0; theta <= maxAngle; theta += 0.01) {
        let r = 0;

        if (type === 'rose') {
            const a = 8;
            const k = 4; // Rosa de 8 pétalos
            r = a * Math.cos(k * theta);
        } else if (type === 'cardioid') {
            const a = 4;
            r = a * (1 - Math.cos(theta));
        } else if (type === 'spiral') {
            const a = 0;
            const b = 0.5;
            r = a + b * theta;
        }

        let x = originX + (r * scale) * Math.cos(theta);
        let y = originY - (r * scale) * Math.sin(theta);

        if (theta === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();
}

function updateSimulation() {
    drawGrid();
    
    const mode = curveSelect.value;
    if (mode === 'none') {
        const r = parseFloat(rInput.value);
        const theta = parseFloat(thetaInput.value);
        drawPoint(r, theta);
    } else {
        drawCurve(mode);
    }
}

rInput.addEventListener('input', (e) => {
    rVal.textContent = e.target.value;
    curveSelect.value = 'none';
    updateSimulation();
});

thetaInput.addEventListener('input', (e) => {
    thetaVal.textContent = e.target.value;
    curveSelect.value = 'none';
    updateSimulation();
});

curveSelect.addEventListener('change', updateSimulation);

// Inicializar
updateSimulation();