import type { ComponentProps } from "react"

import { afterEach, describe, expect, it, vi } from "vitest"

import type { Lecture } from "@/common/schemas/lecture"
import { fireEvent, render, screen } from "@/test/test-utils"
import useUserStore from "@/utils/zustand/useUserStore"

import LectureListBlock from "./LectureListBlock"

const lecture = {
    id: 7,
    name: "Lecture",
    classNo: "A",
    subtitle: "",
    professors: [],
    department: { id: 1, name: "Department" },
    classes: [{ day: 1, begin: 600, end: 660 }],
} as unknown as Lecture

type Props = ComponentProps<typeof LectureListBlock>

function setup(currentTimetableId: number | null) {
    useUserStore.setState({ status: "success" })
    const handleAddToTimetable = vi.fn()
    render(
        <LectureListBlock
            compact={false}
            course={
                {
                    name: "Course",
                    code: "CS101",
                    type: "Major",
                    completed: false,
                    lectures: [lecture],
                } as unknown as Props["course"]
            }
            wishlist={[]}
            currentTimetableId={currentTimetableId}
            timetableItems={[{ kind: "lecture", data: lecture }]}
            selectedLectures={null}
            hoveredLecture={null}
            handleSetHoveredLecture={vi.fn()}
            handleClearHoveredLecture={vi.fn()}
            handleSetSelectedLecture={vi.fn()}
            handleLikeClick={vi.fn()}
            handleAddToTimetable={handleAddToTimetable}
            t={(key) => key}
        />,
    )
    return {
        button: screen.getByRole("button", { name: "timetable.addToTimetable" }),
        handleAddToTimetable,
    }
}

describe("LectureListBlock add button", () => {
    afterEach(() => useUserStore.setState(useUserStore.getInitialState()))

    it("looks dimmed but stays clickable for the academic timetable warning", () => {
        const { button, handleAddToTimetable } = setup(null)
        expect(button).toHaveStyle({ opacity: "0.3", cursor: "pointer" })
        fireEvent.click(button)
        expect(handleAddToTimetable).toHaveBeenCalledWith(lecture)
    })

    it("is still disabled for overlapping lectures in a mock timetable", () => {
        const { button } = setup(1)
        expect(button).toBeDisabled()
    })
})
