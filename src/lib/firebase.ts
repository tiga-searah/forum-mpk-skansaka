import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const getServiceAccount = () => {
	const sa = process.env.FIREBASE_SERVICE_ACCOUNT;
	if (!sa) {
		throw new Error(
			"The FIREBASE_SERVICE_ACCOUNT environment variable is not defined!",
		);
	}
	try {
		// Try parsing as plain JSON
		return JSON.parse(sa);
	} catch {
		try {
			// Try parsing as base64
			return JSON.parse(Buffer.from(sa, "base64").toString());
		} catch {
			throw new Error("Failed to parse FIREBASE_SERVICE_ACCOUNT");
		}
	}
};

let dbInstance: ReturnType<typeof getFirestore> | null = null;

function getDb() {
	if (!dbInstance) {
		const serviceAccount = getServiceAccount();
		const app =
			getApps().length === 0
				? initializeApp({
						credential: cert(serviceAccount),
					})
				: getApp();
		dbInstance = getFirestore(app);
	}
	return dbInstance;
}

export const db = new Proxy({} as any, {
	get(target, prop, receiver) {
		const instance = getDb();
		const value = Reflect.get(instance, prop, receiver);
		if (typeof value === "function") {
			return value.bind(instance);
		}
		return value;
	},
});
