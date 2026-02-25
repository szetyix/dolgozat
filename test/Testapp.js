/*
* File: Testapp.js
* Author: Nagy Szemere
* Copyright: 2026, Nagy Szemere
* Group: Szoft I N
* Date: 2026-02-25
* Github: https://github.com/szetyix
* Licenc: MIT
*/

import { calcArea } from "../src/circle.js";
import assert from 'assert';


describe('calcArea() fügvény tesztelése', () => {
    it('radius = 30	Area = 2827.43', () => {
        const result = calcArea(30);
        assert(Math.abs(result - 2827.43) < 0.01);
    })

    it('radius = 35	Area = 3848.45', () => {
        const result = calcArea(35);
        assert(Math.abs(result - 3848.45) < 0.01);
    })

    it('radius = 1	Area = 3.14', () => {
        const result = calcArea(1);
        assert(Math.abs(result - 3.14) < 0.01);
    })

    it('radius = 10000000	Area = 314159265358979.31', () => {
        const result = calcArea(10000000);
        assert(Math.abs(result - 314159265358979.31) < 0.01);
    })

    

// Írjon tesztet hibás tesztesetekre.
    it('0	Hiba', () => {
        assert.throws(() => calcArea(0), /Hiba/);
    })

    it('10000001	Hiba', () => {
        assert.throws(() => calcArea(10000001), /Hiba/);
    })
})