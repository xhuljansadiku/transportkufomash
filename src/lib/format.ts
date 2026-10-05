// "3 590 kr" in both languages – the way Swedish price lists are written.
export function formatSek(amount: number) {
  return `${new Intl.NumberFormat("sv-SE").format(amount)} kr`;
}
