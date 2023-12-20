const request = require('supertest');
const express = require('express') 
const mongoose = require('mongoose')
const cors = require('cors');
const path = require('path');
const Challenge = require('./models/challengeModel')
const app = express()


describe('POST /MyDBchallenges', () => {
  test('creates a new challenge', async () => {
    const response = await request(app)
      .post('/MyDBchallenges')
      .send({
        
        challenge: 'Expert: Complete twenty Ironman triathlons in twenty days',
    });

    expect(response.status).toBe(200);

    expect(response.body).toHaveProperty('_id');
    expect(response.body).toHaveProperty('challenge', 'Sample Challenge');
  });

  test('handles errors when creating a challenge', async () => {
    const response = await request(app)
      .post('/MyDBchallenges')
      .send({ /* invalid challenge data */ });

    expect(response.status).toBe(500);
    expect(response.body).toEqual({ message: 'Error occurred while creating the challenge.' });
  });
});

describe('DELETE /MyDBchallenges/:id', () => {
  test('deletes a challenge by ID', async () => {
    // Create a challenge in the database and get its ID
    const challenge = await createTestChallenge({
        challenge: 'Test Challenge',
      });

    const response = await request(app).delete(`/MyDBchallenges/${challenge._id}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Challenge deleted' });
  });

  test('handles errors when deleting a challenge', async () => {
    const response = await request(app).delete('/MyDBchallenges/nonexistent-id');

    expect(response.status).toBe(500);
    expect(response.body).toHaveProperty('message');
  });
});