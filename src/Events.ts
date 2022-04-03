import { Event } from "./Event";
import { GuildCreateEvent } from "./events/GuildCreateEvent";
import { InteractionCreateEvent } from "./events/InteractionCreateEvent";
import { MessageCreateEvent } from "./events/MessageCreateEvent";
import { ReadyEvent } from "./events/ReadyEvent";


export const Events: Event[] = [ReadyEvent, GuildCreateEvent, MessageCreateEvent, InteractionCreateEvent];