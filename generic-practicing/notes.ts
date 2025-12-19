/**
 * ================================
 * Notes: Generic Functions in TypeScript
 * ================================
 */

/**
 * 1. What is a Generic Function?
 * --------------------------------
 * - A generic function allows you to write a function that works with multiple types,
 *   without specifying the exact type in advance.
 * - Generics provide type safety while keeping flexibility.
 * - Useful for reusable, type-safe functions.
 */

/**
 * 2. Basic Syntax
 */
function identity<T>(value: T): T {
    return value;
}

// Usage:
const num = identity<number>(42);       // T is number
const str = identity<string>("hello");  // T is string

/**
 * 3. Type Inference
 * - TypeScript can often infer the type automatically
 */
const inferredNum = identity(100);      // T inferred as number
const inferredStr = identity("world");  // T inferred as string

/**
 * 4. Generic with Arrays
 */
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

const firstNumber = getFirstElement([1, 2, 3]); // number
const firstString = getFirstElement(["a", "b"]); // string

/**
 * 5. Generic with Multiple Types
 */
function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

const merged = mergeObjects({ name: "Alice" }, { age: 25 });
// merged has type: { name: string } & { age: number }

/**
 * 6. Generic Constraints
 * - Sometimes you want to restrict the type T to certain shapes
 */
interface HasLength {
    length: number;
}

function logLength<T extends HasLength>(item: T): void {
    console.log(item.length);
}

logLength([1, 2, 3]);   // OK
logLength("hello");     // OK
// logLength(123);       // ❌ Error: number doesn't have length

/**
 * 7. Generic in TypeScript vs JS
 * - JS doesn't have generics. Everything is dynamic at runtime.
 * - TypeScript generics only exist at compile-time for type checking.
 */

/**
 * 8. Practical Examples
 */

// Generic function to wrap a value into an array
function wrapInArray<T>(value: T): T[] {
    return [value];
}

const wrappedNumber = wrapInArray(5);       // [5]
const wrappedString = wrapInArray("abc");  // ["abc"]

// Generic function to filter array
function filterArray<T>(arr: T[], predicate: (item: T) => boolean): T[] {
    return arr.filter(predicate);
}

const numbers = [1, 2, 3, 4, 5];
const evens = filterArray(numbers, n => n % 2 === 0); // [2,4]

/**
 * 9. Key Points
 * - Use generics for reusable functions or classes.
 * - Use constraints when necessary to enforce structure.
 * - Type inference makes usage easy.
 * - Avoid `any` unless absolutely needed.
 */

