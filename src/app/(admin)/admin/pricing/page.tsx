"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Loader2, Snowflake, Sun, Clock, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { DEFAULT_PRICING, type RoomPricing } from "@/lib/pricing";

const PRICING_FIELDS = [
  { key: "dayBasePrice", label: "Day Base Price (₹)", icon: Sun, desc: "For 6-8 hours (8 AM - 8 PM)" },
  { key: "dayExtraHourPrice", label: "Day Extra/Hr (₹)", icon: Clock, desc: "Per extra hour after 8 hours" },
  { key: "nightBasePrice", label: "Night Base Price (₹)", icon: Snowflake, desc: "For 12 hours (8 PM - 8 AM)" },
  { key: "nightExtraHourPrice", label: "Night Extra/Hr (₹)", icon: Clock, desc: "Per extra hour after 12 hours" },
] as const;

export default function AdminPricingPage() {
  const [pricing, setPricing] = useState<Record<"AC" | "NON_AC", RoomPricing>>({
    AC: { ...DEFAULT_PRICING.AC },
    NON_AC: { ...DEFAULT_PRICING.NON_AC },
  });
  const [loading, setLoading] = useState<"AC" | "NON_AC" | null>(null);

  const handleChange = (type: "AC" | "NON_AC", field: keyof RoomPricing, value: number) => {
    setPricing((prev) => ({
      ...prev,
      [type]: { ...prev[type], [field]: value },
    }));
  };

  const handleSave = async (type: "AC" | "NON_AC") => {
    setLoading(type);
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomType: type, pricing: pricing[type] }),
      });
      const data = await res.json();
      if (data.error) {
        toast.error(data.error);
      } else {
        toast.success(`${type === "AC" ? "AC" : "Non-AC"} pricing saved!`);
      }
    } catch {
      toast.error("Failed to save pricing");
    } finally {
      setLoading(null);
    }
  };

  const handleReset = (type: "AC" | "NON_AC") => {
    setPricing((prev) => ({
      ...prev,
      [type]: { ...DEFAULT_PRICING[type] },
    }));
    toast.info("Reset to defaults");
  };

  const renderPricingCard = (type: "AC" | "NON_AC") => {
    const Icon = type === "AC" ? Snowflake : Sun;
    const bgColor = type === "AC" ? "bg-blue-500/10 border-blue-500/20" : "bg-amber-500/10 border-amber-500/20";
    const textColor = type === "AC" ? "text-blue-400" : "text-amber-400";

    return (
      <Card className={`border-white/5 ${bgColor}`}>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg ${bgColor} ${textColor}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <CardTitle className="text-xl font-playfair text-white">{type === "AC" ? "AC Room" : "Non-AC Room"} Pricing</CardTitle>
              <p className="text-white/40 text-sm">Default pricing for new {type === "AC" ? "AC" : "Non-AC"} rooms</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PRICING_FIELDS.map(({ key, label, icon: FieldIcon, desc }) => (
              <div key={key} className="space-y-2">
                <Label className="text-white/80 flex items-center gap-1.5">
                  <FieldIcon className="w-4 h-4 text-white/50" />
                  {label}
                </Label>
                <Input
                  type="number"
                  min="0"
                  step="1"
                  value={pricing[type][key]}
                  onChange={(e) => handleChange(type, key, Number(e.target.value))}
                  className="bg-white/5 border-white/10 text-white"
                />
                <p className="text-white/30 text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => handleReset(type)}
            className="border-white/10 text-white/60 hover:bg-white/5 hover:text-white"
            disabled={loading === type}>
            Reset to Defaults
          </Button>
          <Button
            onClick={() => handleSave(type)}
            disabled={loading === type}
            className="bg-accent hover:bg-accent-dark">
            {loading === type ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Pricing"
            )}
          </Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-accent uppercase tracking-[0.35em] text-[10px] font-medium">
            Pricing Settings
          </span>
        </div>
        <h1 className="text-3xl font-playfair text-white">Room Pricing Configuration</h1>
        <p className="text-white/40 mt-1 font-light">
          Set default pricing for AC and Non-AC rooms. These values are used as defaults when adding new rooms.
        </p>
      </div>

      <div className="space-y-6">
        {renderPricingCard("AC")}
        {renderPricingCard("NON_AC")}
      </div>

      <div className="mt-8 p-5 rounded-sm border border-white/5 bg-white/[0.02]">
        <h3 className="text-lg font-playfair text-white mb-3 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-accent" />
          Pricing Rules
        </h3>
        <ul className="space-y-2 text-white/60 text-sm">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Day Time: 8:00 AM - 8:00 PM (Base: 6-8 hours)
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Night Time: 8:00 PM - 8:00 AM (Base: 12 hours)
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Extra hours charged at per-hour rate after base duration
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            These defaults apply to newly created rooms
          </li>
        </ul>
      </div>
    </div>
  );
}