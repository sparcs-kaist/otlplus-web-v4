import { useEffect, useState } from "react"

import styled from "@emotion/styled"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"

import FlexWrapper from "@/common/primitives/FlexWrapper"
import Typography from "@/common/primitives/Typography"
import type { OverlapFriend } from "@/common/schemas/friend"
import { useAPI } from "@/utils/api/useAPI"

const Groups = styled(FlexWrapper)`
    width: 100%;
    min-height: 135px;
    flex-shrink: 0;
`

const Chips = styled(FlexWrapper)`
    flex-wrap: wrap;
`

const EmptyNotice = styled(Typography)`
    min-height: 28px;
    padding: 5px 16px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    text-align: left;
`

const Chip = styled.button`
    min-height: 28px;
    padding: 5px 16px;
    border: 0;
    border-radius: 16px;
    max-width: 100%;
    overflow-wrap: anywhere;
    background: ${({ theme }) => theme.colors.Background.Block.default};
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;

    &:focus-visible {
        outline: 2px solid ${({ theme }) => theme.colors.Highlight.default};
        outline-offset: 2px;
    }
`

type ClassifiedFriend = OverlapFriend & { description: string }

export function LectureFriendOverlapsLoading() {
    const { t } = useTranslation()

    return (
        <Groups direction="column" gap={24} align="stretch" aria-busy="true">
            <Typography type="Small" color="Text.placeholder" role="status">
                {t("friends.loadingOverlaps")}
            </Typography>
        </Groups>
    )
}

function FriendGroup({ title, friends }: { title: string; friends: ClassifiedFriend[] }) {
    const { t } = useTranslation()
    const navigate = useNavigate()
    return (
        <FlexWrapper direction="column" gap={10} align="stretch">
            <Typography type="NormalBold" color="Text.default">
                {title}
            </Typography>
            {friends.length ? (
                <Chips direction="row" gap={6}>
                    {friends.map((friend) => {
                        const params = new URLSearchParams({
                            friendId: String(friend.id),
                            year: String(friend.timetable.year),
                            semester: String(friend.timetable.semester),
                        })
                        return (
                            <Chip
                                key={friend.id}
                                type="button"
                                title={friend.description}
                                aria-description={friend.description}
                                onClick={() => navigate(`/friends?${params}`)}
                            >
                                <Typography type="Normal" color="Text.light">
                                    {friend.name}
                                </Typography>
                            </Chip>
                        )
                    })}
                </Chips>
            ) : (
                <EmptyNotice type="Normal" color="Text.disable">
                    {t("friends.nobody")}
                </EmptyNotice>
            )}
        </FlexWrapper>
    )
}

export default function LectureFriendOverlaps({
    lectureId,
    delayMs = 0,
}: {
    lectureId: number
    delayMs?: number
}) {
    const [ready, setReady] = useState(false)
    useEffect(() => {
        if (!delayMs) return
        const timer = setTimeout(() => setReady(true), delayMs)
        return () => clearTimeout(timer)
    }, [delayMs])

    if (delayMs && !ready) return <LectureFriendOverlapsLoading />
    return <LectureFriendGroups lectureId={lectureId} />
}

function LectureFriendGroups({ lectureId }: { lectureId: number }) {
    const { t } = useTranslation()
    const { query } = useAPI("GET", `/friends/lectures/${lectureId}/overlaps`, {})

    if (query.isPending) return <LectureFriendOverlapsLoading />

    return (
        <Groups direction="column" gap={24} align="stretch">
            {query.isError ? (
                <Typography type="Small" color="Highlight.default" role="alert">
                    {t("friends.loadError")}
                </Typography>
            ) : (
                <>
                    <FriendGroup
                        title={t("friends.currentLectureFriends")}
                        friends={(query.data?.sameLecture ?? []).map((friend) => ({
                            ...friend,
                            description: t("friends.sameLecture"),
                        }))}
                    />
                    <FriendGroup
                        title={t("friends.pastLectureFriends")}
                        friends={(query.data?.sameCourseOtherSemester ?? []).map(
                            (friend) => ({
                                ...friend,
                                description: t("friends.sameCourseOtherSemester"),
                            }),
                        )}
                    />
                </>
            )}
        </Groups>
    )
}
