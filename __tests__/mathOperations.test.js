const { add, subtract, multiply, divide } = require('../mathOperations').default;

describe('Math Operations', () => {
  test('add should return the sum of two numbers', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-1, 1)).toBe(0);
  });

  test('subtract should return the difference of two numbers', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('multiply should return the product of two numbers', () => {
    expect(multiply(2, 4)).toBe(8);
  });

  test('divide should return the quotient of two numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('divide should throw an error when dividing by zero', () => {
    expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
  });
});
