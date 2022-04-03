import { listTimeZones } from "timezone-support";
import levenshtein = require("js-levenshtein");

export const timeRegEx = new RegExp("[0-2]?[0-9]:[0-5]?[0-9]");
export const dateRegEx = new RegExp("[0-3]?[0-9]\\.[0-1]?[0-9]\\.[0-9]{4}");
export const dateAndTimeRegEx = new RegExp("[0-3]?[0-9]\\.[0-1]?[0-9]\\.[0-9]{4} [0-2]?[0-9]:[0-5]?[0-9]");
export const timezoneRegEx = new RegExp(".{4,}\\/");

interface LevenShtreinTimezone {
    name: string
    divergence: number
}

export function guessClosestTimezones(invalidTimezone: string) {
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
	return returnString;
}