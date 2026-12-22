import React, { useEffect, useRef, useState } from "react"

import { useTheme } from "@emotion/react"
import styled from "@emotion/styled"
import ExpandLessIcon from "@mui/icons-material/ExpandLess"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"

import Icon from "@/common/primitives/Icon"
import { IconButton } from "@/common/primitives/IconButton"

interface ScrollableDropdownProps {
    options?: string[]
    zindex?: number
    disabledOptions?: number[]
    setSelectedOption: React.Dispatch<React.SetStateAction<number>>
    selectedOption: number
    isDetail?: boolean
}

const SelectedWrapper = styled.div`
    display: flex;
    flex-direction: row;
    padding: 8px 10px;
    color: ${({ theme }) => theme.colors.Highlight.default};
    font-size: 14px;
    font-weight: 400;
    line-height: 17.5;
    background-color: ${({ theme }) => theme.colors.Background.Section.default};
    border: 1px solid ${({ theme }) => theme.colors.Line.default};
    border-radius: 6px;
    height: 36px;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    &:hover {
        background-color: ${({ theme }) => theme.colors.Background.Button.highlight};
    }
`

const OptionCard = styled.div<{ disabled: boolean }>`
    display: flex;
    padding: 8px 12px;
    height: 36px;
    align-items: center;
    cursor: pointer;
    pointer-events: ${(props) => (props.disabled ? "none" : "all")};
    background-color: ${({ theme }) => theme.colors.Background.Section.default};
    &:hover {
        background-color: ${({ theme }) => theme.colors.Background.Section.transparent};
    }
`

const DropdownWrapper = styled.div<{ isExpand: boolean; width: number }>`
    width: ${({ width }) => `${width}px`};
    display: flex;
    flex-direction: column;
    border-radius: 6px;
    overflow: hidden;
`

const OptionScroll = styled.div<{
    zindex: number
    isDetail: boolean
}>`
    display: flex;
    flex-direction: column;
    height: ${(props) => (props.isDetail ? "100px" : "250px")};
    z-index: ${(props) => `${props.zindex}`};
    position: relative;
    width: 100%;
    overflow: scroll;
    overflow-x: hidden;
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
    border-left: 1px solid ${(props) => props.theme.colors.Line.default};
    border-right: 1px solid ${(props) => props.theme.colors.Line.default};
    border-bottom: 1px solid ${(props) => props.theme.colors.Line.default};
    background: ${(props) => props.theme.colors.Background.Section.default};

    &::-webkit-scrollbar {
        width: 0;
    }
`

const TextWrapper = styled.div<{ disabled: boolean; selected: boolean }>`
    line-height: 17.5px;
    font-size: 14px;
    color: ${(props) =>
        props.disabled
            ? props.theme.colors.Text.disable
            : props.theme.colors.Text.default};
`

const ScrollableDropdown: React.FC<ScrollableDropdownProps> = ({
    options = ["option1", "option2", "option3"],
    zindex = 10,
    disabledOptions = [],
    setSelectedOption,
    selectedOption,
    isDetail = true,
}) => {
    const theme = useTheme()
    const [isExpand, setIsExpand] = useState(false)

    const [maxWidth, setMaxWidth] = useState<number>(0)

    useEffect(() => {
        if (options.length > 0) {
            const canvas = document.createElement("canvas")
            const ctx = canvas.getContext("2d")
            if (!ctx) return
            ctx.font = "14px Pretendard, sans-serif"

            const longestWidth = Math.max(
                ...options.map((opt) => ctx.measureText(opt).width),
            )

            setMaxWidth(longestWidth + 50)
        }
    }, [options])

    const optionScrollRef = useRef<HTMLDivElement>(null)

    // 확대/축소와 관계없이 목록 안에서 선택된 항목의 위치로 스크롤한다.
    useEffect(() => {
        const list = optionScrollRef.current
        const selected = list?.children[selectedOption]
        if (list && selected instanceof HTMLElement) list.scrollTop = selected.offsetTop
    }, [selectedOption, isExpand, options])

    return (
        <DropdownWrapper isExpand={isExpand} width={maxWidth}>
            <SelectedWrapper
                onClick={() => {
                    setIsExpand(!isExpand)
                }}
            >
                {options[selectedOption]}
                <IconButton
                    onClick={() => {
                        setIsExpand(!isExpand)
                    }}
                    styles={{ padding: 0 }}
                >
                    <Icon
                        size={24}
                        color={theme.colors.Highlight.default}
                        onClick={() => {}}
                    >
                        {isExpand ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </Icon>
                </IconButton>
            </SelectedWrapper>
            {isExpand && (
                <OptionScroll ref={optionScrollRef} zindex={zindex} isDetail={isDetail}>
                    {options.map((option, index) => {
                        const disabled = disabledOptions.includes(index)
                        const selected = selectedOption == index
                        return (
                            <OptionCard
                                key={index}
                                onClick={() => {
                                    setSelectedOption(index)
                                    setIsExpand(false)
                                }}
                                disabled={disabled}
                            >
                                <TextWrapper disabled={disabled} selected={selected}>
                                    {option}
                                </TextWrapper>
                            </OptionCard>
                        )
                    })}
                </OptionScroll>
            )}
        </DropdownWrapper>
    )
}

const ScrollableDropdownMemo = React.memo(ScrollableDropdown, (prev, next) => {
    return (
        prev.options === next.options &&
        prev.zindex === next.zindex &&
        prev.disabledOptions === next.disabledOptions &&
        prev.selectedOption === next.selectedOption &&
        prev.isDetail === next.isDetail
    )
})

export default ScrollableDropdownMemo
