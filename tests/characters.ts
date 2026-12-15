

import test from "node:test";
import assert from "node:assert/strict";

import CharactersData from "../src/assets/characters.json" with { type: "json" };
import MapData from "../src/assets/map.json" with { type: "json" };
import { unwatchFile } from "node:fs";

// Test 1 - Sprawdzenie poprawności danych wszystkich postaci
test("Poprawne dane wszystkich postaci", () => {
    Object.values(CharactersData).forEach((character) => {
        assert.notStrictEqual(character.name, undefined);
        assert.notStrictEqual(character.attack, undefined);
        assert.notStrictEqual(character.health, undefined);

        assert.strictEqual(typeof character.name, "string");
        assert.strictEqual(typeof character.health, "number");
        assert.strictEqual(typeof character.attack, "number");
    });
});

// Test 2 - Sprawdzanie czy wszystkie postacie żyją
test("Sprawdzenie czy wszystkie postacie żyją", () => {
    Object.values(CharactersData).forEach((character) => {
        assert.ok(
            character.health > 0,
            `Postać ${character.name} nie żyje`
        );
    });
});

// Test 3 - Sprawdzenie czy lokacje nie odwołują się do nieistniejących postaci
test("Sprawdzenie istnienia postaci w danej lokacji", () => {
    Object.values(MapData).forEach((location) => {
        location.characters.forEach((characterId) => {
            const characterExists = characterId in CharactersData;

            assert.ok(
                characterExists,
                `Postać ${characterId} nie istnieje w characters.json (lokacja: ${location.name})`
            );
        });
    });
});
