import { IconData, IconPicker } from "../../../registry/ui/icon-picker";
import { PreviewCode } from "../preview-code";

export function IconPickerExample() {
    const icons: IconData[] = [
        {
            name: "git-branch",
            tags: ["git", "social"],
            categories: ["social"]
        },
        {
            name: "at-sign",
            tags: ["mention", "social"],
            categories: ["social"]
        },
        {
            name: "message-circle",
            tags: ["chat", "social"],
            categories: ["social"]
        },
        {
            name: "camera",
            tags: ["photo", "social"],
            categories: ["social"]
        },
        {
            name: "briefcase",
            tags: ["work", "social"],
            categories: ["social"]
        },
        {
            name: "play",
            tags: ["video", "social"],
            categories: ["social"]
        }
    ];

  return <IconPicker iconsList={icons} categorized={false} />;
}

export function IconPickerIconsList() {
  const code = `"use client";
import { IconPicker, IconList } from "@/components/ui/icon-picker";

export function IconPickerExample() {
    const icons: IconList = [
        {
            name: "git-branch",
            tags: ["git", "social"],
            categories: ["social"]
        },
        {
            name: "at-sign",
            tags: ["mention", "social"],
            categories: ["social"]
        },
        {
            name: "message-circle",
            tags: ["chat", "social"],
            categories: ["social"]
        },
        {
            name: "camera",
            tags: ["photo", "social"],
            categories: ["social"]
        },
        {
            name: "briefcase",
            tags: ["work", "social"],
            categories: ["social"]
        },
        {
            name: "play",
            tags: ["video", "social"],
            categories: ["social"]
        }
    ];

    return <IconPicker iconsList={icons} categorized={false} />;
}`;

  return (
    <PreviewCode code={code} preview={<IconPickerExample />} language="tsx" />
  );
}
