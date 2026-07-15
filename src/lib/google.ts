import { google } from "googleapis";

let sheetsInstance: ReturnType<typeof google.sheets> | null = null;

function getSheets() {
	if (!sheetsInstance) {
		const keysEnvVar = process.env.GOOGLE_SERVICE_ACCOUNT;
		if (!keysEnvVar) {
			throw new Error(
				"The $GOOGLE_SERVICE_ACCOUNT environment variable was not found!",
			);
		}
		const keys = JSON.parse(keysEnvVar);
		const auth = new google.auth.JWT({
			email: keys.client_email,
			key: keys.private_key,
			scopes: ["https://www.googleapis.com/auth/spreadsheets"],
		});
		sheetsInstance = google.sheets({ version: "v4", auth });
	}
	return sheetsInstance;
}

export const sheets = new Proxy({} as any, {
	get(target, prop, receiver) {
		const instance = getSheets();
		const value = Reflect.get(instance, prop, receiver);
		if (typeof value === "function") {
			return value.bind(instance);
		}
		return value;
	},
});
