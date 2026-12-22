import { create } from "zustand"
import { useShallow } from "zustand/react/shallow"

import { SemesterEnum } from "@/common/enum/semesterEnum"
import { TimetableItemKind } from "@/common/enum/timetableItemKind"
import type { CustomBlock } from "@/common/schemas/customBlock"
import type { Lecture } from "@/common/schemas/lecture"
import type { TimeBlock } from "@/common/schemas/timeblock"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { extractLectures } from "@/utils/timetable/timetableItems"

type TimetableClipboard = { items: TimetableItem[] } & (
    | { sourceKey: string; friendSource?: never }
    | {
          sourceKey?: never
          friendSource: { userId: number; year: number; semester: SemesterEnum }
      }
)

interface TimetableUIState {
    // 1. 시간표 & 리스트 상호작용
    hoveredItems: TimetableItem[]
    selectedItems: TimetableItem[]
    clipboard: TimetableClipboard | null
    timeFilter: TimeBlock | null

    // 2. 검색 상태 (단축키 훅과 리스트 섹션 공유용)
    searchLectures: Lecture[]

    // 3. 모달 및 UI 토글
    isShortcutModalOpen: boolean
    mobileSearchOpen: boolean
    isKeyboardNavigating: boolean

    // 4. 시간표 메타데이터 (Operations 훅 등에서 사용)
    currentTimetableId: number | null
    currentTimetableName: string
    year: number
    semesterEnum: SemesterEnum
    autoSelectedSemesterKeys: string[]
    pendingMyTimetableSelection: boolean
    timetableCopyMotion: { id: number; source: DOMRect } | null

    // 5. Flash State (잘라내기, undo 등 효과)
    flashItemKeys: string[] | null
    selectedCustomBlock: CustomBlock | null
    isCustomBlockSectionOpen: boolean
    customBlockDraftTimes: TimeBlock[]
    // 커스텀 블록 편집 중 그리드 드래그로 입력된 시간 (검색 timeFilter와 분리)
    customBlockTimeInput: TimeBlock | null

    // Actions
    setHoveredItems: (
        itemsOrUpdater: TimetableItem[] | ((prev: TimetableItem[]) => TimetableItem[]),
    ) => void
    setSelectedItems: (
        items: TimetableItem[] | ((prev: TimetableItem[]) => TimetableItem[]),
    ) => void
    setClipboard: (clipboard: TimetableUIState["clipboard"]) => void
    setTimeFilter: (
        filterOrUpdater:
            | TimeBlock
            | null
            | ((prev: TimeBlock | null) => TimeBlock | null),
    ) => void
    setSearchLectures: (
        lecturesOrUpdater: Lecture[] | ((prev: Lecture[]) => Lecture[]),
    ) => void
    setIsShortcutModalOpen: (val: boolean | ((prev: boolean) => boolean)) => void
    setMobileSearchOpen: (val: boolean | ((prev: boolean) => boolean)) => void
    setIsKeyboardNavigating: (val: boolean | ((prev: boolean) => boolean)) => void

    setCurrentTimetableId: (
        idOrUpdater: number | null | ((prev: number | null) => number | null),
    ) => void
    setCurrentTimetableName: (nameOrUpdater: string | ((prev: string) => string)) => void
    resetTimetableSelection: () => void
    setYear: (yearOrUpdater: number | ((prev: number) => number)) => void
    setSemesterEnum: (
        semesterOrUpdater: SemesterEnum | ((prev: SemesterEnum) => SemesterEnum),
    ) => void
    markSemesterAutoSelected: (key: string) => void
    resetAutoSelectedSemesters: () => void
    setPendingMyTimetableSelection: (pending: boolean) => void
    setTimetableCopyMotion: (motion: TimetableUIState["timetableCopyMotion"]) => void
    setSelectedCustomBlock: (
        blockOrUpdater:
            | CustomBlock
            | null
            | ((prev: CustomBlock | null) => CustomBlock | null),
    ) => void
    setIsCustomBlockSectionOpen: (open: boolean) => void
    setCustomBlockDraftTimes: (times: TimeBlock[]) => void
    setCustomBlockTimeInput: (
        timeOrUpdater: TimeBlock | null | ((prev: TimeBlock | null) => TimeBlock | null),
    ) => void

    // Flash Action
    triggerFlash: (ids: string[]) => void
}

export const useTimetableUIStore = create<TimetableUIState>((set) => ({
    // Initial States
    hoveredItems: [],
    selectedItems: [],
    clipboard: null,
    timeFilter: null,
    searchLectures: [],
    isShortcutModalOpen: false,
    mobileSearchOpen: false,
    isKeyboardNavigating: false,

    currentTimetableId: null,
    currentTimetableName: "",
    year: -1,
    semesterEnum: SemesterEnum.SPRING,
    autoSelectedSemesterKeys: [],
    pendingMyTimetableSelection: false,
    timetableCopyMotion: null,

    flashItemKeys: null,
    selectedCustomBlock: null,
    isCustomBlockSectionOpen: false,
    customBlockDraftTimes: [],
    customBlockTimeInput: null,

    // Actions
    setHoveredItems: (val) =>
        set((state) => ({
            hoveredItems: typeof val === "function" ? val(state.hoveredItems) : val,
        })),
    setSelectedItems: (val) =>
        set((state) => {
            const selectedItems =
                typeof val === "function" ? val(state.selectedItems) : val
            const single = selectedItems.length === 1 ? selectedItems[0] : undefined
            if (single?.kind === TimetableItemKind.CUSTOM) {
                return {
                    selectedItems,
                    // 같은 블록의 데이터가 갱신돼도 작성 중인 내용을 유지한다.
                    selectedCustomBlock:
                        state.selectedCustomBlock?.id === single.data.id
                            ? state.selectedCustomBlock
                            : single.data,
                    isCustomBlockSectionOpen: true,
                    timeFilter: null,
                }
            }
            // 새 블록을 작성할 때도 선택 목록은 비어 있다.
            if (!selectedItems.length && !state.selectedCustomBlock)
                return { selectedItems }
            return {
                selectedItems,
                selectedCustomBlock: null,
                isCustomBlockSectionOpen: false,
            }
        }),
    setClipboard: (clipboard) => set({ clipboard }),
    setTimeFilter: (val) =>
        set((state) => ({
            timeFilter: typeof val === "function" ? val(state.timeFilter) : val,
        })),
    setSearchLectures: (val) =>
        set((state) => ({
            searchLectures: typeof val === "function" ? val(state.searchLectures) : val,
        })),
    setIsShortcutModalOpen: (val) =>
        set((state) => ({
            isShortcutModalOpen:
                typeof val === "function" ? val(state.isShortcutModalOpen) : val,
        })),
    setMobileSearchOpen: (val) =>
        set((state) => ({
            mobileSearchOpen:
                typeof val === "function" ? val(state.mobileSearchOpen) : val,
        })),
    setIsKeyboardNavigating: (val) =>
        set((state) => ({
            isKeyboardNavigating:
                typeof val === "function" ? val(state.isKeyboardNavigating) : val,
        })),

    setCurrentTimetableId: (val) =>
        set((state) => ({
            currentTimetableId:
                typeof val === "function" ? val(state.currentTimetableId) : val,
        })),
    setCurrentTimetableName: (val) =>
        set((state) => ({
            currentTimetableName:
                typeof val === "function" ? val(state.currentTimetableName) : val,
        })),
    resetTimetableSelection: () =>
        set((state) =>
            state.currentTimetableId === null &&
            state.autoSelectedSemesterKeys.length === 0
                ? state
                : {
                      currentTimetableId: null,
                      autoSelectedSemesterKeys: [],
                  },
        ),
    setYear: (val) =>
        set((state) => ({
            year: typeof val === "function" ? val(state.year) : val,
        })),
    setSemesterEnum: (val) =>
        set((state) => ({
            semesterEnum: typeof val === "function" ? val(state.semesterEnum) : val,
        })),
    markSemesterAutoSelected: (key) =>
        set((state) =>
            state.autoSelectedSemesterKeys.includes(key)
                ? state
                : {
                      autoSelectedSemesterKeys: [...state.autoSelectedSemesterKeys, key],
                  },
        ),
    resetAutoSelectedSemesters: () =>
        set((state) =>
            state.autoSelectedSemesterKeys.length === 0
                ? state
                : { autoSelectedSemesterKeys: [] },
        ),
    setPendingMyTimetableSelection: (pending) =>
        set((state) =>
            state.pendingMyTimetableSelection === pending
                ? state
                : { pendingMyTimetableSelection: pending },
        ),
    setTimetableCopyMotion: (timetableCopyMotion) => set({ timetableCopyMotion }),
    setSelectedCustomBlock: (val) =>
        set((state) => ({
            selectedCustomBlock:
                typeof val === "function" ? val(state.selectedCustomBlock) : val,
        })),
    setIsCustomBlockSectionOpen: (isCustomBlockSectionOpen) =>
        set({ isCustomBlockSectionOpen }),
    setCustomBlockDraftTimes: (customBlockDraftTimes) => set({ customBlockDraftTimes }),
    setCustomBlockTimeInput: (val) =>
        set((state) => ({
            customBlockTimeInput:
                typeof val === "function" ? val(state.customBlockTimeInput) : val,
        })),

    triggerFlash: (ids) => {
        set({ flashItemKeys: ids })
        setTimeout(() => {
            set((state) => {
                // Only clear if the current flash state matches what we just set
                if (state.flashItemKeys === ids) {
                    return { flashItemKeys: null }
                }
                return {}
            })
        }, 300)
    },
}))

export function useHoveredLectures() {
    return useTimetableUIStore(useShallow((state) => extractLectures(state.hoveredItems)))
}

export function useSelectedLectures() {
    return useTimetableUIStore(
        useShallow((state) => extractLectures(state.selectedItems)),
    )
}
