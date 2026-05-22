interface Props {
  warning?: string;
}

export const WarningBadge = ({ warning }: Props) =>
  warning ? <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">{warning}</span> : null;
