import { expect, test } from "@playwright/test"

import type { CustomBlock } from "../app/common/schemas/customBlock"

test("sets, creates, and deletes the main timetable from the timetable tabs", async ({
    page,
}) => {
    test.setTimeout(60_000)
    let homeId: number | null = 1
    let rejectHomeChange = false
    let timetables = [1, 2, 3].map((id) => ({
        id,
        name: `시간표 ${id}`,
        year: 2026,
        semester: 3,
        timeTableOrder: id - 1,
    }))
    const homeWrites: unknown[] = []
    const creates: unknown[] = []
    let nextTimetableId = 4
    const semester = {
        year: 2026,
        semester: 3,
        beginning: "2026-09-01",
        end: "2026-12-20",
        courseDesciptionSubmission: "2026-08-01",
        courseRegistrationPeriodStart: "2026-08-01",
        courseRegistrationPeriodEnd: "2026-08-05",
        courseAddDropPeriodEnd: "2026-09-06",
        courseDropDeadline: "2026-10-01",
        courseEvaluationDeadline: "2026-12-30",
        gradePosting: "2027-01-01",
    }
    const block: CustomBlock = {
        id: 20,
        block_name: "메인 일정",
        place: "도서관",
        times: [{ day: 0, begin: 600, end: 660 }],
    }
    await page.route("**/api/v2/**", async (route) => {
        const request = route.request()
        const path = new URL(request.url()).pathname.replace("/api/v2", "")
        const method = request.method()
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
            json = { semesters: [semester] }
        } else if (path === "/semesters/current") {
            json = semester
        } else if (path === "/timetables/home") {
            if (method === "PATCH") {
                if (rejectHomeChange) {
                    await route.fulfill({ status: 400, json: { message: "Rejected" } })
                    return
                }
                homeWrites.push(request.postDataJSON())
                homeId = request.postDataJSON().timetableId
            }
            json = {
                timetableType: homeId === null ? "scholar" : "timetable",
                timetableId: homeId,
                year: 2026,
                semester: 3,
                name: "Main",
                ...(method === "GET"
                    ? { lectures: [], customBlocks: homeId === 2 ? [block] : [] }
                    : {}),
            }
        } else if (path === "/timetables/shared") {
            json = {
                year: 2026,
                semester: 3,
                timetableId: null,
                timetableType: "scholar",
                name: "Enrolled",
                lectures: [],
                customBlocks: [],
            }
        } else if (path === "/timetables") {
            if (method === "POST") {
                creates.push(request.postDataJSON())
                const id = nextTimetableId++
                timetables.push({
                    id,
                    name: `시간표 ${id}`,
                    year: 2026,
                    semester: 3,
                    timeTableOrder: id - 1,
                })
                if (homeId === null) homeId = id
                json = { id }
            } else if (method === "DELETE") {
                const { id } = request.postDataJSON()
                timetables = timetables.filter((timetable) => timetable.id !== id)
                if (homeId === id) homeId = timetables[0]?.id ?? null
            } else {
                json = {
                    timetables: timetables.map((table) => ({
                        ...table,
                        isMain: table.id === homeId,
                        isShared: false,
                    })),
                }
            }
        } else if (path.endsWith("/custom-blocks")) {
            json = { custom_blocks: path.includes("/2/") ? [block] : [] }
        } else if (path.startsWith("/timetables/")) {
            json = { lectures: [], customBlocks: [] }
        } else if (path.includes("/lectures") || path.includes("/wishlist")) {
            json = { courses: [] }
        } else if (path.includes("/reviews")) {
            json = { reviews: [] }
        } else if (path.endsWith("/departments")) {
            json = { departments: [] }
        }
        await route.fulfill({ json })
    })
    await page.addInitScript(() => {
        localStorage.setItem("i18nextLng", "ko")
        localStorage.setItem("theme", "dark")
    })
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto("/timetable")
    const timetableTabs = page.locator("[data-timetable-tab]")
    const deleteButton = page.getByRole("button", {
        name: "시간표 삭제",
        exact: true,
    })
    const setHomeButton = page.getByRole("button", {
        name: "메인 시간표로 설정",
        exact: true,
    })
    const addButton = page.getByRole("button", { name: "빈 시간표 추가", exact: true })
    await timetableTabs.getByText("시간표 2", { exact: true }).click()
    await expect(deleteButton).toHaveCount(1)
    const movingTab = page.locator('[data-timetable-tab="2"]')
    await expect(page.locator('[data-timetable-tab="1"]')).not.toHaveAttribute(
        "aria-roledescription",
        "sortable",
    )
    await expect(page.locator('[aria-roledescription="sortable"]')).toHaveCount(2)
    const homeTab = page.locator('[data-timetable-tab="1"]')
    const blockedTab = page.locator('[data-timetable-tab="3"]')
    const homeBox = await homeTab.boundingBox()
    const blockedBox = await blockedTab.boundingBox()
    await page.mouse.move(
        blockedBox!.x + blockedBox!.width / 2,
        blockedBox!.y + blockedBox!.height / 2,
    )
    await page.mouse.down()
    await page.mouse.move(homeBox!.x, blockedBox!.y + blockedBox!.height / 2, {
        steps: 10,
    })
    await expect
        .poll(async () => (await blockedTab.boundingBox())?.x)
        .toBeCloseTo(homeBox!.x + homeBox!.width + 3, 0)
    await page.mouse.move(
        blockedBox!.x + blockedBox!.width / 2,
        blockedBox!.y + blockedBox!.height / 2,
        { steps: 10 },
    )
    await page.mouse.up()
    expect(
        await movingTab
            .locator("button")
            .evaluateAll((buttons) =>
                buttons.map((button) => button.getAttribute("aria-label")),
            ),
    ).toEqual(["메인 시간표로 설정", "공유 시간표로 설정", "시간표 복제", "시간표 삭제"])
    const previousMainPosition = (await movingTab.boundingBox())!.x
    // dnd-kit suppresses clicks for 50ms after a drag; let pointer release follow cleanup.
    await setHomeButton.click({ delay: 100 })
    await expect(
        page.getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toHaveAttribute("aria-pressed", "true")
    expect(homeWrites).toEqual([{ year: 2026, semester: 3, timetableId: 2 }])
    expect(creates).toHaveLength(0)
    await expect
        .poll(async () => (await movingTab.boundingBox())?.x)
        .toBeLessThan(previousMainPosition)

    await timetableTabs.getByText("시간표 1", { exact: true }).click()
    const mainStar = page.getByRole("img", { name: "메인 시간표로 설정됨", exact: true })
    await expect(mainStar).toHaveCSS("color", "rgb(229, 76, 101)")
    await expect(deleteButton).toHaveCount(1)
    const tabOrder = () =>
        timetableTabs.getByText(/^시간표 [1234]$/, { exact: true }).allTextContents()
    expect(await tabOrder()).toEqual(["시간표 2", "시간표 1", "시간표 3"])

    rejectHomeChange = true
    page.once("dialog", (dialog) => dialog.accept())
    await setHomeButton.click()
    await expect(setHomeButton).toBeEnabled()
    await expect(mainStar).toBeVisible()
    expect(homeId).toBe(2)
    rejectHomeChange = false

    await page.reload()
    await timetableTabs.getByText("시간표 1", { exact: true }).click()
    await expect(mainStar).toBeVisible()
    expect(await tabOrder()).toEqual(["시간표 2", "시간표 1", "시간표 3"])
    await page.getByText("2026", { exact: true }).click()
    await page.keyboard.press("3")
    await expect(timetableTabs.getByText("시간표 3", { exact: true })).toHaveCSS(
        "color",
        "rgb(229, 76, 101)",
    )

    await page.setViewportSize({ width: 375, height: 812 })
    const academic = timetableTabs.getByText("학사 시간표", { exact: true }).first()
    await academic.click()
    await expect(deleteButton).toHaveCount(0)
    await expect(setHomeButton).toHaveCount(0)
    await expect(
        page.getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toHaveCount(0)
    await expect(addButton).toBeInViewport({ ratio: 1 })
    await expect(addButton).toBeEnabled()
    const academicBox = await academic.boundingBox()
    const yearBox = await page.getByText("2026", { exact: true }).boundingBox()
    expect(academicBox!.x + academicBox!.width).toBeLessThan(yearBox!.x)
    expect(yearBox!.x + yearBox!.width).toBeLessThan(375)
    await page.screenshot({ path: "test-results/main-timetable-mobile.png" })
    await page.getByRole("button", { name: "언어", exact: true }).click()
    await expect(
        timetableTabs.getByText("Academic Timetable", { exact: true }).first(),
    ).toBeVisible()
    await expect(page.getByText("2026", { exact: true }).locator("..")).toBeInViewport({
        ratio: 1,
    })
    await page.getByRole("button", { name: "Language", exact: true }).click()
    await addButton.click()
    await expect(timetableTabs.getByText("시간표 4", { exact: true })).toBeVisible()
    expect(homeId).toBe(2)
    await setHomeButton.click()
    await expect(
        page.getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toBeVisible()
    expect(creates).toEqual([{ year: 2026, semester: 3, lectureIds: [] }])
    expect(homeId).toBe(4)
    expect(await tabOrder()).toEqual(["시간표 4", "시간표 1", "시간표 2", "시간표 3"])

    await deleteButton.click()
    await expect(timetableTabs.getByText("시간표 4", { exact: true })).toHaveCount(0)
    expect(homeId).toBe(1)
    await expect(
        page
            .locator('[data-timetable-tab="1"]')
            .getByLabel("메인 시간표로 설정됨", { exact: true }),
    ).toBeVisible()

    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.emulateMedia({ reducedMotion: "reduce" })
    await timetableTabs.getByText("시간표 2", { exact: true }).click()
    await setHomeButton.click()
    await expect(
        page.getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toBeEnabled()
    await expect(movingTab).toHaveCSS("transition-duration", "0s")
    await timetableTabs.getByText("시간표 1", { exact: true }).click()
    await page.screenshot({ path: "test-results/main-timetable-desktop.png" })

    await page.emulateMedia({ reducedMotion: "no-preference" })
    await timetableTabs.getByText("시간표 3", { exact: true }).click()
    for (const [source, id, width] of [
        ["1", 5, 1920],
        ["academic", 6, 375],
    ] as const) {
        await page.setViewportSize({ width, height: 1080 })
        const sourceTab = page.locator(`[data-timetable-tab="${source}"]`)
        await sourceTab.locator("[contenteditable], [title]").first().click()
        const sourceBox = await sourceTab.boundingBox()
        await page.getByRole("button", { name: "시간표 복제", exact: true }).click()
        const copyTab = page.locator(`[data-timetable-tab="${id}"]`)
        const ghost = page.locator(`[data-timetable-copy="${id}"]`)
        await expect(ghost).toBeVisible()
        const travel = await ghost.evaluate((element) => {
            const animation = element.getAnimations()[0]!
            animation.pause()
            animation.currentTime = 0
            const start = element.getBoundingClientRect().toJSON()
            animation.currentTime = 275
            const middle = element.getBoundingClientRect().toJSON()
            animation.currentTime = 550
            const end = element.getBoundingClientRect().toJSON()
            animation.finish()
            return { start, middle, end }
        })
        expect(travel.start.x).toBeCloseTo(sourceBox!.x, 0)
        expect(travel.start.y).toBeCloseTo(sourceBox!.y, 0)
        expect(travel.start.width).toBeCloseTo(sourceBox!.width, 0)
        expect(Math.abs(travel.middle.x - travel.start.x)).toBeGreaterThan(10)
        await expect(ghost).toHaveCount(0)
        const destinationBox = await copyTab.boundingBox()
        expect(travel.end.x).toBeCloseTo(destinationBox!.x, 0)
        expect(travel.end.y).toBeCloseTo(destinationBox!.y, 0)
        const copyName = copyTab.getByText(`시간표 ${id}`, { exact: true })
        await expect(copyName).toHaveCSS("color", "rgb(229, 76, 101)")
        await expect(copyName).toBeInViewport()
        expect(homeId).toBe(2)
    }
    expect(creates).toHaveLength(3)
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.getByRole("button", { name: "시간표 복제", exact: true }).click()
    await expect(page.locator('[data-timetable-tab="7"]')).toBeVisible()
    await expect(page.locator("[data-timetable-copy]")).toHaveCount(0)
    await page.emulateMedia({ reducedMotion: "no-preference" })
    await page.getByText("2026", { exact: true }).click()
    const modifier = await page.evaluate(() =>
        /mac/i.test(navigator.userAgent) ? "Meta" : "Control",
    )
    await page.keyboard.press(`${modifier}+d`)
    await expect(page.locator('[data-timetable-copy="8"]')).toBeVisible()
    await expect(page.locator('[data-timetable-copy="8"]')).toHaveCount(0)
    await expect(page.locator('[data-timetable-tab="8"]')).toBeVisible()
    await Promise.all([
        page.waitForResponse(/\/api\/v2\/timetables\/home(?:\?|$)/),
        page.goto("/"),
    ])
    await expect(page.locator(".block-title", { hasText: "메인 일정" })).toBeVisible()
    await expect(page.getByRole("button", { name: /메인 시간표로 설정/ })).toHaveCount(0)

    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/timetable")
    for (const table of [...timetables]) {
        await page
            .locator(`[data-timetable-tab="${table.id}"]`)
            .getByText(table.name, { exact: true })
            .click()
        await deleteButton.click()
        await expect(page.locator(`[data-timetable-tab="${table.id}"]`)).toHaveCount(0)
    }

    const academicTab = page.locator('[data-timetable-tab="academic"]')
    await expect(
        academicTab.getByRole("img", { name: "메인 시간표로 설정됨", exact: true }),
    ).toBeVisible()
    await expect(
        academicTab.getByRole("button", { name: "공유 시간표로 설정됨", exact: true }),
    ).toHaveAttribute("aria-pressed", "true")
    expect(homeId).toBeNull()
    await page.screenshot({ path: "test-results/academic-selection-defaults.png" })
    await page.getByRole("button", { name: "빈 시간표 추가", exact: true }).click()
    const first = timetables[0]!
    await expect(
        page
            .locator(`[data-timetable-tab="${first.id}"]`)
            .getByRole("button", { name: "메인 시간표로 설정됨", exact: true }),
    ).toHaveAttribute("aria-pressed", "true")
    await expect(page.locator('[aria-roledescription="sortable"]')).toHaveCount(0)
    expect(homeId).toBe(first.id)

    await page.route("**/api/v2/users/info", (route) =>
        route.fulfill({ status: 401, json: {} }),
    )
    await Promise.all([
        page.waitForResponse("**/api/v2/users/info"),
        page.goto("/timetable"),
    ])
    await expect(page.getByRole("button", { name: "Sign in", exact: true })).toBeVisible()
    await expect(addButton).toHaveCount(0)
    await expect(page.locator('[data-timetable-tab="temporary"]')).toBeInViewport({
        ratio: 1,
    })
    const semesterControl = page.getByText("2026", { exact: true }).locator("..")
    const semesterBox = await semesterControl.boundingBox()
    const rowBox = await semesterControl.locator("../..").boundingBox()
    expect(semesterBox!.x + semesterBox!.width).toBeCloseTo(rowBox!.x + rowBox!.width, 0)
    await expect(academic).toHaveCount(0)
    await expect(setHomeButton).toHaveCount(0)
    await page.screenshot({ path: "test-results/main-timetable-guest.png" })
})
