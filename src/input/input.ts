import { isCancel, select } from "@clack/prompts";
import { charactersData, mapData } from "../assets.data.js";

export default async function input(gameObj: GameData) {
	const currLocation = mapData[gameObj.locale];

	if (!currLocation) {
		throw new Error(`Location ${gameObj.locale} not defined`);
	}

	// Getting data of characters from current location
	const presentCharacetrs = currLocation.characters.map(
		(characterName) => charactersData[characterName],
	) as Character[];

	const anyCharactersUndefined = presentCharacetrs.every(
		(character) => !!character,
	);

	if (!anyCharactersUndefined) {
		throw new Error("Postacie niezdefiniowane");
	}

	const charactersFightableOptions = presentCharacetrs
		.filter((character) => character.fightable)
		.map((character) => ({
			value: { type: "FIGHT" as const, character: character.name },
			label: `Walcz z ${character.name}`,
		}));

	const charactersTalkableOptions = presentCharacetrs
		.filter((character) => character.talkable)
		.map((character) => ({
			value: { type: "TALK" as const, character: character.name },
			label: `Rozmawiaj z ${character.name}`,
		}));

	const goOptions = currLocation.paths.map((path) => ({
		value: {
			type: "GO" as const,
			locale: path,
		},
		label: `Idź do: ${path}`,
	}));

	const charactersOptions = currLocation.characters.map((characterName) => ({
		value: { type: "INTERACT" as const, character: characterName },
		label: `${characterName}`,
	}));

	const optionSelected = await select<InputSelect>({
		message: "Wybierz opcje",
		options: [...charactersOptions, ...goOptions],
	});

	if (isCancel(optionSelected)) {
		// TODO EXIT
		throw new Error("Canceled");
	}

	gameObj.inputHistory.push(optionSelected);
}
