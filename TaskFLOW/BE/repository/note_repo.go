package repository

import (
	"simple-res-api/models"

	"gorm.io/gorm"
)

type NoteRepository struct {
	DB *gorm.DB
}

func NewNoteRepository(db *gorm.DB) *NoteRepository {
	return &NoteRepository{DB: db}
}

func (r *NoteRepository) CreateNote(note *models.Note) error {
	return r.DB.Create(note).Error
}

func (r *NoteRepository) GetAllNotesByUserID(id int) ([]models.Note, error) {
	var notes []models.Note

	err := r.DB.Where("user_id = ?", id).Find(&notes).Error
	return notes, err
}

func (r *NoteRepository) GetNotesByStatus(userID int, isCompleted bool) ([]models.Note, error) {
	var notes []models.Note
	err := r.DB.Where("user_id = ? AND completed = ?", userID, isCompleted).Find(&notes).Error
	return notes, err
}

func (r *NoteRepository) GetNoteByID(id int) (*models.Note, error) {
	var note models.Note
	err := r.DB.First(&note, id).Error
	return &note, err
}

func (r *NoteRepository) UpdateNote(note *models.Note) error {

	return r.DB.Save(note).Error
}

func (r *NoteRepository) DeleteNote(id int) error {
	return r.DB.Delete(&models.Note{}, id).Error
}
