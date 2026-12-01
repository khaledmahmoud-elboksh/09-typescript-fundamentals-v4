// Checkpoint 012 - Interfaces Versus Type Aliases
// GYM note: 012-Checkpoint Interfaces Versus Type Aliases.md
// Method: prediction FIRST as a comment, then code, then verdict (✓/✗ + error code).

// (a) prediction: interface and alias with identical shape are interchangeable — TS is structural,
//     not nominal. Passing a ContactT value where ContactI is expected should compile.
//     result: ✓ no error. TypeScript only checks shape, not the name or keyword used to define it.
interface ContactI {
  name: string;
  email: string;
}
type ContactT = { name: string; email: string };

function label(c: ContactI): string {
  return c.name;
}

const aliasContact: ContactT = { name: "Khalid", email: "k@x.dev" };
console.log(label(aliasContact));

// (b) prediction: two interfaces with the same name will MERGE into one combined type.
//     (the 'how and why' still needs an unaided re-explain before it is owned)
//     result: ✓ compiles — Box becomes { width: number; height: number } through declaration merging.
interface Box {
  width: number;
}
interface Box {
  height: number;
}
const bx: Box = { width: 10, height: 20 };

// (c) prediction: redeclaring a type alias with the same name is not allowed — aliases are closed.
//     result: ✗ error TS2300: Duplicate identifier 'AliasBox'.
type AliasBox = { width: number };
// type AliasBox = { height: number };

// (d) prediction: a type alias can be recursive — number | Array<NestedNumbers>.
//     A sum function must recurse: if it's a number return it; if it's an array, recurse on each item.
//     result: ✓ compiles and sums correctly.
type NestedNumbers = number | Array<NestedNumbers>;

function sumNested(input: NestedNumbers): number {
  if (typeof input === "number") {
    return input;
  }
  let total = 0;
  for (const item of input) {
    total += sumNested(item);
  }
  return total;
}

const deep: NestedNumbers = [1, [2, [3, 4]], 5];
console.log(sumNested(deep)); // 15

const rows: readonly [{ count: number }] = [{ count: 1 }];
const [row] = rows;

row.count = 3; // Allowed or error?
// row = { count: 4 }; // Allowed or error?

// const person = {
//   name: "Khalid",
//   address: { city: "Cairo" },
// };

// const copy = { ...person };
// console.log(copy);
// copy.name = "Mona";
// copy.address.city = "Giza";

// console.log(person.name); // ?
// console.log(person.address.city); // ?

type User = {
  name: string;
  age: number;
  active: boolean;
};

type Users = User[];
type Item = Users[number]; // User

type Pair = [string, number];
type First = Pair[0]; // string
type Either = Pair[number]; // string | number

const router = { routes: ["/", "/about"] as const };
type R = typeof router;

type Route = R["routes"][number];

export type RegisteredRouter = Register extends { router: infer R } ? R : any;
declare module "./drill.js" {
  interface Register {
    router: typeof router;
  }
}
// inside 'lib'
export interface Register {}

type Person = { age: number; name: string; alive: boolean };

const field = "age";
type P = Person[typeof field];

const nav = { links: ["home", "blog"] };
type L = (typeof nav)["links"][number];

function invokeInFourSeconds(callback: () => undefined): void {
  const x = callback();
  console.log(typeof x, "XXXXXXX");
  const timer = setTimeout(() => x, 4000);
  console.log(timer);
}
function invokeInFiveSeconds(callback: () => void): void {
  const x = callback;
  setTimeout(x, 5000);
}

const values: number[] = [];
invokeInFourSeconds(() => {
  values.push(4);
});
invokeInFiveSeconds(() => values.push(4));

class Dog {
  constructor(public name?: string) {}
}

const a: Dog = new Dog("Rex");
const b: Dog = new Dog();
console.log(a, b);

function first<T>(arr: T[]): T {
  return arr[0];
}

const x = first([1, "a"]);

function len(x: string): number;
function len(x: any[]): number;
function len(x: boolean): void;
function len(x: any): number {
  return x.length;
}

len(true);

function pad(x: string): string;
function pad(x: boolean): string;
function pad(x: string | number): string {
  return String(x);
}

pad(5);

declare function g(x: string | number): "any";
declare function g(x: string): "str";

const r = g("hi");
