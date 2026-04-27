import { memo } from "react";
import { useHasUnread } from "../../lib/unreadStore";
import type { SessionListItem } from "../../types/message";
import DeleteButton from "../common/DeleteButton";
import SidebarListItem from "../common/SidebarListItem";

function formatDate(dateString: string): string {
	const date = new Date(dateString);
	const now = new Date();
	const isToday = date.toDateString() === now.toDateString();

	if (isToday) {
		return date.toLocaleTimeString(undefined, {
			hour: "2-digit",
			minute: "2-digit",
		});
	}
	return date.toLocaleDateString(undefined, {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	});
}

interface Props {
	session: SessionListItem;
	isActive: boolean;
	onSelect: (id: string) => void;
	onDelete: (id: string) => void;
}

const SessionItem = memo(function SessionItem({
	session,
	isActive,
	onSelect,
	onDelete,
}: Props) {
	const hasUnread = useHasUnread(session.id);

	return (
		<SidebarListItem
			title={
				<div className="flex items-center gap-2">
					<span className="truncate">{session.title}</span>
					{session.is_external && (
						<span className="shrink-0 text-[10px] bg-muted text-muted-foreground px-1 rounded uppercase font-medium">
							Ext
						</span>
					)}
				</div>
			}
			subtitle={formatDate(session.updated_at)}
			isActive={isActive}
			hasChanges={hasUnread}
			isRunning={session.state === "running"}
			onSelect={() => onSelect(session.id)}
			actions={
				!session.is_external && (
					<DeleteButton
						itemName={session.title}
						itemType="session"
						onDelete={() => onDelete(session.id)}
						confirmMessage={`Are you sure you want to delete "${session.title}"? This action cannot be undone.`}
					/>
				)
			}
		/>
	);
});

export default SessionItem;
