// Checkpoint 012 - Interfaces Versus Type Aliases
// GYM note: 012-Checkpoint Interfaces Versus Type Aliases.md
// Method: prediction FIRST as a comment, then code, then verdict (✓/✗ + error code).
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function label(c) {
    return c.name;
}
var aliasContact = { name: "Khalid", email: "k@x.dev" };
console.log(label(aliasContact));
var bx = { width: 10, height: 20 };
function sumNested(input) {
    if (typeof input === "number") {
        return input;
    }
    var total = 0;
    for (var _i = 0, input_1 = input; _i < input_1.length; _i++) {
        var item = input_1[_i];
        total += sumNested(item);
    }
    return total;
}
var deep = [1, [2, [3, 4]], 5];
console.log(sumNested(deep)); // 15
var rows = [{ count: 1 }];
var row = rows[0];
row.count = 3; // Allowed or error?
row = { count: 4 }; // Allowed or error?
var person = {
    name: "Khalid",
    address: { city: "Cairo" },
};
var copy = __assign({}, person);
console.log(copy);
copy.name = "Mona";
copy.address.city = "Giza";
console.log(person.name); // ?
console.log(person.address.city); // ?
