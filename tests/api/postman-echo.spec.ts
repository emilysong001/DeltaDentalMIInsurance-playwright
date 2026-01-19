import { test, expect } from '@playwright/test';

let host: string;
let username: string;

test.describe('Postman Echo CRUD API', () => {

    test('Get All Users (GET)', async ({ request }) => {

        const response = await request.get(
            'https://postman-echo.com/get?users=true'
        );

        expect(response.status()).toBe(200);

        const json = await response.json();

        // Assert query param
        expect(json.args.users).toBe('true');

        // Assert host
        expect(json.headers.host).toBe('postman-echo.com');

        // Save host (like Postman environment)
        host = json.headers.host;
        console.log('Saved host:', host);
    });


    test('Create User (POST)', async ({ request }) => {

        const response = await request.post(
            'https://postman-echo.com/post',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: {
                    username: 'newuser',
                    email: 'newuser@example.com',
                    first_name: 'New',
                    last_name: 'User'
                }
            }
        );

        expect(response.status()).toBe(200);

        const json = await response.json();

        // Assert username
        expect(json.data.username).toBe('newuser');

        // Save username
        username = json.data.username;
        console.log('Saved username:', username);
    });


    test('Update User (PUT)', async ({ request }) => {

        const response = await request.put(
            'https://postman-echo.com/put',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: {
                    id: 1,
                    email: 'updated@example.com',
                    first_name: 'Updated',
                    last_name: 'User'
                }
            }
        );

        expect(response.status()).toBe(200);

        const json = await response.json();

        // Assert email
        expect(json.data.email).toBe('updated@example.com');
    });


    test('Delete User (DELETE)', async ({ request }) => {

        const response = await request.delete(
            'https://postman-echo.com/delete?id=1'
        );

        expect(response.status()).toBe(200);

        const json = await response.json();

        // Assert id
        expect(json.args.id).toBe('1');
    });

});
