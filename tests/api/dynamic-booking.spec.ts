import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { DateTime } from 'luxon';

/**
 * Part Assignment 6 - Q1
 * POST /booking with a dynamic request body (Faker + Luxon) and full response validation.
 */
test.describe('Q1 - Dynamic POST /booking', () => {
  test('creates a booking with dynamic data and validates the response', async ({ request }) => {
    // 1. Dynamic first name and last name (Faker)
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();

    // 2. Random total price between 100 and 10,000 (Faker)
    const totalprice = faker.number.int({ min: 100, max: 10000 });

    // 3. Check-in = today, 4. Checkout = check-in + 1 day (Luxon, yyyy-MM-dd)
    const checkinDate = DateTime.now();
    const checkin = checkinDate.toFormat('yyyy-MM-dd');
    const checkout = checkinDate.plus({ days: 1 }).toFormat('yyyy-MM-dd');

    // 5. Build the request body from the generated values
    const requestBody = {
      firstname,
      lastname,
      totalprice,
      depositpaid: true,
      bookingdates: { checkin, checkout },
      additionalneeds: 'super bowls',
    };
    console.log('Request body:', JSON.stringify(requestBody, null, 2));

    // 6. Send POST /booking using the Playwright request fixture
    const response = await request.post('/booking', { data: requestBody });

    // 7. Validate status code 200
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    // 8. Validate the response body matches the submitted data
    const responseBody = await response.json();
    console.log('Response body:', JSON.stringify(responseBody, null, 2));

    expect(responseBody.bookingid).toBeGreaterThan(0);
    const booking = responseBody.booking;
    expect(booking.firstname).toBe(firstname);
    expect(booking.lastname).toBe(lastname);
    expect(booking.totalprice).toBe(totalprice);
    expect(booking.depositpaid).toBe(true);
    expect(booking.bookingdates.checkin).toBe(checkin);
    expect(booking.bookingdates.checkout).toBe(checkout);
    expect(booking.additionalneeds).toBe('super bowls');

    // Whole-object check as a final safety net
    expect(booking).toEqual(requestBody);
  });
});
