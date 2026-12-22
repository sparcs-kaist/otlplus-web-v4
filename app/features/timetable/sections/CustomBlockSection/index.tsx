import { memo, useCallback, useEffect, useRef, useState } from "react"

import { useTheme } from "@emotion/react"
import styled from "@emotion/styled"
import Close from "@mui/icons-material/Close"
import Delete from "@mui/icons-material/Delete"
import { useTranslation } from "react-i18next"

import Button from "@/common/components/Button"
import TextInput from "@/common/components/search/TextInput"
import TimeFilterArea from "@/common/components/search/TimeFilterArea"
import { TimetableItemKind } from "@/common/enum/timetableItemKind"
import FlexWrapper from "@/common/primitives/FlexWrapper"
import Icon from "@/common/primitives/Icon"
import { IconButton } from "@/common/primitives/IconButton"
import TextInputArea from "@/common/primitives/TextInputArea"
import Typography from "@/common/primitives/Typography"
import type { CustomBlock } from "@/common/schemas/customBlock"
import type { TimeBlock } from "@/common/schemas/timeblock"
import type { TimetableItem } from "@/common/schemas/timetableItem"
import { useTimetableUIStore } from "@/features/timetable/store/useTimetableUIStore"
import { hasInternalTimeOverlap } from "@/utils/timetable/timetableItems"

const CustomBlockSectionInner = styled(FlexWrapper)`
    ::-webkit-scrollbar {
        display: none;
        width: 0;
    }
`

const FieldLabel = styled(Typography)`
    flex-shrink: 0;
    min-width: 3em;
    white-space: nowrap;
`

interface CustomBlockSectionProps {
    addCustomBlock: (data: Omit<CustomBlock, "id">) => Promise<boolean>
    updateCustomBlock: (id: number, data: Omit<CustomBlock, "id">) => Promise<boolean>
    removeItems: (items: TimetableItem[]) => Promise<boolean>
    isPending: boolean
    /** 편집기가 닫힐 때(X·Escape·저장·삭제) 추가로 실행할 동작 */
    onClose?: () => void
}

function CustomBlockSection({
    addCustomBlock,
    updateCustomBlock,
    removeItems,
    isPending,
    onClose,
}: CustomBlockSectionProps) {
    const { t } = useTranslation()
    const theme = useTheme()

    const currentTimetableId = useTimetableUIStore((s) => s.currentTimetableId)
    const currentTimetableName = useTimetableUIStore((s) => s.currentTimetableName)
    const customBlock = useTimetableUIStore((s) => s.selectedCustomBlock)
    const setSelectedCustomBlock = useTimetableUIStore((s) => s.setSelectedCustomBlock)
    const setIsCustomBlockSectionOpen = useTimetableUIStore(
        (s) => s.setIsCustomBlockSectionOpen,
    )
    const timeBlock = useTimetableUIStore((s) => s.customBlockTimeInput)
    const setTimeBlock = useTimetableUIStore((s) => s.setCustomBlockTimeInput)

    const [title, setTitle] = useState(customBlock?.block_name ?? "")
    const [place, setPlace] = useState(customBlock?.place ?? "")
    const [times, setTimes] = useState<TimeBlock[]>(() =>
        customBlock ? customBlock.times : timeBlock ? [timeBlock] : [],
    )
    const consumedTimeBlock = useRef(timeBlock)
    const setCustomBlockDraftTimes = useTimetableUIStore(
        (s) => s.setCustomBlockDraftTimes,
    )

    useEffect(() => {
        setCustomBlockDraftTimes(times)
    }, [setCustomBlockDraftTimes, times])

    useEffect(
        () => () => {
            setCustomBlockDraftTimes([])
            setTimeBlock(null)
        },
        [setCustomBlockDraftTimes, setTimeBlock],
    )

    const closeEditor = useCallback(() => {
        const { selectedItems, setSelectedItems } = useTimetableUIStore.getState()
        const single = selectedItems.length === 1 ? selectedItems[0] : undefined
        if (
            single?.kind === TimetableItemKind.CUSTOM &&
            single.data.id === customBlock?.id
        ) {
            setSelectedItems([])
        }
        setIsCustomBlockSectionOpen(false)
        setSelectedCustomBlock(null)
        setTimeBlock(null)
        onClose?.()
    }, [
        customBlock?.id,
        onClose,
        setIsCustomBlockSectionOpen,
        setSelectedCustomBlock,
        setTimeBlock,
    ])

    useEffect(() => {
        setTitle(customBlock?.block_name ?? "")
        setPlace(customBlock?.place ?? "")
        const currentTime = useTimetableUIStore.getState().customBlockTimeInput
        consumedTimeBlock.current = currentTime
        setTimes(customBlock ? customBlock.times : currentTime ? [currentTime] : [])
    }, [customBlock, currentTimetableId])

    useEffect(() => {
        if (consumedTimeBlock.current === timeBlock) return
        consumedTimeBlock.current = timeBlock
        if (!timeBlock || isPending) return
        setTimes((previous) =>
            previous.some(
                (time) =>
                    time.day === timeBlock.day &&
                    time.begin === timeBlock.begin &&
                    time.end === timeBlock.end,
            )
                ? previous
                : [...previous, timeBlock],
        )
    }, [timeBlock, isPending])

    const validate = useCallback(() => {
        if (!title.trim()) {
            alert(t("timetable.customBlock.errorNameRequired"))
            return false
        }
        if (!times.length || times.some((time) => time.begin >= time.end)) {
            alert(t("timetable.customBlock.errorTimeInvalid"))
            return false
        }
        if (hasInternalTimeOverlap(times)) {
            alert(t("timetable.customBlock.errorTimeOverlap"))
            return false
        }
        return true
    }, [t, times, title])

    const closeAfterSuccess = useCallback(() => {
        const current = useTimetableUIStore.getState()
        if (
            current.currentTimetableId === currentTimetableId &&
            (current.isCustomBlockSectionOpen
                ? current.selectedCustomBlock?.id === customBlock?.id
                : current.selectedItems.length === 0)
        ) {
            closeEditor()
        }
    }, [closeEditor, currentTimetableId, customBlock?.id])

    const handleSubmit = useCallback(async () => {
        if (isPending || !times[0] || !validate()) return
        const data = {
            block_name: title.trim(),
            place: place.trim(),
            times,
        }
        const saved = customBlock
            ? await updateCustomBlock(customBlock.id, data)
            : await addCustomBlock(data)
        if (saved) closeAfterSuccess()
    }, [
        addCustomBlock,
        closeAfterSuccess,
        customBlock,
        isPending,
        place,
        times,
        title,
        updateCustomBlock,
        validate,
    ])

    const handleDelete = useCallback(async () => {
        if (!customBlock || isPending) return
        if (await removeItems([{ kind: TimetableItemKind.CUSTOM, data: customBlock }]))
            closeAfterSuccess()
    }, [closeAfterSuccess, customBlock, isPending, removeItems])

    const canSubmit = Boolean(title.trim() && times.length && !isPending)

    return (
        <CustomBlockSectionInner
            direction="column"
            gap={0}
            align="stretch"
            justify="stretch"
            flex="1 1 auto"
            onKeyDown={(event) => {
                if (event.nativeEvent.isComposing || event.keyCode === 229) return
                if (event.key === "Escape") {
                    event.preventDefault()
                    event.stopPropagation()
                    closeEditor()
                } else if (
                    event.key === "Enter" &&
                    event.target instanceof HTMLInputElement
                ) {
                    event.preventDefault()
                    event.stopPropagation()
                    void handleSubmit()
                }
            }}
        >
            <FlexWrapper direction="column" padding="12px" gap={12} align="space-between">
                <FlexWrapper direction="column" gap={12} align="stretch" flex="1 1 auto">
                    <FlexWrapper
                        direction="row"
                        gap={0}
                        justify="space-between"
                        align="center"
                    >
                        <TextInput
                            placeholder={t("timetable.customBlock.name")}
                            disabled={isPending}
                            value={title}
                            handleChange={setTitle}
                            style={{ fontSize: "20px", paddingLeft: "0px" }}
                        />
                        <FlexWrapper direction="row" gap={0}>
                            <IconButton
                                aria-label="Delete custom block"
                                styles={customBlock ? undefined : { display: "none" }}
                                onClick={
                                    customBlock && !isPending
                                        ? () => void handleDelete()
                                        : undefined
                                }
                            >
                                <Icon
                                    size={20}
                                    color={theme.colors.Text.default}
                                    onClick={() => {}}
                                >
                                    <Delete />
                                </Icon>
                            </IconButton>
                            <IconButton
                                aria-label="Close custom block editor"
                                onClick={closeEditor}
                            >
                                <Icon
                                    size={20}
                                    color={theme.colors.Text.default}
                                    onClick={() => {}}
                                >
                                    <Close />
                                </Icon>
                            </IconButton>
                        </FlexWrapper>
                    </FlexWrapper>
                    <FlexWrapper direction="row" gap={10}>
                        <FieldLabel type="NormalBold" color="Text.light">
                            {t("timetable.customBlock.timetable")}
                        </FieldLabel>
                        <Typography type="NormalMedium" color="Highlight.default">
                            {currentTimetableName}
                        </Typography>
                    </FlexWrapper>
                    <FlexWrapper direction="row" gap={10} align="flex-start">
                        <FieldLabel type="NormalBold" color="Text.light">
                            {t("timetable.customBlock.time")}
                        </FieldLabel>
                        <FlexWrapper
                            direction="column"
                            gap={8}
                            align="stretch"
                            flex="1"
                            style={{ minWidth: 0 }}
                        >
                            {times.length === 0 ? (
                                <TimeFilterArea
                                    timeFilter={null}
                                    setTimeFilter={undefined}
                                />
                            ) : (
                                times.map((time, index) => (
                                    <TimeFilterArea
                                        key={index}
                                        timeFilter={time}
                                        disabled={isPending}
                                        removeLabel={t(
                                            "timetable.customBlock.removeTime",
                                            {
                                                index: index + 1,
                                            },
                                        )}
                                        setTimeFilter={() => {
                                            setTimes((previous) =>
                                                previous.filter(
                                                    (_, timeIndex) => timeIndex !== index,
                                                ),
                                            )
                                            setTimeBlock(null)
                                        }}
                                    />
                                ))
                            )}
                        </FlexWrapper>
                    </FlexWrapper>
                    <FlexWrapper direction="row" gap={10} align="center">
                        <FieldLabel type="NormalBold" color="Text.light">
                            {t("timetable.customBlock.place")}
                        </FieldLabel>
                        <TextInputArea
                            placeholder={t("timetable.customBlock.place")}
                            style={{ border: "1px solid #ccc", padding: "8px" }}
                            handleChange={setPlace}
                            disabled={isPending}
                            value={place}
                        />
                    </FlexWrapper>
                </FlexWrapper>
                <Button
                    role="button"
                    tabIndex={canSubmit ? 0 : -1}
                    aria-disabled={!canSubmit}
                    type={canSubmit ? "selected" : "disabled"}
                    onClick={() => void handleSubmit()}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault()
                            event.stopPropagation()
                            void handleSubmit()
                        }
                    }}
                    $isFlexRow={true}
                >
                    {t(
                        customBlock
                            ? "timetable.customBlock.save"
                            : "timetable.customBlock.add",
                    )}
                </Button>
            </FlexWrapper>
        </CustomBlockSectionInner>
    )
}

export default memo(CustomBlockSection)
