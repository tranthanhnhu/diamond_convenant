import { Info, TriangleAlert, Lightbulb, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "note" | "warning" | "tip" | "success";

const config: Record<CalloutType, { icon: typeof Info; cls: string; iconCls: string }> = {
  note: { icon: Info, cls: "border-violet/30 bg-violet/5", iconCls: "text-violet-300" },
  warning: { icon: TriangleAlert, cls: "border-amber-500/30 bg-amber-500/5", iconCls: "text-amber-400" },
  tip: { icon: Lightbulb, cls: "border-mint/30 bg-mint/5", iconCls: "text-mint" },
  success: { icon: CheckCircle2, cls: "border-mint/30 bg-mint/5", iconCls: "text-mint" },
};

export function Callout({
  type = "note",
  children,
}: {
  type?: CalloutType;
  children: React.ReactNode;
}) {
  const { icon: Icon, cls, iconCls } = config[type];
  return (
    <div className={cn("my-6 flex gap-3 rounded-xl border p-4 text-sm text-muted", cls)}>
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", iconCls)} />
      <div className="[&>p]:m-0 [&>p+p]:mt-2">{children}</div>
    </div>
  );
}
