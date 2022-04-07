import fetch from "node-fetch";
import { Dwarf } from "../../datamodel/Dwarf";

interface ServerDwarf {
    name: string
    image: URL
    attributes: ServerTrait[]
}

interface ServerTrait {
    trait_type: string
    value: string
}

export async function fetchDwarf(number: number): Promise<Dwarf> {
    const response = await fetch(`https://assets.degendwarfs.io/json/${number}.json`);
    if (response.status !== 200) {
        throw new Error("No dwarf under this number.");
    }
    const result: ServerDwarf = await response.json();
    if (result) {
        return {
            name: result.name,
            imageUrl: result.image,
            attributes: result.attributes.map((attribute: ServerTrait) => ({ name: attribute.trait_type, value: attribute.value, rarity: -1 }))
        };
    }
    throw new Error("Unable to parse dwarf to json.");
}