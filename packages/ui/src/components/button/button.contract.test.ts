import contract from "./button.contract.json";
import tokenContract from "./button.tokens.json";

type Tokens = Record<string, string | null | undefined>;

const variants = contract.props.find((p) => p.name === "variant")!.type as { enum: string[] };
const sizes = contract.props.find((p) => p.name === "size")!.type as { enum: string[] };

/** Looks up a dotted path such as "button.size.xs.height" in the token contract. */
function lookup(path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>(
      (node, key) =>
        node && typeof node === "object" ? (node as Record<string, unknown>)[key] : undefined,
      tokenContract.tokens,
    );
}

function isToken(node: unknown): boolean {
  return !!node && typeof node === "object" && "$value" in node;
}

/** The root tokens for one variant and size, after the size overrides (slot-based ones are checked separately). */
function rootTokens(size: string): Tokens {
  const tokens: Tokens = { ...contract.anatomy.root.tokens };
  for (const o of contract.anatomy.root.overrides) {
    if (!("slot" in o.when) && o.when.in.includes(size)) Object.assign(tokens, o.tokens);
  }
  return tokens;
}

function unresolved(tokens: Tokens, variant: string, size: string): string[] {
  return Object.values(tokens)
    .filter((v): v is string => typeof v === "string" && v.startsWith("{button."))
    .map((ref) => ref.replaceAll("{variant}", variant).replaceAll("{size}", size).slice(1, -1))
    .filter((path) => !isToken(lookup(path)));
}

describe("Button contract", () => {
  it("names its token contract", () => {
    expect(tokenContract.component).toBe(contract.id);
  });

  it.each(variants.enum.flatMap((v) => sizes.enum.map((s) => [v, s] as const)))(
    "resolves every token reference for variant=%s size=%s",
    (variant, size) => {
      const groups: Tokens[] = [rootTokens(size), ...Object.values(contract.anatomy.root.states)];
      const textSize = !size.startsWith("icon");
      for (const o of contract.anatomy.root.overrides) {
        if ("slot" in o.when && textSize) groups.push(o.tokens);
      }
      for (const part of Object.values(contract.anatomy.root.parts)) {
        if ("icon" in part) groups.push({ size: part.icon.size });
      }
      expect(groups.flatMap((g) => unresolved(g, variant, size))).toEqual([]);
    },
  );

  it("has a token group for every variant and size in the contract, and no extras", () => {
    expect(Object.keys(tokenContract.tokens.button.variant).sort()).toEqual(
      [...variants.enum].sort(),
    );
    expect(Object.keys(tokenContract.tokens.button.size).sort()).toEqual([...sizes.enum].sort());
  });

  it("resolves aliases between button tokens", () => {
    const refs = JSON.stringify(tokenContract.tokens).match(/\{button\.[^}]+\}/g) ?? [];
    expect(refs.filter((r) => !isToken(lookup(r.slice(1, -1))))).toEqual([]);
  });
});
