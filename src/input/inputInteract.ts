import { charactersData, mapData } from "../assets.data.js";
import { getCharactersFromLocale } from "./helpers.js";

export default async function inputInteract(
	gameObj: GameData,
): Promise<InputSelectObject[]> {
	if (!gameObj.character) {
		throw new Error("Character not defined");
	}

	const characterObj = charactersData[gameObj.character];

	if (!characterObj) {
		throw new Error("Character not found");
	}

	const characterOptions = [
		{
			value: { type: "FIGHT" as const, character: characterObj.name },
			label: `Walcz z ${characterObj.name}`,
            disabled: !characterObj.fightable,
		},
		{
			value: { type: "TALK" as const, character: characterObj.name },
			label: `Rozmawiaj z ${characterObj.name}`,
            disabled: !characterObj.talkable,
		},
		{
			value: { type: "GO" as const, locale: gameObj.locale },
			label: `Wróć do ${gameObj.locale}`,
		},
	];

	return characterOptions;
}
