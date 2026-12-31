import { useEffect, useLayoutEffect, useRef, useState } from "react"

import {
    DndContext,
    type DragEndEvent,
    type DragStartEvent,
    MeasuringStrategy,
    type Modifier,
    MouseSensor,
    TouchSensor,
    closestCenter,
    useSensor,
    useSensors,
} from "@dnd-kit/core"
import { restrictToHorizontalAxis, restrictToParentElement } from "@dnd-kit/modifiers"
import {
    SortableContext,
    arrayMove,
    horizontalListSortingStrategy,
    useSortable,
} from "@dnd-kit/sortable"
import { useTheme } from "@emotion/react"
import styled from "@emotion/styled"
import AddIcon from "@mui/icons-material/Add"
import CloseIcon from "@mui/icons-material/Close"
import ContentCopyIcon from "@mui/icons-material/ContentCopy"
import StarIcon from "@mui/icons-material/Star"
import StarBorderIcon from "@mui/icons-material/StarBorder"
import { useQueryClient } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"

import FlexWrapper from "@/common/primitives/FlexWrapper"
import Icon from "@/common/primitives/Icon"
import { IconButton } from "@/common/primitives/IconButton"
import Tooltip from "@/common/primitives/Tooltip"
import Typography from "@/common/primitives/Typography"
import type { Timetables } from "@/common/schemas/timetables"
import SemesterButton from "@/features/timetable/sections/TabsRowSubSection/SemesterButton"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import { queryKeys } from "@/libs/query/queryKeys"
import { compactTimetableQuery } from "@/styles/themes/_base/variables/breakpoints"
import { media } from "@/styles/themes/media"
import { useAPI } from "@/utils/api/useAPI"
import useUserStore from "@/utils/zustand/useUserStore"

import SharedTimetableButton from "./SharedTimetableButton"
import TabButton from "./TabButton"
import getSemesterTimetables from "./getSemesterTimetables"
import getTimetableAutoSelection from "./getTimetableAutoSelection"

const TIMETABLE_TAB_GAP = 3

const TabButtonRowWrapper = styled(FlexWrapper)<{ $hasTimetables: boolean }>`
    width: 100%;
    max-width: 992px;

    @media ${compactTimetableQuery} {
        max-width: 100%;
    }

    ${media.mobile} {
        ${({ $hasTimetables }) =>
            $hasTimetables &&
            `
            flex-wrap: wrap;
            & > :last-child {
                flex-basis: 100%;
                justify-content: flex-end;
                order: -1;
            }
        `}
    }
`

const TabRow = styled(FlexWrapper)`
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: none;

    & > * {
        flex-shrink: 0;

        @media (prefers-reduced-motion: reduce) {
            transition: none !important;
        }
    }

    &::-webkit-scrollbar {
        display: none;
    }

    ${media.mobile} {
        flex: 1 1 0%;
    }
`

const TimetableName = styled(Typography)`
    outline: none;
    user-select: none;
`

const AcademicTimetableName = styled(Typography)`
    ${media.mobile} {
        max-width: 70px;
        overflow: hidden;
        text-overflow: ellipsis;
    }
`

interface SortableTimetableTabProps {
    timetable: Timetables
    isSelected: boolean
    isShared: boolean
    isSettingShared: boolean
    onSetShared: () => void
    isHome: boolean
    isSettingHome: boolean
    onClick: () => void
    onCopy: (e: React.MouseEvent) => void
    onSetHome: (e: React.MouseEvent) => void
    onDelete: (e: React.MouseEvent) => void
    onNameChange: (id: number, newName: string) => void
    isDragging?: boolean
}

const SortableTimetableTab: React.FC<SortableTimetableTabProps> = ({
    timetable,
    isSelected,
    isShared,
    isSettingShared,
    onSetShared,
    isHome,
    isSettingHome,
    onClick,
    onCopy,
    onSetHome,
    onDelete,
    onNameChange,
    isDragging,
}) => {
    const theme = useTheme()
    const { t } = useTranslation()
    const copyMotion = useTimetableUIStore((s) => s.timetableCopyMotion)

    const tabRef = useRef<HTMLDivElement>(null)
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: timetable.id,
        disabled: isHome,
        animateLayoutChanges: () => true,
        transition: { duration: 350, easing: "ease-out" },
    })

    useLayoutEffect(() => {
        if (isSelected) {
            tabRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" })
        }
    }, [isSelected])

    useLayoutEffect(() => {
        const target = tabRef.current
        if (!target || copyMotion?.id !== timetable.id) return
        const finish = () => {
            const current = useTimetableUIStore.getState()
            if (current.timetableCopyMotion === copyMotion)
                current.setTimetableCopyMotion(null)
        }
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            finish()
            return
        }

        const destination = target.getBoundingClientRect()
        // 복사본은 zoom이 적용된 시간표 밖의 document.body에 표시된다.
        const width = target.offsetWidth
        const height = target.offsetHeight
        const { source } = copyMotion
        const ghost = target.cloneNode(true) as HTMLElement
        ghost.removeAttribute("data-timetable-tab")
        ghost.removeAttribute("aria-roledescription")
        ghost.setAttribute("aria-hidden", "true")
        ghost.dataset.timetableCopy = String(timetable.id)
        ghost.inert = true
        Object.assign(ghost.style, {
            position: "fixed",
            left: `${destination.left}px`,
            top: `${destination.top}px`,
            width: `${width}px`,
            height: `${height}px`,
            transform: "none",
            transformOrigin: "top left",
            transition: "none",
            zIndex: "1500",
            pointerEvents: "none",
        })
        document.body.appendChild(ghost)
        const visibility = target.style.visibility
        target.style.visibility = "hidden"
        const animation = ghost.animate(
            [
                {
                    transform: `translate(${source.left - destination.left}px, ${source.top - destination.top}px) scale(${source.width / width}, ${source.height / height})`,
                    opacity: 0.6,
                },
                {
                    transform: `scale(${destination.width / width}, ${destination.height / height})`,
                    opacity: 1,
                },
            ],
            { duration: 550, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        )
        animation.onfinish = finish
        return () => {
            animation.cancel()
            ghost.remove()
            target.style.visibility = visibility
        }
    }, [copyMotion, timetable.id])

    const getTransformString = (
        transform: { x: number; y: number; scaleX?: number; scaleY?: number } | null,
    ): string => {
        if (!transform) return ""
        const { x, y } = transform
        // dnd-kit의 이동 거리는 뷰포트 기준이므로 시간표의 축소 비율을 보정한다.
        return `translate3d(calc(${x}px / var(--timetable-scale, 1)), calc(${y}px / var(--timetable-scale, 1)), 0)`
    }

    const style = {
        transform: isHome ? undefined : getTransformString(transform),
        transition: isHome ? undefined : transition,
        touchAction: "manipulation" as const,
        opacity: isDragging ? 0.5 : 1,
    }

    return (
        // dnd-kit이 측정하는 요소와 실제로 이동하는 탭을 분리하여 축소 시 좌표 오차를 막는다.
        <div ref={setNodeRef}>
            <TabButton
                buttonRef={tabRef}
                type={isSelected ? "selected" : "default"}
                data-timetable-tab={timetable.id}
                style={style}
                {...(isHome ? {} : attributes)}
                {...(isHome ? {} : listeners)}
                onClick={onClick}
            >
                <Tooltip title={timetable.name ? timetable.name : t("timetable.noTitle")}>
                    <TimetableName
                        onClick={(e) => {
                            if (isSelected) {
                                e.stopPropagation()
                                e.currentTarget.contentEditable = "true"
                                e.currentTarget.focus()
                            }
                        }}
                        onBlur={(e) => {
                            const newName = e.currentTarget.textContent || ""
                            e.currentTarget.contentEditable = "false"
                            onNameChange(timetable.id, newName)
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault()
                                e.currentTarget.blur()
                            }
                        }}
                        contentEditable={false}
                        suppressContentEditableWarning={true}
                        type="Normal"
                        color={isSelected ? "Highlight.default" : "Text.lighter"}
                        style={{ paddingTop: 4, paddingBottom: 3.5 }}
                    >
                        {timetable.name ? timetable.name : "No Title"}
                    </TimetableName>
                </Tooltip>
                <FlexWrapper direction="row" gap={0} align="center">
                    {isSelected ? (
                        <Tooltip
                            title={t(
                                isHome
                                    ? "timetable.homeTimetable"
                                    : "timetable.setHomeTimetable",
                            )}
                        >
                            <IconButton
                                aria-label={t(
                                    isHome
                                        ? "timetable.homeTimetable"
                                        : "timetable.setHomeTimetable",
                                )}
                                aria-pressed={isHome}
                                disabled={isSettingHome}
                                onClick={onSetHome}
                                styles={{ padding: 3.75 }}
                            >
                                <Icon
                                    size={17.5}
                                    color={theme.colors.Highlight.default}
                                    onClick={() => {}}
                                >
                                    {isHome ? <StarIcon /> : <StarBorderIcon />}
                                </Icon>
                            </IconButton>
                        </Tooltip>
                    ) : isHome ? (
                        <Tooltip title={t("timetable.homeTimetable")}>
                            <Icon
                                size={17.5}
                                color={theme.colors.Highlight.default}
                                role="img"
                                aria-label={t("timetable.homeTimetable")}
                                style={{ margin: 3.75 }}
                                onClick={() => {}}
                            >
                                <StarIcon />
                            </Icon>
                        </Tooltip>
                    ) : null}
                    <SharedTimetableButton
                        selected={isSelected}
                        shared={isShared}
                        disabled={isSettingShared}
                        onClick={onSetShared}
                    />
                    {isSelected && (
                        <Tooltip title={t("timetable.duplicateTimetable")}>
                            <IconButton
                                aria-label={t("timetable.duplicateTimetable")}
                                onClick={onCopy}
                                styles={{ padding: 5 }}
                            >
                                <Icon
                                    size={15}
                                    onClick={() => {}}
                                    color={
                                        isSelected
                                            ? theme.colors.Highlight.default
                                            : theme.colors.Text.lighter
                                    }
                                >
                                    <ContentCopyIcon />
                                </Icon>
                            </IconButton>
                        </Tooltip>
                    )}
                    {isSelected && (
                        <Tooltip title={t("timetable.deleteTimetable")}>
                            <IconButton
                                aria-label={t("timetable.deleteTimetable")}
                                onClick={onDelete}
                                styles={{ padding: 3.75 }}
                            >
                                <Icon
                                    size={17.5}
                                    color={theme.colors.Highlight.default}
                                    onClick={() => {}}
                                >
                                    <CloseIcon />
                                </Icon>
                            </IconButton>
                        </Tooltip>
                    )}
                </FlexWrapper>
            </TabButton>
        </div>
    )
}

interface TabButtonRowProps {
    duplicateTimetable: () => Promise<void>
    isCloning: boolean
    timetablesQuery: any
    homeTimetableId: number | null
}

const TabButtonRow: React.FC<TabButtonRowProps> = ({
    duplicateTimetable,
    isCloning,
    timetablesQuery: timetables,
    homeTimetableId,
}) => {
    const { t } = useTranslation()
    const { status } = useUserStore()
    const theme = useTheme()
    const queryClient = useQueryClient()

    const currentTimetableId = useTimetableUIStore((s) => s.currentTimetableId)
    const setCurrentTimetableId = useTimetableUIStore((s) => s.setCurrentTimetableId)
    const setCurrentTimetableName = useTimetableUIStore((s) => s.setCurrentTimetableName)
    const year = useTimetableUIStore((s) => s.year)
    const semester = useTimetableUIStore((s) => s.semesterEnum)
    const setYear = useTimetableUIStore((s) => s.setYear)
    const setSemester = useTimetableUIStore((s) => s.setSemesterEnum)
    const autoSelectedSemesterKeys = useTimetableUIStore(
        (s) => s.autoSelectedSemesterKeys,
    )
    const markSemesterAutoSelected = useTimetableUIStore(
        (s) => s.markSemesterAutoSelected,
    )
    const resetAutoSelectedSemesters = useTimetableUIStore(
        (s) => s.resetAutoSelectedSemesters,
    )
    const pendingMyTimetableSelection = useTimetableUIStore(
        (s) => s.pendingMyTimetableSelection,
    )
    const setPendingMyTimetableSelection = useTimetableUIStore(
        (s) => s.setPendingMyTimetableSelection,
    )
    const { requestFunction: addTimetable, mutation: createTimetable } = useAPI(
        "POST",
        "/timetables",
        {
            onSuccess: (data, variables) => {
                timetables.refetch()
                void queryClient.invalidateQueries({
                    queryKey: [queryKeys.homeTimetable],
                })
                const current = useTimetableUIStore.getState()
                if (
                    current.year === variables.year &&
                    current.semesterEnum === variables.semester
                ) {
                    setCurrentTimetableId(data.id)
                }
            },
        },
    )
    const { requestFunction: deleteTimetable } = useAPI("DELETE", "/timetables", {
        onSuccess: (_, variables) => {
            if (useTimetableUIStore.getState().currentTimetableId === variables.id) {
                setCurrentTimetableId(null)
            }
            timetables.refetch()
            void queryClient.invalidateQueries({ queryKey: [queryKeys.homeTimetable] })
            void queryClient.invalidateQueries({ queryKey: [queryKeys.sharedTimetable] })
            void queryClient.invalidateQueries({
                queryKey: [queryKeys.sharedTimetableSemesters],
            })
        },
    })
    const { requestFunction: changeTimetableMetaData } = useAPI("PATCH", "/timetables", {
        onSuccess: () => {
            timetables.refetch()
        },
    })
    const { mutation: setHomeTimetable } = useAPI("PATCH", "/timetables/home", {
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: [queryKeys.timetables] }),
                queryClient.invalidateQueries({ queryKey: [queryKeys.homeTimetable] }),
            ]),
    })
    const isSettingHome = createTimetable.isPending || setHomeTimetable.isPending

    const handleSetHome = async (timetableId: number) => {
        if (isSettingHome || timetableId === homeTimetableId) return
        try {
            await setHomeTimetable.mutateAsync({ year, semester, timetableId })
        } catch {
            window.alert(t("timetable.homeTimetableError"))
        }
    }

    const isSharedSelectionLoaded = timetables.isSuccess
    const sharedTimetableId =
        timetables.data?.timetables.find(
            (timetable: Timetables) =>
                timetable.year === year &&
                timetable.semester === semester &&
                timetable.isShared,
        )?.id ?? null
    const isAcademicShared = isSharedSelectionLoaded && sharedTimetableId === null
    const { mutation: setSharedTimetable } = useAPI("PATCH", "/timetables/shared", {
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: [queryKeys.timetables] }),
                queryClient.invalidateQueries({ queryKey: [queryKeys.sharedTimetable] }),
                queryClient.invalidateQueries({
                    queryKey: [queryKeys.sharedTimetableSemesters],
                }),
            ]),
    })
    const isSettingShared =
        setSharedTimetable.isPending || !isSharedSelectionLoaded || timetables.isFetching
    const handleSetShared = async (timetableId: number | null) => {
        if (isSettingShared || timetableId === sharedTimetableId) return
        try {
            await setSharedTimetable.mutateAsync({
                year,
                semester,
                timetableId,
            })
        } catch {
            window.alert(t("timetable.sharedTimetableError"))
        }
    }

    const [localTimetables, setLocalTimetables] = useState<Timetables[]>([])
    const [activeId, setActiveId] = useState<number | null>(null)
    const tabRowRef = useRef<HTMLDivElement>(null)

    const restrictToHomeTimetableBoundary: Modifier = ({
        draggingNodeRect,
        transform,
    }) => {
        if (!draggingNodeRect || homeTimetableId == null) return transform

        const homeTimetableTab = tabRowRef.current?.querySelector<HTMLElement>(
            `[data-timetable-tab="${homeTimetableId}"]`,
        )
        if (!homeTimetableTab) return transform

        const minimumLeft =
            homeTimetableTab.getBoundingClientRect().right + TIMETABLE_TAB_GAP
        return {
            ...transform,
            x: Math.max(transform.x, minimumLeft - draggingNodeRect.left),
        }
    }

    useEffect(() => {
        if (tabRowRef.current) tabRowRef.current.scrollLeft = 0
    }, [homeTimetableId])

    const sensors = useSensors(
        useSensor(MouseSensor, {
            activationConstraint: {
                distance: 8, // 8px 이동해야 드래그 시작 (클릭과 구분)
            },
        }),
        useSensor(TouchSensor, {
            activationConstraint: {
                delay: 500, // 500ms 롱터치
                tolerance: 5, // 5px 이내 움직임 허용
            },
        }),
    )

    useEffect(() => {
        const semesterTimetables = getSemesterTimetables(
            timetables.data?.timetables ?? [],
            year,
            semester,
            homeTimetableId,
        )
        setLocalTimetables(semesterTimetables)

        if (currentTimetableId != null) {
            timetables.data?.timetables.forEach((timetable: Timetables) => {
                if (timetable.id === currentTimetableId) {
                    setCurrentTimetableName(timetable.name)
                }
            })
        }

        if (status !== "success") {
            resetAutoSelectedSemesters()
            return
        }

        const semesterKey = `${year}-${semester}`
        if (pendingMyTimetableSelection) {
            if (year < 0) return
            markSemesterAutoSelected(semesterKey)
            setPendingMyTimetableSelection(false)
            return
        }

        const autoSelection = getTimetableAutoSelection({
            status,
            currentTimetableId,
            semesterKey,
            autoSelectedSemesterKeys,
            preserveMyTimetableSelection: false,
            timetables: semesterTimetables,
        })
        if (autoSelection == null) return

        markSemesterAutoSelected(autoSelection.semesterKey)

        // 학사 시간표는 편집 불가라 기본 선택으로 두면 과목 추가가 조용히 실패한다
        if (autoSelection.timetableId != null) {
            setCurrentTimetableId(autoSelection.timetableId)
        }
    }, [
        timetables.data,
        year,
        semester,
        homeTimetableId,
        status,
        currentTimetableId,
        autoSelectedSemesterKeys,
        markSemesterAutoSelected,
        resetAutoSelectedSemesters,
        pendingMyTimetableSelection,
        setPendingMyTimetableSelection,
        setCurrentTimetableId,
    ])

    useEffect(() => {
        setCurrentTimetableName(
            currentTimetableId == null
                ? t(
                      status === "success"
                          ? "timetable.myTimetable"
                          : "timetable.temporaryTimetable",
                  )
                : localTimetables.find((t) => t.id === currentTimetableId)?.name || "",
        )
    }, [currentTimetableId, localTimetables, setCurrentTimetableName, status, t])

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as number)
    }

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event
        setActiveId(null)

        if (
            over &&
            active.id !== over.id &&
            active.id !== homeTimetableId &&
            over.id !== homeTimetableId
        ) {
            const oldIndex = localTimetables.findIndex((item) => item.id === active.id)
            const newIndex = localTimetables.findIndex((item) => item.id === over.id)
            const target = localTimetables[newIndex]
            if (oldIndex < 0 || !target) return

            const newItems = arrayMove(localTimetables, oldIndex, newIndex)
            setLocalTimetables(newItems)

            const movedTimetableId = active.id as number
            changeTimetableMetaData({
                id: movedTimetableId,
                order: target.timeTableOrder,
            })
        }
    }

    const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
        if (e.deltaY === 0) return
        const target = e.currentTarget as HTMLDivElement
        target.scrollLeft = target.scrollLeft + e.deltaY
    }

    return (
        <TabButtonRowWrapper
            $hasTimetables={status === "success" && localTimetables.length > 0}
            direction="row"
            justify="space-between"
            align="stretch"
            flex="0 1 auto"
            gap={4}
            style={{ overflowX: "hidden" }}
        >
            {status === "success" && (
                <TabRow
                    ref={tabRowRef}
                    direction="row"
                    gap={TIMETABLE_TAB_GAP}
                    flex="0 1 auto"
                    onWheel={onWheel}
                >
                    <DndContext
                        sensors={sensors}
                        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
                        collisionDetection={closestCenter}
                        onDragStart={handleDragStart}
                        onDragCancel={() => setActiveId(null)}
                        onDragEnd={handleDragEnd}
                        modifiers={[
                            restrictToHorizontalAxis,
                            restrictToParentElement,
                            restrictToHomeTimetableBoundary,
                        ]}
                    >
                        <SortableContext
                            items={localTimetables
                                .filter((t) => t.id !== homeTimetableId)
                                .map((t) => t.id)}
                            strategy={horizontalListSortingStrategy}
                        >
                            {localTimetables.map((timetable) => (
                                <SortableTimetableTab
                                    key={timetable.id}
                                    timetable={timetable}
                                    isSelected={currentTimetableId === timetable.id}
                                    isShared={sharedTimetableId === timetable.id}
                                    isSettingShared={isSettingShared}
                                    onSetShared={() => void handleSetShared(timetable.id)}
                                    isHome={homeTimetableId === timetable.id}
                                    isSettingHome={isSettingHome}
                                    onSetHome={(e) => {
                                        e.stopPropagation()
                                        void handleSetHome(timetable.id)
                                    }}
                                    isDragging={activeId === timetable.id}
                                    onClick={() => {
                                        setCurrentTimetableId(timetable.id)
                                    }}
                                    onCopy={(e) => {
                                        e.stopPropagation()
                                        if (!isCloning) void duplicateTimetable()
                                    }}
                                    onDelete={(e) => {
                                        e.stopPropagation()
                                        deleteTimetable({ id: timetable.id })
                                    }}
                                    onNameChange={(id, newName) => {
                                        if (newName === timetable.name) return
                                        setLocalTimetables((prev) =>
                                            prev.map((t) =>
                                                t.id === id
                                                    ? {
                                                          ...t,
                                                          name: newName,
                                                      }
                                                    : t,
                                            ),
                                        )
                                        changeTimetableMetaData({
                                            id: id,
                                            name: newName,
                                        })
                                    }}
                                />
                            ))}
                        </SortableContext>
                    </DndContext>
                </TabRow>
            )}
            {status === "success" && (
                <TabButton style={{ flexShrink: 0 }}>
                    <IconButton
                        aria-label={t("timetable.shortcuts.timetableAdd")}
                        disabled={createTimetable.isPending}
                        onClick={() => addTimetable({ year, semester, lectureIds: [] })}
                        styles={{ padding: 3.75 }}
                    >
                        <Icon
                            size={17.5}
                            color={theme.colors.Text.default}
                            onClick={() => {}}
                        >
                            <AddIcon />
                        </Icon>
                    </IconButton>
                </TabButton>
            )}
            {status !== "success" && (
                <TabButton
                    key="temporary-timetable"
                    data-timetable-tab="temporary"
                    type="selected"
                    onClick={() => setCurrentTimetableId(null)}
                >
                    <AcademicTimetableName
                        title={t("timetable.temporaryTimetable")}
                        type="Normal"
                        color="Highlight.default"
                        style={{ paddingTop: 4, paddingBottom: 3.5 }}
                    >
                        {t("timetable.temporaryTimetable")}
                    </AcademicTimetableName>
                </TabButton>
            )}
            <FlexWrapper
                direction="row"
                gap={4}
                align="center"
                flex="0 0 auto"
                style={{ marginLeft: "auto" }}
            >
                {status === "success" && (
                    <TabButton
                        key="my-timetable"
                        data-timetable-tab="academic"
                        type={currentTimetableId == null ? "selected" : "default"}
                        onClick={() => {
                            setPendingMyTimetableSelection(true)
                            setCurrentTimetableId(null)
                        }}
                    >
                        <AcademicTimetableName
                            title={t("timetable.myTimetable")}
                            type="Normal"
                            color={
                                currentTimetableId === null
                                    ? "Highlight.default"
                                    : "Text.lighter"
                            }
                            style={{ paddingTop: 4, paddingBottom: 3.5 }}
                        >
                            {t("timetable.myTimetable")}
                        </AcademicTimetableName>
                        {timetables.isSuccess && localTimetables.length === 0 && (
                            <Tooltip title={t("timetable.homeTimetable")}>
                                <Icon
                                    size={17.5}
                                    color={theme.colors.Highlight.default}
                                    role="img"
                                    aria-label={t("timetable.homeTimetable")}
                                    style={{ margin: 3.75 }}
                                    onClick={() => {}}
                                >
                                    <StarIcon />
                                </Icon>
                            </Tooltip>
                        )}
                        <SharedTimetableButton
                            selected={currentTimetableId === null}
                            shared={isAcademicShared}
                            disabled={isSettingShared}
                            onClick={() => void handleSetShared(null)}
                        />
                        {currentTimetableId === null && (
                            <Tooltip title={t("timetable.duplicateTimetable")}>
                                <IconButton
                                    aria-label={t("timetable.duplicateTimetable")}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        if (!isCloning) void duplicateTimetable()
                                    }}
                                    styles={{ padding: 5 }}
                                >
                                    <Icon
                                        size={15}
                                        color={theme.colors.Highlight.default}
                                        onClick={() => {}}
                                    >
                                        <ContentCopyIcon />
                                    </Icon>
                                </IconButton>
                            </Tooltip>
                        )}
                    </TabButton>
                )}
                <SemesterButton
                    year={year}
                    semester={semester}
                    onChange={(nextYear, nextSemester) => {
                        if (year >= 0) setCurrentTimetableId(null)
                        setYear(nextYear)
                        setSemester(nextSemester)
                    }}
                />
            </FlexWrapper>
        </TabButtonRowWrapper>
    )
}

export default TabButtonRow
