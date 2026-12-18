const request = require('supertest');

const BASE_URL = 'http://localhost:3000';

let setup;

describe('Game Data', () => {
    it('Given player data from Lua server', async() => {
        const res = await request(BASE_URL)
            .post("/player-position")
            .send("Test data")

        expect(res.statusCode).toBe(200);
    });

    it('Getting maps', async() => {
        const res = await request(BASE_URL)
            .post("/maps")

        expect(res.statusCode).toBe(200);
        expect(res.body.maps).not.toBeNull();
    });

    it('Getting setup', async() => {
        const res = await request(BASE_URL)
            .post("/current-setup")

        expect(res.statusCode).toBe(200);
        expect(res.body.map).not.toBeNull();
        expect(res.body.maxPlayers).not.toBeNull();
        expect(res.body.maxCars).not.toBeNull();
        expect(res.body.name).not.toBeNull();
        expect(res.body.visibility).not.toBeNull();
        expect(res.body.description).not.toBeNull();
        expect(res.body.mapOffset).not.toBeNull();

        setup = res.body;
    });

    it('Getting current map', async() => {
        const res = await request(BASE_URL)
            .get("/current-map")

        expect(res.statusCode).toBe(200);
    });

    it('Update settings (values not there)', async() => {
        const res = await request(BASE_URL)
            .post("/update-settings")
            .send({})

        expect(res.statusCode).toBe(403);
    });

    it('Update settings (players or cars < 0)', async() => {
        const res = await request(BASE_URL)
            .post("/update-settings")
            .send({
                map: setup.map,
                maxPlayers: -1,
                maxCars: -1,
                name: setup.name,
                visibility: setup.visibility,
                description: setup.description
            });

        expect(res.statusCode).toBe(403);
    });

    it('Update settings (unreal map)', async() => {
        const res = await request(BASE_URL)
            .post("/update-settings")
            .send({
                map: "a map",
                maxPlayers: setup.maxPlayers,
                maxCars: setup.maxCars,
                name: setup.name,
                visibility: setup.visibility,
                description: setup.description
            });

        expect(res.statusCode).toBe(404);
    });

    it('Update settings (sending)', async() => {
        const res = await request(BASE_URL)
            .post("/update-settings")
            .send({
                map: setup.map,
                maxPlayers: setup.maxPlayers,
                maxCars: setup.maxCars,
                name: setup.name,
                visibility: setup.visibility,
                description: setup.description
            });

        expect(res.statusCode).toBe(200);
    });

    it('Restarting beam', async() => {
        const res = await request(BASE_URL)
            .post("/restart-beam")

        expect(res.statusCode).toBe(200);
    });
});