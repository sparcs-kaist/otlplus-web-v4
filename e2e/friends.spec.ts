import { type Locator, type Page, expect, test } from "@playwright/test"

import type { Lecture } from "../app/common/schemas/lecture"
import type { TimetableItem } from "../app/common/schemas/timetableItem"

test.use({ locale: "ko-KR" })

const screenshotDirectory = "/tmp/otl-friends-figma"
const semester = {
    year: 2026,
    semester: 3,
    beginning: "2026-08-31",
    end: "2026-12-18",
    courseDesciptionSubmission: "2026-07-01",
    courseRegistrationPeriodStart: "2026-08-01",
    courseRegistrationPeriodEnd: "2026-08-05",
    courseAddDropPeriodEnd: "2026-09-11",
    courseDropDeadline: "2026-10-01",
    courseEvaluationDeadline: "2026-12-30",
    gradePosting: "2027-01-01",
}
const sharedLecture: Lecture = {
    id: 7,
    courseId: 7,
    classNo: "A",
    name: "소프트웨어 공학 개론",
    subtitle: "",
    code: "CS206",
    department: { id: 1, name: "전산학부", code: "CS" },
    type: "전공필수",
    limitPeople: 50,
    numPeople: 35,
    classDuration: 3,
    expDuration: 1,
    credit: 3,
    creditAU: 0,
    averageGrade: 14.4,
    averageLoad: 14.4,
    averageSpeech: 14.4,
    isEnglish: false,
    professors: [{ id: 1, name: "김교수" }],
    classes: [1, 3].map((day) => ({
        day,
        begin: 600,
        end: 690,
        buildingCode: "E3-1",
        buildingName: "전산학부",
        roomName: "101",
    })),
    examTimes: [{ day: 4, begin: 1140, end: 1305, str: "금요일 19:00 - 21:45" }],
}
const lecture = (
    id: number,
    name: string,
    days: number[],
    begin: number,
    end: number,
): Lecture => ({
    ...sharedLecture,
    id,
    courseId: id,
    name,
    code: `CS${id}00`,
    classes: days.map((day) => ({ ...sharedLecture.classes[0]!, day, begin, end })),
})
const lectures = [
    sharedLecture,
    { ...lecture(9, "자료구조 다른 분반", [0, 2], 510, 600), courseId: 7, classNo: "B" },
    lecture(10, "선형대수학", [1, 3], 510, 600),
    lecture(11, "확률과 통계", [0, 2], 750, 840),
    lecture(12, "프로그래밍 실습", [3], 1110, 1350),
    lecture(13, "인공지능 개론", [0, 2], 840, 930),
]
const items: TimetableItem[] = [
    ...lectures.map((data) => ({ kind: "lecture" as const, data })),
    {
        kind: "custom",
        data: {
            id: 55,
            block_name: "스터디 모임",
            place: "학술문화관 2층",
            times: [
                { day: 5, begin: 720, end: 810 },
                { day: 6, begin: 720, end: 810 },
            ],
        },
    },
]
const friends = ["김희진", "김교수", "박지수", "이서연", "정민수", "최지훈"].map(
    (name, index) => ({
        id: 7 + index,
        name,
        isFavorite: index === 1,
        hasScheduleNow: index === 0 || index === 2,
    }),
)
const savedTimetables = [
    { id: 42, name: "시간표 1", year: 2026, semester: 3 },
    { id: 43, name: "지난 시간표", year: 2025, semester: 3 },
]
const academicLecture = lecture(80, "봄 학사 수업", [0], 600, 690)

async function setup(
    page: Page,
    language = "ko",
    sharedSemesters = [
        { year: 2026, semester: 3 },
        { year: 2026, semester: 1 },
        { year: 2025, semester: 3 },
    ],
) {
    await page.addInitScript(
        (value) => localStorage.setItem("i18nextLng", value),
        language,
    )
    await page.route(/^https?:\/\/[^/]+\/api\//, async (route) => {
        const url = new URL(route.request().url())
        const path = url.pathname
        const year = Number(url.searchParams.get("year"))
        const term = Number(url.searchParams.get("semester"))
        let json: unknown = {}
        if (path === "/api/v2/users/info") {
            json = {
                id: 1,
                name: "정테스터",
                mail: "test@example.com",
                studentNumber: 20260001,
                degree: "Bachelor",
                majorDepartments: [],
                interestedDepartments: [],
            }
        } else if (path.endsWith("/timetables/shared/semesters")) {
            json = { semesters: sharedSemesters }
        } else if (path === "/api/v2/semesters") {
            json = {
                semesters: [
                    { ...semester, year: 2025 },
                    { ...semester, semester: 1 },
                    semester,
                ],
            }
        } else if (path === "/api/v2/semesters/current") json = semester
        else if (path === "/api/v2/friends") {
            json = { friends, checkedAt: new Date().toISOString() }
        } else if (path === "/api/v2/friends/code") {
            json = { code: "ACD347" }
        } else if (path === "/api/users/1/timetables") {
            // Private saved lectures must not affect shared-timetable overlaps.
            json = [{ id: 1, lectures: [{ id: 9 }, { id: 10 }] }]
        } else if (path === "/api/v2/timetables/my-timetable") {
            json = {
                lectures: [lectures[5]],
                customBlocks: [],
            }
        } else if (
            path === "/api/v2/timetables/shared" ||
            /^\/api\/v2\/friends\/\d+\/timetables\/shared$/.test(path)
        ) {
            const owner = friends.find(
                ({ id }) => path === `/api/v2/friends/${id}/timetables/shared`,
            )
            json =
                year === 2025
                    ? {
                          timetableType: "timetable",
                          timetableId: 43,
                          name: "지난 시간표",
                          year,
                          semester: term,
                          lectures: [lecture(81, "지난 학기 공유 수업", [0], 600, 690)],
                          customBlocks: [],
                      }
                    : term === 1
                      ? {
                            timetableType: "scholar",
                            timetableId: null,
                            name: "학사 시간표",
                            year,
                            semester: term,
                            lectures: [academicLecture],
                            customBlocks: [],
                        }
                      : {
                            timetableType: "timetable",
                            timetableId: 42,
                            name: owner ? `${owner.name} 공유 시간표` : "공유 시간표",
                            year,
                            semester: term,
                            lectures:
                                path === "/api/v2/timetables/shared"
                                    ? lectures.filter(
                                          (lecture) =>
                                              lecture.id === sharedLecture.id ||
                                              lecture.id === 12,
                                      )
                                    : lectures,
                            customBlocks: items.flatMap((item) =>
                                item.kind === "custom" ? [item.data] : [],
                            ),
                        }
        } else if (path === "/api/v2/timetables") {
            json = {
                timetables: savedTimetables.filter(
                    (table) => table.year === year && table.semester === term,
                ),
            }
        } else if (path.endsWith("/overlaps")) {
            json = {
                sameLecture: [{ ...friends[1], timetable: { ...semester, id: 42 } }],
                sameCourseOtherSemester: [
                    { ...friends[3], timetable: { id: null, year: 2025, semester: 3 } },
                ],
            }
        } else if (path === "/api/v2/reviews") {
            json = {
                averageGrade: 4.8,
                averageLoad: 4.8,
                averageSpeech: 4.8,
                reviews: [
                    "기본 개념부터 차근차근 설명해 주셔서 이해하기 좋았습니다. 과제도 수업 내용을 복습하는 데 도움이 됩니다.",
                    "자료구조를 직접 구현하며 배울 수 있는 수업입니다. 꾸준히 복습하면 어렵지 않게 따라갈 수 있습니다.",
                ].map((content, index) => ({
                    id: index + 1,
                    courseId: 7,
                    lectureId: 7,
                    courseName: "자료구조",
                    professors: sharedLecture.professors,
                    year: 2025,
                    semester: 3,
                    content,
                    like: index + 2,
                    grade: 5,
                    load: 5,
                    speech: 5,
                    isDeleted: false,
                    likedByUser: false,
                })),
            }
        } else if (path === "/api/v2/users/written-reviews") json = { reviews: [] }
        await route.fulfill({ json })
    })
    await page.goto("/friends?friendId=7&year=2026&semester=3&timetableId=42")
    await expect(
        page.getByRole("tab", {
            name: language === "en" ? "2026 Fall" : "2026 가을학기",
        }),
    ).toHaveAttribute("aria-selected", "true")
    await expect(page.locator("[data-friend-overlap=true]")).toHaveCount(3)
}

async function expectNoHorizontalOverflow(page: Page) {
    expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    ).toBe(true)
}

async function expectSeparateLabelAndTitle(tile: Locator) {
    const badgeBox = await tile.locator(".friend-overlap-label").boundingBox()
    const titleBox = await tile.locator(".lecture-title").boundingBox()
    const tileBox = await tile.boundingBox()
    expect(
        badgeBox!.y + badgeBox!.height <= titleBox!.y ||
            titleBox!.y + titleBox!.height <= badgeBox!.y ||
            badgeBox!.x + badgeBox!.width <= titleBox!.x ||
            titleBox!.x + titleBox!.width <= badgeBox!.x,
        "The overlap label must not cover the lecture title",
    ).toBe(true)
    expect(badgeBox!.x).toBeGreaterThanOrEqual(tileBox!.x)
    expect(badgeBox!.x + badgeBox!.width).toBeLessThanOrEqual(tileBox!.x + tileBox!.width)
    expect(badgeBox!.y).toBeGreaterThanOrEqual(tileBox!.y)
    expect(badgeBox!.y + badgeBox!.height).toBeLessThanOrEqual(
        tileBox!.y + tileBox!.height,
    )
}

test("the mouse wheel scrolls semester tabs horizontally without switching terms", async ({
    page,
}) => {
    await page.setViewportSize({ width: 1200, height: 800 })
    await setup(
        page,
        "ko",
        Array.from({ length: 12 }, (_, index) => ({ year: 2026 - index, semester: 3 })),
    )
    const tabs = page.getByRole("tablist")
    await tabs.hover()
    await page.mouse.wheel(0, 300)
    await expect.poll(() => tabs.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
    await page.mouse.wheel(0, -300)
    await expect.poll(() => tabs.evaluate((el) => el.scrollLeft)).toBe(0)
    await expect(page.getByRole("tab", { selected: true })).toHaveText("2026 가을학기")
})

test("semester tabs open one shared timetable per term and fall back to academic enrollment", async ({
    page,
}) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await setup(page)
    await page.goto("/friends?friendId=7")
    await expect(page.getByRole("tab")).toHaveText([
        "2026 가을학기",
        "2026 봄학기",
        "2025 가을학기",
    ])
    await expect(page.getByRole("tab", { selected: true })).toHaveText("2026 가을학기")
    await expect(
        page.getByRole("button", { name: "이전 학기", exact: true }),
    ).toHaveCount(0)
    await expect(page.locator(".custom-block-tile").first()).toBeVisible()

    await page.getByRole("tab", { name: "2025 가을학기" }).click()
    await expect(page).toHaveURL(/\/friends$/)
    await expect(page.locator("[data-lecture-id='81'] .lecture-tile")).toBeVisible()
    await expect(page.locator(".custom-block-tile")).toHaveCount(0)
    await expect(page.getByRole("tab", { selected: true })).toHaveText("2025 가을학기")
    await page.goto("/friends?friendId=7&year=2025&semester=3")
    await expect(page.getByRole("tab", { name: "2025 가을학기" })).toBeInViewport()
    await expect(page.locator("[data-lecture-id='81'] .lecture-tile")).toBeVisible()

    await page.getByRole("tab", { name: "2026 봄학기" }).click()
    await expect(page.locator("[data-lecture-id='80'] .lecture-tile")).toBeVisible()
    await expect(page.getByText("학사 시간표", { exact: true })).toBeVisible()
    await expect(page.locator("[data-lecture-id='81'] .lecture-tile")).toHaveCount(0)
    await expect(page.getByRole("tab", { selected: true })).toHaveText("2026 봄학기")
    await expectNoHorizontalOverflow(page)
    await page.getByRole("tab", { name: "2025 가을학기" }).click()
    await expect(page.getByRole("tab", { selected: true })).toHaveText("2025 가을학기")
    await expect(page.locator("[data-lecture-id='81'] .lecture-tile")).toBeVisible()
})

for (const width of [390, 1440]) {
    test(`my shared preview uses available semester tabs at width ${width}`, async ({
        page,
    }) => {
        await page.setViewportSize({ width, height: 900 })
        await setup(page)
        await page.goto("/friends?year=2026&semester=3&timetableId=999")
        await expect(page.getByRole("tab")).toHaveText([
            "2026 가을학기",
            "2026 봄학기",
            "2025 가을학기",
        ])
        await expect(page.getByText("공유 시간표", { exact: true })).toBeVisible()
        await expect(
            page.getByRole("button", { name: "이전 학기", exact: true }),
        ).toHaveCount(0)
        await expect(page.locator(".custom-block-tile").first()).toBeVisible()
        await page.getByRole("tab", { name: "2026 봄학기" }).click()
        await expect(page.getByText("학사 시간표", { exact: true })).toBeVisible()
        await expect(page.locator("[data-lecture-id='80'] .lecture-tile")).toBeVisible()
        await expectNoHorizontalOverflow(page)
        await page.screenshot({
            path: `/tmp/otl-shared-semesters-${width}.png`,
            fullPage: true,
        })
    })
}

test("shortcut help pauses friend navigation until closed", async ({ page }) => {
    await setup(page)
    await page.getByRole("button", { name: "키보드 단축키" }).click()
    await expect(page.getByRole("dialog", { name: "키보드 단축키" })).toBeVisible()
    await page.keyboard.press("ArrowUp")
    await page.keyboard.press("Escape")
    await expect(page.getByRole("tablist")).toHaveAccessibleName("김희진")
    await page.keyboard.press("ArrowUp")
    await expect(page.getByRole("tablist")).toHaveAccessibleName("내 시간표")
})

test("arrow keys cycle through my timetable and visible search results", async ({
    page,
}) => {
    await page.setViewportSize({ width: 1440, height: 740 })
    await setup(page)
    const search = page.getByRole("textbox", { name: "검색", exact: true })
    await search.focus()
    await page.keyboard.press("ArrowUp")
    await expect(page.getByRole("tablist")).toHaveAccessibleName("내 시간표")
    await page.keyboard.press("ArrowDown")
    await expect(page.getByRole("tablist")).toHaveAccessibleName("김희진")
    await expect(search).toBeFocused()
    await search.fill("수")

    const move = async (key: "ArrowUp" | "ArrowDown", name: string) => {
        await page.keyboard.press(key)
        await expect(search).toHaveValue("수")
        await expect(page.getByRole("tablist")).toHaveAccessibleName(name)
        const row = page.getByRole("button", { name: new RegExp(`^${name}`) })
        const own = name === "내 시간표"
        await expect(row).toHaveAttribute(own ? "aria-pressed" : "aria-current", "true")
        await expect(row).toBeInViewport({ ratio: 0.99 })
        const title = own ? "공유 시간표" : `${name} 공유 시간표`
        await expect(page.getByText(title, { exact: true })).toBeVisible()
    }

    for (const focused of [true, false]) {
        if (!focused) await page.getByRole("heading", { name: /친구 목록/ }).click()
        await move("ArrowDown", "내 시간표")
        await move("ArrowDown", "김교수")
        await move("ArrowDown", "박지수")
        await move("ArrowUp", "김교수")
        await move("ArrowUp", "내 시간표")
        await move("ArrowUp", "정민수")
        if (focused) await expect(search).toBeFocused()
        else await expect(search).not.toBeFocused()
    }
})

test("desktop matches the friends layout and exact-lecture overlap treatment", async ({
    page,
}) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await setup(page)
    await expect(page.getByText("친구 목록 (6)", { exact: true })).toBeVisible()
    const scheduleIcons = page.getByRole("img", { name: "수업중", exact: true })
    await expect(scheduleIcons).toHaveCount(2)
    await scheduleIcons.first().hover()
    await expect(page.getByRole("tooltip")).toHaveText("수업중")
    await page.mouse.move(0, 0)
    await expect(page.getByRole("tooltip")).toHaveCount(0)
    await expect(page.getByRole("button", { name: "삭제", exact: true })).toHaveCount(1)
    await expect(
        page.locator("[data-lecture-id='9'] [data-friend-overlap] "),
    ).toHaveCount(0)
    await expect(
        page.locator("[data-lecture-id='10'] [data-friend-overlap] "),
    ).toHaveCount(0)
    await expect(
        page.locator("[data-lecture-id='13'] [data-friend-overlap] "),
    ).toHaveCount(0)
    await expect(
        page.locator("[data-lecture-id='7'] [data-friend-overlap] "),
    ).toHaveCount(2)
    const searchBox = page.getByRole("textbox", { name: "검색", exact: true })
    const friendRow = page.getByRole("button", { name: /^김희진 / })
    expect((await friendRow.boundingBox())!.height).toBeGreaterThanOrEqual(44)
    const tab = await page.getByRole("tab", { name: "2026 가을학기" }).boundingBox()
    expect(tab?.height).toBe(34)
    await page.locator("[data-lecture-id='7'] .lecture-tile").first().click()
    await expect(page.getByText("기본 개념부터", { exact: false })).toBeVisible()
    await expect(page.getByRole("link", { name: "실라버스", exact: true })).toBeVisible()
    await expect(page.getByText("강의시간", { exact: true })).toBeVisible()
    await expect(page.getByText("실험", { exact: true })).toBeVisible()
    await expect(page.getByText("A+", { exact: true })).toHaveCount(3)
    await expect(
        page.getByText("이 수업을 같이 듣는 친구", { exact: true }),
    ).toBeVisible()
    const classmates = page
        .getByText("이 수업을 같이 듣는 친구", { exact: true })
        .locator("..")
    await expect(classmates.getByRole("button")).toHaveCount(1)
    await expect(classmates.getByRole("button")).toHaveAttribute(
        "title",
        "같은 수업 · 같은 분반",
    )
    const otherSemesterFriends = page
        .getByText("이 수업을 수강한 친구", { exact: true })
        .locator("..")
    await expect(otherSemesterFriends.getByRole("button")).toHaveCount(1)
    await expect(otherSemesterFriends.getByRole("button")).toHaveAttribute(
        "title",
        "같은 과목 · 다른 학기",
    )
    const detailCode = await page.getByText("CS206 (A)", { exact: true }).boundingBox()
    const grid = await page.locator(".custom-timetable").boundingBox()
    expect(detailCode!.x).toBeGreaterThan(grid!.x + grid!.width)
    await expectNoHorizontalOverflow(page)
    await page.mouse.move(1900, 20)
    await page.screenshot({ path: `${screenshotDirectory}/actual-desktop.png` })
    await searchBox.fill("박지수")
    await expect(page.getByRole("button", { name: /^박지수 / })).toBeVisible()
    await expect(friendRow).toHaveCount(0)
    await searchBox.fill("")
    await page.locator(".custom-block-tile").first().click()
    await expect(page.getByRole("region", { name: "일정 상세" })).toContainText(
        "학술문화관 2층",
    )
    await expect(page.locator("[data-lecture-id='9'] .lecture-tile").first()).toHaveCSS(
        "opacity",
        "0.5",
    )
    await expect(page.locator("[data-lecture-id='7'] .lecture-tile").first()).toHaveCSS(
        "opacity",
        "0.5",
    )
    await page.getByRole("tab", { name: "2026 봄학기", exact: true }).click()
    await expect(page.getByRole("tab", { name: "2026 봄학기" })).toHaveAttribute(
        "aria-selected",
        "true",
    )
})

for (const viewport of [
    { name: "mobile", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
]) {
    test(`${viewport.name} keeps friend selection, lecture and custom details reachable`, async ({
        page,
    }) => {
        await page.setViewportSize(viewport)
        await setup(page)
        await expectNoHorizontalOverflow(page)
        await page.screenshot({
            path: `${screenshotDirectory}/actual-${viewport.name}.png`,
        })
        const sharedTile = page.locator("[data-lecture-id='7'] .lecture-tile").first()
        await expectSeparateLabelAndTitle(sharedTile)
        const select = page.getByRole("button", { name: "친구 선택", exact: true })
        const addFriend = page.getByRole("button", { name: "친구 추가", exact: true })
        await expect(addFriend).toBeVisible()
        const left = await select.boundingBox()
        const right = await addFriend.boundingBox()
        expect(right!.y).toBe(left!.y)
        expect(right!.width).toBeCloseTo(left!.width, 0)
        expect(right!.x).toBeGreaterThanOrEqual(left!.x + left!.width)
        await addFriend.click()
        const invite = page.getByRole("dialog", { name: "시간표 친구 초대" })
        await expect(invite).toContainText("내 친구 코드: ACD347")
        await invite.getByRole("button", { name: "닫기", exact: true }).click()
        await select.click()
        const friendDialog = page.getByRole("dialog", { name: "친구 시간표" })
        await expect(friendDialog).toBeVisible()
        await expect(
            friendDialog.getByRole("button", { name: "친구 추가 링크 복사" }),
        ).toHaveCount(0)
        const scheduleIcons = friendDialog.getByRole("img", {
            name: "수업중",
            exact: true,
        })
        await expect(scheduleIcons).toHaveCount(2)
        await scheduleIcons.first().hover()
        await expect(page.getByRole("tooltip")).toHaveText("수업중")
        await page.mouse.move(0, 0)
        await expect(page.getByRole("tooltip")).toHaveCount(0)
        await page.screenshot({
            path: `${screenshotDirectory}/${viewport.name}-friends.png`,
        })
        await friendDialog.getByRole("button", { name: /^김교수 / }).click()
        await expect(friendDialog).toHaveCount(0)
        await expect(
            page.getByRole("tablist", { name: "김교수", exact: true }),
        ).toBeVisible()
        await page.getByRole("tab", { name: "2026 가을학기" }).click()
        await page.locator("[data-lecture-id='7'] .lecture-tile").first().click()
        const lectureDialog = page.getByRole("dialog", { name: "과목 상세" })
        await expect(lectureDialog).toBeVisible()
        await expect(lectureDialog.getByText("과목 상세", { exact: true })).toHaveCount(0)
        await lectureDialog.getByRole("button", { name: "닫기", exact: true }).focus()
        await page.keyboard.press("ArrowUp")
        await expect(lectureDialog.getByText("CS206 (A)", { exact: true })).toBeVisible()
        await expect(
            lectureDialog.getByText("기본 개념부터", { exact: false }),
        ).toBeVisible()
        await expectNoHorizontalOverflow(page)
        await page.screenshot({
            path: `${screenshotDirectory}/${viewport.name}-detail.png`,
        })
        await lectureDialog.getByRole("button", { name: "닫기", exact: true }).click()
        await expect(page.getByRole("tablist")).toHaveAccessibleName("김교수")
        await page.locator(".custom-block-tile").first().click()
        const customDialog = page.getByRole("dialog", { name: "일정 상세" })
        await expect(customDialog).toBeVisible()
        await expect(customDialog.getByText("일정 상세", { exact: true })).toHaveCount(0)
        await expect(customDialog).toContainText("학술문화관 2층")
        await expect(customDialog.getByRole("textbox")).toHaveCount(0)
        await customDialog.getByRole("button", { name: "닫기", exact: true }).click()
        await page.getByRole("tab", { name: "2026 봄학기", exact: true }).click()
        await expect(page.getByRole("tab", { selected: true })).toHaveText("2026 봄학기")
        await expect(page.locator("[data-lecture-id='80'] .lecture-tile")).toBeVisible()
        await expectNoHorizontalOverflow(page)
    })
}

for (const viewport of [
    { name: "desktop", width: 1920, height: 1080 },
    { name: "mobile", width: 390, height: 844 },
]) {
    for (const theme of ["light", "dark"] as const) {
        test(`${viewport.name} shared labels preserve course colors and selection in ${theme} mode`, async ({
            page,
        }) => {
            const pageErrors: string[] = []
            page.on("pageerror", (error) => pageErrors.push(error.message))
            await page.setViewportSize(viewport)
            await page.addInitScript(
                (value) => localStorage.setItem("theme", value),
                theme,
            )
            await setup(page, "en")
            await page.mouse.move(viewport.width - 2, 2)
            const sharedTiles = page.locator("[data-lecture-id='7'] .lecture-tile")
            const unsharedTile = page
                .locator("[data-lecture-id='9'] .lecture-tile")
                .first()
            const courseColor = await unsharedTile.evaluate(
                (tile) => getComputedStyle(tile).backgroundColor,
            )
            for (const tile of await sharedTiles.all()) {
                await expect(tile.locator(".lecture-title")).toContainText(
                    "소프트웨어 공학 개론",
                )
                await expect(tile.locator(".friend-overlap-label")).toHaveText("Shared")
                await expect(tile).toHaveCSS("background-color", courseColor)
                await expect(tile).toHaveCSS("opacity", "1")
                await expect(tile).toHaveCSS("box-shadow", "none")
                await expect(tile.locator("..")).toHaveCSS("box-shadow", "none")
                await expectSeparateLabelAndTitle(tile)
            }
            await expectNoHorizontalOverflow(page)
            await page.screenshot({
                path: `/tmp/otl-friends-label-fix/${viewport.name}-${theme}.png`,
            })

            await unsharedTile.click()
            if (viewport.name === "mobile") {
                await expect(
                    page.getByRole("dialog", { name: "Lecture details" }),
                ).toBeVisible()
                await page.keyboard.press("Escape")
            }
            await page.mouse.move(viewport.width - 2, 2)
            for (const tile of await sharedTiles.all()) {
                await expect(tile).toHaveCSS(
                    "opacity",
                    viewport.name === "mobile" ? "1" : "0.5",
                )
                await expect(tile).toHaveCSS("background-color", courseColor)
            }
            await page.locator(".custom-block-tile").first().click()
            if (viewport.name === "mobile") {
                await expect(
                    page.getByRole("dialog", { name: "Schedule details" }),
                ).toBeVisible()
                await page.keyboard.press("Escape")
            }
            await page.mouse.move(viewport.width - 2, 2)
            for (const tile of await sharedTiles.all()) {
                await expect(tile).toHaveCSS(
                    "opacity",
                    viewport.name === "mobile" ? "1" : "0.5",
                )
                await expect(tile).toHaveCSS("background-color", courseColor)
            }

            if (viewport.name === "mobile")
                await page
                    .getByRole("button", { name: "Choose friend", exact: true })
                    .click()
            const friendList =
                viewport.name === "mobile" ? page.getByRole("dialog") : page
            const ownRow = friendList.getByRole("button", {
                name: "My Timetable",
                exact: true,
            })
            const firstFriend = friendList.getByRole("button", { name: /^김희진 / })
            const ownBox = await ownRow.boundingBox()
            const firstFriendBox = await firstFriend.boundingBox()
            expect(ownBox!.y + ownBox!.height).toBeLessThanOrEqual(firstFriendBox!.y)
            await expect(
                friendList.getByText("Friends (6)", { exact: true }),
            ).toBeVisible()
            await friendList
                .getByRole("textbox", { name: "Search", exact: true })
                .fill("박지수")
            await expect(ownRow).toBeVisible()
            await expect(firstFriend).toHaveCount(0)
            await ownRow.click()
            await expect(
                page.getByRole("tablist", { name: "My Timetable", exact: true }),
            ).toBeVisible()
            await expect(page.getByRole("tab", { name: "2026 Fall" })).toHaveAttribute(
                "aria-selected",
                "true",
            )
            await expect(page.locator("[data-friend-overlap=true]")).toHaveCount(0)
            expect(pageErrors).toEqual([])
        })
    }
}

test("long friend names wrap inside lecture details on a narrow screen", async ({
    page,
}) => {
    await page.setViewportSize({ width: 320, height: 740 })
    await setup(page)
    const longName = "VeryLongFriendNameWithoutSpaces".repeat(8)
    await page.route("**/api/v2/friends/lectures/*/overlaps", (route) =>
        route.fulfill({
            json: {
                sameLecture: [
                    { ...friends[1], name: longName, timetable: { ...semester, id: 42 } },
                ],
                sameCourseOtherSemester: [],
            },
        }),
    )
    await page.locator("[data-lecture-id='7'] .lecture-tile").first().click()
    const chip = page.getByRole("button", { name: longName })
    await expect(chip).toBeVisible()
    const box = (await chip.boundingBox())!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(320)
    await expectNoHorizontalOverflow(page)
})
