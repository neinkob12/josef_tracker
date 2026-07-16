import { useMemo, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { MUSCLES, muscleLabel } from "@/lib/training/types";

export function MusclePicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, typeof MUSCLES>();
    for (const m of MUSCLES) {
      if (q && !m.label.toLowerCase().includes(q) && !m.group.toLowerCase().includes(q)) continue;
      const arr = map.get(m.group) ?? [];
      arr.push(m);
      map.set(m.group, arr);
    }
    return Array.from(map.entries());
  }, [query]);

  const toggle = (id: string) => {
    if (selected.includes(id)) onChange(selected.filter((s) => s !== id));
    else onChange([...selected, id]);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-dashed border-border bg-muted/40 px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-muted"
      >
        <span>
          {selected.length === 0
            ? "Ziel-Muskeln wählen …"
            : `${selected.length} Ziel-Muskel${selected.length === 1 ? "" : "n"} gewählt`}
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {selected.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {selected.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => toggle(id)}
              className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary transition-colors hover:bg-primary/25"
            >
              {muscleLabel(id)}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-96 overflow-auto rounded-xl border border-border bg-popover p-2 shadow-card">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Muskel suchen …"
            className="mb-2 w-full rounded-lg bg-muted px-3 py-1.5 text-sm outline-none"
          />
          {grouped.map(([group, items]) => (
            <div key={group} className="mb-2">
              <p className="mb-1 px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {group}
              </p>
              <ul>
                {items.map((m) => {
                  const active = selected.includes(m.id);
                  return (
                    <li key={m.id}>
                      <button
                        type="button"
                        onClick={() => toggle(m.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors ${
                          active ? "bg-primary/15 text-primary" : "hover:bg-accent"
                        }`}
                      >
                        <span>{m.label}</span>
                        {active && <Check className="h-4 w-4" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div className="flex justify-end border-t border-border pt-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-1 text-sm text-muted-foreground hover:text-foreground"
            >
              Schließen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
