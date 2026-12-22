import type { TFunction } from "i18next"

import type { KeyboardShortcutSection } from "@/common/interface/KeyboardShortcut"

export const createTimetableShortcutSections = (
    t: TFunction,
    modifierKey: string,
): KeyboardShortcutSection[] => [
    {
        title: t("timetable.shortcuts.lectureSection"),
        shortcuts: [
            {
                description: t("timetable.shortcuts.lectureMultiple"),
                keyCombinations: [[modifierKey], ["Shift"]],
            },
            {
                description: t("timetable.shortcuts.lectureCopy"),
                keyCombinations: [[modifierKey, "C"]],
            },
            {
                description: t("timetable.shortcuts.lectureCut"),
                keyCombinations: [[modifierKey, "X"]],
            },
            {
                description: t("timetable.shortcuts.lecturePaste"),
                keyCombinations: [[modifierKey, "V"]],
            },
            {
                description: t("timetable.shortcuts.lectureAll"),
                keyCombinations: [[modifierKey, "A"]],
            },
            {
                description: t("timetable.shortcuts.lectureDelete"),
                keyCombinations: [["Delete"], ["Backspace"]],
            },
        ],
    },
    {
        title: t("timetable.shortcuts.timetableSection"),
        shortcuts: [
            {
                description: t("timetable.shortcuts.timetableUndo"),
                keyCombinations: [[modifierKey, "Z"]],
            },
            {
                description: t("timetable.shortcuts.timetableRedo"),
                keyCombinations: [
                    [modifierKey, "Shift", "Z"],
                    ...(modifierKey === "Ctrl" ? [[modifierKey, "Y"]] : []),
                ],
            },
            {
                description: t("timetable.shortcuts.timetableAdd"),
                keyCombinations: [[modifierKey, "M"]],
            },
            {
                description: t("timetable.shortcuts.timetableDuplicate"),
                keyCombinations: [[modifierKey, "D"]],
            },
            {
                description: t("timetable.shortcuts.timetableDelete"),
                keyCombinations: [["Delete"], ["Backspace"]],
            },
            {
                description: t("timetable.shortcuts.timetableSelect"),
                keyCombinations: [["1–9"]],
            },
            {
                description: t("timetable.shortcuts.timetableSelectMy"),
                keyCombinations: [["0"]],
            },
        ],
    },
    {
        title: t("timetable.shortcuts.etcSection"),
        fullWidth: true,
        columns: 2,
        shortcuts: [
            {
                description: t("timetable.shortcuts.etcSemester"),
                keyCombinations: [["["], ["]"]],
            },
            {
                description: t("timetable.shortcuts.etcLectureSearchMove"),
                keyCombinations: [["↑"], ["↓"]],
            },
            {
                description: t("timetable.shortcuts.etcLectureAddDelete"),
                keyCombinations: [["Space"], ["Enter"]],
            },
            {
                description: t("timetable.shortcuts.etcSelectCancel"),
                keyCombinations: [["Esc"]],
            },
            {
                description: t("timetable.shortcuts.etcShortcutInfo"),
                keyCombinations: [[modifierKey, "/"]],
            },
        ],
    },
]
