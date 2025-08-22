// ES6 Module for testing Boa JavaScript engine
// This module demonstrates various ES6 module features

// Named exports
export const PI = 3.14159;
export const E = 2.71828;

// Named function export
export function add(a, b) {
    return a + b;
}

// Named class export
export class Calculator {
    constructor() {
        this.history = [];
    }
    
    add(a, b) {
        const result = a + b;
        this.history.push(`${a} + ${b} = ${result}`);
        return result;
    }
    
    multiply(a, b) {
        const result = a * b;
        this.history.push(`${a} * ${b} = ${result}`);
        return result;
    }
    
    getHistory() {
        return this.history;
    }
}

// Arrow function export
export const subtract = (a, b) => a - b;

// Object export
export const mathUtils = {
    square: (x) => x * x,
    cube: (x) => x * x * x,
    factorial: (n) => {
        if (n <= 1) return 1;
        return n * mathUtils.factorial(n - 1);
    }
};

// Default export
export default function greet(name = "World") {
    return `Hello, ${name}!`;
}

// Re-export from another module (commented for now)
// export { default as defaultGreet } from './greet.js';
// export * from './math.js';

// Async function export
export async function fetchData(url) {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        throw new Error(`Failed to fetch data: ${error.message}`);
    }
}

// Generator function export
export function* fibonacci() {
    let [prev, curr] = [0, 1];
    while (true) {
        yield curr;
        [prev, curr] = [curr, prev + curr];
    }
}

// Template literal with expressions
export const createMessage = (user, action) => 
    `User ${user} performed action: ${action}`;

// Destructuring in export
const config = {
    apiUrl: 'https://api.example.com',
    timeout: 5000,
    retries: 3
};

export const { apiUrl, timeout, retries } = config;

// Conditional export (using ternary operator)
export const isDevelopment = process?.env?.NODE_ENV === 'development';

// Array export with methods
export const numbers = [1, 2, 3, 4, 5];
export const doubledNumbers = numbers.map(n => n * 2);

// Symbol export
export const SYMBOL_KEY = Symbol('unique_key');

// BigInt export
export const BIG_NUMBER = 123456789012345678901234567890n;

// Regular expression export
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Null and undefined exports
export const NULL_VALUE = null;
export const UNDEFINED_VALUE = undefined;

// Boolean exports
export const TRUE_VALUE = true;
export const FALSE_VALUE = false;

// String with special characters
export const SPECIAL_STRING = "Hello\nWorld\tTabbed\r\nNewLine";

// Template literal with nested expressions
export const complexTemplate = (name, age, city) => 
    `Name: ${name}, Age: ${age}, City: ${city || 'Unknown'}`;

// Function with default parameters and rest parameters
export function processItems(first, second = 'default', ...rest) {
    return {
        first,
        second,
        rest,
        total: rest.length + 2
    };
}

// Class with static methods and getters/setters
export class AdvancedCalculator extends Calculator {
    static VERSION = '2.0.0';
    
    constructor() {
        super();
        this._precision = 2;
    }
    
    get precision() {
        return this._precision;
    }
    
    set precision(value) {
        this._precision = Math.max(0, Math.min(10, value));
    }
    
    static create() {
        return new AdvancedCalculator();
    }
    
    divide(a, b) {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        const result = Number((a / b).toFixed(this._precision));
        this.history.push(`${a} / ${b} = ${result}`);
        return result;
    }
}

// Module-level variables (not exported)
const internalHelper = (x) => x * 2;
let moduleState = 0;

// Function that uses module-level variables
export function incrementState() {
    moduleState++;
    return moduleState;
}

export function getState() {
    return moduleState;
}

// Export with alias
const originalName = 'This is the original name';
export { originalName as aliasedName };

// Export list
const value1 = 'value1';
const value2 = 'value2';
const value3 = 'value3';

export { value1, value2, value3 };

// Export with multiple aliases
const multiUse = 'multi-use value';
export { multiUse as first, multiUse as second, multiUse as third };
