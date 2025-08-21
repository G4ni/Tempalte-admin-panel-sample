import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Clock, Calendar } from "lucide-react";

export default function CleanupSettings({ settings, setSettings, onSettingsChange }) {
  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    // In a real implementation, save settings to backend
    if (onSettingsChange) {
      setTimeout(onSettingsChange, 100);
    }
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Cleanup Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="inactive-days" className="text-sm font-medium">
            Inactive Days Threshold
          </Label>
          <Input
            id="inactive-days"
            type="number"
            min="1"
            max="365"
            value={settings.inactiveDays}
            onChange={(e) => handleSettingChange("inactiveDays", parseInt(e.target.value))}
            className="w-full"
          />
          <p className="text-xs text-slate-500">
            Users inactive for this many days will be marked for removal
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <Label className="text-sm font-medium">Auto Cleanup</Label>
            <p className="text-xs text-slate-500">
              Automatically run cleanup daily
            </p>
          </div>
          <Switch
            checked={settings.autoCleanup}
            onCheckedChange={(value) => handleSettingChange("autoCleanup", value)}
          />
        </div>

        {settings.autoCleanup && (
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Schedule Time
            </Label>
            <Select
              value={settings.scheduleHour.toString()}
              onValueChange={(value) => handleSettingChange("scheduleHour", parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select hour" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 24 }, (_, i) => (
                  <SelectItem key={i} value={i.toString()}>
                    {i.toString().padStart(2, '0')}:00
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-500">
              Daily cleanup will run at this hour (24h format)
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Calendar className="w-4 h-4" />
            <span>Next auto cleanup: </span>
            <span className="font-medium">
              {settings.autoCleanup ? 
                `Today at ${settings.scheduleHour.toString().padStart(2, '0')}:00` : 
                "Disabled"
              }
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}