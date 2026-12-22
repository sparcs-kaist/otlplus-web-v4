import { useEffect, useState } from "react"

import userEvent from "@testing-library/user-event"
import type { Window as HappyDOMWindow } from "happy-dom"
import { Link, MemoryRouter, useLocation, useNavigate } from "react-router-dom"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import type { CustomBlock } from "@/common/schemas/customBlock"
import type { FriendListItem } from "@/common/schemas/friend"
import type { Lecture } from "@/common/schemas/lecture"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import FriendsPage from "@/routes/friends"
import {
    act,
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
    within,
} from "@/test/test-utils"
import { useAPI } from "@/utils/api/useAPI"

vi.mock("@/utils/api/useAPI", () => ({ useAPI: vi.fn() }))
const authentication = vi.hoisted(() => ({ status: "success" }))
vi.mock("@/utils/zustand/useUserStore", () => ({
    default: () => ({ status: authentication.status, user: { id: 1, name: "Me" } }),
}))
vi.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (
            key: string,
            options?: { count?: number; year?: number; semester?: string },
        ) =>
            key === "friends.friendList"
                ? `${key} (${options?.count})`
                : key === "friends.semesterLabel"
                  ? `${options?.year} ${options?.semester}`
                  : key,
    }),
}))
vi.mock("@/common/enum/semesterEnum", async (importOriginal) => ({
    ...(await importOriginal<typeof import("@/common/enum/semesterEnum")>()),
    semesterToString: (semester: number) =>
        ["Spring", "Summer", "Fall", "Winter"][semester - 1],
}))
vi.mock("@/features/friends/FriendInviteModal", () => ({ default: () => null }))
vi.mock("@/features/timetable/sections/LectureDetailSection", () => ({
    default: ({
        readOnlySelection,
        onMobileModalClose,
    }: {
        readOnlySelection: { lecture: Lecture }
        onMobileModalClose?: () => void
    }) => (
        <div data-testid="overlap-detail">
            {readOnlySelection.lecture.name}
            {onMobileModalClose && (
                <button type="button" onClick={onMobileModalClose}>
                    common.search.close
                </button>
            )}
            <Link to="/friends?friendId=7&year=2024&semester=3&timetableId=43">
                Matched friend timetable
            </Link>
        </div>
    ),
}))
vi.mock("@/common/components/timetable/CustomTimeTableGrid", () => ({
    default: ({
        timetableItems,
        needTimeFilter,
        needItemDeletable,
        onItemSelect,
        selectedItems = [],
        flashItemKeys = [],
        overlappedLectureIds,
        displayedDayCount,
    }: {
        timetableItems: TimetableItem[]
        needTimeFilter: boolean
        needItemDeletable: boolean
        onItemSelect: (item: TimetableItem, event?: React.PointerEvent) => void
        selectedItems?: TimetableItem[]
        flashItemKeys?: string[]
        overlappedLectureIds: readonly number[]
        displayedDayCount: 5 | 7
    }) => {
        const selectedCustomBlock =
            selectedItems.find((item) => item.kind === "custom")?.data ?? null
        const selectedLectures = selectedItems.flatMap((item) =>
            item.kind === "lecture" ? [item.data] : [],
        )
        return (
            <div
                data-testid="timetable-grid"
                data-time-filter={needTimeFilter}
                data-deletable={needItemDeletable}
                data-selected-custom-block={selectedCustomBlock?.id ?? ""}
                data-selected-lectures={selectedLectures.map(({ id }) => id).join(" ")}
                data-flash-items={flashItemKeys.join(" ")}
                data-overlapped-lectures={overlappedLectureIds.join(" ")}
                data-displayed-days={displayedDayCount}
            >
                {timetableItems.map((item) =>
                    item.kind === "lecture" ? (
                        <button
                            key={`lecture-${item.data.id}`}
                            type="button"
                            onPointerDown={(event) => onItemSelect(item, event)}
                        >
                            Tile: {item.data.name}
                        </button>
                    ) : (
                        <button
                            key={`custom-${item.data.id}`}
                            type="button"
                            aria-label={`Custom tile: ${item.data.block_name}`}
                            onPointerDown={(event) => onItemSelect(item, event)}
                        >
                            {item.data.block_name}
                        </button>
                    ),
                )}
            </div>
        )
    },
}))

const lecture = {
    id: 1,
    name: "Fluid mechanics",
    subtitle: "",
    classNo: "A",
    classes: [],
} as unknown as Lecture
const friend = { id: 7, name: "Test friend", isFavorite: false }
const friends = { friends: [friend] }
let friendsResponse: { checkedAt?: string; friends: FriendListItem[] } = friends
let friendsQueryState = { isSuccess: true, isFetching: false, isError: false }
const refetchFriends = vi.fn()
const lectures = {
    lectures: [lecture],
    customBlocks: [],
}
let ownActualResponse: { lectures: Lecture[]; customBlocks: CustomBlock[] }
let ownAllSavedResponse: { id: number; lectures: { id: number }[] }[]
let friendSharedResponse: {
    lectures: Lecture[]
    customBlocks: CustomBlock[]
    timetableType?: "timetable" | "scholar"
    name?: string
}
let sharedSemestersQueryState = { isSuccess: true, isPending: false, isError: false }
let sharedSemestersResponse: typeof semesters
let currentSemesterFailed = false
let ownSharedResponse: typeof friendSharedResponse
let ownSharedQueryState = { isSuccess: true, isPending: false, isError: false }
const timetables = {
    timetables: [
        { id: 42, name: "Saved timetable" },
        { id: 43, name: "Earlier timetable" },
    ],
}
let timetablesResponse = timetables
const semesters = {
    semesters: [
        { year: 2024, semester: 1 },
        { year: 2024, semester: 3 },
        { year: 2025, semester: 1 },
        { year: 2025, semester: 3 },
        { year: 2026, semester: 1 },
        { year: 2026, semester: 3 },
    ],
}
const savedLectures = {
    lectures: [{ ...lecture, name: "Saved fluid mechanics" }],
    customBlocks: [
        {
            id: 1,
            block_name: "Club meeting",
            place: "Student center",
            day: 0,
            begin: 600,
            end: 660,
            times: [
                { day: 0, begin: 600, end: 660 },
                { day: 2, begin: 840, end: 900 },
            ],
        },
    ],
}
const earlierLectures = {
    lectures: [{ ...lecture, name: "Earlier fluid mechanics" }],
    customBlocks: [],
}
const parameterSetters = new Map<string, ReturnType<typeof vi.fn>>()
const testWindow = window as unknown as HappyDOMWindow
const originalViewport = { width: window.innerWidth, height: window.innerHeight }

function NavigationProbe() {
    const location = useLocation()
    const navigate = useNavigate()
    return (
        <>
            <output data-testid="location">{location.pathname + location.search}</output>
            <button type="button" onClick={() => navigate(-1)}>
                Browser back
            </button>
        </>
    )
}

function renderPage(entry = "/friends") {
    return render(
        <MemoryRouter initialEntries={[entry]}>
            <FriendsPage />
            <NavigationProbe />
        </MemoryRouter>,
    )
}

const currentParams = () =>
    new URL(screen.getByTestId("location").textContent!, "https://otl.test").searchParams

describe("mobile friend timetable navigation", () => {
    beforeEach(() => {
        vi.clearAllMocks()
        authentication.status = "success"
        friendsResponse = friends
        timetablesResponse = timetables
        ownActualResponse = lectures as typeof ownActualResponse
        ownAllSavedResponse = [{ id: 42, lectures: [{ id: lecture.id }] }]
        friendSharedResponse = {
            ...savedLectures,
            timetableType: "timetable",
            name: "Saved timetable",
        } as typeof friendSharedResponse
        ownSharedResponse = {
            ...lectures,
            timetableType: "scholar",
            name: "학사 시간표",
        } as typeof friendSharedResponse
        ownSharedQueryState = { isSuccess: true, isPending: false, isError: false }
        sharedSemestersResponse = semesters
        currentSemesterFailed = false
        sharedSemestersQueryState = { isSuccess: true, isPending: false, isError: false }
        friendsQueryState = { isSuccess: true, isFetching: false, isError: false }
        parameterSetters.clear()
        useTimetableUIStore.setState(useTimetableUIStore.getInitialState())
        testWindow.happyDOM.setViewport({ width: 390, height: 844 })
        vi.mocked(useAPI).mockImplementation(function useMockAPI(_method, path) {
            const [params, setParams] = useState<{ year: number } | null>(null)
            const [setQueryParams] = useState(() => vi.fn(setParams))
            const [ready, setReady] = useState(false)
            useEffect(() => setReady(true), [])
            parameterSetters.set(path, setQueryParams)
            const year = params?.year
            return {
                query: {
                    data:
                        path === "/friends"
                            ? friendsResponse
                            : path.endsWith("/shared/semesters")
                              ? ready
                                  ? sharedSemestersResponse
                                  : undefined
                              : path === "/timetables/shared"
                                ? ownSharedResponse
                                : path === "/semesters"
                                  ? semesters
                                  : path === "/semesters/current"
                                    ? { year: 2026, semester: 3 }
                                    : path === "/users/1/timetables"
                                      ? ownAllSavedResponse
                                      : path === "/timetables/my-timetable"
                                        ? ownActualResponse
                                        : path.endsWith("my-timetable")
                                          ? lectures
                                          : path === "/friends/7/timetables/shared"
                                            ? year === 2024
                                                ? earlierLectures
                                                : friendSharedResponse
                                            : path.endsWith("/42")
                                              ? savedLectures
                                              : path.endsWith("/43")
                                                ? earlierLectures
                                                : timetablesResponse,
                    isSuccess: true,
                    isFetching: false,
                    isPending: false,
                    isError: false,
                    refetch: refetchFriends,
                    ...(path === "/friends" ? friendsQueryState : {}),
                    ...(path === "/semesters/current" && currentSemesterFailed
                        ? { data: undefined, isSuccess: false, isError: true }
                        : {}),
                    ...(path === "/timetables/shared" ? ownSharedQueryState : {}),
                    ...(path.endsWith("/shared/semesters")
                        ? {
                              ...sharedSemestersQueryState,
                              isSuccess: ready && sharedSemestersQueryState.isSuccess,
                          }
                        : {}),
                },
                mutation: { isPending: false, isError: false },
                setParams: setQueryParams,
                requestFunction: vi.fn(),
            } as unknown as ReturnType<typeof useAPI>
        })
    })

    afterEach(() => {
        testWindow.happyDOM.setViewport(originalViewport)
        vi.useRealTimers()
        vi.restoreAllMocks()
    })

    it.each([390, 1440])(
        "pins my timetable above friends, outside the friend count and search filter at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            renderPage("/friends?year=2026&semester=3")
            if (width === 390)
                fireEvent.click(
                    screen.getByRole("button", { name: "friends.selectFriend" }),
                )

            const ownRow = screen.getByRole("button", { name: "friends.myTimetable" })
            const list = ownRow.parentElement!
            expect(list.firstElementChild).toBe(ownRow)
            expect(ownRow).toHaveAttribute("type", "button")
            expect(ownRow).toHaveAttribute("aria-pressed", "true")
            expect(ownRow).toHaveStyle({ background: "#EBEBEB" })
            expect(within(ownRow).queryByRole("button")).not.toBeInTheDocument()
            expect(within(ownRow).queryByRole("img")).not.toBeInTheDocument()
            expect(
                screen.getByRole("heading", { name: "friends.friendList (1)" }),
            ).toBeInTheDocument()
            expect(
                within(list).getByRole("button", { name: /Test friend/ }),
            ).toBeInTheDocument()

            fireEvent.change(
                screen.getByRole("textbox", { name: "friends.searchPlaceholder" }),
                { target: { value: "unmatched" } },
            )
            expect(screen.getByRole("button", { name: "friends.myTimetable" })).toBe(
                ownRow,
            )
            expect(list.firstElementChild).toBe(ownRow)
            expect(
                within(list).queryByRole("button", { name: /Test friend/ }),
            ).not.toBeInTheDocument()
            expect(
                screen.getByRole("heading", { name: "friends.friendList (1)" }),
            ).toBeInTheDocument()
        },
    )

    it("supports read-only select-all, copy, and clear shortcuts", async () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        renderPage("/friends?friendId=7&year=2025&semester=3")

        await waitFor(() =>
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-selected-lectures",
                "",
            ),
        )
        fireEvent.keyDown(document.body, {
            key: "a",
            ctrlKey: true,
            metaKey: true,
        })

        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-lectures",
            "1",
        )
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-custom-block",
            "1",
        )

        const grid = screen.getByTestId("timetable-grid")
        expect(grid).toHaveAttribute("data-flash-items", "")
        fireEvent.keyDown(document.body, {
            key: "c",
            ctrlKey: true,
            metaKey: true,
        })
        expect(grid).toHaveAttribute("data-flash-items", "lecture:1 custom:1")
        await waitFor(() => expect(grid).toHaveAttribute("data-flash-items", ""))
        expect(useTimetableUIStore.getState().clipboard).toEqual(
            expect.objectContaining({
                friendSource: { userId: 1, year: 2025, semester: 3 },
                items: expect.arrayContaining([
                    expect.objectContaining({ kind: "lecture" }),
                    expect.objectContaining({ kind: "custom" }),
                ]),
            }),
        )

        fireEvent.keyDown(document.body, { key: "Escape" })
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-lectures",
            "",
        )
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-custom-block",
            "",
        )

        fireEvent.keyDown(document.body, { key: "[" })
        expect(screen.getByRole("tab", { name: "2026 Spring" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
    })

    it("selects a range of timetable items with Shift+click", async () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        renderPage("/friends?friendId=7&year=2025&semester=3")

        const lectureTile = await screen.findByRole("button", {
            name: "Tile: Saved fluid mechanics",
        })
        const customTile = screen.getByRole("button", {
            name: "Custom tile: Club meeting",
        })

        fireEvent.pointerDown(lectureTile)
        fireEvent.pointerDown(customTile, { shiftKey: true })

        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-lectures",
            "1",
        )
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-custom-block",
            "1",
        )
    })

    it("moves through my and friends' timetables with arrow keys", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        renderPage("/friends?year=2025&semester=3")

        fireEvent.keyDown(document.body, { key: "ArrowUp" })
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()

        fireEvent.keyDown(document.body, { key: "ArrowDown" })
        expect(
            screen.getByRole("tablist", { name: "friends.myTimetable" }),
        ).toBeInTheDocument()

        fireEvent.keyDown(document.body, { key: "ArrowDown" })
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()

        fireEvent.keyDown(document.body, { key: "ArrowUp" })
        expect(
            screen.getByRole("tablist", { name: "friends.myTimetable" }),
        ).toBeInTheDocument()
    })

    it("cycles through my timetable and matching friends in visible order", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        friendsResponse = {
            friends: [
                { ...friend, name: "Kim A" },
                { ...friend, id: 8, name: "Lee" },
                { ...friend, id: 9, name: "Kim B" },
            ],
        }
        renderPage()
        const search = screen.getByRole("textbox", { name: "friends.searchPlaceholder" })
        const expectOwner = (name: string) =>
            expect(screen.getByRole("tablist", { name })).toBeInTheDocument()
        search.focus()
        fireEvent.keyDown(search, { key: "ArrowUp" })
        expectOwner("Kim B")
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("friends.myTimetable")
        expect(search).toHaveFocus()
        fireEvent.change(search, { target: { value: "kim" } })
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("Kim A")
        expect(search).toHaveFocus()
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("Kim B")
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("friends.myTimetable")
        fireEvent.keyDown(search, { key: "ArrowUp" })
        expectOwner("Kim B")
        search.blur()
        fireEvent.keyDown(document.body, { key: "ArrowDown" })
        expectOwner("friends.myTimetable")
        fireEvent.keyDown(document.body, { key: "ArrowUp" })
        expectOwner("Kim B")

        fireEvent.change(search, { target: { value: "missing" } })
        fireEvent.keyDown(document.body, { key: "ArrowDown" })
        expectOwner("friends.myTimetable")
        fireEvent.change(search, { target: { value: "" } })
        search.focus()
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("Kim A")
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expectOwner("Lee")
    })

    it("cycles between my timetable and a single match after search loses focus", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        friendsResponse = {
            friends: [
                { ...friend, name: "박지수" },
                { ...friend, id: 8, name: "김민수" },
            ],
        }
        renderPage()
        const search = screen.getByRole("textbox", { name: "friends.searchPlaceholder" })
        search.focus()
        fireEvent.change(search, { target: { value: "박" } })
        search.blur()
        const owner = screen.getByRole("tablist")
        fireEvent.keyDown(document.body, { key: "ArrowDown" })
        expect(owner).toHaveAccessibleName("박지수")
        fireEvent.keyDown(document.body, { key: "ArrowDown", repeat: true })
        expect(owner).toHaveAccessibleName("friends.myTimetable")
        fireEvent.keyDown(document.body, { key: "ArrowUp" })
        expect(owner).toHaveAccessibleName("박지수")
        fireEvent.keyDown(document.body, { key: "ArrowUp" })
        expect(owner).toHaveAccessibleName("friends.myTimetable")
        expect(search).toHaveValue("박")
    })

    it("advances once per repeated arrow before the next render", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        friendsResponse = {
            friends: [
                { ...friend, name: "Kim A" },
                { ...friend, id: 8, name: "Lee" },
                { ...friend, id: 9, name: "Kim B" },
            ],
        }
        renderPage()
        const search = screen.getByRole("textbox", { name: "friends.searchPlaceholder" })
        search.focus()
        fireEvent.change(search, { target: { value: "Kim" } })
        act(() => {
            fireEvent.keyDown(search, { key: "ArrowDown" })
            fireEvent.keyDown(search, { key: "ArrowDown", repeat: true })
        })
        expect(screen.getByRole("tablist")).toHaveAccessibleName("Kim B")
        expect(search).toHaveFocus()
    })

    it("starts at the last match on ArrowUp when the current friend is filtered out", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        friendsResponse = {
            friends: [
                friend,
                { ...friend, id: 8, name: "Kim A" },
                { ...friend, id: 9, name: "Kim B" },
            ],
        }
        renderPage("/friends?friendId=7")
        const search = screen.getByRole("textbox", { name: "friends.searchPlaceholder" })
        fireEvent.change(search, { target: { value: "Kim" } })
        fireEvent.keyDown(search, { key: "ArrowUp", isComposing: true })
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()
        fireEvent.keyDown(search, { key: "ArrowUp" })
        expect(screen.getByRole("tablist", { name: "Kim B" })).toBeInTheDocument()
    })

    it("keeps mobile search open while cycling matches and closes on selection", async () => {
        friendsResponse = {
            friends: [
                { ...friend, name: "Kim A" },
                { ...friend, id: 8, name: "Lee" },
                { ...friend, id: 9, name: "Kim B" },
            ],
        }
        renderPage()
        const open = screen.getByRole("button", { name: "friends.selectFriend" })
        fireEvent.click(open)
        const search = screen.getByRole("textbox", { name: "friends.searchPlaceholder" })
        await waitFor(() =>
            expect(
                screen.getByRole("button", { name: "common.search.close" }),
            ).toHaveFocus(),
        )
        search.focus()
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expect(screen.getByRole("button", { name: /Kim A/ })).toHaveAttribute(
            "aria-current",
            "true",
        )
        expect(search).toHaveFocus()
        fireEvent.keyDown(search, { key: "ArrowUp" })
        fireEvent.change(search, { target: { value: "Kim" } })
        fireEvent.keyDown(search, { key: "ArrowDown" })
        fireEvent.keyDown(search, { key: "ArrowDown" })
        expect(search).toHaveFocus()
        const selected = screen.getByRole("button", { name: /Kim B/ })
        expect(selected).toHaveAttribute("aria-current", "true")
        fireEvent.click(selected)
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
        expect(screen.getByRole("tablist", { name: "Kim B" })).toBeInTheDocument()
        fireEvent.click(open)
        expect(
            screen.getByRole("textbox", { name: "friends.searchPlaceholder" }),
        ).toHaveValue("")
    })

    it("keeps the same friend's timetable on repeated click or keyboard activation", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 900 })
        renderPage("/friends?friendId=7&year=2025&semester=3")
        const row = screen.getByRole("button", { name: /Test friend/ })
        fireEvent.click(row)
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()
        fireEvent.keyDown(row, { key: "Enter" })
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()
        expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("2025 Fall")
    })

    it.each([390, 1440])(
        "selects my timetable while keeping the selected semester at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            renderPage("/friends?friendId=7&year=2025&semester=3&timetableId=42")
            if (width === 390)
                fireEvent.click(
                    screen.getByRole("button", { name: "friends.selectFriend" }),
                )

            const ownRow = screen.getByRole("button", { name: "friends.myTimetable" })
            expect(ownRow).toHaveAttribute("aria-pressed", "false")
            fireEvent.click(ownRow)
            expect(currentParams().has("friendId")).toBe(false)
            expect(currentParams().has("year")).toBe(false)
            expect(currentParams().has("semester")).toBe(false)
            expect(
                screen.getByRole("tablist", { name: "friends.myTimetable" }),
            ).toBeInTheDocument()
            expect(screen.getByRole("tab", { name: "2025 Fall" })).toHaveAttribute(
                "aria-selected",
                "true",
            )
            if (width === 390) {
                expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
                fireEvent.click(
                    screen.getByRole("button", { name: "friends.selectFriend" }),
                )
            }
            expect(
                screen.getByRole("button", { name: "friends.myTimetable" }),
            ).toHaveAttribute("aria-pressed", "true")
        },
    )

    it.each([
        [390, " "],
        [1440, "{Enter}"],
    ] as const)(
        "supports my timetable keyboard selection at width %i with %s",
        async (width, key) => {
            const user = userEvent.setup()
            testWindow.happyDOM.setViewport({ width, height: 844 })
            renderPage("/friends?friendId=7&year=2025&semester=3&timetableId=42")
            if (width === 390) {
                fireEvent.click(
                    screen.getByRole("button", { name: "friends.selectFriend" }),
                )
                await waitFor(() =>
                    expect(
                        screen.getByRole("button", { name: "common.search.close" }),
                    ).toHaveFocus(),
                )
            }

            screen.getByRole("button", { name: "friends.myTimetable" }).focus()
            await act(async () => user.keyboard(key))
            expect(currentParams().has("friendId")).toBe(false)
            expect(
                screen.getByRole("tablist", { name: "friends.myTimetable" }),
            ).toBeInTheDocument()
            if (width === 390)
                expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
        },
    )

    it.each([390, 1440])(
        "shows only a schedule icon for busy friends at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            friendsResponse = {
                checkedAt: new Date().toISOString(),
                friends: [
                    { ...friend, hasScheduleNow: true },
                    { id: 8, name: "No event", isFavorite: true, hasScheduleNow: false },
                    { id: 9, name: "Unknown", isFavorite: false, hasScheduleNow: null },
                    { id: 10, name: "Old response", isFavorite: false },
                ],
            }
            renderPage()
            if (width === 390)
                fireEvent.click(
                    screen.getByRole("button", { name: "friends.selectFriend" }),
                )

            const icon = screen.getByRole("img", { name: "friends.scheduleNow" })
            expect(icon).toHaveAttribute("aria-label", "friends.scheduleNow")
            expect(
                within(screen.getByRole("button", { name: /Test friend/ })).getByRole(
                    "img",
                ),
            ).toBe(icon)
            expect(screen.queryByText("friends.scheduleNow")).not.toBeInTheDocument()
            for (const name of ["No event", "Unknown", "Old response"])
                expect(
                    within(
                        screen.getByRole("button", { name: new RegExp(name) }),
                    ).queryByRole("img"),
                ).not.toBeInTheDocument()

            expect(
                screen
                    .getAllByRole("button", { name: "friends.favorite" })
                    .map((button) => button.closest('[role="button"]')?.textContent),
            ).toEqual(["Test friend", "No event", "Unknown", "Old response"])
        },
    )

    it.each(["missing", "invalid", "expired", "future", "error"])(
        "does not display stale or unavailable schedule information: %s",
        (state) => {
            testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
            friendsResponse = {
                checkedAt:
                    state === "missing"
                        ? undefined
                        : state === "invalid"
                          ? "not a date"
                          : new Date(
                                Date.now() +
                                    (state === "expired"
                                        ? -120_000
                                        : state === "future"
                                          ? 120_000
                                          : 0),
                            ).toISOString(),
                friends: [{ ...friend, hasScheduleNow: true }],
            }
            friendsQueryState = {
                isSuccess: state !== "error",
                isFetching: false,
                isError: state === "error",
            }
            renderPage()
            expect(screen.queryByRole("img", { name: "friends.scheduleNow" })).toBeNull()
            expect(
                screen.getByRole("button", { name: /Test friend/ }),
            ).toBeInTheDocument()
        },
    )

    it("keeps a fresh icon visible while a background refresh is in flight", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
        friendsResponse = {
            checkedAt: new Date().toISOString(),
            friends: [{ ...friend, hasScheduleNow: true }],
        }
        friendsQueryState.isFetching = true
        renderPage()
        expect(
            screen.getByRole("img", { name: "friends.scheduleNow" }),
        ).toBeInTheDocument()
    })

    it("expires a schedule icon after two minutes without a fresh response", () => {
        vi.useFakeTimers()
        testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
        friendsResponse = {
            checkedAt: new Date().toISOString(),
            friends: [{ ...friend, hasScheduleNow: true }],
        }
        renderPage()
        expect(
            screen.getByRole("img", { name: "friends.scheduleNow" }),
        ).toBeInTheDocument()
        act(() => vi.advanceTimersByTime(120_000))
        expect(screen.queryByRole("img", { name: "friends.scheduleNow" })).toBeNull()
    })

    const latestListOptions = () =>
        vi
            .mocked(useAPI)
            .mock.calls.filter(([, path]) => path === "/friends")
            .at(-1)?.[2]

    it("keeps mobile initial loading enabled but refreshes only while the list is open", () => {
        renderPage()
        expect(latestListOptions()).toMatchObject({
            enabled: true,
            refetchInterval: false,
        })
        expect(refetchFriends).not.toHaveBeenCalled()

        fireEvent.click(screen.getByRole("button", { name: "friends.selectFriend" }))
        expect(refetchFriends).toHaveBeenCalledTimes(1)
        expect(latestListOptions()).toMatchObject({
            enabled: true,
            refetchInterval: 60_000,
        })

        fireEvent.click(screen.getByRole("button", { name: /Test friend/ }))
        expect(latestListOptions()).toMatchObject({ refetchInterval: false })
        expect(refetchFriends).toHaveBeenCalledTimes(1)
    })

    it("polls the always-visible desktop friend list", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
        renderPage()
        expect(latestListOptions()).toMatchObject({ refetchInterval: 60_000 })
    })

    it("does not poll or refresh a logged-out friend's list", () => {
        authentication.status = "idle"
        testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
        renderPage()
        expect(latestListOptions()).toMatchObject({
            enabled: false,
            refetchInterval: false,
        })
        expect(refetchFriends).not.toHaveBeenCalled()
    })

    it("closes mobile friend selection and keeps the same friend when selected again", async () => {
        renderPage()
        fireEvent.click(screen.getByRole("button", { name: "friends.selectFriend" }))
        const list = screen.getByRole("dialog", { name: "friends.title" })
        fireEvent.click(within(list).getByRole("button", { name: /Test friend/ }))
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()
        fireEvent.click(screen.getByRole("button", { name: "friends.selectFriend" }))
        fireEvent.click(
            within(screen.getByRole("dialog")).getByRole("button", {
                name: /Test friend/,
            }),
        )
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
        expect(screen.getByRole("tablist", { name: "Test friend" })).toBeInTheDocument()
    })

    it("opens lecture details from a timetable tile without a separate overlaps action", () => {
        renderPage()
        expect(
            screen.queryByRole("button", { name: "friends.viewOverlaps" }),
        ).not.toBeInTheDocument()
        fireEvent.pointerDown(
            screen.getByRole("button", { name: "Tile: Fluid mechanics" }),
            { pointerType: "touch" },
        )
        const dialog = screen.getByRole("dialog", { name: "friends.lectureDetail" })
        expect(
            within(dialog).queryByText("friends.lectureDetail"),
        ).not.toBeInTheDocument()
        expect(within(dialog).getByTestId("overlap-detail")).toHaveTextContent(
            "Fluid mechanics",
        )
        fireEvent.click(
            within(dialog).getByRole("button", { name: "common.search.close" }),
        )
        expect(screen.queryByTestId("overlap-detail")).not.toBeInTheDocument()
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-lectures",
            "",
        )
    })

    it("shows weekend columns on mobile only when the timetable has weekend items", () => {
        renderPage()
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-displayed-days",
            "5",
        )
        cleanup()
        ownSharedResponse = {
            ...ownSharedResponse,
            lectures: [
                {
                    ...lecture,
                    classes: [{ day: 5, begin: 600, end: 660 }],
                } as unknown as Lecture,
            ],
        }
        renderPage()
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-displayed-days",
            "7",
        )
    })

    it("still opens mobile detail on a lecture tile pointer interaction", () => {
        renderPage()
        fireEvent.pointerDown(
            screen.getByRole("button", { name: "Tile: Fluid mechanics" }),
            { pointerType: "touch" },
        )
        expect(
            within(screen.getByRole("dialog")).getByTestId("overlap-detail"),
        ).toHaveTextContent("Fluid mechanics")
    })

    it("opens a saved timetable deep link and consumes its semester parameters", () => {
        renderPage("/friends?friendId=7&year=2025&semester=3&timetableId=42")

        expect(
            screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
        ).toBeInTheDocument()
        expect(
            parameterSetters.get("/friends/7/timetables/shared"),
        ).toHaveBeenLastCalledWith({
            year: 2025,
            semester: 3,
        })
        expect(vi.mocked(useAPI).mock.calls).toContainEqual([
            "GET",
            "/friends/7/timetables/shared",
            expect.objectContaining({ enabled: true }),
        ])
        expect(currentParams().get("timetableId")).toBe("42")
        expect(currentParams().has("year")).toBe(false)
    })

    it.each([390, 1440])(
        "marks only exact lectures in both shared timetables, ignoring private and enrolled extras at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            ownAllSavedResponse = [
                { id: 42, lectures: [{ id: 90 }] },
                { id: 43, lectures: [{ id: 2 }, { id: 6 }] },
                { id: 44, lectures: [{ id: 2 }] },
            ]
            ownActualResponse = {
                lectures: [
                    { ...lecture, id: 3 },
                    { ...lecture, id: 99 },
                ],
                customBlocks: [
                    {
                        id: 4,
                        block_name: "My custom block",
                        times: [],
                    } as unknown as CustomBlock,
                ],
            }
            ownSharedResponse = {
                timetableType: "timetable",
                lectures: [
                    { ...lecture, id: 2 },
                    { ...lecture, id: 6 },
                ],
                customBlocks: [
                    {
                        id: 4,
                        block_name: "My custom block",
                        times: [],
                    } as unknown as CustomBlock,
                ],
            }
            friendSharedResponse = {
                lectures: [
                    { ...lecture, id: 2, name: "Shared lecture" },
                    { ...lecture, id: 3, name: "Enrolled only" },
                    { ...lecture, id: 4, name: "Custom ID collision" },
                    { ...lecture, id: 5, classNo: "B" },
                    { ...lecture, id: 90, name: "Private saved only" },
                ],
                customBlocks: [
                    {
                        id: 6,
                        block_name: "Friend custom block",
                        times: [],
                    } as unknown as CustomBlock,
                    {
                        id: 2,
                        block_name: "Shared ID custom block",
                        times: [],
                    } as unknown as CustomBlock,
                ],
            }

            renderPage("/friends?friendId=7&year=2026&semester=3&timetableId=42")

            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-overlapped-lectures",
                "2",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-displayed-days",
                width === 390 ? "5" : "7",
            )
            expect(vi.mocked(useAPI).mock.calls).toContainEqual([
                "GET",
                "/timetables/shared",
                expect.objectContaining({ enabled: true }),
            ])
            expect(
                vi
                    .mocked(useAPI)
                    .mock.calls.some(([, path]) =>
                        ["/users/1/timetables", "/timetables/my-timetable"].includes(
                            path,
                        ),
                    ),
            ).toBe(false)
            for (const path of ["/timetables/shared", "/friends/7/timetables/shared"]) {
                expect(parameterSetters.get(path)).toHaveBeenLastCalledWith({
                    year: 2026,
                    semester: 3,
                })
            }
        },
    )

    it.each(["empty", "failed"])(
        "does not use enrolled or private lectures when my shared timetable is %s",
        (state) => {
            if (state === "empty")
                ownSharedResponse = {
                    timetableType: "timetable",
                    lectures: [],
                    customBlocks: [],
                }
            else
                ownSharedQueryState = {
                    isSuccess: false,
                    isPending: false,
                    isError: true,
                }

            renderPage("/friends?friendId=7&year=2026&semester=3")

            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-overlapped-lectures",
                "",
            )
            expect(
                screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
            ).toBeInTheDocument()
        },
    )

    it("uses the server's enrolled fallback as my shared timetable", () => {
        renderPage("/friends?friendId=7&year=2026&semester=3")

        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-overlapped-lectures",
            "1",
        )
    })

    it.each(["", "&timetableId=42"])(
        "does not mark my own timetable as shared or fetch legacy timetables (%s)",
        (timetableParam) => {
            renderPage(`/friends?year=2026&semester=3${timetableParam}`)

            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-overlapped-lectures",
                "",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-displayed-days",
                "5",
            )
            expect(
                vi
                    .mocked(useAPI)
                    .mock.calls.some(([, path]) =>
                        ["/users/1/timetables", "/timetables/my-timetable"].includes(
                            path,
                        ),
                    ),
            ).toBe(false)
        },
    )

    it.each([null, 7])(
        "uses one item response for lectures and read-only custom blocks (friend %s)",
        (friendId) => {
            ownSharedResponse = friendSharedResponse
            renderPage(
                `/friends?year=2026&semester=3&timetableId=42${friendId ? `&friendId=${friendId}` : ""}`,
            )
            expect(screen.getByText("Club meeting")).toBeInTheDocument()
            expect(screen.queryByText(/Legacy lecture/)).not.toBeInTheDocument()
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-time-filter",
                "false",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-deletable",
                "false",
            )
            expect(
                vi
                    .mocked(useAPI)
                    .mock.calls.some(([, path]) => path.includes("custom-blocks")),
            ).toBe(false)
        },
    )

    it.each([390, 1440])(
        "uses semester names for friend tabs and custom block details even with an unnamed timetable at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            friendSharedResponse = { ...friendSharedResponse, name: "" }
            renderPage("/friends?friendId=7&year=2026&semester=3")

            expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
                "aria-selected",
                "true",
            )
            expect(
                screen.queryByRole("tab", { name: "No Title" }),
            ).not.toBeInTheDocument()
            fireEvent.pointerDown(
                screen.getByRole("button", { name: "Custom tile: Club meeting" }),
            )
            expect(
                within(
                    screen.getByRole("region", { name: "friends.customBlockDetail" }),
                ).getByText("2026 Fall"),
            ).toBeInTheDocument()
        },
    )

    it.each([390, 1440])(
        "opens read-only custom block details and switches back to a lecture at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            renderPage("/friends?friendId=7&year=2026&semester=3&timetableId=42")
            fireEvent.pointerDown(
                screen.getByRole("button", { name: "Custom tile: Club meeting" }),
            )
            const detail = screen.getByRole("region", {
                name: "friends.customBlockDetail",
            })
            expect(within(detail).getByText("Club meeting")).toBeInTheDocument()
            expect(within(detail).getByText("Saved timetable")).toBeInTheDocument()
            expect(within(detail).getByText("Student center")).toBeInTheDocument()
            expect(within(detail).getByText(/10:00/)).toBeInTheDocument()
            expect(within(detail).getByText(/02:00/)).toBeInTheDocument()
            expect(within(detail).queryByRole("textbox")).not.toBeInTheDocument()
            expect(
                within(detail).queryByText("timetable.customBlock.save"),
            ).not.toBeInTheDocument()
            expect(within(detail).queryByLabelText(/Delete/)).not.toBeInTheDocument()
            expect(
                within(detail).queryByRole("button", { name: "common.search.reset" }),
            ).not.toBeInTheDocument()
            expect(screen.queryByTestId("overlap-detail")).not.toBeInTheDocument()
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-selected-custom-block",
                "1",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-selected-lectures",
                "",
            )
            expect(
                vi
                    .mocked(useAPI)
                    .mock.calls.some(([, path]) => path.includes("custom-blocks")),
            ).toBe(false)

            if (width === 390) {
                expect(
                    screen.getByRole("dialog", { name: "friends.customBlockDetail" }),
                ).toContainElement(detail)
                fireEvent.click(
                    screen.getByRole("button", { name: "common.search.close" }),
                )
            }
            fireEvent.pointerDown(
                screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
            )
            expect(
                screen.queryByRole("region", { name: "friends.customBlockDetail" }),
            ).not.toBeInTheDocument()
            expect(screen.getByTestId("overlap-detail")).toHaveTextContent(
                "Saved fluid mechanics",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-selected-custom-block",
                "",
            )
            expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
                "data-selected-lectures",
                "1",
            )
        },
    )

    it("clears desktop block details on deselection or timetable change without a close button", () => {
        testWindow.happyDOM.setViewport({ width: 1440, height: 844 })
        renderPage("/friends?friendId=7&year=2026&semester=3&timetableId=42")
        const tile = screen.getByRole("button", { name: "Custom tile: Club meeting" })
        fireEvent.pointerDown(tile)
        expect(
            within(screen.getByRole("region")).queryByRole("button", {
                name: "common.search.close",
            }),
        ).not.toBeInTheDocument()
        fireEvent.pointerDown(tile)
        expect(
            screen.queryByRole("region", { name: "friends.customBlockDetail" }),
        ).not.toBeInTheDocument()
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-custom-block",
            "",
        )

        fireEvent.pointerDown(tile)
        fireEvent.click(screen.getByRole("tab", { name: "2024 Fall" }))
        expect(
            screen.queryByRole("region", { name: "friends.customBlockDetail" }),
        ).not.toBeInTheDocument()
        expect(screen.getByTestId("timetable-grid")).toHaveAttribute(
            "data-selected-custom-block",
            "",
        )
    })

    it("shows the enrolled timetable when no saved timetable is selected for sharing", () => {
        friendSharedResponse = {
            ...lectures,
            timetableType: "scholar",
        } as typeof friendSharedResponse
        renderPage("/friends?friendId=7&year=2026&semester=3&timetableId=42")
        expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        expect(
            screen.getByRole("button", { name: "Tile: Fluid mechanics" }),
        ).toBeInTheDocument()
        expect(
            screen.queryByRole("button", { name: "Tile: Saved fluid mechanics" }),
        ).not.toBeInTheDocument()
        expect(vi.mocked(useAPI)).toHaveBeenCalledWith(
            "GET",
            "/friends/7/timetables/shared",
            expect.objectContaining({ enabled: true }),
        )
    })

    it("uses one semester request even when an old link contains an obsolete timetable ID", () => {
        renderPage("/friends?friendId=7&year=2026&semester=3&timetableId=999")
        expect(
            screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
        ).toBeInTheDocument()
        const friendReads = vi
            .mocked(useAPI)
            .mock.calls.filter(
                ([method, path]) =>
                    method === "GET" && path.startsWith("/friends/7/timetables"),
            )
        expect(new Set(friendReads.map(([, path]) => path))).toEqual(
            new Set([
                "/friends/7/timetables/shared",
                "/friends/7/timetables/shared/semesters",
            ]),
        )
    })

    it("automatically opens the shared timetable at the linked past semester", () => {
        renderPage("/friends?friendId=7&year=2025&semester=1")

        expect(
            screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
        ).toBeInTheDocument()
        expect(
            parameterSetters.get("/friends/7/timetables/shared"),
        ).toHaveBeenLastCalledWith({
            year: 2025,
            semester: 1,
        })
        expect(currentParams().has("timetableId")).toBe(false)
        expect(currentParams().has("year")).toBe(false)
    })

    it("closes mobile detail on same-friend overlap navigation and browser back", async () => {
        renderPage("/friends?friendId=7&year=2025&semester=3&timetableId=42")
        fireEvent.pointerDown(
            screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
        )
        fireEvent.click(
            within(screen.getByRole("dialog")).getByRole("link", {
                name: "Matched friend timetable",
            }),
        )

        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument())
        expect(currentParams().get("timetableId")).toBe("43")
        expect(screen.getByRole("tab", { name: "2024 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        for (const path of ["/friends/7/timetables/shared", "/timetables/shared"]) {
            expect(parameterSetters.get(path)).toHaveBeenLastCalledWith({
                year: 2024,
                semester: 3,
            })
        }

        fireEvent.click(screen.getByRole("button", { name: "Browser back" }))
        expect(
            screen.getByRole("button", { name: "Tile: Earlier fluid mechanics" }),
        ).toBeInTheDocument()
        expect(currentParams().has("year")).toBe(false)
        expect(currentParams().get("timetableId")).toBe("42")
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    })

    it.each([390, 1440])(
        "shows only my shared timetable across available semesters at width %i",
        (width) => {
            testWindow.happyDOM.setViewport({ width, height: 844 })
            sharedSemestersResponse = {
                semesters: [
                    { year: 2026, semester: 3 },
                    { year: 2024, semester: 1 },
                ],
            }
            ownSharedResponse = friendSharedResponse
            renderPage("/friends?year=2026&semester=3&timetableId=43")
            expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
                "2026 Fall",
                "2024 Spring",
            ])
            expect(
                screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
            ).toBeInTheDocument()
            expect(
                screen.queryByRole("tab", { name: "Earlier timetable" }),
            ).not.toBeInTheDocument()
            expect(
                vi
                    .mocked(useAPI)
                    .mock.calls.some(
                        ([, path]) =>
                            path === "/semesters" ||
                            path === "/timetables/43" ||
                            path === "/timetables",
                    ),
            ).toBe(false)
            fireEvent.click(screen.getByRole("tab", { name: "2024 Spring" }))
            expect(parameterSetters.get("/timetables/shared")).toHaveBeenLastCalledWith({
                year: 2024,
                semester: 1,
            })
        },
    )

    it("labels the enrolled fallback and does not invent semesters without shared data", () => {
        renderPage("/friends?year=2026&semester=3")
        expect(screen.getByText("friends.actualTimetable")).toBeInTheDocument()
    })

    it("shows an empty state without fetching a timetable when no semester is available", () => {
        sharedSemestersResponse = { semesters: [] }
        renderPage("/friends?friendId=7&year=2026&semester=3")
        expect(screen.queryAllByRole("tab")).toHaveLength(0)
        expect(screen.getByText("friends.noSharedTimetables")).toHaveAttribute(
            "role",
            "status",
        )
        expect(vi.mocked(useAPI)).toHaveBeenCalledWith(
            "GET",
            "/friends/7/timetables/shared",
            expect.objectContaining({ enabled: false }),
        )
    })

    it.each(["empty", "custom-only"])(
        "keeps the shared semester tab when its timetable is %s",
        (contents) => {
            friendSharedResponse.lectures = []
            if (contents === "empty") friendSharedResponse.customBlocks = []
            sharedSemestersResponse = { semesters: [{ year: 2026, semester: 3 }] }
            renderPage("/friends?friendId=7&year=2026&semester=3")
            expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
                "aria-selected",
                "true",
            )
            expect(screen.getByText("Saved timetable")).toBeInTheDocument()
        },
    )

    it("opens the current semester even when a newer shared semester exists", () => {
        sharedSemestersResponse = {
            semesters: [...semesters.semesters, { year: 2027, semester: 1 }],
        }
        renderPage()
        expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("2026 Fall")
        expect(
            parameterSetters.get("/timetables/shared"),
        ).toHaveBeenCalledExactlyOnceWith({
            year: 2026,
            semester: 3,
        })
    })

    it("uses the latest shared semester if the current semester is unavailable", () => {
        sharedSemestersResponse = {
            semesters: [
                { year: 2025, semester: 3 },
                { year: 2026, semester: 1 },
            ],
        }
        renderPage()
        expect(screen.getByRole("tab", { selected: true })).toHaveTextContent(
            "2026 Spring",
        )
    })

    it("uses the latest shared semester if the current semester request fails", () => {
        currentSemesterFailed = true
        sharedSemestersResponse = {
            semesters: [...semesters.semesters, { year: 2027, semester: 1 }],
        }
        renderPage()
        expect(screen.getByRole("tab", { selected: true })).toHaveTextContent(
            "2027 Spring",
        )
        expect(screen.queryByRole("alert")).not.toBeInTheDocument()
    })

    it("shows one tab per semester, newest first, and opens the current semester without term parameters", () => {
        renderPage("/friends?friendId=7")

        expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
            "2026 Fall",
            "2026 Spring",
            "2025 Fall",
            "2025 Spring",
            "2024 Fall",
            "2024 Spring",
        ])
        expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        expect(currentParams().has("year")).toBe(false)
        expect(currentParams().has("semester")).toBe(false)
        expect(
            screen.queryByRole("tab", { name: "Saved timetable" }),
        ).not.toBeInTheDocument()
        expect(
            screen.queryByRole("button", { name: "friends.previousSemester" }),
        ).not.toBeInTheDocument()
    })

    it("opens the latest available semester when a link points to an unavailable term", () => {
        renderPage("/friends?friendId=7&year=2023&semester=2")
        expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        expect(
            parameterSetters.get("/friends/7/timetables/shared"),
        ).toHaveBeenLastCalledWith({
            year: 2026,
            semester: 3,
        })
    })

    it.each(["/friends?friendId=7", "/friends?friendId=7&year=2023&semester=2"])(
        "consumes entry parameters without adding a history entry for %s",
        (entry) => {
            render(
                <MemoryRouter initialEntries={["/friends?year=2024&semester=1", entry]}>
                    <FriendsPage />
                    <NavigationProbe />
                </MemoryRouter>,
            )
            expect(screen.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
                "aria-selected",
                "true",
            )

            fireEvent.click(screen.getByRole("button", { name: "Browser back" }))
            expect(screen.getByTestId("location")).toHaveTextContent(/^\/friends$/)
            expect(screen.getByRole("tab", { name: "2024 Spring" })).toHaveAttribute(
                "aria-selected",
                "true",
            )
            expect(
                screen.getByRole("tablist", { name: "friends.myTimetable" }),
            ).toBeInTheDocument()
        },
    )

    it("shows semester load errors in the grid", () => {
        sharedSemestersResponse = { semesters: [] }
        sharedSemestersQueryState = { isSuccess: false, isPending: false, isError: true }
        renderPage("/friends?friendId=7&year=2026&semester=3")
        expect(screen.getByRole("alert")).toHaveTextContent("friends.loadError")
    })

    it("updates both shared queries on semester tab selection without changing the URL", () => {
        renderPage("/friends?friendId=7&year=2025&semester=3&timetableId=42")
        expect(screen.getByRole("tab", { name: "2025 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        const initialLocation = screen.getByTestId("location").textContent
        fireEvent.keyDown(screen.getByRole("tab", { name: "2025 Spring" }), {
            key: "Enter",
        })
        expect(screen.getByRole("tab", { name: "2025 Spring" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        expect(screen.getAllByRole("tab", { selected: true })).toHaveLength(1)
        expect(screen.getByTestId("location")).toHaveTextContent(initialLocation!)
        for (const path of ["/friends/7/timetables/shared", "/timetables/shared"]) {
            expect(parameterSetters.get(path)).toHaveBeenLastCalledWith({
                year: 2025,
                semester: 1,
            })
        }
        expect(
            screen.getByRole("button", { name: "Tile: Saved fluid mechanics" }),
        ).toBeInTheDocument()
    })

    it("closes mobile detail even when an overlap points to the currently open timetable", () => {
        renderPage("/friends?friendId=7&year=2024&semester=3&timetableId=43")
        fireEvent.pointerDown(
            screen.getByRole("button", { name: "Tile: Earlier fluid mechanics" }),
        )
        fireEvent.click(
            within(screen.getByRole("dialog")).getByRole("link", {
                name: "Matched friend timetable",
            }),
        )

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
        expect(currentParams().get("timetableId")).toBe("43")
        expect(currentParams().has("year")).toBe(false)
        expect(screen.getByRole("tab", { name: "2024 Fall" })).toHaveAttribute(
            "aria-selected",
            "true",
        )
        expect(
            screen.getByRole("button", { name: "Tile: Earlier fluid mechanics" }),
        ).toBeInTheDocument()
    })

    it("falls back to the current official timetable for invalid link parameters", () => {
        renderPage("/friends?friendId=-7&year=invalid&semester=9&timetableId=-42")

        expect(parameterSetters.get("/timetables/shared")).toHaveBeenLastCalledWith({
            year: 2026,
            semester: 3,
        })
        expect(
            screen.getByRole("button", { name: "Tile: Fluid mechanics" }),
        ).toBeInTheDocument()
        expect(
            vi
                .mocked(useAPI)
                .mock.calls.some(
                    ([, path, options]) => path === "/timetables/-42" && options?.enabled,
                ),
        ).toBe(false)
    })
})
