package com.maglev.engine.videosites

import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** The queue result's words and its notification id, kept pure so a plain result never needs a hand to clear it. */
class VideoNoticesTest {
    private fun counts(total: Int, added: Int) = QueueText.Counts(total, added, total - added)

    @Test fun aFinishedQueueWithEverythingInIsOnlyAConfirmation() {
        assertTrue(QueueText.allAdded("done", counts(total = 2, added = 2)))
        assertTrue(QueueText.allAdded("done", counts(total = 1, added = 1)))
    }

    @Test fun aFailedEntryNeedsAttention() {
        assertFalse(QueueText.allAdded("done", counts(total = 5, added = 3)))
    }

    @Test fun storageFullAndStoppedAlwaysNeedAttention() {
        // The queue can end with every add in and still be a result the user has to read.
        assertFalse(QueueText.allAdded("full", counts(total = 2, added = 2)))
        assertFalse(QueueText.allAdded("stopped", counts(total = 2, added = 2)))
    }

    @Test fun anEmptyQueueIsNotAConfirmation() {
        assertFalse(QueueText.allAdded("done", counts(total = 0, added = 0)))
    }

    @Test fun alreadyInMaglevCountsAsAdded() {
        val q = JSONObject().put(
            "entries",
            JSONArray()
                .put(JSONObject().put("result", "added"))
                .put(JSONObject().put("result", "duplicate")),
        )
        assertEquals(QueueText.Counts(2, 1, 0, already = 1), QueueText.counts(q))
        assertTrue(QueueText.allAdded("done", QueueText.counts(q)))
    }

    @Test fun aPlaylistSaysWhatWasAlreadyInMaglevApartFromWhatItAdded() {
        // Adding the same playlist again adds nothing: the result must not read as 11 new downloads.
        assertEquals("נוספו 0 מתוך 11. 11 כבר נמצאים ב-Maglev.", QueueText.result("done", QueueText.Counts(11, 0, 0, already = 11)))
        assertEquals("נוספו 2 מתוך 5. 2 כבר נמצאים ב-Maglev. לא ניתן היה להוריד 1.", QueueText.result("done", QueueText.Counts(5, 2, 1, already = 2)))
        assertEquals("נעצר. נוספו 1 מתוך 4. 1 כבר נמצאים ב-Maglev.", QueueText.result("stopped", QueueText.Counts(4, 1, 2, already = 1)))
        // A batch keeps its own words: a link already in Transfers counts as in.
        assertEquals("נוספו כל 3 הקישורים.", QueueText.result("done", QueueText.Counts(3, 1, 0, already = 2), batch = true))
    }

    @Test fun theResultWordsStayAsTheyWere() {
        assertEquals("נוסף קישור אחד.", QueueText.result("done", counts(total = 1, added = 1), batch = true))
        assertEquals("נוספו כל 3 הקישורים.", QueueText.result("done", counts(total = 3, added = 3), batch = true))
        assertEquals("נוספו 3 מתוך 5. 2 לא נוספו.", QueueText.result("done", counts(total = 5, added = 3), batch = true))
        assertEquals("נוסף סרטון אחד.", QueueText.result("done", counts(total = 1, added = 1)))
        assertEquals("נוספו כל 3 הסרטונים.", QueueText.result("done", counts(total = 3, added = 3)))
        assertEquals("נוספו 3 מתוך 5. לא ניתן היה להוריד 2.", QueueText.result("done", counts(total = 5, added = 3)))
        assertEquals("האחסון מלא. נוספו 2 מתוך 3.", QueueText.result("full", counts(total = 3, added = 2)))
        assertEquals("נעצר. נוספו 2 מתוך 3.", QueueText.result("stopped", counts(total = 3, added = 2)))
    }

    @Test fun aConfirmationSharesOneIdAndAProblemKeepsItsQueueId() {
        assertEquals(VideoNotices.ID_ADDED, VideoNotices.resultId("queue-a", allAdded = true))
        assertEquals(VideoNotices.ID_ADDED, VideoNotices.resultId("queue-b", allAdded = true))
        assertEquals(VideoNotices.idFor("queue-a"), VideoNotices.resultId("queue-a", allAdded = false))
        assertFalse(VideoNotices.idFor("queue-a") == VideoNotices.ID_ADDED)
    }
}
