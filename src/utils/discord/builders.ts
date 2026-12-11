import {
    ContainerBuilder,
    EmbedBuilder,
    LabelBuilder,
    ModalBuilder,
    resolveColor,
    TextDisplayBuilder,
    TextInputBuilder,
    TextInputStyle,
    type ActionRowBuilder,
    type APIComponentInLabel,
    type APILabelComponent,
    type ColorResolvable,
    type EmbedData,
    type JSONEncodable,
    type MessageActionRowComponentBuilder,
    type ModalComponentData,
    type TextInputComponentData
} from "discord.js";

export function brBuilder(...frags: string[]) {
    return frags.join("\n");
}

type ContainerComponents =
    | Exclude<ContainerBuilder["components"][number], ActionRowBuilder>
    | ActionRowBuilder<MessageActionRowComponentBuilder>;

interface ContainerProps {
    components: ContainerComponents[];
    color?: ColorResolvable;
    spoiler?: boolean;
}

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

interface TextInputProps extends Partial<Omit<TextInputComponentData, "type" | "id">> {
    customId: string;
}

export function createTextInput(props: TextInputProps) {
    const { style = TextInputStyle.Short, required = false, ...rest } = props;

    return new TextInputBuilder({ ...rest, style, required });
}

interface LabelProps extends Pick<APILabelComponent, "label" | "description"> {
    input: JSONEncodable<APIComponentInLabel>;
}

export function createLabel(props: LabelProps) {
    const { input, ...rest } = props;

    return new LabelBuilder({ ...rest, component: input.toJSON() });
}

interface ModalProps extends Omit<ModalComponentData, "components"> {
    labels: LabelBuilder[];
}

export function createModal(props: ModalProps) {
    const { labels, ...rest } = props;

    return new ModalBuilder({
        ...rest,
        components: labels.map((l) => l.toJSON())
    });
}

type OmittedEmbedFields = "image" | "thumbnail" | "type" | "video" | "provider";

interface EmbedProps extends Omit<EmbedData, OmittedEmbedFields> {
    image?: string;
    thumbnail?: string;
}

export function createEmbed(props: EmbedProps) {
    const { title, image, thumbnail, ...rest } = props;

    return new EmbedBuilder({
        ...rest,
        title: title || undefined,
        image: image ? { url: image } : undefined,
        thumbnail: thumbnail ? { url: thumbnail } : undefined
    });
}
