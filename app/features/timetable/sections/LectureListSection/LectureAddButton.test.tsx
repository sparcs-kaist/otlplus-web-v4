import { describe, expect, it, vi } from "vitest"

import type { Lecture } from "@/common/schemas/lecture"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { fireEvent, render, screen } from "@/test/test-utils"

import LectureAddButton from "./LectureAddButton"
import LectureListBlock from "./LectureListBlock"

vi.mock("@/utils/zustand/useUserStore", () => ({
    default: () => ({ status: "success" }),
}))

describe("LectureAddButton", () => {
    it("does not fire when disabled", () => {
        const onClick = vi.fn()
        render(
            <LectureAddButton
                ariaLabel="Add to timetable"
                color="#000"
                disabled
                onClick={onClick}
                size={15}
            />,
        )

        fireEvent.click(screen.getByRole("button", { name: "Add to timetable" }))

        expect(onClick).not.toHaveBeenCalled()
    })

    it("fires when enabled", () => {
        const onClick = vi.fn()
        render(
            <LectureAddButton
                ariaLabel="Add to timetable"
                color="#000"
                disabled={false}
                onClick={onClick}
                size={15}
            />,
        )

        fireEvent.click(screen.getByRole("button", { name: "Add to timetable" }))

        expect(onClick).toHaveBeenCalledOnce()
    })

    it("does not expose an add activation path while disabled", () => {
        const onClick = vi.fn()
        render(
            <LectureAddButton
                ariaLabel="Add to timetable"
                color="#000"
                disabled
                onClick={onClick}
                size={15}
            />,
        )

        const button = screen.getByRole("button", { name: "Add to timetable" })
        expect(button).toBeDisabled()

        fireEvent.keyDown(button, { key: "Enter" })
        fireEvent.keyDown(button, { key: " " })
        fireEvent.click(button)

        expect(onClick).not.toHaveBeenCalled()
    })

    it("exposes the disabled reason from a hoverable wrapper", () => {
        const onClick = vi.fn()
        render(
            <LectureAddButton
                ariaLabel="Add to timetable"
                color="#000"
                disabled
                onClick={onClick}
                size={15}
                title="Cannot add lectures to My Timetable."
            />,
        )

        const button = screen.getByRole("button", { name: "Add to timetable" })
        const tooltipTarget = screen.getByTitle("Cannot add lectures to My Timetable.")

        expect(tooltipTarget).not.toBe(button)
        expect(tooltipTarget).toContainElement(button)
    })

    it("disables the add button for an unscheduled lecture only while it is in the timetable", () => {
        const lecture = {
            id: 7,
            classNo: "",
            subtitle: "",
            professors: [],
            classes: [],
        } as unknown as Lecture
        const block: TimetableItem = {
            kind: "custom",
            data: {
                id: lecture.id,
                block_name: "Study",
                place: "",
                times: [{ day: 0, begin: 600, end: 660 }],
            },
        }
        const add = vi.fn()
        const list = (items: TimetableItem[]) => (
            <LectureListBlock
                compact={false}
                course={{
                    id: 1,
                    name: "Seminar",
                    code: "CS101",
                    type: "Major",
                    completed: false,
                    lectures: [lecture],
                }}
                wishlist={[]}
                currentTimetableId={1}
                timetableItems={items}
                selectedLectures={null}
                hoveredLecture={null}
                handleSetHoveredLecture={vi.fn()}
                handleClearHoveredLecture={vi.fn()}
                handleSetSelectedLecture={vi.fn()}
                handleLikeClick={vi.fn()}
                handleAddToTimetable={add}
                t={(key) => key}
            />
        )
        const { rerender } = render(list([block]))
        const button = () =>
            screen.getByRole("button", { name: "timetable.addToTimetable" })
        expect(button()).toBeEnabled()
        fireEvent.click(button())
        expect(add).toHaveBeenCalledWith(lecture)
        rerender(list([block, { kind: "lecture", data: { ...lecture } }]))
        expect(button()).toBeDisabled()
        fireEvent.click(button())
        expect(add).toHaveBeenCalledOnce()
        rerender(list([block]))
        expect(button()).toBeEnabled()
    })
})
