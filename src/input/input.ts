import { isCancel, select } from "@clack/prompts";
import inputWalk from "./inputWalk.js";
import inputInteract from "./inputInteract.js";

export default async function input(gameObj: GameData) {
	let options: InputSelectObject[] = [];
	
	switch (gameObj.state) {
		case "WALK":
			options = await inputWalk(gameObj);
			break;
		case "INTERACT":
			options = await inputInteract(gameObj);
			break;
		default:
			throw new Error(`Unknown state: ${gameObj.state}`);
	}

	const optionSelected = await select<InputSelect>({
		message: "Wybierz opcje",
		options,
	});

	if (isCancel(optionSelected)) {
		// TODO EXIT
		throw new Error("Canceled");
	}

	gameObj.inputHistory.push(optionSelected);
}
