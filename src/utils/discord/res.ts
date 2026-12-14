import { Colors, MessageFlags, type ContainerBuilder } from "discord.js";
import { createContainer, type ContainerChild } from "./builders.js";

const publicFlags = MessageFlags.IsComponentsV2;
const privateFlags = [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral] as const;

type PublicFlags = typeof publicFlags;
type PrivateFlags = typeof privateFlags;
type ColorName = Uncapitalize<keyof typeof Colors>;
type Res = Record<ColorName, (content: string) => Reply<PublicFlags>>;

interface Reply<Flags> {
    flags: Flags;
    components: [ContainerBuilder];
    withComponents(...components: ContainerChild[]): Reply<Flags>;
    private(): Reply<PrivateFlags>;
}

interface ReplyState<Flags> {
    color: number;
    children: ContainerChild[];
    flags: Flags;
}

export const res = createRes();

function createRes(): Res {
    const entries = Object.entries(Colors).map(([name, color]) => [
        uncapitalize(name),
        (content: string) => createReply({ color, children: [content], flags: publicFlags })
    ]);

    return Object.fromEntries(entries) as Res;
}

function createReply<Flags>({ color, children, flags }: ReplyState<Flags>): Reply<Flags> {
    return {
        flags,
        components: [createContainer(color, ...children)],
        withComponents: (...components) => createReply({ color, flags, children: [...children, ...components] }),
        private: () => createReply({ color, children, flags: privateFlags })
    };
}

function uncapitalize(value: string): string {
    return value.charAt(0).toLowerCase() + value.slice(1);
}
