import { isCancel, select } from "@clack/prompts";
import { readdir, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
export type menuData =
	| {
			exit: true;
	  }
	| {
			path: string;
			data: GameData;
	  };
import mapData from "./assets/map.json" with { type: "json" };

const START_LOCALE_NAME = "test1";

const getDefaultGameObj = (): GameData => {
	const startLocale = mapData[START_LOCALE_NAME];

	if (!startLocale) {
		throw new Error(`Start locale not found.`);
	}

	return {
		state: "walk",
		exit: false,
		actionHistory: [],
		locale: startLocale,
		inputHistory: [],
	};
};

async function selectSave(): Promise<GameData> {
	const saveDir="save_games";
	await mkdir(saveDir, {recursive: true});
	const files=await readdir(saveDir);
	const saves=files.filter((file)=> file.endsWith(".json"));
	if(saves.length===0){
		console.log("Brak dostepnych zapisow gry");
		return getDefaultGameObj();
	}
	const selectedSave = await select({
				message: "Wybierz zapis gry:",
				options: saves.map((file) => ({
					value: file,
					label: file.replace(".json", ""),
				})),
			});
			if(isCancel(selectedSave)){
				return getDefaultGameObj();
			}
			const savePath=path.join(saveDir, selectedSave);
			const spaceContent = await readFile(savePath, "utf-8");
			const gameData: GameData=JSON.parse(spaceContent);
			return gameData;
	
}

export default async function menu(): Promise<GameData> {
	const optionSelected = await select({
		message: "Witaj w grze ",
		options: [
			{ value: "start", label: "start" },
			{ value: "select save", label: "select save" },
			{ value: "exit", label: "exit" },
		],
	});

	switch (optionSelected) {
		case "start":
			return getDefaultGameObj();
		case "select save":
			return await selectSave();
		case "exit":
		default:
			return { ...getDefaultGameObj(), exit: true };
	}
}
