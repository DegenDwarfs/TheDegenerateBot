import fetch from "node-fetch";
import { Collection, CollectionTrait } from "../../datamodel/Collection";


type TraitResponse = | "Background" | "Beard" | "Face" | "Head" | "Headpiece" | "Item" | "Legs" | "Rug" | "Torso" | "Weapon";

interface CollectionResponse {
    collection: {
        traits: {
            [key in TraitResponse]: Record<string, number>
        },
        stats: {
            total_supply: number
        }
    }
}

function getCollectionTrait(trait: Record<string, number>, name: string): CollectionTrait {
    return Object.entries(trait).reduce((accumulator, [key, value]) => {
        accumulator.types.push({ name: key, quantity: value });
        return accumulator;
    }, {
        name: name, 
        types: []
    } as CollectionTrait);
}

export async function fetchCollection(): Promise<Collection> {
    const url = "https://api.opensea.io/api/v1/collection/degendwarfs";
    const response = await fetch(url);
    
    if (response.status !== 200) {
        throw new Error("Unable to fetch collection.");
    }
    const jsonResponse: CollectionResponse = await response.json();
    if (jsonResponse) {
        const collection: Collection = {
            traits: 
                Object.entries(jsonResponse.collection.traits).map(([traitName, traitDetails]) => {
                    return getCollectionTrait(traitDetails, traitName);
                }),
            totalSuppy: jsonResponse.collection.stats.total_supply
        };
        return collection;
	}
    throw new Error("Unable to parse collection to json.");
}