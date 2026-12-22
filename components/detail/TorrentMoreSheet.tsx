import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import type { TorrentState } from 'maglev-engine';
import { IconActionRow, ListRow, Sheet, Toggle } from '../ui';
import { spacing } from '../../constants/theme';
import { entrySubtitle, type EntryMode } from '../subtitles/flow';
import { FIND_SUBTITLES } from '../../utils/subtitles/copy';
import { filesMissingCopy, notificationsCopy } from '../../constants/copy';

interface Props {
  visible: boolean;
  onClose: () => void;
  state: TorrentState;
  onCopyMagnet: () => void;
  onShareMagnet: () => void;
  onSaveTorrent: () => void;
  onSpeedLimit: () => void;
  onMove: () => void;
  /** Short summary of the per-torrent limit, or undefined when none is set. */
  limitSummary?: string;
  onDelete: () => void;
  /** Opens the Fix problems sheet (the caller closes this menu first). */
  onFixProblems: () => void;
  /** Find subtitles…: finished with exactly one video. Default hidden. */
  subtitles?: EntryMode;
  onFindSubtitles?: () => void;
  /** Show in notifications: left out unless the torrent is unfinished. */
  follow?: { on: boolean; onChange: (on: boolean) => void };
  /** "Stop when done" for this torrent: `on` is what applies to it, `own` is true when it differs from Settings. */
  stopWhenDone?: { on: boolean; own: boolean; onChange: (on: boolean) => void };
  /** The ⋮ button that opened this sheet: TalkBack focus goes back to it on close. */
  returnFocusRef?: React.RefObject<any>;
}

/** Detail overflow: three quick actions (Open folder and the file's Share are the page's own buttons; Share magnet sends the link, so it works mid-download), then the settings-like rows, then Fix problems. */
export function TorrentMoreSheet({
  visible,
  onClose,
  returnFocusRef,
  state,
  onCopyMagnet,
  onShareMagnet,
  onSaveTorrent,
  onSpeedLimit,
  onMove,
  limitSummary,
  onDelete,
  onFixProblems,
  subtitles = 'hidden',
  onFindSubtitles,
  follow,
  stopWhenDone,
}: Props) {
  const busy = state === 'CHECKING' || state === 'INITIALIZING' || state === 'MOVING';
  const styles = useMemo(() => makeStyles(), []);
  return (
    <Sheet visible={visible} onClose={onClose} title="אפשרויות torrent" returnFocusRef={returnFocusRef}>
      <IconActionRow
        actions={[
          { key: 'share', icon: 'share', label: "שתף קישור magnet", onPress: onShareMagnet },
          { key: 'copy', icon: 'magnet', label: 'העתק קישור magnet', onPress: onCopyMagnet },
          { key: 'delete', icon: 'trash', label: "מחק", destructive: true, onPress: onDelete },
        ]}
      />
      <ListRow title="מגבלת מהירות" value={limitSummary ?? 'ללא הגבלה'} icon="speed-limit" onPress={onSpeedLimit} />
      {follow ? (
        <ListRow
          title={notificationsCopy.followTitle}
          subtitle={notificationsCopy.followBody}
          icon="bell"
          accessory={<Toggle value={follow.on} onValueChange={follow.onChange} accessibilityLabel={notificationsCopy.followTitle} />}
        />
      ) : null}
      {stopWhenDone ? (
        <ListRow
          title="הפסק שיתוף בסיום"
          subtitle={stopWhenDone.own ? "רק ל-torrent הזה" : "כמו בהגדרות"}
          icon="upload"
          accessory={<Toggle value={stopWhenDone.on} onValueChange={stopWhenDone.onChange} accessibilityLabel="הפסק שיתוף בסיום" />}
        />
      ) : null}
      <ListRow
        title="העבר ל…"
        subtitle={state === 'MOVING' ? "מועבר עכשיו" : busy ? "המתן לסיום השלב הנוכחי" : undefined}
        icon="move"
        disabled={busy}
        onPress={onMove}
      />
      {subtitles !== 'hidden' ? (
        <ListRow
          title={FIND_SUBTITLES}
          subtitle={entrySubtitle(subtitles)}
          icon="file-doc"
          disabled={subtitles !== 'enabled'}
          onPress={onFindSubtitles}
        />
      ) : null}
      <ListRow
        title="שמור קובץ torrent"
        subtitle={state === 'INITIALIZING' ? "זמין אחרי שפרטי ה-torrent נטענים" : undefined}
        icon="file"
        disabled={state === 'INITIALIZING' || state === 'MOVING'}
        onPress={onSaveTorrent}
      />
      <View style={styles.gap} />
      <ListRow title="תקן בעיות…" icon="recheck" onPress={onFixProblems} />
    </Sheet>
  );
}

interface FixProps {
  visible: boolean;
  onClose: () => void;
  state: TorrentState;
  /** Whole seconds until "Find more peers" is allowed again, or 0. */
  retryInSecs: number;
  onRecheck: () => void;
  onReannounce: () => void;
  /** The SD card is gone, so Recheck is off. */
  storageGone?: boolean;
  /** Files were deleted outside Maglev: a recheck downloads them again, and the row says so. */
  filesMissing?: boolean;
}

/** Second sheet of the torrent menu: Recheck files and Find more peers. */
export function FixProblemsSheet({ visible, onClose, state, retryInSecs, onRecheck, onReannounce, storageGone = false, filesMissing = false }: FixProps) {
  const canReannounce = state === 'DOWNLOADING' || state === 'SEEDING';
  const waiting = canReannounce && retryInSecs > 0;
  const peersSubtitle = waiting
    ? `נסה שוב בעוד ${retryInSecs} שנ׳`
    : canReannounce
      ? "שואל את ה-trackers שוב עכשיו"
      : "זמין בזמן הורדה או שיתוף";
  return (
    <Sheet visible={visible} onClose={onClose} title="תקן בעיות" subtitle="השתמש בהן כשהורדה תקועה או שקובץ נראה לא תקין.">
      <ListRow
        title="בדוק קבצים מחדש"
        subtitle={storageGone ? "כרטיס ה-SD לא נמצא." : filesMissing ? filesMissingCopy.recheckHint : "בודק כל חלק מול ה-torrent"}
        icon="recheck"
        disabled={state === 'INITIALIZING' || state === 'CHECKING' || state === 'MOVING' || storageGone}
        onPress={onRecheck}
      />
      <ListRow title="מצא עוד peers" subtitle={peersSubtitle} icon="reannounce" disabled={!canReannounce || waiting} onPress={onReannounce} />
    </Sheet>
  );
}

const makeStyles = () => StyleSheet.create({ gap: { height: spacing.sm } });
