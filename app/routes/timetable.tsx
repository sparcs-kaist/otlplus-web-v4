import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { useTheme } from "@emotion/react"
import styled from "@emotion/styled"
import SearchIcon from "@mui/icons-material/Search"
import useMediaQuery from "@mui/material/useMediaQuery"

import Modal from "@/common/components/Modal"
import StyledDivider from "@/common/components/StyledDivider"
import CustomTimeTableGrid from "@/common/components/timetable/CustomTimeTableGrid"
import { TimetableItemKind } from "@/common/enum/timetableItemKind"
import FlexWrapper from "@/common/primitives/FlexWrapper"
import Icon from "@/common/primitives/Icon"
import Typography from "@/common/primitives/Typography"
import type { Lecture } from "@/common/schemas/lecture"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { useTimetableClone } from "@/features/timetable/hooks/useTimetableClone"
import { useTimetableEditor } from "@/features/timetable/hooks/useTimetableEditor"
import { useTimetableKeyboard } from "@/features/timetable/hooks/useTimetableKeyboard"
import CustomBlockSection from "@/features/timetable/sections/CustomBlockSection"
import LectureDetailSection from "@/features/timetable/sections/LectureDetailSection"
import LectureListSection from "@/features/timetable/sections/LectureListSection"
import TabButtonRow from "@/features/timetable/sections/TabsRowSubSection/TabButtonRow"
import getSemesterTimetables from "@/features/timetable/sections/TabsRowSubSection/getSemesterTimetables"
import TimetableInfoSection from "@/features/timetable/sections/TimetableInfoSection"
import UtilButtonsSubSection from "@/features/timetable/sections/TimetableInfoSection/UtilButtonsSubSection"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import isInvalidTimetableError from "@/features/timetable/utils/isInvalidTimetableError"
import { trackEvent } from "@/libs/mixpanel"
import { queryKeys } from "@/libs/query/queryKeys"
import {
    compactTimetableQuery,
    singleColumnTimetableQuery,
    twoColumnTimetableQuery,
} from "@/styles/themes/_base/variables/breakpoints"
import { media } from "@/styles/themes/media"
import { useAPI } from "@/utils/api/useAPI"
import { toTimetableItems } from "@/utils/timetable/timetableItems"
import useUserStore from "@/utils/zustand/useUserStore"

const TimetableWrapper = styled(FlexWrapper)`
    min-height: 0;
    padding: 0 12px 12px;

    /* tan(atan2(폭, 기준 폭))은 CSS 길이 나눗셈을 지원하지 않는 브라우저에서도 폭의 비율을 구한다. */
    --timetable-scale: min(1, tan(atan2(100vw, 1700px)));
    --timetable-hour-size: calc(8px / var(--timetable-scale));
    zoom: var(--timetable-scale);

    @media ${compactTimetableQuery} {
        --timetable-scale: 1;
        padding: 8px;
    }

    ${media.mobile} {
        padding-top: 0;
    }
`

const SearchAreaWrapper = styled(FlexWrapper)`
    background-color: ${({ theme }) => theme.colors.Background.Section.default};
    padding: 16px;
    border-radius: 12px;
    box-shadow: ${({ theme }) => theme.elevation.surface};

    @media ${compactTimetableQuery} {
        background-color: transparent;
        padding: 0;
        border-radius: 0;
        box-shadow: none;
    }

    @media ${twoColumnTimetableQuery} {
        flex: 0 0 32%;
        min-width: 320px;
    }

    @media ${singleColumnTimetableQuery} {
        flex: 1 1 0;
        min-height: 0;
        height: 100%;
    }
`

const TimetableColumn = styled(FlexWrapper)`
    @media ${twoColumnTimetableQuery} {
        flex: 1;
        min-width: 0;
    }
`

const ContentsAreaWrapper = styled(FlexWrapper)`
    border-radius: 12px;
    width: fit-content;
    align-self: stretch;

    @media ${compactTimetableQuery} {
        width: 100%;
        flex: 1 0 0;
        overflow: hidden;
    }
`

const Block = styled(FlexWrapper)`
    background-color: ${({ theme }) => theme.colors.Background.Section.default};
    border-radius: 0 12px 12px 12px;
    padding: 16px;
    flex: 1;
    min-height: 0;
    box-shadow: ${({ theme }) => theme.elevation.surface};

    @media ${compactTimetableQuery} {
        background-color: transparent;
        padding: 0;
        border-radius: 0;
        box-shadow: none;
    }
`

const SearchPanel = styled.div`
    height: 100%;
    display: flex;
    overflow: auto;

    @media ${compactTimetableQuery} {
        background-color: ${({ theme }) => theme.colors.Background.Section.default};
        padding: 16px;
        border-radius: 12px;
        box-shadow: ${({ theme }) => theme.elevation.surface};
    }
`

const LectureInfoArea = styled(SearchPanel)`
    width: 330px;

    @media ${twoColumnTimetableQuery} {
        width: 100%;
    }
`

const LectureListArea = styled(SearchPanel)`
    width: 270px;

    @media ${compactTimetableQuery} {
        width: 100%;
    }

    scrollbar-width: none;
    &::-webkit-scrollbar {
        display: none;
    }
`

const UtilButtonsArea = styled(SearchPanel)`
    width: 100%;
    flex: 0 0 100px;
    align-items: center;
`

const TimetableArea = styled(FlexWrapper)`
    flex: 1;
    min-height: 0;
    overflow: hidden;

    @media ${compactTimetableQuery} {
        background-color: ${({ theme }) => theme.colors.Background.Section.default};
        padding: 16px;
        border-radius: 0 12px 12px 12px;
        box-shadow: ${({ theme }) => theme.elevation.surface};
    }
`

const TimetableInfoArea = styled.div`
    @media ${twoColumnTimetableQuery} {
        flex: 0 0 100px;
    }

    @media ${compactTimetableQuery} {
        background-color: ${({ theme }) => theme.colors.Background.Section.default};
        padding: 8px;
        border-radius: 12px;
        box-shadow: ${({ theme }) => theme.elevation.surface};
    }
`

const MobileControlBar = styled(FlexWrapper)`
    background-color: ${({ theme }) => theme.colors.Background.Section.default};
    padding: 8px;
    border-radius: 12px;
    white-space: nowrap;
    box-shadow: ${({ theme }) => theme.elevation.surface};
`

export default function Timetable() {
    const { status } = useUserStore()
    const theme = useTheme()

    const isSingleColumn = useMediaQuery(singleColumnTimetableQuery)
    const isTwoColumn = useMediaQuery(twoColumnTimetableQuery)

    useEffect(() => {
        trackEvent("Page View", { page: "Timetable" })
    }, [])

    const searchAreaRef = useRef<HTMLDivElement>(null)
    const timetableAreaRef = useRef<HTMLDivElement>(null)

    const hoveredItems = useTimetableUIStore((s) => s.hoveredItems)
    const setHoveredItems = useTimetableUIStore((s) => s.setHoveredItems)
    const selectedItems = useTimetableUIStore((s) => s.selectedItems)
    const setSelectedItems = useTimetableUIStore((s) => s.setSelectedItems)

    const timeFilter = useTimetableUIStore((s) => s.timeFilter)
    const customBlockDraftTimes = useTimetableUIStore((s) => s.customBlockDraftTimes)
    const setTimeFilter = useTimetableUIStore((s) => s.setTimeFilter)

    const currentTimetableId = useTimetableUIStore((s) => s.currentTimetableId)
    const setCurrentTimetableId = useTimetableUIStore((s) => s.setCurrentTimetableId)
    const currentTimetableName = useTimetableUIStore((s) => s.currentTimetableName)
    const year = useTimetableUIStore((s) => s.year)
    const semesterEnum = useTimetableUIStore((s) => s.semesterEnum)

    const mobileSearchOpen = useTimetableUIStore((s) => s.mobileSearchOpen)
    const setMobileSearchOpen = useTimetableUIStore((s) => s.setMobileSearchOpen)

    const flashItemKeys = useTimetableUIStore((s) => s.flashItemKeys)
    const setSelectedCustomBlock = useTimetableUIStore((s) => s.setSelectedCustomBlock)
    const isCustomBlockSectionOpen = useTimetableUIStore(
        (s) => s.isCustomBlockSectionOpen,
    )
    const setIsCustomBlockSectionOpen = useTimetableUIStore(
        (s) => s.setIsCustomBlockSectionOpen,
    )
    const customBlockTimeInput = useTimetableUIStore((s) => s.customBlockTimeInput)
    const setCustomBlockTimeInput = useTimetableUIStore((s) => s.setCustomBlockTimeInput)
    // 커스텀 블록 편집 중에는 그리드 드래그가 검색 필터가 아니라 블록 시간 입력으로 간다
    const gridTimeFilter = isCustomBlockSectionOpen ? customBlockTimeInput : timeFilter
    const setGridTimeFilter = isCustomBlockSectionOpen
        ? setCustomBlockTimeInput
        : setTimeFilter

    const { query: timetables, setParams: setTimetablesParams } = useAPI(
        "GET",
        "/timetables",
        { enabled: status === "success" },
    )

    const [nonLoginTimetable, setNonLoginTimetable] = useState<TimetableItem[]>([])
    const { query: timetable } = useAPI(
        "GET",
        queryKeys.timetableDetail(currentTimetableId ?? 0),
        {
            enabled: currentTimetableId !== null && status === "success",
            retry: (failureCount, error) =>
                !isInvalidTimetableError(error) && failureCount < 1,
        },
    )
    const { query: myTimetable, setParams: setMyTimetableParams } = useAPI(
        "GET",
        "/timetables/my-timetable",
        { enabled: status === "success" },
    )
    const homeTimetableId =
        timetables.data?.timetables.find(
            (timetable) =>
                timetable.year === year &&
                timetable.semester === semesterEnum &&
                timetable.isMain,
        )?.id ?? null

    const currentTimetableItems = useMemo(
        () =>
            status !== "success"
                ? nonLoginTimetable
                : toTimetableItems(
                      currentTimetableId === null ? myTimetable.data : timetable.data,
                  ),
        [currentTimetableId, myTimetable.data, nonLoginTimetable, status, timetable.data],
    )
    const { cloneTimetable, isCloning } = useTimetableClone(currentTimetableItems)

    const canDeleteItem = status !== "success" || currentTimetableId !== null
    const refetchTimetables = timetables.refetch

    useEffect(() => {
        if (currentTimetableId === null || !isInvalidTimetableError(timetable.error))
            return

        setCurrentTimetableId(null)
        void refetchTimetables()
    }, [currentTimetableId, refetchTimetables, setCurrentTimetableId, timetable.error])

    useEffect(() => {
        setHoveredItems([])
        setSelectedItems([])
    }, [mobileSearchOpen])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                !isSingleColumn &&
                searchAreaRef.current &&
                !searchAreaRef.current.contains(event.target as Node) &&
                timetableAreaRef.current &&
                !timetableAreaRef.current.contains(event.target as Node)
            ) {
                setHoveredItems([])
                setSelectedItems([])
                setSelectedCustomBlock(null)
                setIsCustomBlockSectionOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [isSingleColumn])

    useEffect(() => {
        setSelectedItems([])
        setHoveredItems([])

        if (year !== -1) {
            setMyTimetableParams({ year: year, semester: semesterEnum })
            setTimetablesParams({ year: year, semester: semesterEnum })
        }
        setNonLoginTimetable([])
    }, [year, semesterEnum])

    useEffect(() => {
        setSelectedItems([])
        setHoveredItems([])
        setSelectedCustomBlock(null)
        setIsCustomBlockSectionOpen(false)
    }, [currentTimetableId])

    useEffect(() => {
        if (timeFilter !== null && isSingleColumn && !isCustomBlockSectionOpen) {
            setMobileSearchOpen(true)
        }
    }, [isCustomBlockSectionOpen, isSingleColumn, setMobileSearchOpen, timeFilter])

    const {
        addLectures,
        removeLectures,
        addItems,
        removeItems,
        addCustomBlock,
        updateCustomBlock,
        isPending,
        changeSemester,
        undo,
        redo,
    } = useTimetableEditor({
        currentTimetableItems,
        nonLoginTimetable,
        setNonLoginTimetable,
    })

    const handleDeleteLecture = useMemo(
        () => (canDeleteItem ? (id: number) => removeLectures([id]) : undefined),
        [canDeleteItem, removeLectures],
    )
    const handleDeleteItem = useMemo(
        () =>
            canDeleteItem ? (item: TimetableItem) => void removeItems([item]) : undefined,
        [canDeleteItem, removeItems],
    )
    const closeMobileLectureModal = useCallback(() => {
        setHoveredItems([])
        setSelectedItems([])
    }, [setHoveredItems, setSelectedItems])
    const handleItemHover = useCallback(
        (item: TimetableItem) => setHoveredItems([item]),
        [setHoveredItems],
    )
    const handleItemLeave = useCallback(() => setHoveredItems([]), [setHoveredItems])

    const { onItemSelect } = useTimetableKeyboard({
        currentTimetableItems,
        undo,
        redo,
        addLectures,
        removeLectures,
        addItems,
        removeItems,
        timetableIds: [
            ...getSemesterTimetables(
                timetables.data?.timetables ?? [],
                year,
                semesterEnum,
                homeTimetableId,
            ).map((timetable) => timetable.id),
            null,
        ],
        isLoggedIn: status === "success",
        changeSemester,
        duplicateTimetable: cloneTimetable,
    })

    const handleItemSelect = useCallback(
        (item: TimetableItem, event?: React.MouseEvent) => {
            onItemSelect(item, event)
            setTimeFilter(null)
        },
        [onItemSelect, setTimeFilter],
    )
    const handleLectureSelect = useCallback(
        (lecture: Lecture, event?: React.MouseEvent) =>
            handleItemSelect({ kind: TimetableItemKind.LECTURE, data: lecture }, event),
        [handleItemSelect],
    )
    const customBlockEditorProps = {
        addCustomBlock,
        updateCustomBlock,
        removeItems,
        isPending,
    }

    return (
        <TimetableWrapper
            direction={isSingleColumn ? "column" : "row"}
            align="stretch"
            justify="center"
            gap={isSingleColumn ? 8 : 12}
            flex="1 0 0"
        >
            {isSingleColumn ? (
                // 1열 화면
                <>
                    {/* 상단: TimetableArea */}
                    <ContentsAreaWrapper
                        ref={timetableAreaRef}
                        direction="column"
                        gap={0}
                        align="stretch"
                        justify="stretch"
                        style={
                            mobileSearchOpen ? { flex: "1 1 0", minHeight: 0 } : undefined
                        }
                    >
                        <TabButtonRow
                            duplicateTimetable={cloneTimetable}
                            isCloning={isCloning}
                            timetablesQuery={timetables}
                            homeTimetableId={homeTimetableId}
                        />
                        <Block
                            direction="column"
                            gap={12}
                            align="stretch"
                            justify="flex-start"
                            flex="1 0 0"
                        >
                            <TimetableArea
                                direction="column"
                                gap={0}
                                align="stretch"
                                flex="1 1 auto"
                            >
                                <CustomTimeTableGrid
                                    timetableItems={currentTimetableItems}
                                    needItemDeletable={canDeleteItem}
                                    onItemSelect={handleItemSelect}
                                    onItemHover={handleItemHover}
                                    onItemLeave={handleItemLeave}
                                    onItemDelete={handleDeleteItem}
                                    isCustomBlockSectionOpen={isCustomBlockSectionOpen}
                                    flashItemKeys={flashItemKeys ?? undefined}
                                    hoveredItems={hoveredItems}
                                    selectedItems={selectedItems}
                                    timeFilter={gridTimeFilter}
                                    customBlockDraftTimes={customBlockDraftTimes}
                                    setTimeFilter={setGridTimeFilter}
                                />
                            </TimetableArea>
                        </Block>
                    </ContentsAreaWrapper>

                    {/* 중간: MobileControlBar + TimetableInfoArea */}
                    <TimetableInfoArea>
                        {isCustomBlockSectionOpen ? (
                            <CustomBlockSection
                                compact
                                {...customBlockEditorProps}
                                onClose={closeMobileLectureModal}
                            />
                        ) : (
                            <TimetableInfoSection
                                compact
                                timetableItems={currentTimetableItems}
                            />
                        )}
                    </TimetableInfoArea>
                    <MobileControlBar direction="row" gap={0}>
                        <UtilButtonsSubSection
                            compact
                            timetableName={currentTimetableName}
                            timetableItems={currentTimetableItems}
                            year={year}
                            semester={semesterEnum}
                        />
                        <FlexWrapper
                            direction="row"
                            gap={4}
                            align="center"
                            style={{ height: "100%" }}
                            onClick={() => {
                                setMobileSearchOpen(!mobileSearchOpen)
                            }}
                        >
                            <Icon size={16} color={theme.colors.Highlight.default}>
                                <SearchIcon />
                            </Icon>
                            <Typography type="Normal" color="Highlight.default">
                                {mobileSearchOpen ? "검색 닫기" : "과목 검색하기"}
                            </Typography>
                        </FlexWrapper>
                    </MobileControlBar>

                    {/* 하단: LectureListArea (검색 열렸을 때만) */}
                    {mobileSearchOpen && (
                        <SearchAreaWrapper
                            direction="row"
                            align="flex-start"
                            gap={12}
                            ref={searchAreaRef}
                        >
                            <LectureListArea>
                                <LectureListSection
                                    compact
                                    timetableItems={currentTimetableItems}
                                    addLectures={addLectures}
                                    onLectureSelect={handleLectureSelect}
                                />
                            </LectureListArea>
                        </SearchAreaWrapper>
                    )}

                    {/* 모달 */}
                    {selectedItems.length > 0 && !isCustomBlockSectionOpen && (
                        <Modal
                            ariaLabel={selectedItems
                                .map((item) =>
                                    item.kind === TimetableItemKind.LECTURE
                                        ? item.data.name
                                        : item.data.block_name,
                                )
                                .join(", ")}
                            isOpen={true}
                            onClose={closeMobileLectureModal}
                            fullScreen={true}
                            header={false}
                        >
                            <LectureDetailSection
                                addLectures={addLectures}
                                removeLectures={handleDeleteLecture}
                                onMobileModalClose={closeMobileLectureModal}
                                currentTimetableId={currentTimetableId}
                                timetableItems={currentTimetableItems}
                            />
                        </Modal>
                    )}
                </>
            ) : (
                // 2열 및 4열 화면
                <>
                    <SearchAreaWrapper
                        direction={isTwoColumn ? "column-reverse" : "row"}
                        align="flex-start"
                        gap={12}
                        ref={searchAreaRef}
                    >
                        {isTwoColumn && (
                            <UtilButtonsArea>
                                <UtilButtonsSubSection
                                    timetableName={currentTimetableName}
                                    timetableItems={currentTimetableItems}
                                    year={year}
                                    semester={semesterEnum}
                                />
                            </UtilButtonsArea>
                        )}
                        {/*과목 목록 영역*/}
                        <LectureListArea>
                            <LectureListSection
                                timetableItems={currentTimetableItems}
                                addLectures={addLectures}
                                onLectureSelect={handleLectureSelect}
                            />
                        </LectureListArea>
                        {!isTwoColumn && <StyledDivider direction="column" />}
                        {/*과목 정보 영역*/}
                        <LectureInfoArea>
                            {isCustomBlockSectionOpen ? (
                                <CustomBlockSection {...customBlockEditorProps} />
                            ) : (
                                <LectureDetailSection
                                    timetableItems={currentTimetableItems}
                                    addLectures={addLectures}
                                    removeLectures={handleDeleteLecture}
                                />
                            )}
                        </LectureInfoArea>
                    </SearchAreaWrapper>
                    <TimetableColumn direction="column" gap={0}>
                        <ContentsAreaWrapper
                            ref={timetableAreaRef}
                            direction="column"
                            gap={0}
                            align="stretch"
                            style={{ overflowX: "hidden" }}
                            flex="1 1 auto"
                        >
                            {/* 시간표 탭 */}
                            <TabButtonRow
                                duplicateTimetable={cloneTimetable}
                                isCloning={isCloning}
                                timetablesQuery={timetables}
                                homeTimetableId={homeTimetableId}
                            />
                            <Block
                                direction={isTwoColumn ? "column" : "row"}
                                gap={isTwoColumn ? 12 : 16}
                                align="stretch"
                                justify="flex-start"
                                flex="1 0 0"
                            >
                                <TimetableArea direction="column" gap={0} align="stretch">
                                    <CustomTimeTableGrid
                                        cellWidth={isTwoColumn ? undefined : "125px"}
                                        timetableItems={currentTimetableItems}
                                        needItemDeletable={canDeleteItem}
                                        onItemSelect={handleItemSelect}
                                        onItemHover={handleItemHover}
                                        onItemLeave={handleItemLeave}
                                        onItemDelete={handleDeleteItem}
                                        isCustomBlockSectionOpen={
                                            isCustomBlockSectionOpen
                                        }
                                        flashItemKeys={flashItemKeys ?? undefined}
                                        hoveredItems={hoveredItems}
                                        selectedItems={selectedItems}
                                        timeFilter={gridTimeFilter}
                                        customBlockDraftTimes={customBlockDraftTimes}
                                        setTimeFilter={setGridTimeFilter}
                                    />
                                </TimetableArea>
                                {!isTwoColumn && <StyledDivider direction="column" />}
                                {/*시간표 정보 영역*/}
                                <TimetableInfoArea>
                                    <TimetableInfoSection
                                        compact={isTwoColumn}
                                        timetableItems={currentTimetableItems}
                                    />
                                </TimetableInfoArea>
                            </Block>
                        </ContentsAreaWrapper>
                    </TimetableColumn>
                </>
            )}
        </TimetableWrapper>
    )
}
