import { isCancel, select } from "@clack/prompts";
import { charactersData,  mapData } from "./assets.data.js";

export default async function input(gameObj: GameData) {
	const { paths, characters } = gameObj.locale;

	characters.map(
		(characterName) =>
			charactersData[characterName],
	);

	const optionSelected = await select<InputSelect>({
		message: "Wybierz opcje",
		options: paths.map((path) => ({
			value: {
				type: "GO",
				locale: path,
			} satisfies InputSelectGo,
			label: `Idź do: ${path}`,
		})),
	});

	if (isCancel(optionSelected)) {
		// TODO EXIT
		throw new Error("Canceled");
		return;
	}

	gameObj.inputHistory.push(optionSelected);
}
