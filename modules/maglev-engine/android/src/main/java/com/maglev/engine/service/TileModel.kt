package com.maglev.engine.service

enum class TileUiState { ACTIVE, INACTIVE }

enum class TileTap { PAUSE_ALL, RESUME_ALL, OPEN_APP }

/** What the Quick Settings tile shows and does for a [TransferSummary]. Pure, no Android types. */
data class TileModel(val state: TileUiState, val subtitle: String, val tapAction: TileTap) {
    companion object {
        /** A null summary means the engine is not running. */
        fun from(s: TransferSummary?): TileModel {
            if (s == null) return TileModel(TileUiState.INACTIVE, "אין העברות", TileTap.OPEN_APP)
            if (s.busy > 0) {
                val subtitle = when {
                    s.downloading > 0 -> "${s.downloading} מורידים · ${Notifications.speed(s.downBps)}"
                    s.seeding > 0 -> "משתף ${s.seeding}"
                    s.streaming && s.initializing == 0 && s.checking == 0 && s.queued == 0 -> "מזרים"
                    s.lookingForInfo -> "מחפש מידע"
                    s.checking > 0 -> "בודק קבצים"
                    else -> "ממתין למקום פנוי"
                }
                return TileModel(TileUiState.ACTIVE, subtitle, TileTap.PAUSE_ALL)
            }
            val paused = s.pausedByUser + s.pausedByRules + s.pausedBySchedule
            // Rows added with Add to queue start in the app only, so the tile opens it instead of offering Resume all.
            if (paused == 0 && s.notStarted > 0) return TileModel(TileUiState.INACTIVE, "טרם התחילו · ${s.notStarted}", TileTap.OPEN_APP)
            if (paused == 0) return TileModel(TileUiState.INACTIVE, "אין העברות", TileTap.OPEN_APP)
            val subtitle = when {
                s.pausedByUser == 0 && s.pausedByRules > 0 -> when (s.ruleReason) {
                    "battery" -> "סוללה חלשה"
                    "charging_only" -> "ממתין למטען"
                    "network_unvalidated" -> "ממתין לאינטרנט"
                    "vpn_required" -> "ממתין ל-VPN"
                    "seed_metered" -> "השיתוף ממתין ל-Wi-Fi"
                    else -> "ממתין ל-Wi-Fi"
                }
                s.pausedByUser == 0 && s.pausedBySchedule > 0 -> "השהיה מתוזמנת"
                else -> "מושהה"
            }
            return TileModel(TileUiState.INACTIVE, subtitle, TileTap.RESUME_ALL)
        }
    }
}
