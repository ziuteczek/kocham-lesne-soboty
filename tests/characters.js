import test from "node:test";
import assert from "node:assert";
import CharactersData from "../src/assets/characters.json" with { type: "json" };
import MapData from "../src/assets/map.json" with { type: "json" };
//Test 1 -Sprawdzenie poprawności danych postaci
test("Poprawne dane postaci", () => {
    const character = CharactersData.character1;
    assert.ok(character.name !== undefined);
    assert.ok(character.attack !== undefined);
    assert.ok(character.health !== undefined);
    assert.strictEqual(typeof character.name, "string");
    assert.strictEqual(typeof character.health, "number");
    assert.strictEqual(typeof character.attack, "number");
});
//Test 2 -Sprawdzanie czy postać żyje(0<health)
test("Sprawdzenie czy postac zyje", () => {
    const character = CharactersData.character1;
    assert.ok(character.health > 0);
});
// Test 3 - Sprawdzenie czy lokacja nie odwołuje się do nieistniejącej postaci
test("Sprawdzenie istnienia postaci w danej lokacji", () => {
    Object.values(MapData).forEach((location) => {
        location.characters.forEach((characterName) => {
            const characterExists = Object.values(CharactersData)
                .some((character) => character.name === characterName);
            assert.ok(characterExists, `Postać ${characterName} nie istnieje w pliku characters.json w lokacji ${location.name}`);
        });
    });
});
//# sourceMappingURL=characters.js.map