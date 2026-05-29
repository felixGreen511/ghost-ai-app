import { clsx, type ClassValue } from "clsx";

type VariantGroups = Record<string, Record<string, ClassValue>>;

type VariantSelection<Variants extends VariantGroups> = {
  [Variant in keyof Variants]?: keyof Variants[Variant] | null | undefined;
};

type VariantOptions<Variants extends VariantGroups> =
  VariantSelection<Variants> & {
    class?: ClassValue;
    className?: ClassValue;
  };

interface CvaConfig<Variants extends VariantGroups> {
  variants?: Variants;
  defaultVariants?: VariantSelection<Variants>;
}

type CvaReturn<Variants extends VariantGroups> = (
  options?: VariantOptions<Variants>
) => string;

export function cva<Variants extends VariantGroups>(
  base?: ClassValue,
  config?: CvaConfig<Variants>
): CvaReturn<Variants> {
  return (options) => {
    const classes: ClassValue[] = [base];
    const variants = config?.variants;

    if (variants) {
      const defaultVariants = config?.defaultVariants;

      for (const variantName of Object.keys(variants) as Array<
        keyof Variants
      >) {
        const selectedValue =
          options?.[variantName] ?? defaultVariants?.[variantName];

        if (selectedValue == null) {
          continue;
        }

        const variantMap = variants[variantName] as Record<string, ClassValue>;
        const variantClass = variantMap[String(selectedValue)];

        if (variantClass) {
          classes.push(variantClass);
        }
      }
    }

    classes.push(options?.class, options?.className);

    return clsx(classes);
  };
}

export type VariantProps<Component> = Component extends (
  options?: infer Options
) => string
  ? Omit<NonNullable<Options>, "class" | "className">
  : never;
