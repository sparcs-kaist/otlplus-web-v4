import { afterEach, beforeEach, expect, it, vi } from "vitest"

import type { TimetableItem } from "@/common/schemas/timetableItem"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import { act, fireEvent, render, screen, waitFor } from "@/test/test-utils"
import useIsDevice from "@/utils/useIsDevice"

import CustomBlockSection from "."

vi.mock("@/utils/useIsDevice", () => ({ default: vi.fn() }))
vi.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, options?: { index?: number }) =>
            options?.index ? `${key} ${options.index}` : key,
    }),
}))

const block = {
    id: 11,
    block_name: "Study",
    place: "Library",
    times: [{ day: 0, begin: 540, end: 600 }],
}
const firstTime = block.times[0]!
const selection: TimetableItem[] = [
    { kind: "custom", data: block },
    { kind: "lecture", data: { id: 11 } } as TimetableItem,
]
const callbacks = {
    addCustomBlock: vi.fn(),
    updateCustomBlock: vi.fn(),
    removeItems: vi.fn(),
}

beforeEach(() => {
    vi.mocked(useIsDevice).mockReturnValue(false)
    Object.values(callbacks).forEach((callback) =>
        callback.mockReset().mockResolvedValue(true),
    )
    useTimetableUIStore.setState({ currentTimetableId: 42 })
    useTimetableUIStore.getState().setSelectedItems([selection[0]!])
})

afterEach(() => {
    vi.unstubAllGlobals()
    useTimetableUIStore.setState(useTimetableUIStore.getInitialState())
})

it("does not submit during IME composition, then saves through the unified editor", async () => {
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    const name = screen.getByPlaceholderText("timetable.customBlock.name")
    fireEvent.change(name, { target: { value: "New name" } })
    fireEvent.keyDown(name, { key: "Enter", isComposing: true })
    fireEvent.keyDown(name, { key: "Enter", keyCode: 229 })
    expect(callbacks.updateCustomBlock).not.toHaveBeenCalled()
    fireEvent.keyDown(name, { key: "Enter" })
    await waitFor(() =>
        expect(callbacks.updateCustomBlock).toHaveBeenCalledExactlyOnceWith(11, {
            block_name: "New name",
            place: "Library",
            times: [firstTime],
        }),
    )
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(false)
    expect(useTimetableUIStore.getState().selectedItems).toEqual([])
})

it("closes on Escape while retaining mixed selection", () => {
    useTimetableUIStore.setState({ selectedItems: selection })
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    fireEvent.keyDown(screen.getByPlaceholderText("timetable.customBlock.name"), {
        key: "Escape",
    })
    const current = useTimetableUIStore.getState()
    expect(current.isCustomBlockSectionOpen).toBe(false)
    expect(current.selectedCustomBlock).toBeNull()
    expect(current.selectedItems).toEqual(selection)
    expect(callbacks.updateCustomBlock).not.toHaveBeenCalled()
})

it("runs the onClose callback when the editor closes", () => {
    const onClose = vi.fn()
    render(<CustomBlockSection {...callbacks} isPending={false} onClose={onClose} />)
    fireEvent.keyDown(screen.getByPlaceholderText("timetable.customBlock.name"), {
        key: "Escape",
    })
    expect(onClose).toHaveBeenCalledOnce()
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(false)
})

it("keeps edited grouped time slots when a save fails", async () => {
    callbacks.updateCustomBlock.mockResolvedValue(false)
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    fireEvent.change(screen.getByPlaceholderText("timetable.customBlock.name"), {
        target: { value: "Revised study" },
    })
    act(() =>
        useTimetableUIStore.setState({
            customBlockTimeInput: { day: 1, begin: 540, end: 660 },
        }),
    )
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    await waitFor(() =>
        expect(callbacks.updateCustomBlock).toHaveBeenCalledExactlyOnceWith(11, {
            block_name: "Revised study",
            place: "Library",
            times: [firstTime, { day: 1, begin: 540, end: 660 }],
        }),
    )
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(true)
    expect(useTimetableUIStore.getState().selectedItems).toEqual([selection[0]])
    expect(screen.getByPlaceholderText("timetable.customBlock.name")).toHaveValue(
        "Revised study",
    )
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(2)
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    await waitFor(() => expect(callbacks.updateCustomBlock).toHaveBeenCalledTimes(2))
    expect(callbacks.updateCustomBlock.mock.calls[1]).toEqual(
        callbacks.updateCustomBlock.mock.calls[0],
    )
})

it("appends separate grid drags to one new block and suppresses duplicate ranges", async () => {
    useTimetableUIStore.setState({
        selectedItems: [],
        selectedCustomBlock: null,
        customBlockTimeInput: null,
    })
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    fireEvent.change(screen.getByPlaceholderText("timetable.customBlock.name"), {
        target: { value: "  Study  " },
    })
    const times = [
        firstTime,
        { day: 0, begin: 660, end: 720 },
        { day: 2, begin: 540, end: 600 },
    ]
    for (const timeFilter of [...times, { ...times[0]! }]) {
        act(() => useTimetableUIStore.setState({ customBlockTimeInput: timeFilter }))
        expect(screen.getByText("common.search.timeFilterPlaceholder")).toBeVisible()
    }
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(3)
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.add" }))
    await waitFor(() =>
        expect(callbacks.addCustomBlock).toHaveBeenCalledExactlyOnceWith({
            block_name: "Study",
            place: "",
            times,
        }),
    )
    expect(callbacks.updateCustomBlock).not.toHaveBeenCalled()
})

it("preserves grouped ranges while removing one range and dragging a new one", async () => {
    const secondTime = { day: 2, begin: 615, end: 690 }
    const thirdTime = { day: 4, begin: 1380, end: 1440 }
    useTimetableUIStore.setState({
        selectedCustomBlock: { ...block, times: [firstTime, secondTime, thirdTime] },
        customBlockTimeInput: firstTime,
    })
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(3)
    fireEvent.click(
        screen.getByRole("button", { name: "timetable.customBlock.removeTime 1" }),
    )
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(2)
    const addedTime = { day: 6, begin: 1320, end: 1440 }
    act(() => useTimetableUIStore.setState({ customBlockTimeInput: addedTime }))
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    await waitFor(() =>
        expect(callbacks.updateCustomBlock).toHaveBeenCalledExactlyOnceWith(11, {
            block_name: "Study",
            place: "Library",
            times: [secondTime, thirdTime, addedTime],
        }),
    )
})

it("rejects overlapping draft ranges without losing them, then allows adjacent ranges", async () => {
    const alert = vi.fn()
    vi.stubGlobal("alert", alert)
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    act(() =>
        useTimetableUIStore.setState({
            customBlockTimeInput: { day: 0, begin: 570, end: 660 },
        }),
    )
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    expect(alert).toHaveBeenCalledWith("timetable.customBlock.errorTimeOverlap")
    expect(callbacks.updateCustomBlock).not.toHaveBeenCalled()
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(2)
    fireEvent.click(
        screen.getByRole("button", { name: "timetable.customBlock.removeTime 2" }),
    )
    act(() =>
        useTimetableUIStore.setState({
            customBlockTimeInput: { day: 0, begin: 600, end: 660 },
        }),
    )
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    await waitFor(() =>
        expect(callbacks.updateCustomBlock).toHaveBeenCalledExactlyOnceWith(11, {
            block_name: "Study",
            place: "Library",
            times: [firstTime, { day: 0, begin: 600, end: 660 }],
        }),
    )
})

it("shows only the close button for a new block and neither action when editing on desktop", () => {
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    expect(screen.queryByRole("button", { name: "Delete custom block" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Close custom block editor" })).toBeNull()
    expect(screen.getByText("common.search.timeFilterPlaceholder")).toBeVisible()
    act(() =>
        useTimetableUIStore.setState({ selectedCustomBlock: null, selectedItems: [] }),
    )
    expect(screen.queryByRole("button", { name: "Delete custom block" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Close custom block editor" }))
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(false)
})

it("keeps mobile close and delete actions and deletes only the selected block", async () => {
    vi.mocked(useIsDevice).mockReturnValue(true)
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    expect(
        screen.getByRole("button", { name: "Close custom block editor" }),
    ).toBeVisible()
    fireEvent.click(screen.getByRole("button", { name: "Delete custom block" }))
    await waitFor(() =>
        expect(callbacks.removeItems).toHaveBeenCalledExactlyOnceWith([
            { kind: "custom", data: block },
        ]),
    )
})

it("keeps a new mixed selection when an earlier save finishes", async () => {
    const onClose = vi.fn()
    let resolve!: (success: boolean) => void
    callbacks.updateCustomBlock.mockReturnValue(
        new Promise<boolean>((done) => {
            resolve = done
        }),
    )
    render(<CustomBlockSection {...callbacks} isPending={false} onClose={onClose} />)
    fireEvent.click(screen.getByRole("button", { name: "timetable.customBlock.save" }))
    act(() => useTimetableUIStore.getState().setSelectedItems(selection))
    await act(async () => resolve(true))

    expect(onClose).not.toHaveBeenCalled()
    expect(useTimetableUIStore.getState().selectedItems).toEqual(selection)
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(false)
})

it("does not close a different editor when a pending request finishes", async () => {
    let resolve!: (success: boolean) => void
    callbacks.updateCustomBlock.mockReturnValue(
        new Promise<boolean>((done) => {
            resolve = done
        }),
    )
    render(<CustomBlockSection {...callbacks} isPending={false} />)
    fireEvent.keyDown(screen.getByPlaceholderText("timetable.customBlock.name"), {
        key: "Enter",
    })
    act(() =>
        useTimetableUIStore.setState({
            currentTimetableId: 43,
            selectedCustomBlock: {
                ...block,
                id: 12,
                times: [
                    { day: 3, begin: 720, end: 780 },
                    { day: 5, begin: 900, end: 960 },
                ],
            },
        }),
    )
    await act(async () => {
        resolve(true)
    })
    expect(useTimetableUIStore.getState().isCustomBlockSectionOpen).toBe(true)
    expect(useTimetableUIStore.getState().selectedCustomBlock?.id).toBe(12)
    expect(
        screen.getAllByRole("button", { name: /timetable.customBlock.removeTime/ }),
    ).toHaveLength(2)
})
