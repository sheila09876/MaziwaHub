require('dotenv').config();
const request = require('supertest');
const jwt = require('jsonwebtoken');

// Mock the database so the tests never touch the real Aiven data
jest.mock('../config/db', () => ({ query: jest.fn() }));

const db = require('../config/db');
const app = require('../server');   // if this errors, change to '../app'

// A valid login token for a clerk
const token = jwt.sign(
    { id: 1, role: 'clerk' },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
);

describe('POST /api/deliveries', () => {
    beforeEach(() => db.query.mockReset());

    // Test 1: correct delivery
    test('saves a correct delivery and returns 201', async () => {
        db.query
            .mockImplementationOnce((sql, params, cb) => cb(null, [{ farmer_id: 12 }]))
            .mockImplementationOnce((sql, params, cb) => cb(null, { insertId: 101 }));

        const res = await request(app)
            .post('/api/deliveries')
            .set('Authorization', `Bearer ${token}`)
            .send({ farmer_id: 12, litres: 20 });

        expect(res.statusCode).toBe(201);
        expect(res.body.delivery_id).toBe(101);
    });

    // Test 2: missing litres
    test('returns 400 when litres is missing', async () => {
        const res = await request(app)
            .post('/api/deliveries')
            .set('Authorization', `Bearer ${token}`)
            .send({ farmer_id: 12 });

        expect(res.statusCode).toBe(400);
        expect(db.query).not.toHaveBeenCalled();
    });

    // Test 3: no token
    test('returns 401 when there is no token', async () => {
        const res = await request(app)
            .post('/api/deliveries')
            .send({ farmer_id: 12, litres: 20 });

        expect(res.statusCode).toBe(401);
    });

    // Test 4: farmer does not exist
    test('returns 404 when the farmer does not exist', async () => {
        db.query.mockImplementationOnce((sql, params, cb) => cb(null, []));

        const res = await request(app)
            .post('/api/deliveries')
            .set('Authorization', `Bearer ${token}`)
            .send({ farmer_id: 99999, litres: 20 });

        expect(res.statusCode).toBe(404);
        expect(res.body.message).toBe('Farmer not found.');
    });
});