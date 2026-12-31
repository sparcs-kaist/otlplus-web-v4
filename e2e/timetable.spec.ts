import { expect, test } from "@playwright/test"

test.describe("Timetable Page", () => {
    test("should load timetable page", async ({ page }) => {
        await page.goto("/timetable")
        await page.waitForLoadState("domcontentloaded")
        await expect(page).toHaveURL(/timetable/)
    })

    test("should display page content", async ({ page }) => {
        await page.goto("/timetable")
        await page.waitForLoadState("domcontentloaded")
        await expect(page.locator("body")).toBeVisible()
    })

    test("shows one temporary timetable without account-only controls", async ({
        page,
    }) => {
        await page.goto("/timetable")

        const temporaryTimetable = page.locator('[data-timetable-tab="temporary"]')
        await expect(temporaryTimetable).toHaveCount(1)
        await expect(temporaryTimetable).toContainText(/^(시간표|Timetable)$/)
        await expect(page.locator('[data-timetable-tab="academic"]')).toHaveCount(0)
        await expect(
            page.getByRole("button", { name: /^(빈 시간표 추가|Add empty timetable)$/ }),
        ).toHaveCount(0)
    })
})

test.describe("Timetable Responsive", () => {
    test("uses the search toggle below 1024px", async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 })
        await page.goto("/timetable")
        await page.locator(".custom-timetable").waitFor()
        const searchToggle = page.getByText("과목 검색하기", { exact: true })
        for (const width of [375, 720, 768, 960, 1023]) {
            await page.setViewportSize({ width, height: 667 })
            await expect(searchToggle).toBeVisible()
            await expect(page.getByRole("textbox")).toHaveCount(0)
            await expect(page.getByAltText("Campus Map")).toHaveCount(0)
        }
        // The development tools button overlaps the right side of the label.
        await searchToggle.click({ position: { x: 5, y: 8 } })
        await expect(page.getByRole("textbox")).toBeVisible()
    })

    test("stacks lecture panels beside the timetable from 1024px to 1279px", async ({
        page,
    }) => {
        await page.goto("/timetable")
        const details = page.getByText("OTL PLUS", { exact: true })
        const search = page.getByRole("textbox")
        const copy = page.getByRole("button", { name: /이미지로 복사하기|Copy as Image/ })
        const grid = page.locator(".custom-timetable")
        const credits = page.getByText("AU", { exact: true })

        for (const width of [1024, 1194, 1279]) {
            await page.setViewportSize({ width, height: 768 })
            await expect(page.getByAltText("Campus Map")).toHaveCount(0)
            await expect(page.getByText("과목 검색하기", { exact: true })).toHaveCount(0)
            for (const panel of [details, search, copy, grid, credits]) {
                await expect(panel).toBeInViewport({ ratio: 0.99 })
            }
            const gridBox = (await grid.boundingBox())!
            const searchBox = (await search.boundingBox())!
            expect((await details.boundingBox())!.y).toBeLessThan(searchBox.y)
            expect((await copy.boundingBox())!.y).toBeGreaterThan(
                searchBox.y + searchBox.height,
            )
            expect(searchBox.x + searchBox.width).toBeLessThan(gridBox.x)
            expect(gridBox.width).toBeGreaterThan(width / 2)
            expect((await credits.boundingBox())!.y).toBeGreaterThan(
                gridBox.y + gridBox.height,
            )
        }
    })

    test("switches to one or two columns on rotation", async ({ page }) => {
        await page.goto("/timetable")
        const map = page.getByAltText("Campus Map")
        const toggle = page.getByText("과목 검색하기", { exact: true })
        const search = page.getByRole("textbox")
        for (const [width, height] of [
            [1376, 1032],
            [1480, 924],
            [1848, 1155],
        ] as const) {
            await page.setViewportSize({ width, height })
            await expect(map).toBeVisible()
            await expect(search).toBeVisible()
            await expect(toggle).toHaveCount(0)
            await page.setViewportSize({ width: height, height: width })
            await expect(map).toHaveCount(0)
            if (height < 1024) {
                await expect(toggle).toBeVisible()
                await expect(search).toHaveCount(0)
            } else {
                await expect(toggle).toHaveCount(0)
                await expect(search).toBeVisible()
            }
        }
    })

    test("scales all four panels together from 1280px", async ({ page }) => {
        await page.setViewportSize({ width: 1920, height: 900 })
        await page.goto("/timetable")
        await page.locator(".custom-timetable").waitFor()
        const panels = [
            page.getByRole("textbox"),
            page.getByText("OTL PLUS", { exact: true }),
            page.locator(".custom-timetable"),
            page.getByAltText("Campus Map"),
        ]
        for (const width of [1920, 1700, 1440, 1376, 1280]) {
            await page.setViewportSize({ width, height: 900 })
            let right = 0
            for (const panel of panels) {
                await expect(panel).toBeInViewport({ ratio: 0.99 })
                const box = (await panel.boundingBox())!
                expect(box.x).toBeGreaterThanOrEqual(right)
                right = box.x + box.width
            }
            await expect(page.getByText(/^(시험시간표|Exam Timetable)$/)).toBeVisible()
        }

        const slots = page.locator('.background-grid-block[data-day-idx="0"]')
        await slots.nth(2).dragTo(slots.nth(4))
        await expect(page.getByText(/09:00.*10:30/)).toBeVisible()
    })
})
