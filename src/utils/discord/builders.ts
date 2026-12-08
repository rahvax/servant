import {
    ActionRowBuilder,
    ContainerBuilder,
    MessageActionRowComponentBuilder,
    resolveColor,
    TextDisplayBuilder,
    type ColorResolvable
} from 'discord.js';

export function brBuilder(...frags: string[]) {
    return frags.join('\n');
}

type ContainerComponents =
    | Exclude<ContainerBuilder['components'][number], ActionRowBuilder>
    | ActionRowBuilder<MessageActionRowComponentBuilder>;

type ContainerProps = {
    components: ContainerComponents[];
    color?: ColorResolvable;
    spoiler?: boolean;
};

export function createContainer(props: ContainerProps) {
    const { components, color, spoiler = false } = props;

    return new ContainerBuilder({
        components: components.map((c) => c.toJSON()),
        accent_color: color == null ? undefined : resolveColor(color),
        spoiler
    });
}

export function createTextDisplay(content: string) {
    return new TextDisplayBuilder({ content });
}
