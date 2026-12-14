import {
    ActionRowBuilder,
    AnyComponentBuilder,
    ContainerBuilder,
    LabelBuilder,
    ModalBuilder,
    resolveColor,
    SeparatorBuilder,
    SeparatorComponentData,
    TextDisplayBuilder,
    TextInputBuilder,
    TextInputStyle,
    type APIComponentInLabel,
    type ColorResolvable,
    type JSONEncodable,
    type LabelComponentData,
    type TextDisplayComponentData,
    type TextInputComponentData
} from "discord.js";

type Optional<T> = T | false | null | undefined;
type ContainerComponent = ContainerBuilder["components"][number];
type ModalChild = Optional<string | LabelBuilder | TextDisplayBuilder>;
type TextDisplayOptions = Pick<TextDisplayComponentData, "id">;
type TextInputOptions = Partial<Omit<TextInputComponentData, "type" | "customId">>;
type LabelOptions = Pick<LabelComponentData, "description" | "id">;
type SeparatorOptions = Pick<SeparatorComponentData, "divider" | "spacing" | "id">;

export type ContainerChild = Optional<string | ContainerComponent>;

interface ContainerOptions {
    color?: ColorResolvable | null;
    spoiler?: boolean;
    id?: number;
}

export function brBuilder(...lines: string[]): string {
    return lines.join("\n");
}

export function createTextDisplay(content: string | string[], options: TextDisplayOptions = {}): TextDisplayBuilder {
    const text = Array.isArray(content) ? brBuilder(...content) : content;

    return new TextDisplayBuilder({ ...options, content: text });
}

export function createContainer(
    options: ColorResolvable | ContainerOptions | null,
    ...children: ContainerChild[]
): ContainerBuilder {
    const resolved: ContainerOptions = isContainerOptions(options) ? options : { color: options };

    const { color, spoiler = false, id } = resolved;

    const components = children.filter(isPresent).map((child) => resolveChild(child));

    const container = new ContainerBuilder()
        .setAccentColor(color == null ? undefined : resolveColor(color))
        .setSpoiler(spoiler);

    if (id !== undefined) {
        container.setId(id);
    }

    container.spliceComponents(0, 0, ...components);

    return container;
}

export function createTextInput(customId: string, options: TextInputOptions = {}): TextInputBuilder {
    return new TextInputBuilder({
        style: TextInputStyle.Short,
        required: false,
        ...options,
        customId
    });
}

export function createLabel(
    label: string,
    input: JSONEncodable<APIComponentInLabel>,
    options: LabelOptions = {}
): LabelBuilder {
    return new LabelBuilder({ ...options, label, component: input.toJSON() });
}

export function createModal(customId: string, title: string, ...children: ModalChild[]): ModalBuilder {
    const modal = new ModalBuilder().setCustomId(customId).setTitle(title);
    const components = children.filter(isPresent).map((child) => resolveChild(child));

    for (const component of components) {
        if (component instanceof LabelBuilder) {
            modal.addLabelComponents(component);
            continue;
        }

        modal.addTextDisplayComponents(component);
    }

    return modal;
}

export function createRow<T extends AnyComponentBuilder>(...components: Optional<T>[]): ActionRowBuilder<T> {
    return new ActionRowBuilder<T>().addComponents(components.filter(isPresent));
}

export function createSeparator(options: SeparatorOptions = {}): SeparatorBuilder {
    return new SeparatorBuilder(options);
}

function resolveChild<T extends object>(child: string | T): T | TextDisplayBuilder {
    return typeof child === "string" ? createTextDisplay(child) : child;
}

function isPresent<T>(value: T): value is Exclude<T, false | null | undefined> {
    return value !== false && value !== null && value !== undefined;
}

function isContainerOptions(value: unknown): value is ContainerOptions {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
