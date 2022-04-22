import { findTimeZone, listTimeZones } from "timezone-support";
import levenshtein = require("js-levenshtein");

export const timeRegEx = new RegExp("[0-2]?[0-9]:[0-5]?[0-9]");
export const dateRegEx = new RegExp("[0-3]?[0-9]\\.[0-1]?[0-9]\\.[0-9]{4}");
export const dateAndTimeRegEx = new RegExp("[0-3]?[0-9]\\.[0-1]?[0-9]\\.[0-9]{4} [0-2]?[0-9]:[0-5]?[0-9]");
export const timezoneRegEx = new RegExp(".{4,}\\/");

interface LevenShtreinTimezone {
    name: string
    divergence: number
}

function guessClosestTimezones(invalidTimezone: string) {
    let lowest = 999;
    const mappedTimezones: LevenShtreinTimezone[] = [];
	listTimeZones().forEach(tz => {
        if (!timezoneRegEx.test(tz)) return;
        
		const divergence = levenshtein(invalidTimezone, tz);
		mappedTimezones.push({ name: tz, divergence: divergence });
		if (divergence < lowest) {
			lowest = divergence;
		}
	});
	let returnString = "Unable to find timezone, did you mean one of the following:\n";
	mappedTimezones.forEach(element => {
		if (element.divergence === lowest) {
			returnString = returnString + `- ${element.name}\n`;
		}
	});
	if (lowest >= 10) {
		return "Are you sure you provided a timezone? Use`/timezone list` to get some idea what input is acceptable.";
	}
	return returnString;
}

export function processTimezone(potentialTimezone: string): string {
	try {
		const foundTimezone = findTimeZone(potentialTimezone);
		if (timezoneRegEx.test(foundTimezone.name)) {
			return foundTimezone.name;
		} 
		throw new Error(guessClosestTimezones(potentialTimezone));
	} catch {
		throw new Error(guessClosestTimezones(potentialTimezone));
	}
}