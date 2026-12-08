package com.maglev.engine.service

/**
 * Every word the download notifications show, with no Android types so JVM tests can check them (the twin of
 * `QueueText` for the video queue). The model decides which line applies; this object only spells it.
 */
object DownloadNoticeText {
    /** U+00B7 with a space each side, the separator in every line. */
    const val SEP = " · "
    private const val ELLIPSIS = "…"
    private const val UP = "↑"
    private const val DOWN = "↓"

    /** Longest name shown in a row before it is cut in the middle. */
    const val NAME_MAX = 40

    const val OPEN_MAGLEV = "פתח את Maglev"
    const val OPEN = "פתח"
    const val PAUSE_ALL = "השהה הכול"
    const val RESUME_ALL = "המשך הכול"
    const val STOP_BOOST = "עצור מצב Boost"
    const val UNLOCK_TO_SEE_MORE = "בטל נעילה כדי לראות עוד"
    const val EACH_HAS_OWN = "לכל אחת התראה משלה"

    /** The same text the app shows (`SpeedText`, twin of `formatSpeed`). */
    fun speed(bps: Long): String = SpeedText.format(bps)

    /** "12 min" style, without the word "left". Null when unknown. */
    fun eta(secs: Long): String? = when {
        secs < 0 -> null
        secs < 60 -> "פחות מדקה"
        secs < 3600 -> "${(secs + 59) / 60} דק׳"
        secs < 86_400 -> {
            val h = secs / 3600
            val m = (secs % 3600) / 60
            if (m == 0L) "$h שע׳" else "$h שע׳ $m דק׳"
        }
        else -> "${secs / 86_400} י׳ ${(secs % 86_400) / 3600} שע׳"
    }

    /** "about 4 min left"; "under 1 min left" is already approximate, so it takes no "about". Null when unknown. */
    fun etaAbout(secs: Long): String? {
        val e = eta(secs) ?: return null
        return if (secs < 60) "נשארו $e" else "נשארו כ-$e"
    }

    /**
     * A name longer than [NAME_MAX] is cut in the middle so the extension stays: the result is exactly [NAME_MAX]
     * characters. A surrogate pair is never split.
     */
    fun cutName(name: String, max: Int = NAME_MAX): String {
        if (name.length <= max) return name
        val keep = max - 1
        var head = (keep + 1) / 2
        var tail = keep - head
        if (head > 0 && Character.isHighSurrogate(name[head - 1])) head--
        if (tail > 0 && Character.isLowSurrogate(name[name.length - tail])) tail--
        return name.substring(0, head) + ELLIPSIS + name.substring(name.length - tail)
    }

    // region summary

    /** One download: the name is the title. */
    fun oneText(pct: Int, bps: Long, etaSecs: Long): String = listOfNotNull(
        if (pct >= 0) "$pct%" else null,
        speed(bps),
        eta(etaSecs)?.let { "נשארו $it" },
    ).joinToString(SEP)

    /** "3 on the way · 12.4 MB/s · about 4 min left". */
    fun severalTitle(count: Int, bps: Long, etaSecs: Long): String =
        listOfNotNull("$count בדרך", speed(bps), etaAbout(etaSecs)).joinToString(SEP)

    /** "2 on the way · 1 saved". */
    fun savedTitle(onWay: Int, saved: Int): String = "$onWay בדרך$SEP$saved נשמרו"

    /** "9.1 MB/s · about 3 min left". */
    fun speedEtaText(bps: Long, etaSecs: Long): String =
        listOfNotNull(speed(bps), etaAbout(etaSecs)).joinToString(SEP)

    /** "1 on the way · 1 seeding · 1 reading", with any 0 part left out and a saved count last. */
    fun mixedTitle(onWay: Int, seeding: Int, reading: Int, saved: Int): String = listOfNotNull(
        if (onWay > 0) "$onWay בדרך" else null,
        if (seeding > 0) "$seeding משתפים" else null,
        if (reading > 0) "$reading נקראים" else null,
        if (saved > 0) "$saved נשמרו" else null,
    ).joinToString(SEP)

    /** "2.1 MB/s down · 180 KB/s up"; empty when nothing moves. */
    fun mixedText(downBps: Long, upBps: Long): String = listOfNotNull(
        if (downBps > 0) "${speed(downBps)} הורדה" else null,
        if (upBps > 0) "${speed(upBps)} העלאה" else null,
    ).joinToString(SEP)

    fun everyOwnTitle(count: Int): String = "$count בדרך"

    // endregion

    // region rows

    fun rowDownloading(name: String, pct: Int, bytesSoFar: Long): String =
        cutName(name) + SEP + (if (pct >= 0) "$pct%" else CompletionPolicy.size(bytesSoFar))

    fun rowSeeding(name: String, upBps: Long): String = cutName(name) + SEP + "משתף $UP ${speed(upBps)}"
    fun rowReading(host: String): String = cutName(host) + SEP + "קורא$ELLIPSIS"
    fun rowQueued(name: String): String = cutName(name) + SEP + "ממתין"
    fun rowChecking(name: String): String = cutName(name) + SEP + "בודק$ELLIPSIS"
    fun rowLooking(name: String): String = cutName(name) + SEP + "מחפש מידע$ELLIPSIS"
    fun moreRow(count: Int): String = "+$count נוספים"

    // endregion

    // region states with no downloads on the way

    /**
     * Nothing runs and something waits on a rule. It wins over a pause by you: those downloads go on by themselves, which
     * is the news, and a download you paused by hand stays paused whatever this notification says.
     */
    private fun rulesOnly(s: TransferSummary) = s.busy == 0 && s.pausedByRules > 0

    internal fun reasonLabel(reason: String?): String = when (reason) {
        "battery" -> "הסוללה"
        "charging_only" -> "טעינה"
        "storage_full" -> "מקום פנוי"
        "storage_unavailable" -> "כרטיס ה-SD"
        "network_unvalidated" -> "אינטרנט"
        "vpn_required" -> "VPN"
        else -> "Wi-Fi"
    }

    /**
     * The title for every state the new lines above don't cover: seeding only, paused, waiting on a rule, the schedule,
     * checking, looking for info, waiting for a slot. The same words as before the summary was redone.
     */
    fun stateTitle(s: TransferSummary): String {
        val name = s.primaryName?.takeIf { it.isNotBlank() } ?: "הורדה"
        return when {
            s.downloading == 1 -> name
            s.downloading > 1 -> "$name +${s.downloading - 1} נוספים"
            s.seeding > 0 -> if (s.seeding == 1) "משתף torrent אחד" else "משתף ${s.seeding} torrents"
            rulesOnly(s) && s.ruleReason == "seed_metered" -> "מושהה: השיתוף ממתין ל-Wi-Fi"
            rulesOnly(s) && s.ruleReason == "storage_full" -> StorageGuard.PAUSED_TITLE
            rulesOnly(s) -> "מושהה: ממתין ל${reasonLabel(s.ruleReason)}"
            s.busy == 0 && s.pausedBySchedule > 0 -> "השהיה מתוזמנת"
            s.busy == 0 && s.pausedByUser > 0 -> if (s.pausedByUser == 1) "מושהה · הורדה אחת" else "מושהה · ${s.pausedByUser} הורדות"
            else -> "Maglev"
        }
    }

    /** "3 downloads will go on by themselves". */
    fun goOnByThemselves(count: Int): String =
        if (count == 1) "הורדה אחת תמשיך מעצמה" else "$count הורדות ימשיכו מעצמן"

    /** Empty string means no content text. */
    fun stateText(s: TransferSummary): String = when {
        s.downloading == 1 -> oneText(s.downloadingPct, s.downBps, s.primaryEtaSecs)
        s.downloading > 1 -> "${s.downloading} מורידים$SEP$DOWN ${speed(s.downBps)}"
        s.seeding > 0 -> "$UP ${speed(s.upBps)}"
        rulesOnly(s) && s.ruleReason == "storage_full" -> StorageGuard.PAUSED_TEXT
        rulesOnly(s) && s.ruleReason == "vpn_required" -> "הפעל את ה-VPN כדי להמשיך"
        rulesOnly(s) -> goOnByThemselves(s.pausedByRules)
        s.busy == 0 && s.pausedBySchedule > 0 -> s.scheduleResumeAt?.let { "ממשיך $it" } ?: ""
        s.lookingForInfo -> "מחפש מידע על torrent$ELLIPSIS"
        s.checking > 0 -> "בודק קבצים$ELLIPSIS"
        s.queued > 0 -> "ממתין למקום פנוי"
        // Resume all starts only what Pause all stopped, so it is offered (and named) only when Pause all stopped something.
        s.pausedByAll > 0 -> "הקש על \"המשך הכול\" כדי להמשיך"
        else -> ""
    }

    // endregion

    // region followed items' own notices

    const val PAUSE = "השהה"
    const val RESUME = "המשך"
    const val CANCEL = "ביטול"
    const val CHILD_QUEUED = "ממתין למקום פנוי"
    const val CHILD_CHECKING = "בודק קבצים$ELLIPSIS"
    const val CHILD_LOOKING = "מחפש מידע$ELLIPSIS"
    const val CHILD_FINISHING = "מסיים את הקובץ$ELLIPSIS"

    /** "Paused · 45%"; just "Paused" when the size is unknown. */
    fun childPaused(pct: Int): String = if (pct >= 0) "מושהה$SEP$pct%" else "מושהה"

    /** "Waiting for Wi-Fi · 45%": a rule holds it and it goes on by itself. */
    fun childWaitingRule(reason: String?, pct: Int): String {
        val w = "ממתין ל${reasonLabel(reason)}"
        return if (pct >= 0) "$w$SEP$pct%" else w
    }

    // endregion

    // region lock screen (public versions)

    /** "3 on the way · 12.4 MB/s": no names. */
    fun publicOnWay(count: Int, bps: Long): String = "$count בדרך$SEP${speed(bps)}"

    /** A followed or child notification. */
    fun publicChild(pct: Int): String = if (pct >= 0) "הורדה אחת$SEP$pct%" else "הורדה אחת"

    // endregion

    // region batch done

    /** The sound line. [stopped] and [paused] are the batch's items that didn't make it. */
    fun batchTitle(saved: List<String>, stopped: Int, paused: Int): String = when {
        stopped == 0 && paused == 0 && saved.size == 1 -> saved[0]
        stopped == 0 && paused == 0 -> "הכול נשמר$SEP${saved.size} קבצים"
        else -> listOfNotNull(
            "${saved.size} נשמרו",
            if (stopped > 0) "$stopped נעצרו" else null,
            if (paused > 0) "$paused הושהו" else null,
        ).joinToString(SEP)
    }

    /** "Saved · 1.4 GB" for one file, else the names, comma-separated. */
    fun batchText(saved: List<String>, sizeBytes: Long, single: Boolean): String =
        if (single) (if (sizeBytes > 0) "נשמר$SEP${CompletionPolicy.size(sizeBytes)}" else "נשמר") else saved.joinToString(", ")

    /** The notice for a finished file that could not be moved into the person's folder. Same words as the row. */
    const val COPY_FAILED = "לא ניתן היה לשמור בתיקייה שלך. בחר את התיקייה שוב בהגדרות האחסון."
    const val STORAGE_SETTINGS = "הגדרות אחסון"

    /** Names in the expanded view: up to 5. */
    const val BATCH_LINES = 5

    fun batchPublic(savedCount: Int, allSaved: Boolean): String = when {
        savedCount == 1 -> "קובץ אחד נשמר"
        allSaved -> "הכול נשמר$SEP$savedCount קבצים"
        else -> "$savedCount קבצים נשמרו"
    }

    // endregion
}
