package com.maglev.engine.share

/** Card copy. Mirrors `quickShareCopy` in constants/copy.ts; scripts/test-quick-share.js keeps the two equal. */
object QuickShareText {
    const val GETTING_DETAILS = "מקבל פרטים…"
    const val MAGNET_NAME = "קישור magnet"
    const val TORRENT_NAME = "קובץ torrent"
    const val ADDING = "מוסיף…"
    const val SIZE_UNKNOWN = "גודל לא ידוע"
    const val SAVES_TO = "נשמר אל"
    const val DOWNLOAD = "הורד"
    const val DOWNLOAD_ANYWAY = "הורד בכל זאת"
    const val OPEN_IN_MAGLEV = "פתח ב-Maglev"
    const val FREE_UP_SPACE = "פנה מקום"
    const val FIND_VIDEOS = "מצא סרטונים בדף הזה"
    const val CLOSE = "סגור"
    const val CANCEL = "ביטול"
    const val WEB_PAGE = "זה דף אינטרנט, לא קובץ"
    const val CHECKING = "בודק את הקישור…"
    const val SERVER_BUSY = "השרת עסוק"
    const val COULD_NOT_CHECK = "לא ניתן היה לבדוק את הקישור הזה"
    const val TRY_AGAIN = "נסה שוב"
    const val PASTE_ANOTHER = "הדבק קישור אחר"

    /** The card's title over a share link's own words (`SHARE_*`, http_dl/share_link.rs), short enough for one line. */
    fun shareTitle(code: String): String = when (code) {
        "SHARE_PRIVATE" -> "קובץ פרטי"
        "SHARE_QUOTA" -> "יותר מדי הורדות היום"
        "SHARE_NOT_A_FILE" -> "זה אינו קישור להורדה"
        "SHARE_FOLDER" -> "זו תיקייה, לא קובץ"
        "SHARE_GONE" -> "לא ניתן למצוא את הקובץ"
        else -> "לא ניתן למצוא את הקובץ"
    }
    const val NO_LINK = "אין קישור במה ששיתפת"
    const val COPY_DETAILS = "העתק פרטים"
    const val DETAILS_COPIED = "הועתק. הדבק אותו בדוח הבאג שלך."
    const val ALREADY_IN = "כבר ב-Maglev"
    const val ADD_TO_QUEUE = "Add to queue"
    const val ADDED_TO_QUEUE = "Added to queue"
    const val ADDING_TO_QUEUE = "Adding to queue"
    const val ADDED = "נוסף ל-Maglev"
    const val ADDED_SERVICE_LATER = "נוסף ל-Maglev. יתחיל כשתפתח את האפליקציה."
    const val COULD_NOT_ADD = "לא ניתן היה להוסיף את זה. נסה שוב."
    const val ENGINE_FAILED = "Maglev לא הצליח להתחיל. פתח את האפליקציה ונסה שוב."

    /** The low-space line: the space to free, as formatted by the card. Mirrors `quickShareCopy.notEnoughSpace`. */
    fun notEnoughSpace(shortfall: String, othersPending: Boolean) =
        "אין מספיק מקום. פנה $shortfall כדי להוריד את זה." + if (othersPending) " ההורדות האחרות שלך תופסות את השאר." else ""

    /** A magnet sent to the default debrid service; it reaches the service a few seconds later. Mirrors `quickShareCopy.sendingTo`. */
    fun sendingTo(service: String) = "שולח אל $service"

    /** Some files of a share were skipped. [total] is how many the user shared. Mirrors `quickShareCopy.someKept`. */
    fun someKept(kept: Int, total: Int) = "נוספו $kept מתוך $total קבצים. את השאר לא ניתן היה לקרוא."

    // The Quick card for a video link. Mirrors `quickShareCopy.video`.
    const val EXPERIMENTAL = "ניסיוני"
    const val READING_VIDEO = "קורא את הסרטון…"
    const val LOOKING_FOR_VIDEO = "מחפש סרטון בדף הזה…"
    const val READING_PLAYLIST = "קורא את רשימת ההשמעה…"
    const val STILL_READING = "עדיין קורא. חלק מהאתרים לוקחים זמן."
    const val DOWNLOAD_AFTER_READ = "בחירה בהורדה שומרת את הקישור מיד אחרי קריאתו."
    const val GETTING_READY = "מכין את תמיכת הווידאו…"
    const val MORE_OPTIONS = "עוד אפשרויות"
    const val PICK_QUALITY = "בחר איכות"
    const val READ_THIS_VIDEO = "קרא את הסרטון הזה"
    const val PAGE_LINK_TITLE = "קישור לדף וידאו"
    const val PART_OF_PLAYLIST = "חלק מרשימת השמעה"
    const val GET_PLAYLIST = "קבל את רשימת ההשמעה"
    const val CHOOSE_VIDEOS = "בחר סרטונים"
    const val CHOOSE_SONGS = "בחר שירים"
    const val OPEN_IN_BROWSER = "פתח בדפדפן של Maglev"
    const val UPDATE_NOW = "עדכן עכשיו"
    const val ADDING_TO_MAGLEV = "מוסיף ל-Maglev"
    const val SLOW_TITLE = "האתר הזה לוקח יותר מדי זמן"
    const val SLOW_BODY = "Maglev ממשיך לנסות עוד קצת. אפשר גם לפתוח אותו בדפדפן של Maglev."
    const val PLAYLIST_TITLE = "הקישור הזה הוא רשימת השמעה"
    const val PLAYLIST_BODY = "בחר אילו סרטונים להוריד."
    const val TOO_LONG_BODY = "נסה שוב, או פתח אותו בדפדפן של Maglev."
    const val NO_SPACE_TITLE = "אין מספיק מקום לסרטון הזה"
    const val ALREADY_BODY = "הוא בהעברות."
    const val SHOW = "הצג"
    // Download right away: the bar, and the lines a card shows when the share opened it anyway. Mirrors
    // `quickShareCopy.bar` and `quickShareCopy.video` in constants/copy.ts.
    const val BAR_STARTS_LATER = "זה יתחיל כשתפתח את האפליקציה."
    const val BAR_ALREADY = "הסרטון הזה כבר נוסף"
    const val BAR_CANCELLED = "בוטל"
    const val UNDO = "בטל"
    const val ASK_HINT = "בחרת \"שאל בכל פעם\" עבור איכות הווידאו. כדי להוריד בלי הכרטיס הזה, בחר איכות ב\"הגדרות ← אתרי וידאו\"."
    const val CHANGE = "שנה"
    const val NEEDS_NOTIFICATIONS = "הורדה מיידית דורשת התראות. הפעל אותן בהגדרות."
    /** The bar's muted line before anything is read: the site and what will be saved, never a claim about the video. */
    fun barLine(site: String, what: String) = "$site · $what"
    const val STORAGE_TITLE = "Maglev לא יכול לשמור בתיקיית ההורדות שלך"
    const val STORAGE_BODY = "בחר את התיקייה שוב בהגדרות האחסון."
    const val OPEN_STORAGE = "הגדרות אחסון"

    // Sign-in for video sites. Mirrors `signInCopy` in constants/copy.ts (the card's words).
    const val NEEDS_TITLE_SHORT = "דורש את החשבון שלך"
    const val SIGN_IN_CAPTION = "פותח את הדפדפן של Maglev. חזור לכאן כשתסיים."
    const val TRY_WITH_ACCOUNT = "נסה שוב עם החשבון שלי"
    const val ANOTHER_ACCOUNT = "התחבר עם חשבון אחר"
    const val OTHER_WAYS = "השתמש בקובץ cookies"
    const val OPEN_COOKIES_FILE = "פתח קובץ cookies"
    const val OPEN_SETTINGS = "פתח הגדרות"
    const val OPEN = "פתח"
    const val YES = "כן"
    const val NO = "לא"
    const val YT_RISK = "שימוש בחשבון שלך להורדות רבות עלול לגרום ל-YouTube להגביל או לחסום אותו."
    const val PRIVATE_SIGN_IN_TITLE = "גלישה פרטית פועלת"
    const val PRIVATE_SIGN_IN_BODY = "בטלפון הזה, ההתחברות נמשכת רק עד שתצא מהדפדפן."
    fun signInTo(site: String) = "התחבר אל $site"
    fun signedInTo(site: String) = "מחובר אל $site"
    fun askNextTime(site: String) = "להשתמש בחשבון שלך ב-$site אוטומטית בפעם הבאה?"

    /** The site's name in a sentence, or "האתר הזה" when the read didn't name one. */
    private fun siteOr(site: String?) = site?.trim()?.takeIf { it.isNotEmpty() } ?: "האתר הזה"

    /** The quality line before the read: the setting, never a claim about the video. */
    fun upTo(quality: String) = "עד $quality"

    /** The Video | Audio switch. */
    const val SWITCH_LABEL = "שמור בתור"
    const val VIDEO = "וידאו"
    const val AUDIO = "שמע"
    const val PHOTO = "תמונה"
    /** On Photo: one photo with its size when the read gave one, or every photo of a carousel. As `photoCopy` in constants/copy.ts. */
    fun youllGetPhoto(width: Int?, height: Int?) = if (width != null && height != null) "תקבל את התמונה · $width × $height" else "תקבל את התמונה"
    fun youllGetAllPhotos(n: Int) = "תקבל את כל $n התמונות"
    const val PHOTOS_ONE_BY_ONE = "גודל מלא, נשמרות אחת אחרי השנייה."
    /** All, for a post of photos and videos: every item, photos as photos and videos as video. As `photoCopy` in constants/copy.ts. */
    const val ALL = "הכול"
    fun youllGetEverything(photos: Int, videos: Int): String {
        val pictures = if (photos == 1) "תמונה אחת" else "$photos תמונות"
        val clips = if (videos == 1) "סרטון אחד" else "$videos סרטונים"
        return when {
            photos == 0 -> "תקבל $clips"
            videos == 0 -> "תקבל $pictures"
            else -> "תקבל $pictures ו$clips"
        }
    }
    fun allOneByOne(quality: String) =
        if (quality == "best") "תמונות בגודל מלא, סרטונים באיכות הטובה ביותר, נשמרים אחד אחרי השני." else "תמונות בגודל מלא, סרטונים עד $quality, נשמרים אחד אחרי השני."

    /** The quality line before the read, in Audio: the format, never a claim about the video. */
    const val M4A_AUDIO = "שמע M4A"
    const val MP3_AUDIO = "שמע MP3"

    /** The Audio format setting as the line before the read says it: what will be saved, not a claim about the video. */
    fun audioBeforeRead(format: String) = when (format) {
        "best" -> "שמע באיכות הטובה ביותר"
        "original" -> "שמע מקורי"
        "opus" -> "שמע Opus"
        "mp3" -> MP3_AUDIO
        else -> M4A_AUDIO
    }
    const val NO_AUDIO = "בסרטון הזה אין צליל ש-Maglev יכול לשמור."
    const val TALLEST = "הגבוה ביותר שיש בסרטון הזה"
    /** The picked height has no decoder on this phone (every other height is the same, or it was picked by hand). */
    const val WONT_PLAY = "This phone's player can't play this format."
    /** The Video quality setting reaches a taller height, but this phone can't play it, so a shorter one is picked. */
    const val TALLER_WONT_PLAY = "Taller sizes won't play on this phone"

    /** "You'll get 1080p video · 252 MB", "You'll get 1080p video · ~252 MB", "You'll get M4A audio · size unknown": what the read says the file will be. */
    /** [size] is already a size label from `VideoSiteInfo.sizeLabel`, null when the site gave none. */
    fun youllGet(what: String, size: String?) = "תקבל $what · ${size ?: SIZE_UNKNOWN}"
    /** [line] is the Audio plan's own line ("Opus audio, 160 kbps · ~4.1 MB"): the kind, the bitrate and the size in one. */
    fun youllGetLine(line: String) = "תקבל $line"
    fun postVideos(n: Int) = "בפוסט הזה יש $n סרטונים. Maglev שומר את הראשון."
    fun playlistMeta(n: Int, music: Boolean = false) =
        if (music) (if (n == 1) "רשימת השמעה · שיר אחד" else "רשימת השמעה · $n שירים")
        else if (n == 1) "רשימת השמעה · סרטון אחד" else "רשימת השמעה · $n סרטונים"
    fun firstOf(shown: Int, total: Int) = "מוצגים הראשונים $shown מתוך $total"
    fun unavailableLine(n: Int, songs: Boolean = false): String {
        val noun = if (songs) (if (n == 1) "שיר" else "שירים") else (if (n == 1) "סרטון" else "סרטונים")
        return if (n == 1) "לא ניתן להוריד $noun אחד, כי הוא פרטי או הוסר." else "לא ניתן להוריד $n $noun, כי הם פרטיים או הוסרו."
    }
    fun tooLong(host: String) = "$host לקח יותר מדי זמן להשיב"
    fun freeUp(size: String) = "פנה $size כדי להוריד אותו."

    /**
     * Error titles (banner style) per read error code. An unknown code is "Couldn't read this video". [source] only
     * matters for a missing sign-in: the cookies file has nothing for the site, or the browser isn't signed in.
     */
    fun errorTitle(code: String?, source: String? = null, post: Boolean = false): String = when (code) {
        "SITE_NOT_SUPPORTED" -> "אין כאן סרטון ש-Maglev יכול לקרוא"
        "SITE_STREAM_ONLY" -> "שמור את זה מהדפדפן של Maglev"
        "SITE_NO_FORMAT" -> "Maglev לא יכול לשמור את הסרטון הזה"
        "SITE_PROTECTED" -> "הסרטון הזה נעול"
        "SITE_UNAVAILABLE" -> "הסרטון הזה לא זמין"
        "SITE_NEEDS_LOGIN" -> "דורש את החשבון שלך"
        "SITE_SIGN_IN_REFUSED" -> "החשבון שלך לא יכול לצפות בזה"
        "SITE_BLOCKED_WITH_SIGN_IN" -> "YouTube חסם אותו"
        "SITE_RATE_LIMITED" -> "יותר מדי סרטונים לעכשיו"
        "SIGN_IN_PRIVATE" -> "הגלישה הפרטית פועלת"
        "SIGN_IN_BROWSER_UNSUPPORTED" -> "אי אפשר להשתמש בדפדפן של Maglev"
        "SIGN_IN_MISSING" -> if (source == "file") "לא נמצא בקובץ העוגיות שלך" else "דורש את החשבון שלך"
        "SIGN_IN_FILE_UNREADABLE" -> "ייבא שוב את קובץ העוגיות"
        "SIGN_IN_UNAVAILABLE" -> "לא ניתן היה להשתמש בחשבון שלך"
        "SITE_NO_VIDEO" -> "אין וידאו בפוסט הזה"
        "SITE_SNAPCHAT_DOWN" -> "נסה את Snapchat שוב מאוחר יותר"
        "SITE_SNAPCHAT_STORY" -> "Maglev לא יכול לשמור את זה מ-Snapchat"
        "STREAM_LIVE" -> "זה שידור חי"
        "SITE_UPCOMING" -> "הסרטון הזה עוד לא התחיל"
        "NETWORK" -> "אתה לא מחובר לאינטרנט"
        "VIDEO_SITES_OUTDATED" -> "תמיכת הווידאו צריכה עדכון"
        "SITE_JS_ENGINE_FAILED" -> "לא ניתן לקרוא את YouTube במכשיר הזה"
        "SITE_BLOCKS_READER" -> "This site is blocking Maglev"
        "VIDEO_SITES_UNAVAILABLE" -> "אתרי וידאו אינם זמינים"
        "PLAYLIST_EMPTY" -> "אין מה להוריד ברשימת ההשמעה הזו"
        "LAN_ADDRESS" -> "הכתובת הזו נמצאת ברשת שלך"
        // A photo post is not a video: the general title names the post instead. As `videoReadErrorTitle` in constants/copy.ts.
        else -> if (post) "לא ניתן היה לקרוא את הפוסט הזה" else "לא ניתן היה לקרוא את הסרטון הזה"
    }

    /**
     * The error's body. An unknown code gets the failed read's. [site] is the site that asked for an account
     * (`details.site`) and [source] where the account would have come from (`details.source`); neither is ever yt-dlp's text.
     */
    fun errorBody(code: String?, site: String? = null, source: String? = null, post: Boolean = false): String = when (code) {
        // [post] is a link to a post site (`VideoHosts.isPostLink`): its words say "post", as `videoSiteErrorMessage` does.
        "SITE_NOT_SUPPORTED" -> "אין כאן סרטון ש-Maglev יכול לקרוא. פתח את הדף בדפדפן של Maglev כדי למצוא את הסרטון."
        "SITE_STREAM_ONLY" -> "האתר שולח את הסרטון במקטעים. פתח אותו בדפדפן של Maglev, נגן אותו ואז בחר אותו תחת \"מצא סרטונים\"."
        "SITE_NO_FORMAT" -> "האתר מציע את הסרטון בפורמט ש-Maglev עדיין לא יכול לשמור. פתח אותו בדפדפן של Maglev כדי לחפש עותק אחר."
        "SITE_PROTECTED" -> "האתר נועל את הסרטון הזה, ולכן Maglev לא יכול לשמור אותו."
        "SITE_UNAVAILABLE" -> "ייתכן שהוא פרטי, הוסר או חסום במקום שבו אתה נמצא."
        "SITE_NEEDS_LOGIN" -> "${siteOr(site)} מציג את ${if (post) "הפוסט" else "הסרטון"} הזה רק למי שמחובר."
        "SITE_SIGN_IN_REFUSED" ->
            if (post) "החשבון${if (site.isNullOrBlank()) " שלך" else " שלך ב-${site.trim()}"} לא יכול לראות את הפוסט הזה. ייתכן שהוא לחברים בלבד או פרטי."
            else "החשבון${if (site.isNullOrBlank()) " שלך" else " שלך ב-${site.trim()}"} לא יכול לצפות בסרטון הזה. ייתכן שהוא לחברים בלבד או פרטי."
        "SITE_BLOCKED_WITH_SIGN_IN" -> "YouTube חסם את הסרטון הזה גם עם החשבון שלך. התחברות מחדש לא תעזור. נסה שוב מאוחר יותר."
        "SITE_RATE_LIMITED" -> {
            val s = site?.trim()?.ifEmpty { null }
            if (s != null && s != "youtube.com") "$s מגביל כרגע את החשבון או את החיבור שלך. נסה שוב מאוחר יותר."
            else "YouTube מגביל את החשבון או את החיבור שלך לעד שעה. נסה שוב מאוחר יותר."
        }
        "SIGN_IN_PRIVATE" -> "כבה גלישה פרטית כדי להשתמש בחשבון שלך. כיבוי שלה גם מנתק אותך מכל אתר בדפדפן של Maglev."
        "SIGN_IN_BROWSER_UNSUPPORTED" -> "הדפדפן של Maglev לא יכול לשתף את ההתחברות שלו במכשיר הזה."
        "SIGN_IN_MISSING" ->
            if (source == "file") "בקובץ ה-cookies שייבאת אין כלום עבור ${siteOr(site)}." else "${siteOr(site)} מציג את ${if (post) "הפוסט" else "הסרטון"} הזה רק למי שמחובר."
        "SIGN_IN_FILE_UNREADABLE" -> "Maglev כבר לא יכול לפתוח את קובץ ה-cookies שייבאת."
        "SIGN_IN_UNAVAILABLE" -> "Maglev לא הצליח להשתמש בחשבון שלך כרגע. נסה שוב."
        "SITE_NO_VIDEO" -> "אין סרטון בפוסט הזה. פתח אותו בדפדפן של Maglev כדי לראות אותו."
        "SITE_SNAPCHAT_DOWN" -> "Snapchat לא עובד כרגע. Maglev מעדכן את קורא הווידאו שלו בעצמו, ולכן נסה שוב מאוחר יותר."
        "SITE_SNAPCHAT_STORY" -> "אי אפשר לשמור סטוריז ופרופילים של Snapchat."
        "STREAM_LIVE" -> "Maglev יכול לשמור אותו אחרי שהשידור יסתיים."
        "SITE_UPCOMING" -> "נסה שוב כשהסרטון יצא."
        "READ_TIMEOUT" -> "האתר לא ענה בזמן. נסה שוב."
        "NETWORK" -> "התחבר לאינטרנט ונסה שוב."
        "VIDEO_SITES_OUTDATED" -> "האתר דחה את גרסת התמיכה בווידאו שבאה עם האפליקציה. Maglev יעדכן אותה ב-Wi-Fi, או שתוכל ללחוץ על \"עדכן עכשיו\"."
        "SITE_JS_ENGINE_FAILED" -> "כדי לקרוא את YouTube דרוש רכיב של Maglev שלא פועל במכשיר הזה. התקנה מחדש של Maglev עשויה לעזור."
        "SITE_BLOCKS_READER" -> "This site isn't letting Maglev read this page right now. Open it in Maglev's browser instead."
        "VIDEO_SITES_UNAVAILABLE" -> "אתרי וידאו אינם זמינים בגרסה הזו."
        "PLAYLIST_EMPTY" -> "רשימת ההשמעה ריקה, או שכל הסרטונים בה פרטיים או הוסרו."
        "LAN_ADDRESS" -> "Maglev לא קורא וידאו מכתובות ברשת שלך."
        else -> if (post) "לא ניתן היה לקרוא את הפוסט הזה. נסה שוב." else "לא ניתן היה לקרוא את הסרטון הזה. נסה שוב."
    }
}

/**
 * What a read error offers: Maglev's browser, a new read, Close, the video support update, or Open (Download options for
 * the link, where the sign-in block is).
 */
enum class ErrorStep { BROWSER, RETRY, CLOSE, UPDATE, OPEN }

/**
 * The main and second action for each read error. Mirrors `videoSiteErrorAction` in utils/videoSites.ts: Try again
 * only where a second read can work, Maglev's browser where it can still save the video, Close where neither helps.
 * Any code not listed is a failed read.
 */
object VideoErrorSteps {
    fun of(code: String?): Pair<ErrorStep, ErrorStep?> = when (code) {
        // A sign-in code opens Download options, which reads again and shows the code's block (RATE_LIMITED has no way on).
        "SITE_NEEDS_LOGIN", "SITE_SIGN_IN_REFUSED", "SITE_BLOCKED_WITH_SIGN_IN", "SIGN_IN_PRIVATE", "SIGN_IN_MISSING",
        "SIGN_IN_FILE_UNREADABLE", "SIGN_IN_BROWSER_UNSUPPORTED", "SIGN_IN_UNAVAILABLE" -> ErrorStep.OPEN to ErrorStep.CLOSE
        "SITE_RATE_LIMITED" -> ErrorStep.CLOSE to null
        "SITE_NOT_SUPPORTED", "SITE_NO_FORMAT", "SITE_STREAM_ONLY", "SITE_UNAVAILABLE", "SITE_NO_VIDEO", "PLAYLIST_EMPTY" ->
            ErrorStep.BROWSER to ErrorStep.CLOSE
        "SITE_PROTECTED", "SITE_UPCOMING", "SITE_SNAPCHAT_DOWN", "SITE_SNAPCHAT_STORY", "LAN_ADDRESS", "VIDEO_SITES_UNAVAILABLE" -> ErrorStep.CLOSE to null
        "STREAM_LIVE", "SITE_JS_ENGINE_FAILED", "SITE_BLOCKS_READER" -> ErrorStep.CLOSE to ErrorStep.BROWSER
        "VIDEO_SITES_OUTDATED" -> ErrorStep.UPDATE to ErrorStep.CLOSE
        "NETWORK" -> ErrorStep.RETRY to ErrorStep.CLOSE
        else -> ErrorStep.RETRY to ErrorStep.BROWSER
    }

    /**
     * The one action a background job's notification and its Transfers line offer, as `VideoJob.action` names it.
     * Mirrors `videoJobAction` in utils/videoSites.ts. Every code has one: where the card would only close, a job that
     * may be out by now offers Try again, a post with nothing to save opens it in Maglev's browser, and the rest Show
     * (Transfers, where the line explains and can be dismissed). A full or lost download folder opens Storage settings.
     */
    fun jobAction(code: String?): String = when (code) {
        "SITE_UPCOMING" -> "try_again"
        "SITE_PROTECTED", "LAN_ADDRESS", "VIDEO_SITES_UNAVAILABLE", "SITE_RATE_LIMITED" -> "show"
        "PERMISSION", "DISK_FULL" -> "storage"
        else -> {
            val (main, second) = of(code)
            when (if (main != ErrorStep.CLOSE) main else second ?: ErrorStep.CLOSE) {
                ErrorStep.BROWSER -> "open_browser"
                ErrorStep.RETRY -> "try_again"
                ErrorStep.UPDATE -> "update"
                ErrorStep.OPEN -> "open"
                ErrorStep.CLOSE -> "show"
            }
        }
    }
}
