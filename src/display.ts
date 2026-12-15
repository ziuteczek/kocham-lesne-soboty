import { intro } from "@clack/prompts";

export default async function display(gameObj: GameData) {
	intro(`Jesteś w lokacji: ${gameObj.locale}`);
}
