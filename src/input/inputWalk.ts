import { charactersData, mapData } from "../assets.data.js";
import { getCharactersFromLocale } from "./helpers.js";

export default async function inputWalk(
	gameObj: GameData,
): Promise<InputSelectObject[]> {
	const currLocation = mapData[gameObj.locale];

	if (!currLocation) {
		throw new Error(`Location ${gameObj.locale} not defined`);
	}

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

	return [...goOptions, ...charactersOptions];
}
