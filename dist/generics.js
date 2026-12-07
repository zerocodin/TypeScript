"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function wrapInArray(item) {
    return [item];
}
wrapInArray("cold");
wrapInArray(120);
wrapInArray({ flavor: "more caffaine" });
function pair(a, b) {
    return [a, b];
}
pair('hot', 20);
pair('cold', { sugar: 'more' });
const numberBox = { content: 10 };
const numberBoxCup = { content: '10' };
const res = {
    status: 200,
    data: { flavor: 'sweet' }
};
//# sourceMappingURL=generics.js.map