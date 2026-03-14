const standardUsername = process.env.SAUCE_USERNAME ?? 'standard_user';
const standardPassword = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
const invalidUsername = process.env.SAUCE_INVALID_USERNAME ?? 'invalid_user';
const invalidPassword = process.env.SAUCE_INVALID_PASSWORD ?? 'bad_password';

export const credentials = {
  standard: {
    username: standardUsername,
    password: standardPassword
  },
  invalid: {
    username: invalidUsername,
    password: invalidPassword
  }
} as const;

export const expectedMessages = {
  invalidLogin: 'Epic sadface: Username and password do not match any user in this service'
} as const;

export const testItems = {
  backpack: 'Sauce Labs Backpack'
} as const;

export const checkoutData = {
  firstName: 'QA',
  lastName: 'Engineer',
  postalCode: '60601'
} as const;
