/**
 * Per-slot styling support.
 *
 * Multi-part onyx components accept a `classNames` map so consumers can target
 * any internal element — not just the root. Each internal element also carries
 * a `data-slot="<name>"` attribute, so slots can be styled globally from CSS
 * (e.g. `[data-slot="icon"] { ... }`) without touching the markup.
 *
 * @example
 * ```tsx
 * <Button
 *   startContent={<Icon />}
 *   classNames={{ base: 'shadow-onyx-surface', startContent: 'text-onyx-accent' }}
 * />
 * ```
 */
export type SlotClassNames<Slots extends string> = Partial<Record<Slots, string>>;
