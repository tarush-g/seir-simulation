const N = 1000;
const I0 = 1;
const E0 = 0;
const R0_init = 0;
const S0 = N - I0 - E0 - R0_init;

const dt = 1;
const totalTime = 300;


function calculateR0(beta, gamma) {
    return beta / gamma;
}


function runSimulation(beta, gamma, sigma) {
    const S = [S0];
    const E = [E0];
    const I = [I0];
    const R = [R0_init];
    const time = [0];

    let s = S0;
    let e = E0;
    let i = I0;
    let r = R0_init;

    for (let t = dt; t <= totalTime; t += dt) {
        const dSdt = -(beta * s * i) / N;
        const dEdt = (beta * s * i) / N - sigma * e;
        const dIdt = sigma * e - gamma * i;
        const dRdt = gamma * i;

        s += dSdt * dt;
        e += dEdt * dt;
        i += dIdt * dt;
        r += dRdt * dt;

        s = Math.max(0, s);
        e = Math.max(0, e);
        i = Math.max(0, i);
        r = Math.max(0, r);

        const currentN = s + e + i + r;
        s = (s / currentN) * N;
        e = (e / currentN) * N;
        i = (i / currentN) * N;
        r = (r / currentN) * N;

        S.push(s);
        E.push(e);
        I.push(i);
        R.push(r);
        time.push(t);
    }

    return { S, E, I, R, time };
}


