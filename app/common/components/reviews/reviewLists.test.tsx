import { expect, it, vi } from "vitest"

import CourseReviewSubsection from "@/features/dictionary/sections/CourseDetailSection/CourseReviewSubsection"
import LectureReviewSubsection from "@/features/timetable/sections/LectureDetailSection/LectureReviewSubsection"
import WriteReviewsSubSection from "@/features/write-reviews/sections/ReviewRightSection/WriteReviewsSubSection"
import { axiosClient } from "@/libs/axios"
import { fireEvent, render, screen } from "@/test/test-utils"

vi.mock("@/libs/axios", () => ({ axiosClient: { request: vi.fn() } }))
vi.mock("react-i18next", () => ({
    useTranslation: () => ({ t: (key: string) => key, i18n: { resolvedLanguage: "ko" } }),
    Trans: () => null,
}))
vi.mock("react-intersection-observer", () => ({
    useInView: () => ({ ref: vi.fn(), inView: false }),
}))
vi.mock("./ReviewWritingBlock", () => ({ default: () => <textarea /> }))
vi.mock("./ReviewBlock", () => ({
    default: ({ review }: { review: { content: string } }) => <div>{review.content}</div>,
}))

const dictionary = (
    <CourseReviewSubsection
        selectedCourseId={1}
        selectedProfessorId={null}
        writableReviewProps={[]}
    />
)

it("shows the empty notice after timetable reviews finish loading", async () => {
    vi.mocked(axiosClient.request).mockResolvedValueOnce({ data: { reviews: [] } })
    render(<LectureReviewSubsection selectedCourseId={1} selectedProfessorId={2} />)
    expect(screen.queryByRole("status")).toBeNull()
    expect(
        await screen.findByText("common.review.empty", {}, { timeout: 3000 }),
    ).toBeVisible()
})

it("shows an empty course review list in the dictionary", async () => {
    vi.mocked(axiosClient.request).mockResolvedValueOnce({ data: { reviews: [] } })
    render(dictionary)
    expect(await screen.findByText("common.review.empty")).toBeVisible()
})

it("distinguishes a language filter with no matches from a course without reviews", async () => {
    vi.mocked(axiosClient.request).mockResolvedValueOnce({
        data: { reviews: [{ id: 1, content: "좋은 수업" }] },
    })
    render(dictionary)
    expect(await screen.findByText("좋은 수업")).toBeVisible()
    expect(screen.queryByRole("status")).toBeNull()
    fireEvent.click(screen.getByText("dictionary.reviewLanguageOptions.english"))
    expect(screen.getByRole("status")).toHaveTextContent("common.review.emptyEnglish")
    fireEvent.click(screen.getByText("dictionary.reviewLanguageOptions.all"))
    expect(screen.queryByRole("status")).toBeNull()
    expect(screen.getByText("좋은 수업")).toBeVisible()
})

it("keeps the writing form available when there are no related reviews", async () => {
    vi.mocked(axiosClient.request).mockResolvedValueOnce({ data: { reviews: [] } })
    render(
        <WriteReviewsSubSection
            selectedLecture={{
                name: "Calculus",
                courseId: 1,
                lectureId: 2,
                professors: [],
                year: 2026,
                semester: 1,
            }}
        />,
    )
    expect(await screen.findByText("common.review.empty")).toBeVisible()
    expect(screen.getByRole("textbox")).toBeVisible()
})
