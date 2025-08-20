const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.appendChild(canvas);
canvas.width = 800;
canvas.height = 400;

function drawLine(slope, intercept) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - intercept);
    ctx.lineTo(canvas.width, canvas.height - (slope * canvas.width + intercept));
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;
    ctx.stroke();
}

document.addEventListener('DOMContentLoaded', () => {
    const slopeInput = document.createElement('input');
    slopeInput.placeholder = 'Enter slope (m)';
    const interceptInput = document.createElement('input');
    interceptInput.placeholder = 'Enter intercept (b)';
    const plotButton = document.createElement('button');
    plotButton.textContent = 'Plot Line';

    plotButton.addEventListener('click', () => {
        const slope = parseFloat(slopeInput.value);
        const intercept = parseFloat(interceptInput.value);
        if (!isNaN(slope) && !isNaN(intercept)) {
            drawLine(slope, intercept);
        } else {
            alert('Please enter valid numbers for slope and intercept.');
        }
    });

    document.body.appendChild(slopeInput);
    document.body.appendChild(interceptInput);
    document.body.appendChild(plotButton);
});