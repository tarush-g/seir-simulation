const betaSlider = document.getElementById('beta-slider');
const gammaSlider = document.getElementById('gamma-slider');
const sigmaSlider = document.getElementById('sigma-slider');
const betaValueSpan = document.getElementById('beta-value');
const gammaValueSpan = document.getElementById('gamma-value');
const sigmaValueSpan = document.getElementById('sigma-value');
const r0Display = document.getElementById('r0-display');
const scenarioStatus = document.getElementById('scenario-status');
const ctx = document.getElementById('seirChart').getContext('2d');

let seirChart;


function updatePlot(S, E, I, R, time, R0) {
    const dataSets = [
        {
            label: 'Susceptible (S)',
            data: S,
            borderColor: 'rgb(59, 130, 246)', // Blue-600
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 2,
            tension: 0.2,
        },
        {
            label: 'Exposed (E)',
            data: E,
            borderColor: 'rgb(234, 179, 8)', // Yellow-600
            backgroundColor: 'rgba(234, 179, 8, 0.1)',
            borderWidth: 2,
            tension: 0.2,
        },
        {
            label: 'Infectious (I)',
            data: I,
            borderColor: 'rgb(239, 68, 68)', // Red-600
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            borderWidth: 2,
            tension: 0.2,
        },
        {
            label: 'Recovered (R)',
            data: R,
            borderColor: 'rgb(16, 185, 129)', // Green-600
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderWidth: 2,
            tension: 0.2,
        }
    ];

    if (seirChart) {
        seirChart.data.labels = time;
        seirChart.data.datasets.forEach((dataset, index) => {
            dataset.data = dataSets[index].data;
        });
        seirChart.update();
    } else {
        seirChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: time,
                datasets: dataSets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: `SEIR Dynamics (N=${N}, R₀=${R0.toFixed(2)})`
                    },
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Time (Days)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Population'
                        },
                        min: 0,
                        max: N,
                    }
                }
            }
        });
    }
}

function updateR0Status(R0) {
    r0Display.textContent = R0.toFixed(3);
    
    r0Display.classList.remove('text-red-900', 'text-green-900', 'text-yellow-900');
    r0Display.classList.add('text-gray-900');

    if (R0 > 1) {
        scenarioStatus.innerHTML = '<span class="font-bold">OUTBREAK SCENARIO</span> (\(R_0\) > 1: The disease spreads exponentially)';
    } else if (R0 < 1) {
        scenarioStatus.innerHTML = '<span class="font-bold">DIE-OUT SCENARIO</span> (\(R_0\) < 1: The disease fades out)';
    } else {
            scenarioStatus.innerHTML = '<span class="font-bold">CRITICAL THRESHOLD</span> (\(R_0\) ≈ 1)';
    }
}

function runDashboard() {
    const beta = parseFloat(betaSlider.value);
    const gamma = parseFloat(gammaSlider.value);
    const sigma = parseFloat(sigmaSlider.value);

    betaValueSpan.textContent = beta.toFixed(2);
    gammaValueSpan.textContent = gamma.toFixed(2);
    sigmaValueSpan.textContent = sigma.toFixed(2);

    const R0 = calculateR0(beta, gamma);
    
    const { S, E, I, R, time } = runSimulation(beta, gamma, sigma);

    updateR0Status(R0);
    updatePlot(S, E, I, R, time, R0);
}


const controls = document.getElementById('controls');
controls.addEventListener('input', runDashboard);

window.onload = runDashboard;