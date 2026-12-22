import type { TFunction } from "i18next"

import type { KeyboardShortcutSection } from "@/common/interface/KeyboardShortcut"

export const createFriendShortcutSections = (
    t: TFunction,
    modifierKey: string,
): KeyboardShortcutSection[] => [
    {
        title: t("friends.shortcutSelectionSection"),
        shortcuts: [
            {
                description: t("friends.shortcutItemMultiple"),
                keyCombinations: [[modifierKey], ["Shift"]],
            },
            {
                description: t("friends.shortcutItemCopy"),
                keyCombinations: [[modifierKey, "C"]],
            },
            {
                description: t("friends.shortcutItemAll"),
                keyCombinations: [[modifierKey, "A"]],
            },
        ],
    },
    {
        title: t("friends.shortcutNavigationSection"),
        shortcuts: [
            {
                description: t("friends.shortcutSelectFriend"),
                keyCombinations: [["↑"], ["↓"]],
            },
            {
                description: t("friends.shortcutSemester"),
                keyCombinations: [["["], ["]"]],
            },
            {
                description: t("friends.shortcutClearSelection"),
                keyCombinations: [["Esc"]],
            },
            {
                description: t("friends.shortcutShowShortcutInfo"),
                keyCombinations: [[modifierKey, "/"]],
            },
        ],
    },
]
