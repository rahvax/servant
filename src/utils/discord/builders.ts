import {
    ContainerBuilder,
    LabelBuilder,
    ModalBuilder,
    resolveColor,
    TextDisplayBuilder,
    TextInputBuilder,
    TextInputStyle,
    type APIComponentInLabel,
    type APILabelComponent,
    type ColorResolvable,
    type JSONEncodable,
    type ModalComponentData,
    type TextInputComponentData
} from "discord.js";

export function brBuilder(...frags: string[]) {
    return frags.join("\n");
}

export function createTextDisplay(content: string) {
    return new TextDisplayBuilder({ content });
}

interface ContainerProps {
    components: ContainerBuilder["components"];
    color?: ColorResolvable;
    spoiler?: boolean;
}

export function createContainer(props: ContainerProps) {
    const { components, color, spoiler = false } = props;

    const res = new ContainerBuilder()
        .setAccentColor(color == null ? undefined : resolveColor(color))
        .setSpoiler(spoiler);

    res.spliceComponents(0, 0, ...components);

    return res;
}

interface TextInputProps extends Partial<Omit<TextInputComponentData, "type" | "id">> {
    customId: string;
}

export function createTextInput(props: TextInputProps) {
    return new TextInputBuilder({ style: TextInputStyle.Short, required: false, ...props });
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
    const { labels, customId, title } = props;

    return new ModalBuilder().setCustomId(customId).setTitle(title).addLabelComponents(labels);
}
