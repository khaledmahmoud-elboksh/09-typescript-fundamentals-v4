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
type AliasBox = { height: number };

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

const person = {
  name: "Khalid",
  address: { city: "Cairo" },
};

const copy = { ...person };
console.log(copy);
copy.name = "Mona";
copy.address.city = "Giza";

console.log(person.name); // ?
console.log(person.address.city); // ?
