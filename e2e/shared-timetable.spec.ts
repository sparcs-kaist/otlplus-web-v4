import { type Locator, expect, test } from "@playwright/test"

import type { CustomBlock } from "../app/common/schemas/customBlock"

test("selects one shared timetable per semester independently of the main timetable", async ({
    page,
}) => {
    test.setTimeout(60_000)
    const openFriendTimetable = async () => {
        await Promise.all([
            page.waitForResponse(/\/api\/v2\/friends\/7\/timetables\/shared(?:\?|$)/),
            page.goto("/friends?friendId=7&year=2026&semester=3"),
        ])
        await expect(
            page.getByRole("tab", { name: "2026 가을학기", exact: true }),
        ).toHaveAttribute("aria-selected", "true")
    }

    const expectTooltip = async (target: Locator, title: string) => {
        await target.hover()
        await expect(
            page.getByRole("tooltip", { name: title, exact: true }),
        ).toBeVisible()
        await page.mouse.move(0, 0)
        await expect(page.getByRole("tooltip")).toHaveCount(0)
    }
    const shared = new Map<number, number | null>()
    let homeId: number | null = 1
    let rejectShare = false
    let timetables = [1, 2, 3].map((id) => ({
        id,
        name: `시간표 ${id}`,
        year: 2026,
        semester: id === 3 ? 1 : 3,
        timeTableOrder: id - 1,
    }))
    const requests: string[] = []
    const block: CustomBlock = {
        id: 20,
        block_name: "공유 일정",
        place: "도서관",
        times: [{ day: 0, begin: 600, end: 660 }],
    }
    await page.route(
        (url) => url.pathname.startsWith("/api/"),
        async (route) => {
            const request = route.request()
            const url = new URL(request.url())
            const path = url.pathname.replace("/api/v2", "")
            requests.push(`${request.method()} ${path}`)
            const method = request.method()
            const term =
                method === "PATCH"
                    ? request.postDataJSON().semester
                    : Number(url.searchParams.get("semester")) || 3
            let json: unknown = {}
            if (path === "/users/info") {
                json = {
                    id: 1,
                    name: "Tester",
                    mail: "tester@example.com",
                    studentNumber: 20260001,
                    degree: "Master",
                    majorDepartments: [],
                    interestedDepartments: [],
                }
            } else if (path === "/semesters") {
                json = {
                    semesters: [
                        { year: 2026, semester: 1 },
                        { year: 2026, semester: 3 },
                    ],
                }
            } else if (path === "/semesters/current") {
                json = { year: 2026, semester: 3 }
            } else if (path === "/timetables/shared") {
                if (method === "PATCH") {
                    if (rejectShare)
                        return route.fulfill({
                            status: 400,
                            json: { message: "Rejected" },
                        })
                    shared.set(term, request.postDataJSON().timetableId)
                }
                json = {
                    year: 2026,
                    semester: term,
                    timetableId: shared.get(term) ?? null,
                    timetableType: shared.get(term) == null ? "scholar" : "timetable",
                    name: "Shared",
                    ...(method === "GET" ? { lectures: [], customBlocks: [] } : {}),
                }
            } else if (path === "/timetables/home") {
                if (method === "PATCH") homeId = request.postDataJSON().timetableId
                json = {
                    year: 2026,
                    semester: term,
                    timetableId: homeId,
                    timetableType: homeId === null ? "scholar" : "timetable",
                    name: "Main",
                    ...(method === "GET" ? { lectures: [], customBlocks: [] } : {}),
                }
            } else if (path === "/timetables") {
                if (method === "DELETE") {
                    const id = request.postDataJSON().id
                    timetables = timetables.filter((table) => table.id !== id)
                    for (const [semester, selected] of shared)
                        if (selected === id) shared.set(semester, null)
                }
                json = {
                    timetables: timetables
                        .filter((table) => table.semester === term)
                        .map((table) => ({
                            ...table,
                            isMain: table.id === homeId,
                            isShared: table.id === shared.get(term),
                        })),
                }
            } else if (path === "/friends") {
                json = {
                    checkedAt: new Date().toISOString(),
                    friends: [
                        { id: 7, name: "친구", isFavorite: false, hasScheduleNow: false },
                    ],
                }
            } else if (path === "/friends/7/timetables/shared/semesters") {
                json = {
                    semesters: [
                        { year: 2026, semester: 3 },
                        { year: 2026, semester: 1 },
                    ],
                }
            } else if (path === "/friends/7/timetables/shared") {
                json = {
                    year: 2026,
                    semester: term,
                    timetableId: shared.get(term) ?? null,
                    timetableType: shared.get(term) == null ? "scholar" : "timetable",
                    name: "Shared",
                    lectures: [],
                    customBlocks: shared.get(term) == null ? [] : [block],
                }
            } else if (path.startsWith("/timetables/")) {
                json = { lectures: [], customBlocks: [] }
            } else if (path.includes("/lectures") || path.includes("/wishlist")) {
                json = { courses: [] }
            } else if (path.includes("/reviews")) {
                json = { reviews: [] }
            } else if (path.endsWith("/departments")) {
                json = { departments: [] }
            } else if (path.includes("/api/users/")) {
                json = []
            }
            await route.fulfill({ json })
        },
    )
    await page.addInitScript(() => {
        localStorage.setItem("i18nextLng", "ko")
        localStorage.setItem("theme", "dark")
    })
    await page.goto("/timetable")
    await page.emulateMedia({ reducedMotion: "reduce" })
    const share = page.getByRole("button", {
        name: "공유 시간표로 설정",
        exact: true,
    })
    const selectedShare = page.getByRole("button", {
        name: "공유 시간표로 설정됨",
        exact: true,
    })
    await page
        .locator('[data-timetable-tab="1"]')
        .getByText("시간표 1", { exact: true })
        .click()
    await expect(
        page.getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toHaveAttribute("aria-pressed", "true")
    for (const title of [
        "메인 시간표로 설정됨",
        "공유 시간표로 설정",
        "시간표 복제",
        "시간표 삭제",
    ]) {
        await expectTooltip(page.getByRole("button", { name: title, exact: true }), title)
    }
    await page.getByRole("button", { name: "시간표 복제", exact: true }).focus()
    await page.keyboard.press("Tab")
    await expect(
        page.getByRole("button", { name: "시간표 삭제", exact: true }),
    ).toBeFocused()
    await expect(
        page.getByRole("tooltip", { name: "시간표 삭제", exact: true }),
    ).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("tooltip")).toHaveCount(0)
    await expect(share.locator("svg")).toHaveCSS("fill", "none")
    await expect(
        page
            .locator('[data-timetable-tab="academic"]')
            .getByRole("img", { name: "공유 시간표로 설정됨", exact: true }),
    ).toBeVisible()
    await expectTooltip(
        page.locator('[data-timetable-tab="academic"]').getByRole("img", {
            name: "공유 시간표로 설정됨",
            exact: true,
        }),
        "공유 시간표로 설정됨",
    )
    await share.click()
    await expect(selectedShare).toHaveAttribute("aria-pressed", "true")
    await expectTooltip(selectedShare, "공유 시간표로 설정됨")
    await expect(selectedShare.locator("svg")).not.toHaveCSS("fill", "none")
    await expect(page.locator('[data-timetable-tab="1"] button')).toHaveCount(4)
    expect(
        await page
            .locator('[data-timetable-tab="1"] button')
            .evaluateAll((buttons) =>
                buttons.map((button) => button.getAttribute("aria-label")),
            ),
    ).toEqual([
        "메인 시간표로 설정됨",
        "공유 시간표로 설정됨",
        "시간표 복제",
        "시간표 삭제",
    ])
    await page
        .locator('[data-timetable-tab="2"]')
        .getByText("시간표 2", { exact: true })
        .click()
    await expectTooltip(
        page.getByRole("button", { name: "메인 시간표로 설정", exact: true }),
        "메인 시간표로 설정",
    )
    for (const title of ["메인 시간표로 설정됨", "공유 시간표로 설정됨"]) {
        await expectTooltip(page.getByRole("img", { name: title, exact: true }), title)
    }
    await expect(
        page.getByRole("img", { name: "공유 시간표로 설정됨", exact: true }),
    ).toBeVisible()
    await expect(
        page
            .getByRole("img", { name: "공유 시간표로 설정됨", exact: true })
            .locator("svg"),
    ).not.toHaveCSS("fill", "none")
    await page
        .locator('[data-timetable-tab="2"]')
        .locator("..")
        .screenshot({ path: "test-results/shared-timetable-icon-states.png" })
    rejectShare = true
    page.once("dialog", (dialog) => dialog.accept())
    await share.click()
    await expect(share).toBeEnabled()
    expect(requests).not.toContain("GET /timetables/home")
    expect(requests).not.toContain("GET /timetables/shared")
    expect(shared.get(3)).toBe(1)
    rejectShare = false
    await share.click()
    await expect(selectedShare).toHaveAttribute("aria-pressed", "true")
    expect(shared.get(3)).toBe(2)
    expect(homeId).toBe(1)
    await expect(
        page.getByRole("img", { name: "공유 시간표로 설정됨", exact: true }),
    ).toHaveCount(0)
    await page.reload()
    await page
        .locator('[data-timetable-tab="2"]')
        .getByText("시간표 2", { exact: true })
        .click()
    await expect(selectedShare).toHaveAttribute("aria-pressed", "true")
    await page.getByRole("button", { name: "언어", exact: true }).click()
    for (const title of [
        "Set as main timetable",
        "Current shared timetable",
        "Duplicate timetable",
        "Delete timetable",
    ]) {
        await expectTooltip(page.getByRole("button", { name: title, exact: true }), title)
    }
    await expectTooltip(
        page.getByRole("img", { name: "Current main timetable", exact: true }),
        "Current main timetable",
    )
    await page.getByRole("button", { name: "Language", exact: true }).click()
    await page.screenshot({ path: "test-results/shared-timetable-desktop.png" })
    await page
        .locator('[data-timetable-tab="2"]')
        .locator("..")
        .screenshot({ path: "test-results/shared-timetable-tabs.png" })
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(selectedShare).toBeInViewport()
    await page.screenshot({ path: "test-results/shared-timetable-mobile.png" })
    await page.getByRole("button", { name: "이전 학기", exact: true }).click()
    await page
        .locator('[data-timetable-tab="3"]')
        .getByText("시간표 3", { exact: true })
        .click()
    await share.click()
    await expect(selectedShare).toHaveAttribute("aria-pressed", "true")
    expect(shared.get(1)).toBe(3)
    expect(shared.get(3)).toBe(2)
    await selectedShare.click()
    expect(shared.get(1)).toBe(3)
    const academic = page.locator('[data-timetable-tab="academic"]')
    await academic.getByText("학사 시간표", { exact: true }).click()
    await share.click()
    await expect(
        academic.getByRole("button", { name: "공유 시간표로 설정됨", exact: true }),
    ).toHaveAttribute("aria-pressed", "true")
    await expectTooltip(selectedShare, "공유 시간표로 설정됨")
    await expectTooltip(
        academic.getByRole("button", { name: "시간표 복제", exact: true }),
        "시간표 복제",
    )
    expect(shared.get(1)).toBeNull()
    await page.getByRole("button", { name: "다음 학기", exact: true }).click()
    await page
        .locator('[data-timetable-tab="2"]')
        .getByText("시간표 2", { exact: true })
        .click()
    await expect(selectedShare).toHaveAttribute("aria-pressed", "true")
    await openFriendTimetable()
    await expect(page.getByRole("tab", { name: "학사 시간표", exact: true })).toHaveCount(
        0,
    )
    await expect(page.locator(".block-title", { hasText: "공유 일정" })).toBeVisible()
    expect(requests).not.toContain("GET /friends/7/timetables/my-timetable")
    await page.goto("/timetable")
    await page
        .locator('[data-timetable-tab="2"]')
        .getByText("시간표 2", { exact: true })
        .click()
    await page
        .getByRole("button", {
            name: "시간표 삭제",
            exact: true,
        })
        .click()
    await expect(
        page.locator('[data-timetable-tab="2"]').getByText("시간표 2", { exact: true }),
    ).toHaveCount(0)
    expect(shared.get(3)).toBeNull()
    expect(homeId).toBe(1)
    await openFriendTimetable()
    expect(requests).toContain("GET /friends/7/timetables/shared")
    expect(requests).not.toContain("GET /friends/7/timetables")
    expect(requests).not.toContain("GET /friends/7/timetables/my-timetable")
    await expect(page.locator(".block-title", { hasText: "공유 일정" })).toHaveCount(0)
})
