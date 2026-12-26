export function normalizeLongitude(longitude: number) {
	return ((longitude + 180) % 360 + 360) % 360 - 180;
}