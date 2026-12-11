import { Colors, MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createContainer, createTextDisplay } from "./builders.js";

interface ResOptions {
    ephemeral?: boolean;
}

interface Res {
    (content: string, options?: ResOptions): InteractionReplyOptions;
}

export const res = Object.fromEntries(
    Object.entries(Colors).map(([name, color]) => {
        const res: Res = (content, options) => ({
            flags: options?.ephemeral
                ? MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
                : MessageFlags.IsComponentsV2,

            components: [createContainer({ color, components: [createTextDisplay(content)] })]
        });

        return [name[0].toLowerCase() + name.slice(1), res];
    })
) as Record<Uncapitalize<keyof typeof Colors>, Res>;
