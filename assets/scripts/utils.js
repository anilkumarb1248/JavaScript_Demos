// A file can contain any number of named exports,
// but it should only have one default export.

// ***** Named Exports
export let apiKey1 = "APIKey1";
export let apiKey2 = "APIKey2";

// ***** Default exports
export default "APIKey100";

// ***** Named Export
export function findSum(a, b) {
  return a + b;
}
