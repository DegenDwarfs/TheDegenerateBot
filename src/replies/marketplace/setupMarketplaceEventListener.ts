import { Log } from "@ethersproject/abstract-provider";
import { GuildTextBasedChannel } from "discord.js";
import { BigNumber } from "ethers";
import { makeMintFilter, provider } from "../../utilities/ethers";

let textChannel: GuildTextBasedChannel;

export async function setupMarketplaceEventListener(channel: GuildTextBasedChannel) {
    textChannel = channel;
    provider.on(
        makeMintFilter("0x9091c144218d3ab99c716833404b74a87aea4c74"),
        onMint
    );
}

async function onMint(log: Log) {
    const to = BigNumber.from(log.topics[2]).toHexString();
    const tokenId = BigNumber.from(log.topics[3]).toNumber();
    const ens: string | null = await provider.lookupAddress(to);
    await textChannel.send(`<a:ddshield_rotating:968230377888047134> ${ens === null ? to : ens} just minted Dwarf # ${tokenId}! 🥳🥳🥳`);
}