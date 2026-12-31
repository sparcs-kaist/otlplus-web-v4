import { useCallback, useEffect, useRef } from "react"

import { OSEnum } from "@/common/enum/osEnum"
import type { SemesterEnum } from "@/common/enum/semesterEnum"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import { getPlatform } from "@/utils/getPlatform"
import { getTimetableItemTimes, timetableItemKey } from "@/utils/timetable/timetableItems"

interface FriendTimetableKeyboardOptions {
    readonly timetableItems: TimetableItem[]
    readonly selectedItems: TimetableItem[]
    readonly setSelectedItems: React.Dispatch<React.SetStateAction<TimetableItem[]>>
    readonly userId: number | undefined
    readonly year: number
    readonly semester: SemesterEnum
    readonly changeSemester: (direction: "previous" | "next") => void
    readonly timetableOwnerIds: readonly (number | null)[]
    readonly selectedFriendId: number | null
    readonly selectFriend: React.Dispatch<React.SetStateAction<number | null>>
}

export default function useFriendTimetableKeyboard({
    timetableItems,
    selectedItems,
    setSelectedItems,
    userId,
    year,
    semester,
    changeSemester,
    timetableOwnerIds,
    selectedFriendId,
    selectFriend,
}: FriendTimetableKeyboardOptions) {
    const platform = getPlatform()
    const setClipboard = useTimetableUIStore((state) => state.setClipboard)
    const triggerFlash = useTimetableUIStore((state) => state.triggerFlash)
    const selectionAnchorKey = useRef<string | null>(null)
    const searchRef = useRef<HTMLInputElement>(null)

    const onItemSelect = useCallback(
        (item: TimetableItem, event?: React.PointerEvent) => {
            const itemKey = timetableItemKey(item)
            const isShiftPressed = event?.shiftKey ?? false
            const hasModifier =
                platform === OSEnum.IOS || platform === OSEnum.MAC
                    ? event?.metaKey
                    : event?.ctrlKey

            setSelectedItems((previous) => {
                if (hasModifier) {
                    selectionAnchorKey.current = itemKey
                    return previous.some(
                        (selected) => timetableItemKey(selected) === itemKey,
                    )
                        ? previous.filter(
                              (selected) => timetableItemKey(selected) !== itemKey,
                          )
                        : [...previous, item]
                }
                if (isShiftPressed) {
                    const orderedItems = timetableItems
                        .map((candidate, index) => ({
                            candidate,
                            index,
                            start: Math.min(
                                ...getTimetableItemTimes(candidate).map(
                                    (time) => time.day * 1440 + time.begin,
                                ),
                            ),
                        }))
                        .sort(
                            (a, b) =>
                                a.start - b.start ||
                                a.index - b.index ||
                                timetableItemKey(a.candidate).localeCompare(
                                    timetableItemKey(b.candidate),
                                ),
                        )
                        .map(({ candidate }) => candidate)
                    const anchorIndex = orderedItems.findIndex(
                        (candidate) =>
                            timetableItemKey(candidate) === selectionAnchorKey.current,
                    )
                    const targetIndex = orderedItems.findIndex(
                        (candidate) => timetableItemKey(candidate) === itemKey,
                    )
                    const range =
                        anchorIndex === -1 || targetIndex === -1
                            ? [item]
                            : orderedItems.slice(
                                  Math.min(anchorIndex, targetIndex),
                                  Math.max(anchorIndex, targetIndex) + 1,
                              )
                    return [
                        ...new Map(
                            [...previous, ...range, item].map((candidate) => [
                                timetableItemKey(candidate),
                                candidate,
                            ]),
                        ).values(),
                    ]
                }

                selectionAnchorKey.current = itemKey
                return previous.length === 1 && timetableItemKey(previous[0]!) === itemKey
                    ? []
                    : [item]
            })
        },
        [platform, setSelectedItems, timetableItems],
    )

    useEffect(() => {
        selectionAnchorKey.current = null
        setSelectedItems([])
    }, [userId, selectedFriendId, year, semester, setSelectedItems])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.isComposing || event.defaultPrevented) return
            const isArrow = event.key === "ArrowDown" || event.key === "ArrowUp"
            const dialog = document.querySelector('[aria-modal="true"]')
            if (dialog && (!isArrow || !dialog.contains(searchRef.current))) return
            if (!event.ctrlKey && !event.metaKey && event.key === "Escape") {
                setSelectedItems([])
                return
            }

            const target = event.target as HTMLElement
            const editing =
                target.matches?.("input, textarea, select") || target.isContentEditable
            if (isArrow) {
                if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
                    return
                if (editing && target !== searchRef.current) return

                event.preventDefault()
                const count = timetableOwnerIds.length
                const step = event.key === "ArrowDown" ? 1 : -1
                selectFriend((current) => {
                    const index = timetableOwnerIds.indexOf(current)
                    if (index === -1)
                        return timetableOwnerIds[step === 1 ? 0 : count - 1]!
                    return timetableOwnerIds[(index + step + count) % count]!
                })
                return
            }
            if (editing) return

            const hasModifier =
                platform === OSEnum.IOS || platform === OSEnum.MAC
                    ? event.metaKey
                    : event.ctrlKey
            const key = event.key.toLowerCase()

            if (hasModifier && key === "a") {
                event.preventDefault()
                setSelectedItems(timetableItems)
                return
            }
            if (
                hasModifier &&
                key === "c" &&
                selectedItems.length > 0 &&
                userId !== undefined
            ) {
                event.preventDefault()
                setClipboard({
                    items: selectedItems,
                    friendSource: { userId, year, semester },
                })
                triggerFlash(selectedItems.map(timetableItemKey))
                return
            }
            if (!hasModifier && (key === "[" || key === "]")) {
                event.preventDefault()
                changeSemester(key === "[" ? "previous" : "next")
                return
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [
        changeSemester,
        timetableOwnerIds,
        selectFriend,
        userId,
        year,
        semester,
        platform,
        selectedItems,
        setClipboard,
        triggerFlash,
        setSelectedItems,
        timetableItems,
    ])

    return { onItemSelect, searchRef }
}
