

function calcArea(radius) {
    if(typeof radius !== 'number') {
        throw new Error('Hiba');
    }
    if(radius <= 0) {
        throw new Error('Hiba');
    }
    if(radius > 10000000) {
        throw new Error('Hiba');
    }
    return Math.PI * radius * radius;
}

export { calcArea }
