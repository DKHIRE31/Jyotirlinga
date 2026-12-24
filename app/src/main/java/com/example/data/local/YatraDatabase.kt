package com.example.data.local

import android.content.Context
import androidx.room.Dao
import androidx.room.Database
import androidx.room.Entity
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.PrimaryKey
import androidx.room.Query
import androidx.room.Room
import androidx.room.RoomDatabase
import com.example.model.SavedRoadTrip
import com.example.model.TempleProgress
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

@Entity(tableName = "temple_progress")
data class TempleProgressEntity(
    @PrimaryKey val templeId: String,
    val isVisited: Boolean = false,
    val isBookmarked: Boolean = false,
    val personalNote: String = "",
)

@Entity(tableName = "saved_road_trips")
data class SavedRoadTripEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String,
    val stopIdsCsv: String,
    val note: String = "",
    val createdAtMs: Long = System.currentTimeMillis(),
)

@Dao
interface YatraDao {
    @Query("SELECT * FROM temple_progress")
    fun observeAllProgress(): Flow<List<TempleProgressEntity>>

    @Query("SELECT * FROM temple_progress WHERE templeId = :templeId LIMIT 1")
    suspend fun getProgress(templeId: String): TempleProgressEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertProgress(entity: TempleProgressEntity)

    @Query("SELECT * FROM saved_road_trips ORDER BY createdAtMs DESC")
    fun observeRoadTrips(): Flow<List<SavedRoadTripEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertRoadTrip(entity: SavedRoadTripEntity): Long

    @Query("DELETE FROM saved_road_trips WHERE id = :tripId")
    suspend fun deleteRoadTrip(tripId: Long)
}

@Database(
    entities = [TempleProgressEntity::class, SavedRoadTripEntity::class],
    version = 1,
    exportSchema = false,
)
abstract class YatraDatabase : RoomDatabase() {
    abstract fun yatraDao(): YatraDao

    companion object {
        @Volatile
        private var instance: YatraDatabase? = null

        fun getInstance(context: Context): YatraDatabase {
            return instance ?: synchronized(this) {
                instance ?: Room.databaseBuilder(
                    context.applicationContext,
                    YatraDatabase::class.java,
                    "jyotirlinga_yatra.db",
                ).fallbackToDestructiveMigration(dropAllTables = true).build().also { instance = it }
            }
        }
    }
}

class YatraRepository(private val dao: YatraDao) {
    fun observeProgressMap(): Flow<Map<String, TempleProgress>> {
        return dao.observeAllProgress().map { list ->
            list.associate { entity ->
                entity.templeId to TempleProgress(
                    templeId = entity.templeId,
                    isVisited = entity.isVisited,
                    isBookmarked = entity.isBookmarked,
                    personalNote = entity.personalNote,
                )
            }
        }
    }

    fun observeSavedTrips(): Flow<List<SavedRoadTrip>> {
        return dao.observeRoadTrips().map { list ->
            list.map { entity ->
                SavedRoadTrip(
                    id = entity.id,
                    title = entity.title,
                    stopIds = entity.stopIdsCsv.split(",").filter { it.isNotBlank() },
                    note = entity.note,
                    createdAtMs = entity.createdAtMs,
                )
            }
        }
    }

    suspend fun toggleVisited(templeId: String) {
        val current = dao.getProgress(templeId) ?: TempleProgressEntity(templeId)
        dao.upsertProgress(current.copy(isVisited = !current.isVisited))
    }

    suspend fun toggleBookmark(templeId: String) {
        val current = dao.getProgress(templeId) ?: TempleProgressEntity(templeId)
        dao.upsertProgress(current.copy(isBookmarked = !current.isBookmarked))
    }

    suspend fun saveNote(templeId: String, note: String) {
        val current = dao.getProgress(templeId) ?: TempleProgressEntity(templeId)
        dao.upsertProgress(current.copy(personalNote = note.trim()))
    }

    suspend fun saveRoadTrip(title: String, stopIds: List<String>, note: String = ""): Long {
        if (stopIds.isEmpty()) return -1L
        val entity = SavedRoadTripEntity(
            title = title.ifBlank { "Custom Jyotirlinga Yatra" },
            stopIdsCsv = stopIds.joinToString(","),
            note = note.trim(),
            createdAtMs = System.currentTimeMillis(),
        )
        return dao.insertRoadTrip(entity)
    }

    suspend fun deleteRoadTrip(tripId: Long) {
        dao.deleteRoadTrip(tripId)
    }
}
