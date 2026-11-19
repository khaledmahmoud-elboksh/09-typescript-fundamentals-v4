// Checkpoint 013 - Final Challenge Typed JSON And Form Validator

// Acceptance criteria live in the GYM note: 013-Checkpoint Final Challenge Typed JSON And Form Validator.md

// (a) TODO: Define a recursive `JSONValue` type covering null, boolean, number, string,
// arrays of JSONValue, and objects with string keys and JSONValue values.

type Primitives = null | boolean | number | string;
type JSONObject = { [k: string]: JSONValue };
type JSONArray = JSONValue[];
type JSONValue = JSONArray | JSONObject | Primitives;

// (b) TODO: Define a `PersonResult` discriminated union with a `status` discriminant
// (for example "valid" carrying a Person, and "invalid" carrying error messages).
type Person = {
  name: string;
  age: number;
  phones: [string, ...string[]];
};

type PersonResult =
  | { status: "valid"; value: Person }
  | { status: "invalid"; value: Error };

// (c) TODO: Implement `validatePerson(input: unknown): PersonResult` that checks
// the shape of unknown JSON and returns the appropriate variant.

function validatePerson(input: JSONValue): PersonResult {
  // narrow down to make sure the json is an object.
  if (typeof input !== "object" || input === null)
    return { status: "invalid", value: new Error("error message") };

  if (Array.isArray(input)) {
    return { status: "invalid", value: new Error("Input cannot be an array.") };
  }

  if (typeof input.name !== "string" || input.name.trim() === "") {
    return {
      status: "invalid",
      value: new Error("Invalid or missing 'name'."),
    };
  }
  if (typeof input.age !== "number" || Number.isNaN(input.age)) {
    return { status: "invalid", value: new Error("Invalid or missing 'age'.") };
  }

  if (
    !Array.isArray(input.phones) ||
    !input.phones.every((p): p is string => typeof p === "string")
  ) {
    return {
      status: "invalid",
      value: new Error("'phones' must be a non-empty array of strings."),
    };
  }

  const [firstPhone, ...restPhones] = input.phones;

  if (typeof firstPhone !== "string") {
    return {
      status: "invalid",
      value: new Error("'phones' must contain at least one phone number."),
    };
  }
  return {
    status: "valid",
    value: {
      name: input.name,
      age: input.age,
      phones: [firstPhone, ...restPhones],
    },
  };
}

// (d) TODO: Add positive test inputs that should validate and negative test inputs
// that should be rejected. Assert the results.
const valid1 = { name: "Khalid", age: 20, phones: ["555-1234"] };
const valid2 = { name: "Mona", age: 31, phones: ["555-1", "555-2"] };

const badMissingPhones = { name: "X", age: 20 };
const badAgeType = { name: "X", age: "20", phones: ["555"] };
const badEmptyPhones = { name: "X", age: 20, phones: [] };
const badNameType = { name: 42, age: 20, phones: ["555"] };

function expect(result: PersonResult, expected: "valid" | "invalid") {
  const actual = result.status;
  console.log(actual === expected ? "✓" : "✗", expected, "->", actual);
}

expect(validatePerson(valid1), "valid");
expect(validatePerson(valid2), "valid");
expect(validatePerson(badMissingPhones), "invalid");
expect(validatePerson(badAgeType), "invalid");
expect(validatePerson(badEmptyPhones), "invalid");
expect(validatePerson(badNameType), "invalid");
